"use client";

import { Html } from "@react-three/drei";
import type { Locale } from "@/types";
import { getText } from "@/lib/utils";
import { VILLA_HOTSPOTS, type VillaHotspot, type VillaStageId } from "./config";

interface HotspotMarkersProps {
  locale: Locale;
  activeStageId: VillaStageId;
  selectedId: string | null;
  exploreMode: boolean;
  onSelect: (hotspot: VillaHotspot) => void;
}

/**
 * Subtle pulsing brass/glass dots marking key furniture & material highlights.
 * Only renders dots belonging to the active room so the viewport stays serene & uncluttered.
 */
export function HotspotMarkers({
  locale,
  activeStageId,
  selectedId,
  exploreMode,
  onSelect,
}: HotspotMarkersProps) {
  if (exploreMode) return null;

  const visible = VILLA_HOTSPOTS.filter((h) => h.stageId === activeStageId);

  return (
    <group name="rv-hotspot-markers">
      {visible.map((spot) => {
        const isSelected = spot.id === selectedId;
        const label = getText(spot.name, locale);
        return (
          <Html
            key={spot.id}
            position={[spot.position[0], spot.position[1], spot.position[2]]}
            center
            zIndexRange={[15, 0]}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(spot);
              }}
              aria-label={label}
              aria-pressed={isSelected}
              className="group relative flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#91b900] cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[#e3c486]/40 animate-ping"
                style={{ animationDuration: "2.8s" }}
              />
              <span
                className={`relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-white shadow-md transition-transform duration-200 group-hover:scale-125 ${
                  isSelected ? "bg-[#91b900] scale-125" : "bg-[#123454]/85"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#f4d998]" />
              </span>
              <span className="pointer-events-none absolute top-full mt-2 hidden whitespace-nowrap rounded-full border border-white/25 bg-[#0c2339]/85 px-2.5 py-1 text-[0.68rem] font-medium text-white shadow-md backdrop-blur-md group-hover:block">
                {label}
              </span>
            </button>
          </Html>
        );
      })}
    </group>
  );
}
