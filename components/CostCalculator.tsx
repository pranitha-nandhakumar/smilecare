"use client";

import { Calculator, Sparkles, Stethoscope } from "lucide-react";
import { useMemo, useState } from "react";

type TreatmentOption = {
  id: string;
  name: string;
  price: number;
  duration: string;
};

const treatmentOptions: TreatmentOption[] = [
  { id: "cleaning", name: "Cleaning", price: 120, duration: "30 mins" },
  { id: "root-canal", name: "Root Canal", price: 450, duration: "60-90 mins" },
  { id: "braces", name: "Braces", price: 2200, duration: "12-24 months" },
  { id: "implants", name: "Implants", price: 3200, duration: "2-3 visits" },
  { id: "whitening", name: "Whitening", price: 180, duration: "45 mins" },
];

export default function CostCalculator() {
  const [selectedTreatments, setSelectedTreatments] = useState<string[]>([]);

  const total = useMemo(
    () => selectedTreatments.reduce((sum, id) => {
      const treatment = treatmentOptions.find((item) => item.id === id);
      return sum + (treatment?.price ?? 0);
    }, 0),
    [selectedTreatments],
  );

  const toggleTreatment = (id: string) => {
    setSelectedTreatments((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section className="px-6 py-20 md:py-24">
      <div className="mx-auto max-w-7xl rounded-[36px] border border-white/10 bg-[linear-gradient(135deg,rgba(12,12,12,0.98),rgba(24,24,24,0.95))] p-6 shadow-[0_25px_80px_rgba(0,0,0,0.35)] md:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-300">
              <Calculator size={16} />
              Treatment Cost Calculator
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-semibold text-white md:text-4xl">
                Build a transparent estimate for your care plan.
              </h2>
              <p className="max-w-2xl text-lg text-gray-300">
                Select the treatments you want and get a premium total estimate instantly before booking your consultation.
              </p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-black/20 p-5 backdrop-blur-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-300">Choose treatments</p>
              <div className="mt-4 grid gap-3">
                {treatmentOptions.map((treatment) => (
                  <button
                    key={treatment.id}
                    onClick={() => toggleTreatment(treatment.id)}
                    className={`flex items-center justify-between rounded-[20px] border px-4 py-4 text-left transition ${
                      selectedTreatments.includes(treatment.id)
                        ? "border-orange-400 bg-orange-500 text-white"
                        : "border-white/10 bg-white/5 text-gray-200 hover:border-orange-400/40 hover:text-orange-300"
                    }`}
                  >
                    <div>
                      <p className="font-semibold">{treatment.name}</p>
                      <p className={`text-sm ${selectedTreatments.includes(treatment.id) ? "text-orange-100" : "text-gray-400"}`}>
                        {treatment.duration}
                      </p>
                    </div>
                    <span className="text-sm font-semibold">${treatment.price}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-black/25 p-5 backdrop-blur-xl">
            <div className="flex h-full flex-col justify-between rounded-[24px] border border-orange-400/20 bg-orange-500/10 p-6">
              <div>
                <div className="flex items-center gap-2 text-orange-300">
                  <Sparkles size={18} />
                  <p className="text-sm font-semibold uppercase tracking-[0.25em]">Estimated Total</p>
                </div>
                <p className="mt-4 text-5xl font-semibold text-white">${total}</p>
                <p className="mt-3 text-gray-300">
                  {selectedTreatments.length > 0
                    ? "This estimate reflects your selected care plan and can be finalized during consultation."
                    : "Select one or more treatments to generate your care estimate."}
                </p>
              </div>

              <div className="mt-6 rounded-[22px] border border-white/10 bg-white/5 p-4 text-sm text-gray-200">
                <div className="flex items-center gap-2 text-orange-300">
                  <Stethoscope size={16} />
                  <span className="font-semibold">Care guidance</span>
                </div>
                <p className="mt-2">
                  Pricing may vary by complexity and specialist availability. Our team can personalize the final quote for you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
