import { ProgressBar } from "./ProgressBar";

export function ReadinessScore({ scores }: { scores: Record<string, number> }) {
  const rows = [
    ["Vocabulary", scores.vocabulary],
    ["Safety", scores.safety],
    ["First Aid", scores.firstAid],
    ["Service", scores.service],
    ["Listening", scores.listening],
    ["Interview", scores.interview],
    ["Final Exam", scores.finalExam]
  ] as const;
  return (
    <section className="card p-5">
      <p className="text-xs font-black uppercase text-academy-red">Ready for Dubai</p>
      <h2 className="mt-2 text-4xl font-black text-academy-navy">{scores.overall}%</h2>
      <div className="mt-5 space-y-4">
        {rows.map(([label, value]) => <ProgressBar key={label} label={label} value={value} />)}
      </div>
    </section>
  );
}
