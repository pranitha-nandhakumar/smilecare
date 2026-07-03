"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, CalendarDays, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";

export default function AppointmentPage() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    setLoading(true);

    const form = new FormData(e.currentTarget);

    const variables = {
      name: form.get("name"),
      age: Number(form.get("age")),
      gender: form.get("gender"),
      phone: form.get("phone"),
      email: form.get("email"),
      doctor: form.get("doctor"),
      date: form.get("date"),
      time: form.get("time"),
      symptoms: form.get("symptoms"),
    };

    const query = `
      mutation CreateAppointment(
        $name: String!
        $age: Int!
        $gender: String!
        $phone: String!
        $email: String!
        $doctor: String!
        $date: String!
        $time: String!
        $symptoms: String!
      ) {
        createAppointment(
          name: $name
          age: $age
          gender: $gender
          phone: $phone
          email: $email
          doctor: $doctor
          date: $date
          time: $time
          symptoms: $symptoms
        ) {
          id
          name
        }
      }
    `;

    const res = await fetch("/api/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.data?.createAppointment) {
      setShowSuccess(true);
      setStep(3);
      formElement.reset();
    } else {
      alert(JSON.stringify(data, null, 2));
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(255,107,0,0.18),_transparent_35%),linear-gradient(135deg,_#060606_0%,_#101010_100%)] px-6 py-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} className="rounded-[36px] border border-white/10 bg-black/25 p-8 backdrop-blur-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-300">
            <CalendarDays size={16} />
            Smart Booking Flow
          </div>

          <h1 className="mt-6 text-4xl font-semibold md:text-5xl">Book your appointment with confidence.</h1>
          <p className="mt-4 text-lg text-gray-300">A premium step-by-step experience powered by your existing GraphQL and MongoDB booking flow.</p>

          <div className="mt-8 space-y-3">
            {["Patient details", "Doctor & schedule", "Confirmation"].map((label, index) => (
              <div key={label} className="flex items-center gap-3 rounded-[20px] border border-white/10 bg-white/5 px-4 py-3">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step >= index + 1 ? "bg-orange-500 text-white" : "bg-white/10 text-gray-400"}`}>
                  {index + 1}
                </div>
                <span className="text-sm font-medium text-gray-200">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="rounded-[36px] border border-white/10 bg-black/25 p-6 backdrop-blur-xl md:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              <input name="name" type="text" placeholder="Full Name" className="w-full rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-white outline-none ring-0 placeholder:text-gray-400" required />
              <input name="age" type="number" placeholder="Age" className="w-full rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-gray-400" required />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <select name="gender" className="w-full rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" required>
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
              <select name="doctor" className="w-full rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" required>
                <option value="">Select Doctor</option>
                <option>Dr. Sarah Johnson</option>
                <option>Dr. Michael Lee</option>
                <option>Dr. Emily Brown</option>
                <option>Dr. Arjun Menon</option>
              </select>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <input name="phone" type="tel" placeholder="Phone Number" className="w-full rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-gray-400" required />
              <input name="email" type="email" placeholder="Email Address" className="w-full rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-gray-400" required />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <input name="date" type="date" className="w-full rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" required />
              <input name="time" type="time" className="w-full rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" required />
            </div>

            <textarea name="symptoms" placeholder="Describe your symptoms" rows={4} className="w-full rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-gray-400" required />

            <button type="submit" disabled={loading} className="w-full rounded-full bg-orange-500 px-6 py-4 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-orange-500/40">
              {loading ? "Booking..." : "Reserve Appointment"}
            </button>
          </form>
        </motion.div>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6">
            <motion.div initial={{ scale: 0.95, y: 10 }} animate={{ scale: 1, y: 0 }} className="max-w-md rounded-[32px] border border-white/10 bg-[#111111] p-8 text-center shadow-2xl">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-500/15 text-orange-400">
                <CheckCircle2 size={32} />
              </div>
              <h2 className="mt-6 text-3xl font-semibold text-white">Appointment Confirmed</h2>
              <p className="mt-3 text-gray-300">Your booking is now secured and synced with the system.</p>
              <div className="mt-6 flex items-center justify-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
                <ShieldCheck size={16} />
                Live confirmation ready
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}