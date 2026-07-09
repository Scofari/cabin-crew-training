"use client";

import Link from "next/link";
import { Badge } from "@/components/Badge";
import { ProgressBar } from "@/components/ProgressBar";
import { ReadinessScore } from "@/components/ReadinessScore";
import { StudyMission } from "@/components/StudyMission";
import { c1Readiness, daysUntilDubaiTraining, dueTodayCount } from "@/lib/progress";
import { useProgress } from "@/hooks/useProgress";

export default function DashboardPage() {
  const { scores, weakAreas, progress } = useProgress();
  const badges = [
    ["Safety Starter", scores.safety > 10],
    ["Equipment Expert", scores.vocabulary > 35],
    ["Medical Responder", scores.firstAid > 40],
    ["Service Star", scores.service > 40],
    ["Interview Ready", scores.interview > 60],
    ["Ready for Dubai", scores.overall >= 85]
  ] as const;

  const quickLinks = [
    ["/daily-vocabulary", "Daily Vocabulary"],
    ["/video-learning", "Video Learning"],
    ["/speaking-lab", "Speaking Lab"],
    ["/shadowing", "Shadowing"],
    ["/announcement-trainer", "Announcement Trainer"],
    ["/daily-training", "Daily Training"],
    ["/coach", "Coach"],
    ["/c1-preparation", "C1 Preparation"],
    ["/resources", "Resource Center"]
  ] as const;

  return (
    <div className="space-y-6">
      <section className="rounded-lg bg-academy-navy p-6 text-white shadow-soft">
        <p className="text-sm font-black uppercase text-amber-200">Emirates-style preparation · independent study</p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">Cabin Crew Academy</h1>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-slate-100">
          Build advanced aviation English, medical terminology, cabin systems vocabulary, listening confidence, and interview answers before Dubai training.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          <div className="rounded-lg bg-white/10 p-4">
            <strong className="block text-3xl">{daysUntilDubaiTraining()}</strong>
            <span>days until October 21</span>
          </div>
          <div className="rounded-lg bg-white/10 p-4">
            <strong className="block text-3xl">{scores.overall}%</strong>
            <span>Dubai readiness</span>
          </div>
          <div className="rounded-lg bg-white/10 p-4">
            <strong className="block text-3xl">{c1Readiness(progress)}%</strong>
            <span>C1 readiness</span>
          </div>
          <div className="rounded-lg bg-white/10 p-4">
            <strong className="block text-3xl">{dueTodayCount(progress)}</strong>
            <span>flashcards due today</span>
          </div>
        </div>
      </section>
      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <div className="space-y-6">
          <StudyMission />
          <section className="card p-5">
            <h2 className="text-2xl font-black text-academy-navy">Weekly learning plan</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {["Mon: Safety vocabulary", "Tue: First aid English", "Wed: Service phrases", "Thu: Listening", "Fri: Scenarios", "Sat: Interview", "Sun: Final review"].map((item) => (
                <div key={item} className="rounded-md bg-slate-50 p-3 font-semibold">
                  {item}
                </div>
              ))}
            </div>
          </section>
          <section className="card p-5">
            <h2 className="text-2xl font-black text-academy-navy">Recommended next lesson</h2>
            <p className="mt-2 text-slate-700">Start with aircraft zones, then move into equipment and passenger service phrases.</p>
            <Link href="/learn/safety-security/basic-terminology" className="focus-ring mt-4 inline-block rounded-md bg-academy-red px-4 py-3 font-black text-white">
              Continue learning
            </Link>
          </section>
          <section className="card p-5">
            <h2 className="text-2xl font-black text-academy-navy">V2 quick access</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {quickLinks.map(([href, label]) => (
                <Link key={href} href={href} className="focus-ring rounded-md border border-slate-200 bg-white px-4 py-3 font-bold hover:bg-rose-50">
                  {label}
                </Link>
              ))}
            </div>
          </section>
        </div>
        <div className="space-y-6">
          <ReadinessScore scores={scores} />
          <section className="card p-5">
            <h2 className="text-xl font-black text-academy-navy">Weak areas to review</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {(weakAreas.length ? weakAreas : ["Keep studying to reveal weak areas"]).map((area) => (
                <span key={area} className="rounded-md bg-rose-50 px-3 py-2 text-sm font-bold text-academy-red">
                  {area}
                </span>
              ))}
            </div>
          </section>
          <section className="card p-5">
            <h2 className="text-xl font-black text-academy-navy">Badges</h2>
            <div className="mt-3 flex flex-wrap gap-2">{badges.map(([label, active]) => <Badge key={label} label={label} active={active} />)}</div>
          </section>
          <ProgressBar label="Overall progress" value={scores.overall} />
        </div>
      </div>
    </div>
  );
}
