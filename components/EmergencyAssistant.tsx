"use client";

import { AlertTriangle, Sparkles, Stethoscope } from "lucide-react";
import { useMemo, useState } from "react";

type EmergencyResult = {
  level: string;
  recommendation: string;
  firstAid: string;
};

const questionOptions = [
  { id: "pain", label: "Pain Level", options: ["Mild", "Moderate", "Severe"] },
  { id: "bleeding", label: "Bleeding", options: ["No", "Light", "Heavy"] },
  { id: "swelling", label: "Swelling", options: ["None", "Mild", "Severe"] },
  { id: "broken", label: "Broken Tooth", options: ["No", "Slight chip", "Broken"] },
];

const emergencyMap = {
  severe: {
    level: "Critical Emergency",
    recommendation: "Book urgent care immediately and contact our emergency line.",
    firstAid: "Rinse gently with warm water, apply a cold compress, and avoid chewing on the affected side.",
  },
  moderate: {
    level: "Urgent Attention",
    recommendation: "Schedule a same-day dental consultation with our emergency team.",
    firstAid: "Keep the area clean, avoid hot or spicy foods, and use a soft diet until seen.",
  },
  mild: {
    level: "Monitor and Schedule",
    recommendation: "Book a priority appointment within the next 24 hours.",
    firstAid: "Use a gentle saltwater rinse and avoid further irritation.",
  },
};

export default function EmergencyAssistant() {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const result = useMemo(() => {
    const pain = answers.pain;
    const bleeding = answers.bleeding;
    const swelling = answers.swelling;
    const broken = answers.broken;

    if (pain === "Severe" || bleeding === "Heavy" || swelling === "Severe" || broken === "Broken") {
      return emergencyMap.severe;
    }

    if (pain === "Moderate" || bleeding === "Light" || swelling === "Mild" || broken === "Slight chip") {
      return emergencyMap.moderate;
    }

    return emergencyMap.mild;
  }, [answers]);

  const handleSelect = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <section className="px-6 py-20 md:py-24">
      <div className="mx-auto max-w-7xl rounded-[36px] border border-white/10 bg-[linear-gradient(135deg,rgba(12,12,12,0.98),rgba(24,24,24,0.95))] p-6 shadow-[0_25px_80px_rgba(0,0,0,0.35)] md:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-300">
              <AlertTriangle size={16} />
              Emergency Dental Assistant
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-semibold text-white md:text-4xl">
                Quick triage for urgent dental situations.
              </h2>
              <p className="max-w-2xl text-lg text-gray-300">
                Answer a few questions to get an immediate direction for care, first aid, and the best next step.
              </p>
            </div>

            <div className="space-y-4 rounded-[28px] border border-white/10 bg-black/20 p-5 backdrop-blur-xl">
              {questionOptions.map((question) => (
                <div key={question.id}>
                  <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-300">{question.label}</p>
                  <div className="flex flex-wrap gap-2">
                    {question.options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleSelect(question.id, option)}
                        className={`rounded-full border px-3 py-2 text-sm transition ${
                          answers[question.id] === option
                            ? "border-orange-400 bg-orange-500 text-white"
                            : "border-white/10 bg-white/5 text-gray-200 hover:border-orange-400/40 hover:text-orange-300"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-black/25 p-5 backdrop-blur-xl">
            <div className="flex h-full flex-col justify-between rounded-[24px] border border-orange-400/20 bg-orange-500/10 p-6">
              <div>
                <div className="flex items-center gap-2 text-orange-300">
                  <Sparkles size={18} />
                  <p className="text-sm font-semibold uppercase tracking-[0.25em]">Assessment</p>
                </div>

                {Object.keys(answers).length === questionOptions.length ? (
                  <div className="mt-4 space-y-4">
                    <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                      <p className="text-sm text-gray-400">Emergency Level</p>
                      <p className="mt-1 text-2xl font-semibold text-white">{result.level}</p>
                    </div>
                    <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                      <p className="text-sm text-gray-400">Doctor Recommendation</p>
                      <p className="mt-1 text-lg font-semibold text-white">{result.recommendation}</p>
                    </div>
                    <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                      <p className="text-sm text-gray-400">Immediate First Aid</p>
                      <p className="mt-1 text-lg font-semibold text-white">{result.firstAid}</p>
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 rounded-[22px] border border-dashed border-white/10 bg-white/5 p-6 text-center text-gray-400">
                    <Stethoscope size={40} className="mb-3 text-orange-400" />
                    <p className="text-lg font-medium text-gray-200">Answer all questions</p>
                    <p className="mt-2 text-sm">Your emergency guidance will appear here instantly.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
