import { Sparkles, ShieldCheck, BrainCircuit, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const statCards = [
  { value: "5000+", label: "Happy Patients" },
  { value: "20+", label: "Specialists" },
  { value: "98%", label: "Satisfaction" },
  { value: "24/7", label: "Support" },
];

const floatingIcons = [
  { icon: "🦷", label: "Precision Care" },
  { icon: "✨", label: "AI Diagnostics" },
  { icon: "🧠", label: "Smart Planning" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,107,0,0.2),_transparent_35%),linear-gradient(135deg,_#060606_0%,_#111111_100%)] px-6 pb-20 pt-32 text-white">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.03)_50%,transparent_100%)]" />
      <div className="max-w-7xl mx-auto grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-300 backdrop-blur-sm">
            <Sparkles size={16} />
            AI-powered dental care platform
          </div>

          <h1 className="mt-6 text-5xl font-semibold leading-tight md:text-7xl">
            Modern Care for a <span className="text-orange-400">Perfect Smile</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            Experience premium dental care with futuristic diagnostics, personalized treatment planning, and a beautifully calm digital experience for every patient.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/appointment"
              className="group inline-flex items-center gap-2 rounded-full bg-orange-500 px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Book Appointment
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>

            <Link
              href="/predictor"
              className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-white/5 px-7 py-4 font-semibold text-orange-300 backdrop-blur-sm transition hover:bg-orange-400/10"
            >
              <BrainCircuit size={18} />
              AI Smile Check
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statCards.map((stat) => (
              <div key={stat.label} className="rounded-[24px] border border-white/10 bg-white/8 px-4 py-5 shadow-[0_12px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl">
                <h3 className="text-3xl font-semibold text-orange-400">{stat.value}</h3>
                <p className="mt-1 text-sm text-gray-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative pt-8">
          <div className="relative h-[560px] overflow-hidden rounded-[40px] border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.4)]">
            <Image
              src="/dental-hero.png"
              alt="Smiling child receiving advanced dental care"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

            {/* Kid-friendly care badge - inside image area but positioned clearly */}
            <div className="absolute top-4 left-4 z-10 rounded-2xl border border-orange-400/30 bg-orange-500/90 px-4 py-3 text-sm font-semibold shadow-2xl shadow-orange-500/20 w-fit">
              ✨ Kid-friendly care
            </div>

            {/* Smart smile tools badge - inside image area but positioned clearly */}
            <div className="absolute bottom-4 right-4 z-10 rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-sm font-semibold text-[#181818] shadow-xl w-fit">
              🦷 Smart smile tools
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}