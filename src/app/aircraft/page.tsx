"use client";

import { useState } from "react";
import { AircraftDiagram } from "@/components/AircraftDiagram";
import { AircraftZonePanel } from "@/components/AircraftZonePanel";
import { aircraft } from "@/data/aircraft";

export default function AircraftPage() {
  const [aircraftId, setAircraftId] = useState(aircraft[0].id);
  const current = aircraft.find((item) => item.id === aircraftId) ?? aircraft[0];
  const [zoneId, setZoneId] = useState(current.zones[0].id);
  const zone = current.zones.find((item) => item.id === zoneId) ?? current.zones[0];
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Aircraft Familiarization</h1>
        <p className="mt-2 text-slate-700">Study simple project-owned diagrams for Airbus A380 and Boeing 777 cabin zones.</p>
      </section>
      <div className="flex flex-wrap gap-2">{aircraft.map((item) => <button key={item.id} className={`focus-ring rounded-md px-4 py-3 font-black ${item.id === aircraftId ? "bg-academy-red text-white" : "border border-slate-300 bg-white"}`} onClick={() => { setAircraftId(item.id); setZoneId(item.zones[0].id); }}>{item.name}</button>)}</div>
      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <AircraftDiagram aircraft={current} selectedId={zone.id} onSelect={(selected) => setZoneId(selected.id)} />
        <AircraftZonePanel zone={zone} />
      </div>
    </div>
  );
}
