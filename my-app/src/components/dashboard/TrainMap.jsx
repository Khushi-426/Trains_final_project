import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

// Sample simplified tracks as arrays of lat-lng points
const trainTracks = [
  [
    [40.700292, -74.017501],
    [40.7128, -74.006],
    [40.73061, -73.935242],
    [40.749825, -73.987963],
  ],
  [
    [40.735863, -74.003004],
    [40.749825, -73.987963],
    [40.758896, -73.98513],
    [40.776927, -73.873966],
  ],
];

// Total length of each track in meters — computed at init
const trackLengths = trainTracks.map((track) =>
  track.reduce((total, point, idx) => {
    if (idx === 0) return 0;
    const prevPoint = track[idx - 1];
    return total + L.latLng(prevPoint).distanceTo(L.latLng(point));
  }, 0)
);

// Linear interpolation between two points by fraction t (0..1)
function interpolatePoint(p1, p2, t) {
  return [p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t];
}

// Given track points and distance along track, calculate lat-lng point
function pointAlongTrack(trackPoints, distance) {
  let traveled = 0;
  for (let i = 1; i < trackPoints.length; i++) {
    const segmentLength = L.latLng(trackPoints[i - 1]).distanceTo(L.latLng(trackPoints[i]));
    if (traveled + segmentLength >= distance) {
      const segmentFraction = (distance - traveled) / segmentLength;
      return interpolatePoint(trackPoints[i - 1], trackPoints[i], segmentFraction);
    }
    traveled += segmentLength;
  }
  // If distance exceeds track length, return last point
  return trackPoints[trackPoints.length - 1];
}

const initialTrains = [
  { id: 1, name: "Train 12", trackIndex: 0, distanceAlong: 0, speed: 250 }, // m per update
  { id: 2, name: "Train 17", trackIndex: 0, distanceAlong: 500, speed: 220 },
  { id: 3, name: "Train 23", trackIndex: 1, distanceAlong: 0, speed: 200 },
];

const TrainMap = () => {
  const [trainPositions, setTrainPositions] = useState(initialTrains);

  // Update train positions every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTrainPositions((trains) =>
        trains.map((train) => {
          const track = trainTracks[train.trackIndex];
          const trackLength = trackLengths[train.trackIndex];
          let newDistance = train.distanceAlong + train.speed;

          if (newDistance > trackLength) {
            newDistance = newDistance - trackLength; // loop back to start of track
          }

          const newPos = pointAlongTrack(track, newDistance);

          return {
            ...train,
            distanceAlong: newDistance,
            position: newPos,
          };
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{ height: "450px", width: "100%" }}
      className="rounded-2xl border border-blue-200 shadow-md"
    >
      <MapContainer
        center={[40.73, -73.98]}
        zoom={12}
        style={{ height: "100%", width: "100%", borderRadius: "1rem" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {/* Draw the tracks */}
        {trainTracks.map((track, idx) => (
          <Polyline
            key={idx}
            positions={track}
            pathOptions={{ color: "#3b82f6", weight: 5, opacity: 0.7, dashArray: "8 5" }}
          />
        ))}

        {/* Draw trains at positions on tracks */}
        {trainPositions.map((train) => (
          <Marker
            key={train.id}
            position={train.position || trainTracks[train.trackIndex][0]}
          >
            <Popup>
              <strong>{train.name}</strong>
              <br />
              Distance along track: {Math.round(train.distanceAlong)} m
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default TrainMap;
