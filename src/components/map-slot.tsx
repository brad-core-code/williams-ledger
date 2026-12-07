import { useEffect, useState, type ComponentType } from "react";
import { useI18n } from "@/i18n/provider";
import type { MapPoint } from "@/components/town-map";

export type TownMapProps = {
  points: MapPoint[];
  selected?: string;
  onSelect?: (id: string) => void;
  user?: { lat: number; lng: number } | null;
  userTick?: number;
  userLabel: string;
  readLabel: string;
  directionsLabel?: string;
  onDirections?: (id: string) => void;
  route?: [number, number][] | null;
  scrollWheel: boolean;
};

export function MapSlot(props: TownMapProps) {
  const { t } = useI18n();
  const [Comp, setComp] = useState<ComponentType<TownMapProps> | null>(null);

  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    void import("@/components/town-map")
      .then((mod) => {
        if (alive) setComp(() => mod.TownMap);
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  if (failed) {
    return (
      <div className="flex h-full min-h-64 items-center justify-center bg-map px-4 text-center text-sm text-muted">
        {t("mapFailed")}
      </div>
    );
  }

  if (!Comp) {
    return (
      <div className="flex h-full min-h-64 items-center justify-center bg-map text-sm text-muted">{t("mapLoading")}</div>
    );
  }
  return <Comp {...props} />;
}
