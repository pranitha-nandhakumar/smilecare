"use client";

import { CheckCircle2, Sparkles } from "lucide-react";

const timelineSteps = [
  { title: "Appointment Confirmed", description: "Your consultation is locked in and our care team has received your booking." },
  { title: "Doctor Assigned", description: "A specialist matching your treatment needs is prepared for your visit." },
  { title: "Treatment Started", description: "Your care plan begins with a smooth and guided in-clinic experience." },
  { title: "Recovery", description: "You receive tailored aftercare instructions and comfort support." },
  { title: "Completed", description: "Your treatment journey is reviewed and your next check-in is scheduled." },
];

export default function DentalTimeline() {
  return (
    <section className="px-6 py-20 md:py-24">
      <div className="mx-auto max-w-7xl rounded-[36px] border border-white/10 bg-[linear-gradient(135deg,rgba(12,12,12,0.98),rgba(24,24,24,0.95))] p-6 shadow-[0_25px_80px_rgba(0,0,0,0.35)] md:p-10">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-300">
            <Sparkles size={16} />
            Dental Timeline
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Your care journey, rendered beautifully from booking to recovery.
            </h2>
            <p className="max-w-2xl text-lg text-gray-300">
              This experience gives patients a transparent, premium overview of what happens after an appointment is booked.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {timelineSteps.map((step, index) => (
              <div key={step.title} className="rounded-[24px] border border-white/10 bg-black/20 p-5 backdrop-blur-xl">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-orange-400/30 bg-orange-500/10 text-orange-300">
                  {index + 1}
                </div>
                <div className="flex items-center gap-2 text-white">
                  <CheckCircle2 size={18} className="text-orange-400" />
                  <h3 className="font-semibold">{step.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
