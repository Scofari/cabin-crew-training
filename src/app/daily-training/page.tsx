"use client";

import { useMemo, useState } from "react";
import { Flashcard } from "@/components/Flashcard";
import { QuizCard } from "@/components/QuizCard";
import { ListeningQuiz } from "@/components/ListeningQuiz";
import { ScenarioTrainer } from "@/components/ScenarioTrainer";
import { advancedVocabularyV2 } from "@/data/advancedVocabularyExpanded";
import { listeningTasks } from "@/data/listening";
import { scenarios } from "@/data/scenarios";
import { useProgress } from "@/hooks/useProgress";

const plans = {
  15: { flashcards: 10, listening: 1, speaking: 1, quiz: 1, scenarios: 0, video: 0, mockTest: false },
  30: { flashcards: 20, listening: 2, speaking: 1, quiz: 1, scenarios: 1, video: 0, mockTest: false },
  60: { flashcards: 40, listening: 3, speaking: 1, quiz: 1, scenarios: 2, video: 1, mockTest: true }
} as const;

export default function DailyTrainingPage() {
  const [minutes, setMinutes] = useState<15 | 30 | 60>(15);
  const { recordStudySession, saveQuizScore, saveListeningScore, saveScenarioAnswer, recordSpeakingSession } = useProgress();
  const plan = plans[minutes];
  const flashcards = useMemo(() => advancedVocabularyV2.slice(0, plan.flashcards), [plan.flashcards]);
  const listening = useMemo(() => listeningTasks.slice(0, plan.listening), [plan.listening]);
  const selectedScenarios = useMemo(() => scenarios.slice(0, plan.scenarios), [plan.scenarios]);
  const speakingPrompt = minutes === 15 ? "Tell me about yourself." : minutes === 30 ? "Explain a safety rule politely." : "Handle an angry passenger professionally.";

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Daily Training Mode</h1>
        <p className="mt-2 text-slate-700">Choose a session length and the app will build a focused practice block.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {[15, 30, 60].map((item) => (
            <button key={item} className={`focus-ring rounded-md px-4 py-3 font-black ${minutes === item ? "bg-academy-red text-white" : "border border-slate-300"}`} onClick={() => setMinutes(item as 15 | 30 | 60)}>
              {item} min
            </button>
          ))}
        </div>
      </section>
      <section className="card p-5">
        <h2 className="text-2xl font-black text-academy-navy">Session plan</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-lg bg-slate-50 p-4"><p className="text-xs font-black uppercase text-academy-red">Flashcards</p><p className="mt-2 text-2xl font-black">{plan.flashcards}</p></div>
          <div className="rounded-lg bg-slate-50 p-4"><p className="text-xs font-black uppercase text-academy-red">Listening tasks</p><p className="mt-2 text-2xl font-black">{plan.listening}</p></div>
          <div className="rounded-lg bg-slate-50 p-4"><p className="text-xs font-black uppercase text-academy-red">Scenarios</p><p className="mt-2 text-2xl font-black">{plan.scenarios}</p></div>
          <div className="rounded-lg bg-slate-50 p-4"><p className="text-xs font-black uppercase text-academy-red">Mock test</p><p className="mt-2 text-2xl font-black">{plan.mockTest ? "Yes" : "No"}</p></div>
        </div>
      </section>
      <section className="grid gap-4 lg:grid-cols-2">
        {flashcards.map((card) => (
          <Flashcard
            key={card.id}
            card={{ id: card.id, term: card.term, definition: card.definition, exampleSentence: card.exampleSentence, category: card.category, difficulty: card.difficulty }}
            onReview={() => undefined}
          />
        ))}
      </section>
      <section className="grid gap-4 lg:grid-cols-2">
        {listening.map((task) => (
          <ListeningQuiz key={task.id} task={task} onScore={(score) => saveListeningScore(task.id, score)} />
        ))}
      </section>
      {selectedScenarios.map((scenario) => (
        <ScenarioTrainer key={scenario.id} scenario={scenario} onSave={(answer, score) => saveScenarioAnswer(scenario.id, answer, score)} />
      ))}
      <QuizCard
        question={{
          id: `daily-quiz-${minutes}`,
          type: "multiple-choice",
          category: "Daily Training",
          prompt: "Which flow matches the V3 learning model?",
          options: [
            { id: "a", text: "Watch → Learn → Practice → Speak → Test → Review" },
            { id: "b", text: "Read → Forget → Stop" },
            { id: "c", text: "Listen once → Done forever" }
          ],
          answer: "a",
          explanation: "The new learning flow is designed for repeated exposure and active production, not passive reading only.",
          hints: ["Think of the learning journey.", "The flow starts with watching and ends with review.", "Active practice is central."]
        }}
        onScore={(score) => saveQuizScore(`daily-quiz-${minutes}`, score)}
      />
      <section className="card p-5">
        <h2 className="text-2xl font-black text-academy-navy">Speaking task</h2>
        <p className="mt-2 text-slate-700">{speakingPrompt}</p>
        <button className="focus-ring mt-4 rounded-md bg-academy-red px-5 py-4 font-black text-white" onClick={() => recordSpeakingSession()}>
          Record speaking practice
        </button>
      </section>
      <button className="focus-ring rounded-md bg-academy-red px-5 py-4 font-black text-white" onClick={() => recordStudySession(minutes)}>
        Complete {minutes}-minute session
      </button>
    </div>
  );
}
