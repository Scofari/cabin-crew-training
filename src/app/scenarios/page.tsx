"use client";

import { ScenarioTrainer } from "@/components/ScenarioTrainer";
import { scenarios } from "@/data/scenarios";
import { useProgress } from "@/hooks/useProgress";

export default function ScenariosPage() {
  const { saveScenarioAnswer } = useProgress();
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Scenario Trainer</h1>
        <p className="mt-2 text-slate-700">15 MVP scenarios for safety, service, medical, security, and communication judgment.</p>
      </section>
      <div className="grid gap-4 lg:grid-cols-2">{scenarios.map((scenario) => <ScenarioTrainer key={scenario.id} scenario={scenario} onSave={(answer, score) => saveScenarioAnswer(scenario.id, answer, score)} />)}</div>
    </div>
  );
}
