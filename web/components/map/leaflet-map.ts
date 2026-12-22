import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { MapOptions, MapPoint } from './types';

const PIN =
  'display:grid;place-items:center;width:28px;height:28px;border-radius:9999px;background:rgb(var(--ink));' +
  'color:rgb(var(--paper));font:600 13px/1 system-ui,sans-serif;border:2px solid rgb(var(--paper));' +
  'box-shadow:0 1px 4px rgb(0 0 0 / 0.35)';

const pin = (badge: string | undefined): L.DivIcon => {
  const element = document.createElement('span');
  element.style.cssText = PIN;
  element.textContent = badge ?? '';
  return L.divIcon({ html: element, className: '', iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -14] });
};

/** Built with DOM nodes, never an HTML string, so a place name can never inject markup. */
const popup = (point: MapPoint, linkLabel: string): HTMLElement => {
  const box = document.createElement('div');
  const name = document.createElement('strong');
  name.textContent = point.label;
  box.append(name);
  if (point.href) {
    const link = document.createElement('a');
    link.href = point.href;
    link.textContent = linkLabel;
    link.style.cssText = 'display:block;margin-top:4px';
    box.append(link);
  }
  return box;
};

/** Draws the map into `container` and returns the function that removes it. */
export const mountMap = (container: HTMLElement, options: MapOptions): (() => void) => {
  const map = L.map(container, { scrollWheelZoom: false });
  L.tileLayer(options.tiles.url, { attribution: options.tiles.attribution, maxZoom: 18 }).addTo(map);
  const positions = options.points.map((point): L.LatLngTuple => [point.latitude, point.longitude]);
  options.points.forEach((point, index) => {
    const position = positions[index];
    if (!position) return;
    L.marker(position, { icon: pin(point.badge), title: point.label, alt: point.label })
      .bindPopup(popup(point, options.linkLabel))
      .addTo(map);
  });
  if (options.line && positions.length > 1) {
    L.polyline(positions, { color: 'rgb(15 118 122)', weight: 3, opacity: 0.8, dashArray: '6 6' }).addTo(map);
  }
  map.fitBounds(L.latLngBounds(positions), { padding: [32, 32], maxZoom: 15 });
  return () => map.remove();
};
