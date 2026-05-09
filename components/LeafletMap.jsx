'use client';
import { useEffect } from 'react';
import L from 'leaflet';
import { Circle, MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';

const icon = new L.Icon({ iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png', iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png', shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png', iconSize: [25, 41], iconAnchor: [12, 41] });
function Recenter({ center }) { const map = useMap(); useEffect(() => { if (center) map.setView([center.lat, center.lng], map.getZoom()); }, [center, map]); return null; }

export default function LeafletMap({ center = { lat: 28.6139, lng: 77.209 }, userLocation, safeZones = [], alerts = [], liveLocation, height = 'h-80' }) {
  const mapCenter = liveLocation || userLocation || center;
  return (
    <div className={height}>
      <MapContainer center={[mapCenter.lat, mapCenter.lng]} zoom={13} scrollWheelZoom className="h-full">
        <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Recenter center={mapCenter} />
        {userLocation && <Marker position={[userLocation.lat, userLocation.lng]} icon={icon}><Popup>Your live location</Popup></Marker>}
        {liveLocation && <Marker position={[liveLocation.lat, liveLocation.lng]} icon={icon}><Popup>Active alert location</Popup></Marker>}
        {safeZones.map((zone) => <Circle key={zone._id || zone.name} center={[zone.location.lat, zone.location.lng]} radius={zone.location.radius} pathOptions={{ color: '#14B8A6' }}><Popup><b>{zone.name}</b><br />{zone.description}</Popup></Circle>)}
        {alerts.map((alert) => <Marker key={alert._id} position={[alert.location.lat, alert.location.lng]} icon={icon}><Popup>Alert {alert.status}<br />{new Date(alert.triggeredAt).toLocaleString()}</Popup></Marker>)}
      </MapContainer>
    </div>
  );
}
