# Maps

## What exists

- `PlaceMap` (`web/components/map/place-map.tsx`): a server component that takes places and renders a map plus the same
  places as a plain list. With `route` the pins are joined in order by a line.
- `LazyMap`: the only client part. It fetches Leaflet when the map scrolls near the screen, so the library is never in a
  page's first load. First-load JavaScript of a page with a map is 107 kB.
- `Itinerary` (`web/components/tour/itinerary.tsx`): the tour day hour by hour, with each visited place numbered the
  same way as its pin on the route map under it.
- Pages: `/map` (every place), `/map/<theme>` (pyramids, Islamic Cairo, Coptic Cairo, museums), the route map on each
  tour page, and "where it is" plus "nearby places" on each attraction page.

A new themed map is one entry in `mapThemes` and a `themeIds` value on the places it shows. No page changes.

## Before launch

1. **Tile provider.** The default is OpenStreetMap's own tile server, which its usage policy reserves for light use.
   Choose a provider with a plan (MapTiler, Stadia, Thunderforest or self-hosted) and set `NEXT_PUBLIC_MAP_TILES_URL`
   and `NEXT_PUBLIC_MAP_ATTRIBUTION`. Nothing else changes.
2. **Coordinates.** The seed coordinates were entered by hand and checked by eye on the rendered map. Check each one
   against OpenStreetMap before launch; entrances matter more than centres for a visitor.
3. **Tour times.** The schedules in the seed are a draft. The operating partner confirms them.

## Not built yet

Driving time between stops, a "pickup zone" map of hotels, and a map inside multi-day packages.
