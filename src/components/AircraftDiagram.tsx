"use client";

import type { Aircraft, AircraftZone } from "@/lib/types";

export function AircraftDiagram({ aircraft, selectedId, onSelect }: { aircraft: Aircraft; selectedId: string; onSelect: (zone: AircraftZone) => void }) {
  return (
    <div className="card p-4">
      <h2 className="text-xl font-black text-academy-navy">{aircraft.name}</h2>
      <p className="mt-2 text-sm text-slate-600">{aircraft.summary}</p>
      <svg className="mt-4 h-auto w-full" viewBox="0 0 100 100" role="img" aria-label={`${aircraft.name} cabin diagram`}>
        <rect x="4" y="23" width="88" height="54" rx="27" fill="#f8fafc" stroke="#0f2a43" strokeWidth="1.5" />
        <path d="M92 40 L99 50 L92 60" fill="#f8fafc" stroke="#0f2a43" strokeWidth="1.5" />
        <path d="M4 38 L0 50 L4 62" fill="#f8fafc" stroke="#0f2a43" strokeWidth="1.5" />
        {aircraft.zones.map((zone) => (
          <button key={zone.id} type="button" onClick={() => onSelect(zone)} aria-label={zone.label}>
            <rect
              x={zone.x}
              y={zone.y}
              width={zone.width}
              height={zone.height}
              rx="2"
              fill={selectedId === zone.id ? "#9f1239" : "#fef3c7"}
              stroke="#b7791f"
              strokeWidth="0.8"
            />
            <text x={zone.x + zone.width / 2} y={zone.y + zone.height / 2} textAnchor="middle" dominantBaseline="middle" fontSize="2.4" fill={selectedId === zone.id ? "#fff" : "#162033"}>{zone.label}</text>
          </button>
        ))}
      </svg>
    </div>
  );
}
