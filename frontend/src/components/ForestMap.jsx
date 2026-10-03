import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polygon, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, CheckCircle2, Eye, Navigation } from 'lucide-react';
import StatusBadge from './StatusBadge';

// Create custom color-coded Leaflet divIcons for sensor nodes
function createSensorIcon(eventStatus, deviceStatus, deviceId) {
  let bg = '#16a34a'; // Green = Normal
  let ring = 'rgba(22, 163, 74, 0.25)';
  let pulseClass = '';

  if (eventStatus === 'Critical') {
    bg = '#dc2626'; // Red = Suspicious/Critical
    ring = 'rgba(220, 38, 38, 0.45)';
    pulseClass = 'critical-marker-pulse';
  } else if (eventStatus === 'Warning' || deviceStatus === 'Warning') {
    bg = '#f59e0b'; // Yellow/Amber = Warning
    ring = 'rgba(245, 158, 11, 0.35)';
  } else if (deviceStatus === 'Maintenance' || deviceStatus === 'Offline') {
    bg = '#2563eb'; // Blue = GPS/Device Info / Maintenance
    ring = 'rgba(37, 99, 235, 0.3)';
  }

  const html = `
    <div style="position: relative; display: flex; align-items: center; justify-content: center; width: 38px; height: 38px;">
      <div class="${pulseClass}" style="position: absolute; width: 36px; height: 36px; border-radius: 9999px; background: ${ring};"></div>
      <div style="position: relative; z-index: 2; width: 26px; height: 26px; border-radius: 9999px; background: ${bg}; border: 2.5px solid #ffffff; box-shadow: 0 3px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white; font-size: 9px; font-weight: 800; font-family: monospace;">
        ${deviceId.replace('NODE-00', 'N')}
      </div>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'custom-forest-sensor-pin',
    iconSize: [38, 38],
    iconAnchor: [19, 19],
    popupAnchor: [0, -18],
  });
}

function MapFlyToController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center && center.length === 2) {
      map.flyTo(center, zoom || 13, { duration: 1.1 });
    }
  }, [center, zoom, map]);
  return null;
}

export default function ForestMap({
  devices = [],
  zones = [],
  center = [18.5180, 73.8540],
  zoom = 12,
  heightClass = 'h-[440px]',
  showZones = true,
  onAcknowledgeDeviceAlert,
}) {
  const navigate = useNavigate();

  return (
    <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-card bg-slate-100">
      <div className={`w-full ${heightClass}`}>
        <MapContainer
          center={center}
          zoom={zoom}
          scrollWheelZoom={true}
          className="w-full h-full z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapFlyToController center={center} zoom={zoom} />

          {/* Forest Zone Polygon Boundaries */}
          {showZones &&
            zones.map((zone) => (
              <Polygon
                key={zone.id}
                positions={zone.polygon}
                pathOptions={{
                  color: zone.color || '#16a34a',
                  weight: 2,
                  fillOpacity: 0.12,
                  dashArray: '6 4',
                }}
              >
                <Popup>
                  <div className="text-xs space-y-1 min-w-[190px]">
                    <p className="font-extrabold text-forest-900 text-sm">{zone.name}</p>
                    <p className="text-slate-600 font-medium">{zone.sectorName}</p>
                    <div className="pt-1 border-t border-slate-100 space-y-0.5 text-[11px]">
                      <p>
                        <span className="text-slate-400">Area:</span> <b>{zone.areaSqKm} sq.km</b>
                      </p>
                      <p>
                        <span className="text-slate-400">Canopy:</span> {zone.treeDensity}
                      </p>
                      <p>
                        <span className="text-slate-400">Officer:</span> {zone.rangerInCharge}
                      </p>
                    </div>
                  </div>
                </Popup>
              </Polygon>
            ))}

          {/* IoT Sensor Node Markers */}
          {devices.map((device) => (
            <Marker
              key={device.deviceId}
              position={[device.latitude, device.longitude]}
              icon={createSensorIcon(device.eventStatus, device.deviceStatus, device.deviceId)}
            >
              <Popup>
                <div className="w-64 text-xs space-y-2.5 py-1">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <div>
                      <span className="font-mono font-extrabold text-sm text-slate-900">
                        {device.deviceId}
                      </span>
                      <p className="text-[11px] text-slate-500">{device.zone}</p>
                    </div>
                    <StatusBadge status={device.eventStatus} size="xs" />
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 bg-slate-50 p-2 rounded-lg border border-slate-200/70 font-mono text-[11px]">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Latitude</span>
                      <span className="font-bold text-slate-800">{device.latitude.toFixed(4)}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Longitude</span>
                      <span className="font-bold text-slate-800">{device.longitude.toFixed(4)}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Vibration</span>
                      <span className="font-bold text-amber-700">{device.vibration}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Audio Level</span>
                      <span className="font-bold text-red-700">{device.audioLevel}</span>
                    </div>
                  </div>

                  <div className="space-y-1 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Detection Confidence:</span>
                      <span className="font-mono font-bold text-slate-900">{device.confidence}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Acoustic Signature:</span>
                      <span className="font-medium text-slate-800 truncate max-w-[130px]">
                        {device.acousticClass}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Last Updated:</span>
                      <span className="font-mono text-slate-700">{device.lastUpdated}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/devices/${device.deviceId}`)}
                      className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-forest-800 text-white hover:bg-forest-700 transition-colors"
                    >
                      <Eye className="w-3 h-3" />
                      View Details
                    </button>
                    {(device.eventStatus === 'Critical' || device.eventStatus === 'Warning') && (
                      <button
                        type="button"
                        onClick={() =>
                          onAcknowledgeDeviceAlert && onAcknowledgeDeviceAlert(device.deviceId)
                        }
                        className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-amber-500 text-white hover:bg-amber-600 transition-colors"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        Acknowledge Alert
                      </button>
                    )}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Floating Legend Overlay */}
      <div className="absolute bottom-3 left-3 z-[400] bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-slate-200 shadow-lg flex flex-wrap items-center gap-3 text-xs">
        <span className="font-bold text-slate-700 flex items-center gap-1">
          <Navigation className="w-3.5 h-3.5 text-forest-700" /> Legend:
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" /> Normal
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> Warning
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse inline-block" /> Suspicious / Critical
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" /> GPS / Device Info
        </span>
      </div>
    </div>
  );
}
