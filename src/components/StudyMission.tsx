import Link from "next/link";

const mission = [
  ["10 flashcards", "/flashcards"],
  ["1 lesson", "/learn"],
  ["1 listening exercise", "/listening"],
  ["1 scenario", "/scenarios"],
  ["1 interview answer", "/interview"]
];

export function StudyMission() {
  return (
    <section className="card p-5">
      <p className="text-xs font-black uppercase text-academy-red">Today&apos;s mission</p>
      <h2 className="mt-2 text-2xl font-black text-academy-navy">A focused daily study session</h2>
      <div className="mt-4 grid gap-2">
        {mission.map(([label, href]) => (
          <Link key={label} href={href} className="focus-ring rounded-md border border-slate-200 bg-white px-4 py-3 font-bold hover:bg-rose-50">
            {label}
          </Link>
        ))}
      </div>
    </section>
  );
}
