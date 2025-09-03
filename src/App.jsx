import { useEffect, useMemo, useState } from 'react'
import EarthquakeMap from './components/EarthquakeMap.jsx'
import Controls from './components/Controls.jsx'

const FEEDS = {
  'All — Past Day': 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson',
  'All — Past Week': 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_week.geojson',
  'All — Past Month': 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson',
  'M4.5+ — Past Day': 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_day.geojson',
  'Significant — Past Week': 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/significant_week.geojson',
}

export default function App() {
  const [feedUrl, setFeedUrl] = useState(FEEDS['All — Past Day'])
  const [minMag, setMinMag] = useState(0)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(feedUrl)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const json = await res.json()
        if (!cancelled) setData(json)
      } catch (e) {
        if (!cancelled) setError(e.message || 'Failed to fetch data')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [feedUrl])

  const filtered = useMemo(() => {
    if (!data?.features) return []
    return data.features.filter(f => (f.properties?.mag ?? -Infinity) >= minMag)
  }, [data, minMag])

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-white">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl sm:text-2xl font-semibold">🌍 Earthquake Visualizer</h1>
          <a
            className="text-xs sm:text-sm underline text-slate-600 hover:text-slate-900"
            href="https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php"
            target="_blank" rel="noreferrer"
          >USGS GeoJSON Feeds</a>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-4 grid gap-4">
        <Controls
          feeds={FEEDS}
          feedUrl={feedUrl}
          setFeedUrl={setFeedUrl}
          minMag={minMag}
          setMinMag={setMinMag}
          loading={loading}
          count={filtered.length}
        />

        <section className="rounded-2xl overflow-hidden shadow bg-white h-[70vh]">
          {error ? (
            <div className="h-full grid place-items-center p-6 text-center">
              <div>
                <p className="text-red-600 font-medium">Error: {error}</p>
                <p className="text-slate-600 mt-2">Try a different feed or check your connection.</p>
              </div>
            </div>
          ) : (
            <EarthquakeMap features={filtered} loading={loading} />
          )}
        </section>

        <footer className="text-center text-xs text-slate-500 py-2">
          Data © USGS — Updated automatically per selected feed.
        </footer>
      </main>
    </div>
  )
}
