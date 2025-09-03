export default function Controls({ feeds, feedUrl, setFeedUrl, minMag, setMinMag, loading, count }) {
  return (
    <div className="bg-white rounded-2xl shadow p-4 flex flex-col sm:flex-row gap-3 sm:items-end sm:justify-between">
      <div className="grid sm:grid-cols-2 gap-3 w-full">
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">USGS Feed</label>
          <select
            value={feedUrl}
            onChange={(e) => setFeedUrl(e.target.value)}
            className="border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {Object.entries(feeds).map(([label, url]) => (
              <option key={label} value={url}>{label}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Min Magnitude: <span className="font-semibold">{minMag}</span></label>
          <input
            type="range"
            min="0" max="8" step="0.1"
            value={minMag}
            onChange={(e) => setMinMag(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="text-xs text-slate-600 mt-1">Drag to filter smaller quakes.</div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {loading ? (
          <span className="text-sm text-slate-600">Loading…</span>
        ) : (
          <span className="text-sm text-slate-600">Showing <span className="font-semibold">{count}</span> events</span>
        )}
      </div>
    </div>
  )
}
