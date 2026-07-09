"use client";

import { DayInLifeStep } from "@/components/DayInLifeStep";
import { dayInTheLifeSteps } from "@/data/dayInTheLife";
import { useProgress } from "@/hooks/useProgress";

export default function DayInTheLifePage() {
  const { completeDayStep, progress } = useProgress();
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Day in the Life</h1>
        <p className="mt-2 text-slate-700">Simulate a cabin crew working day from grooming to debrief.</p>
        <p className="mt-2 text-sm font-bold text-academy-red">{Object.keys(progress.dayInLife).length} of {dayInTheLifeSteps.length} steps completed</p>
      </section>
      <div className="space-y-4">{dayInTheLifeSteps.map((step) => <DayInLifeStep key={step.id} step={step} onComplete={() => completeDayStep(step.id)} />)}</div>
    </div>
  );
}
