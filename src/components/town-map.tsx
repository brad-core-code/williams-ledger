import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { divIcon, latLngBounds } from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export type MapPoint = {
  id: string;
  kind: "story" | "place";
  lat: number;
  lng: number;
  title: string;
  detail: string;
  kicker?: string;
  slug?: string;
};

const storyIcon = divIcon({
  className: "pin pin-story",
  iconSize: [16, 16],
  iconAnchor: [8, 8],
  popupAnchor: [0, -10],
});
const storyActive = divIcon({
  className: "pin pin-story pin-active",
  iconSize: [18, 18],
  iconAnchor: [9, 9],
  popupAnchor: [0, -12],
});
const placeIcon = divIcon({
  className: "pin pin-place",
  iconSize: [12, 12],
  iconAnchor: [6, 6],
  popupAnchor: [0, -8],
});
const placeActive = divIcon({
  className: "pin pin-place pin-active",
  iconSize: [14, 14],
  iconAnchor: [7, 7],
  popupAnchor: [0, -10],
});
const userIcon = divIcon({
  className: "pin pin-user",
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

function Fit({
  points,
  focus,
  zoom,
  tick,
}: {
  points: [number, number][];
  focus?: [number, number] | null;
  zoom?: number;
  tick?: number;
}) {
  const map = useMap();
  const signature = `${tick ?? 0}:${zoom ?? "auto"}:${focus?.[0] ?? "x"}:${focus?.[1] ?? "x"}:${points.map((point) => point.join(",")).join(";")}`;
  useEffect(() => {
    map.invalidateSize();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (focus) {
      map.flyTo(focus, zoom ?? Math.max(map.getZoom(), 14), { duration: reduce ? 0 : 0.6 });
      return;
    }
    if (points.length === 0) return;
    map.fitBounds(latLngBounds(points), { padding: [28, 28] });
    const timer = window.setTimeout(() => map.invalidateSize(), 200);
    return () => window.clearTimeout(timer);
  }, [map, signature]);
  return null;
}

export function TownMap({
  points,
  selected,
  onSelect,
  user,
  userTick,
  userLabel,
  readLabel,
  scrollWheel,
}: {
  points: MapPoint[];
  selected?: string;
  onSelect?: (id: string) => void;
  user?: { lat: number; lng: number } | null;
  userTick?: number;
  userLabel: string;
  readLabel: string;
  scrollWheel: boolean;
}) {
  const pin = points.find((point) => point.id === selected);
  const focus = pin ? ([pin.lat, pin.lng] as [number, number]) : user ? ([user.lat, user.lng] as [number, number]) : null;
  return (
    <MapContainer
      center={[35.2495, -112.19]}
      zoom={13}
      scrollWheelZoom={scrollWheel}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Fit
        points={points.map((point) => [point.lat, point.lng])}
        focus={focus}
        zoom={pin ? undefined : user ? 16 : undefined}
        tick={userTick}
      />
      {points.map((point) => (
        <Marker
          key={point.id}
          position={[point.lat, point.lng]}
          icon={
            point.kind === "story"
              ? point.id === selected
                ? storyActive
                : storyIcon
              : point.id === selected
                ? placeActive
                : placeIcon
          }
          eventHandlers={{ click: () => onSelect?.(point.id) }}
        >
          <Popup>
            {point.kicker ? <p className="text-xs font-semibold uppercase tracking-wide text-canyon">{point.kicker}</p> : null}
            <p className="font-serif text-lg leading-tight text-ink">{point.title}</p>
            <p className="mt-1 text-sm text-muted">{point.detail}</p>
            {point.slug ? (
              <Link to="/story/$slug" params={{ slug: point.slug }} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-canyon">
                {readLabel}
              </Link>
            ) : null}
          </Popup>
        </Marker>
      ))}
      {user ? (
        <Marker position={[user.lat, user.lng]} icon={userIcon}>
          <Popup>
            <p className="font-serif text-lg text-ink">{userLabel}</p>
          </Popup>
        </Marker>
      ) : null}
    </MapContainer>
  );
}
