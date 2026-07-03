"use client";

import { motion } from "framer-motion";
import { Bot, CalendarDays, Sparkles, Stethoscope } from "lucide-react";
import { useState } from "react";

const faqBank = {
  "Tooth Pain": {
    answer: "Tooth pain may point to sensitivity, decay, or infection. Avoid extreme temperatures and schedule a dental visit for a proper exam.",
    treatment: "Deep cleaning or restorative care",
    doctor: "Dr. Sarah Johnson",
  },
  "Bleeding Gums": {
    answer: "Bleeding gums often relate to gingivitis or plaque buildup. A gentle brushing routine and professional cleaning can help.",
    treatment: "Gum care and scaling",
    doctor: "Dr. Emily Brown",
  },
  Sensitivity: {
    answer: "Sensitivity is commonly linked to enamel wear or exposed roots. A specialist can recommend sealing or desensitizing treatment.",
    treatment: "Desensitizing treatment",
    doctor: "Dr. Michael Lee",
  },
  "Bad Breath": {
    answer: "Bad breath may stem from bacteria, dry mouth, or gum irritation. Good hydration and oral care often help significantly.",
    treatment: "Oral hygiene plan and cleaning",
    doctor: "Dr. Arjun Menon",
  },
};

export default function AssistantPage() {
  const [selected, setSelected] = useState<keyof typeof faqBank | "">("");
  const [typing, setTyping] = useState(false);

  const handleSelect = (topic: keyof typeof faqBank) => {
    setSelected(topic);
    setTyping(true);
    window.setTimeout(() => setTyping(false), 900);
  };

  const current = selected ? faqBank[selected] : null;

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(255,107,0,0.18),_transparent_35%),linear-gradient(135deg,_#060606_0%,_#101010_100%)] px-6 py-24 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} className="flex-1 rounded-[36px] border border-white/10 bg-black/25 p-8 backdrop-blur-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-300">
            <Bot size={16} />
            Virtual Dental Assistant
          </div>
          <h1 className="mt-6 text-4xl font-semibold md:text-5xl">A floating AI companion for your care journey.</h1>
          <p className="mt-4 text-lg text-gray-300">Ask about symptoms, get practical guidance, and discover the best next steps—without leaving the experience.</p>

          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {Object.keys(faqBank).map((item) => (
              <button key={item} onClick={() => handleSelect(item as keyof typeof faqBank)} className={`rounded-[20px] border px-4 py-4 text-left transition ${selected === item ? "border-orange-400 bg-orange-500 text-white" : "border-white/10 bg-white/5 text-gray-200 hover:border-orange-400/40 hover:text-orange-300"}`}>
                <div className="flex items-center gap-2">
                  <Stethoscope size={16} />
                  <span className="font-semibold">{item}</span>
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="flex-1 rounded-[36px] border border-white/10 bg-black/25 p-8 backdrop-blur-xl">
          <div className="rounded-[28px] border border-orange-400/20 bg-orange-500/10 p-5">
            <div className="flex items-center gap-2 text-orange-300">
              <Sparkles size={16} />
              <span className="text-sm font-semibold uppercase tracking-[0.25em]">Assistant reply</span>
            </div>

            {selected ? (
              <div className="mt-4 space-y-4">
                {typing ? (
                  <div className="flex items-center gap-2 text-gray-200">
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-orange-400" />
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-orange-400" style={{ animationDelay: "0.15s" }} />
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-orange-400" style={{ animationDelay: "0.3s" }} />
                    <span className="ml-2 text-sm text-gray-300">Typing a tailored response...</span>
                  </div>
                ) : current && (
                  <>
                    <p className="text-lg text-gray-100">{current.answer}</p>
                    <div className="grid gap-3 md:grid-cols-2">
                      <div className="rounded-[20px] border border-white/10 bg-white/5 p-3">
                        <p className="text-sm text-gray-400">Suggested treatment</p>
                        <p className="mt-1 font-semibold text-white">{current.treatment}</p>
                      </div>
                      <div className="rounded-[20px] border border-white/10 bg-white/5 p-3">
                        <p className="text-sm text-gray-400">Recommended doctor</p>
                        <p className="mt-1 font-semibold text-white">{current.doctor}</p>
                      </div>
                    </div>
                    <a href="/appointment" className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
                      <CalendarDays size={16} />
                      Book appointment
                    </a>
                  </>
                )}
              </div>
            ) : (
              <div className="mt-6 rounded-[22px] border border-dashed border-white/10 bg-white/5 p-6 text-center text-gray-400">
                <p className="text-lg font-medium text-gray-200">Select a topic</p>
                <p className="mt-2 text-sm">The assistant will tailor feedback and care suggestions instantly.</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}