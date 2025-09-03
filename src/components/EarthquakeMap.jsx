import { MapContainer, TileLayer, CircleMarker, Popup, ZoomControl } from 'react-leaflet'

function magToColor(m) {
  if (m == null) return '#94a3b8'
  if (m >= 7) return '#991b1b'
  if (m >= 6) return '#b91c1c'
  if (m >= 5) return '#dc2626'
  if (m >= 4) return '#f97316'
  if (m >= 3) return '#f59e0b'
  if (m >= 2) return '#84cc16'
  return '#22c55e'
}

function magToRadius(m) {
  if (m == null) return 3
  return Math.min(2 + Math.pow(m, 2), 30)
}

function formatTime(t) {
  try {
    return new Date(t).toLocaleString()
  } catch {
    return String(t)
  }
}

export default function EarthquakeMap({ features = [], loading }) {
  const center = [20, 0]
  const zoom = 2

  return (
    <MapContainer center={center} zoom={zoom} scrollWheelZoom className="h-full" zoomControl={false}>
      <ZoomControl position="topright" />
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {features.map((f) => {
        const id = f.id || f.properties?.code || Math.random()
        const [lng, lat, depth] = f.geometry?.coordinates || []
        const m = f.properties?.mag
        if (typeof lat !== 'number' || typeof lng !== 'number') return null
        return (
          <CircleMarker
            key={id}
            center={[lat, lng]}
            pathOptions={{ color: magToColor(m), fillColor: magToColor(m), fillOpacity: 0.7 }}
            radius={magToRadius(m)}
            stroke
            weight={1}
          >
            <Popup>
              <div className="text-sm">
                <div className="font-semibold">{f.properties?.place || 'Unknown location'}</div>
                <div>Magnitude: <span className="font-semibold">{m ?? 'N/A'}</span></div>
                {typeof depth === 'number' && <div>Depth: {depth} km</div>}
                <div>Time: {formatTime(f.properties?.time)}</div>
                {f.properties?.url && (
                  <div className="mt-2">
                    <a className="underline text-indigo-600" href={f.properties.url} target="_blank" rel="noreferrer">
                      View event on USGS
                    </a>
                  </div>
                )}
              </div>
            </Popup>
          </CircleMarker>
        )
      })}

      {loading && (
        <div className="absolute inset-0 grid place-items-center pointer-events-none">
          <div className="bg-white/90 rounded-xl px-4 py-2 text-sm shadow">Loading earthquakes…</div>
        </div>
      )}
    </MapContainer>
  )
}
