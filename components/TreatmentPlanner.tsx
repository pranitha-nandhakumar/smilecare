"use client";

import { BrainCircuit, Sparkles, Stethoscope } from "lucide-react";
import { useMemo, useState } from "react";

type SymptomSelection = {
  [key: string]: boolean;
};

const symptomOptions = [
  "Tooth sensitivity",
  "Persistent bad breath",
  "Swollen gums",
  "Jaw discomfort",
  "Bleeding while brushing",
  "Visible discoloration",
];

const plannerResults: Record<string, { disease: string; treatment: string; recovery: string; doctor: string; cost: string }> = {
  "Tooth sensitivity": {
    disease: "Early enamel wear",
    treatment: "Desensitizing treatment + fluoride seal",
    recovery: "3-7 days",
    doctor: "Dr. Maya Chen",
    cost: "$120 - $180",
  },
  "Persistent bad breath": {
    disease: "Gum inflammation and bacterial buildup",
    treatment: "Deep cleaning + antimicrobial rinse",
    recovery: "5-10 days",
    doctor: "Dr. Rahul Verma",
    cost: "$140 - $220",
  },
  "Swollen gums": {
    disease: "Mild gingivitis",
    treatment: "Scaling, root planing, and care plan",
    recovery: "7-14 days",
    doctor: "Dr. Aisha Khan",
    cost: "$180 - $260",
  },
  "Jaw discomfort": {
    disease: "Temporomandibular stress pattern",
    treatment: "Occlusal therapy and soft tissue relaxation plan",
    recovery: "10-14 days",
    doctor: "Dr. Leo Martins",
    cost: "$160 - $240",
  },
  "Bleeding while brushing": {
    disease: "Early gum irritation",
    treatment: "Gentle cleaning and gum care routine",
    recovery: "4-8 days",
    doctor: "Dr. Sofia Alvarez",
    cost: "$110 - $190",
  },
  "Visible discoloration": {
    disease: "Surface staining or mild discoloration",
    treatment: "Polishing and whitening consultation",
    recovery: "2-5 days",
    doctor: "Dr. Neha Rao",
    cost: "$130 - $200",
  },
};

export default function TreatmentPlanner() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<SymptomSelection>({});

  const activeSymptoms = useMemo(() => Object.keys(selectedSymptoms).filter((key) => selectedSymptoms[key]), [selectedSymptoms]);

  const result = useMemo(() => {
    if (activeSymptoms.length === 0) return null;

    const primary = activeSymptoms[0];
    return plannerResults[primary] ?? plannerResults["Tooth sensitivity"];
  }, [activeSymptoms]);

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) => ({ ...prev, [symptom]: !prev[symptom] }));
  };

  return (
    <section className="px-6 py-20 md:py-24">
      <div className="mx-auto max-w-7xl rounded-[36px] border border-white/10 bg-[linear-gradient(135deg,rgba(12,12,12,0.98),rgba(24,24,24,0.95))] p-6 shadow-[0_25px_80px_rgba(0,0,0,0.35)] md:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-300">
              <BrainCircuit size={16} />
              AI Treatment Planner
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-semibold text-white md:text-4xl">
                Pick your symptoms and let our planner map a smart next step.
              </h2>
              <p className="max-w-2xl text-lg text-gray-300">
                This guided experience turns everyday symptoms into a premium treatment preview with likely conditions, care directions, and a realistic estimate.
              </p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-black/20 p-5 backdrop-blur-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-300">Select symptoms</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {symptomOptions.map((symptom) => (
                  <button
                    key={symptom}
                    onClick={() => toggleSymptom(symptom)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                      selectedSymptoms[symptom]
                        ? "border-orange-400 bg-orange-500 text-white"
                        : "border-white/10 bg-white/5 text-gray-200 hover:border-orange-400/40 hover:text-orange-300"
                    }`}
                  >
                    {symptom}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-black/25 p-5 backdrop-blur-xl">
            {result ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-orange-300">
                  <Sparkles size={18} />
                  <p className="text-sm font-semibold uppercase tracking-[0.25em]">Personalized AI plan</p>
                </div>

                <div className="rounded-[22px] border border-orange-400/20 bg-orange-500/10 p-4">
                  <p className="text-sm text-gray-400">Possible Disease</p>
                  <p className="mt-1 text-xl font-semibold text-white">{result.disease}</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-gray-400">Recommended Treatment</p>
                    <p className="mt-1 text-lg font-semibold text-white">{result.treatment}</p>
                  </div>
                  <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-gray-400">Estimated Recovery</p>
                    <p className="mt-1 text-lg font-semibold text-white">{result.recovery}</p>
                  </div>
                  <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-gray-400">Recommended Doctor</p>
                    <p className="mt-1 text-lg font-semibold text-white">{result.doctor}</p>
                  </div>
                  <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-gray-400">Estimated Cost</p>
                    <p className="mt-1 text-lg font-semibold text-white">{result.cost}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-[22px] border border-dashed border-white/10 bg-white/5 p-6 text-center text-gray-400">
                <Stethoscope size={40} className="mb-3 text-orange-400" />
                <p className="text-lg font-medium text-gray-200">Select at least one symptom</p>
                <p className="mt-2 text-sm">A tailored treatment preview will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
