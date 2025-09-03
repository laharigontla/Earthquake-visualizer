# 🌍 Earthquake Visualizer

Interactive map of recent earthquakes powered by the USGS GeoJSON feeds, built with React + Vite, react‑leaflet, and Tailwind CSS.

## ✨ Features
- Leaflet map with circle markers sized & colored by magnitude
- Popups: place, magnitude, time, depth, USGS link
- Feed selector (Past Day/Week/Month/Significant/M4.5+)
- Min magnitude filter
- Responsive UI with Tailwind, loading & error states

## 🚀 Getting Started
```bash
npm i
npm run dev
```

## 🏗️ Production Build
```bash
npm run build
```
Deploy the `dist/` folder on Vercel/Netlify.

## 🔗 Data Source
USGS Earthquake Feeds: https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php
