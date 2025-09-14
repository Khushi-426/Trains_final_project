from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from ortools.sat.python import cp_model
import logging


app = FastAPI()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class Recommendation(BaseModel):
    id: int
    action: str
    justification: str
    affectedTrains: List[str]


class KPIResponse(BaseModel):
    punctuality: float          # percentage of trains on time (0 delay)
    average_delay: float        # average delay in minutes
    section_throughput: int     # number of train segments processed
    track_utilization: float    # percentage of tracks used


class RecommendationsAndKPIs(BaseModel):
    recommendations: List[Recommendation]
    kpis: KPIResponse


# Sample train data with possible tracks per segment to simulate rerouting
trains = [
    {"train_id": "T001", "scheduled_departure": datetime.strptime("06:00", "%H:%M"), "segments": [("A", 0, 5), ("B", 5, 10)]},
    {"train_id": "T002", "scheduled_departure": datetime.strptime("06:02", "%H:%M"), "segments": [("A", 0, 5), ("C", 5, 10)]},
    {"train_id": "T003", "scheduled_departure": datetime.strptime("06:04", "%H:%M"), "segments": [("B", 0, 5), ("B", 5, 10)]},
]


@app.get("/api/recommendations", response_model=RecommendationsAndKPIs)
def get_recommendations():
    model = cp_model.CpModel()
    max_delay = 20
    min_spacing = 3  # minutes minimal gap on track segments

    def to_minutes(dt):
        return dt.hour * 60 + dt.minute

    # Variables: adjusted start time for each train on first segment
    start_vars = {}
    for train in trains:
        sched_min = to_minutes(train["scheduled_departure"])
        start_vars[train["train_id"]] = model.NewIntVar(sched_min, sched_min + max_delay, f"start_{train['train_id']}")

    # Variables: track chosen for each segment per train (indexed by possible tracks)
    track_options = {}
    for train in trains:
        track_ids = list({seg[0] for seg in train["segments"]})
        track_options[train["train_id"]] = []
        for i, seg in enumerate(train["segments"]):
            var = model.NewIntVar(0, len(track_ids) - 1, f"track_{train['train_id']}_seg_{i}")
            track_options[train["train_id"]].append((var, track_ids))

    # Constraint: no overlapping usage of same track segment by different trains
    all_trains = list(trains)
    for i in range(len(all_trains)):
        train_i = all_trains[i]
        start_i = start_vars[train_i["train_id"]]
        for j in range(i + 1, len(all_trains)):
            train_j = all_trains[j]
            start_j = start_vars[train_j["train_id"]]

            for si, (track_i_var, track_i_ids) in enumerate(track_options[train_i["train_id"]]):
                track_i = set(track_i_ids)
                for sj, (track_j_var, track_j_ids) in enumerate(track_options[train_j["train_id"]]):
                    track_j = set(track_j_ids)
                    if track_i.intersection(track_j):
                        tracks_differ = model.NewBoolVar(f"tracks_diff_{train_i['train_id']}_{si}_{train_j['train_id']}_{sj}")

                        seg_i_start_offset = train_i["segments"][si][1]
                        seg_i_end_offset = train_i["segments"][si][2]
                        seg_j_start_offset = train_j["segments"][sj][1]
                        seg_j_end_offset = train_j["segments"][sj][2]

                        i_seg_start = model.NewIntVar(0, 1440, f"{train_i['train_id']}_seg_{si}_start")
                        i_seg_end = model.NewIntVar(0, 1440, f"{train_i['train_id']}_seg_{si}_end")
                        model.Add(i_seg_start == start_i + seg_i_start_offset)
                        model.Add(i_seg_end == start_i + seg_i_end_offset)

                        j_seg_start = model.NewIntVar(0, 1440, f"{train_j['train_id']}_seg_{sj}_start")
                        j_seg_end = model.NewIntVar(0, 1440, f"{train_j['train_id']}_seg_{sj}_end")
                        model.Add(j_seg_start == start_j + seg_j_start_offset)
                        model.Add(j_seg_end == start_j + seg_j_end_offset)

                        i_before_j = model.NewBoolVar(f"{train_i['train_id']}_before_{train_j['train_id']}_{si}_{sj}")
                        j_before_i = model.NewBoolVar(f"{train_j['train_id']}_before_{train_i['train_id']}_{sj}_{si}")

                        model.Add(i_seg_end + min_spacing <= j_seg_start).OnlyEnforceIf(i_before_j)
                        model.Add(i_seg_end + min_spacing > j_seg_start).OnlyEnforceIf(i_before_j.Not())

                        model.Add(j_seg_end + min_spacing <= i_seg_start).OnlyEnforceIf(j_before_i)
                        model.Add(j_seg_end + min_spacing > i_seg_start).OnlyEnforceIf(j_before_i.Not())

                        model.Add(track_i_var != track_j_var).OnlyEnforceIf(tracks_differ)
                        model.Add(track_i_var == track_j_var).OnlyEnforceIf(tracks_differ.Not())

                        model.AddBoolOr([tracks_differ, i_before_j, j_before_i])
                    
    delays = []
    for train in trains:
        sched_min = to_minutes(train["scheduled_departure"])
        delay = model.NewIntVar(0, max_delay, f"delay_{train['train_id']}")
        model.Add(delay == start_vars[train["train_id"]] - sched_min)
        delays.append(delay)

    model.Minimize(sum(delays))

    solver = cp_model.CpSolver()
    status = solver.Solve(model)

    recommendations = []
    punctual_trains = 0
    total_delay = 0
    trains_count = len(trains)

    if status in [cp_model.OPTIMAL, cp_model.FEASIBLE]:
        rec_id = 1
        for train in trains:
            sched_min = to_minutes(train["scheduled_departure"])
            new_start = solver.Value(start_vars[train["train_id"]])
            delay = new_start - sched_min
            total_delay += delay
            if delay == 0:
                punctual_trains += 1

            if delay > 0:
                recommendations.append(
                    Recommendation(
                        id=rec_id,
                        action=f"Delay {train['train_id']} by {delay} min",
                        justification="Platform and track segment conflict resolution",
                        affectedTrains=[train["train_id"]],
                    )
                )
                rec_id += 1

            for i, (track_var, track_ids) in enumerate(track_options[train["train_id"]]):
                chosen_index = solver.Value(track_var)
                chosen_track = track_ids[chosen_index]
                if chosen_track != train["segments"][i][0]:
                    recommendations.append(
                        Recommendation(
                            id=rec_id,
                            action=f"Reroute {train['train_id']} segment {i+1} to track {chosen_track}",
                            justification="Track reassignment to avoid conflicts",
                            affectedTrains=[train["train_id"]],
                        )
                    )
                    rec_id += 1
    else:
        logger.warning("No feasible solution found.")
    
    # KPIs calculation
    punctuality = (punctual_trains / trains_count) * 100 if trains_count > 0 else 0
    average_delay = (total_delay / trains_count) if trains_count > 0 else 0

    total_segments = sum(len(train["segments"]) for train in trains)
    section_throughput = total_segments

    total_tracks = 5  # assumed fixed
    occupied_tracks = set(seg[0] for train in trains for seg in train["segments"])
    track_utilization = (len(occupied_tracks) / total_tracks) * 100 if total_tracks else 0

    class KPIResponse(BaseModel):
        punctuality: float
        average_delay: float
        section_throughput: int
        track_utilization: float

    class RecommendationsAndKPIs(BaseModel):
        recommendations: List[Recommendation]
        kpis: KPIResponse
    
    kpis = KPIResponse(
        punctuality=punctuality,
        average_delay=average_delay,
        section_throughput=section_throughput,
        track_utilization=track_utilization,
    )

    return RecommendationsAndKPIs(recommendations=recommendations, kpis=kpis)
