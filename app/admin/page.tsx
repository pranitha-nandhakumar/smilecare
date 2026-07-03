"use client";

import { motion } from "framer-motion";
import { Activity, BarChart3, CalendarDays, Download, Search, ShieldCheck, Trash2, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type Appointment = {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  doctor: string;
  date: string;
  time: string;
  symptoms: string;
  status: string;
};

const statusColors: Record<string, string> = {
  Confirmed: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
  Pending: "bg-amber-500/15 text-amber-300 border-amber-400/30",
  Cancelled: "bg-rose-500/15 text-rose-300 border-rose-400/30",
};

export default function AdminPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    const query = `
      query {
        appointments {
          id
          name
          age
          gender
          phone
          email
          doctor
          date
          time
          symptoms
          status
        }
      }
    `;

    const res = await fetch("/api/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });

    const data = await res.json();
    setAppointments(data.data.appointments || []);
  };

  const deleteAppointment = async (id: string) => {
    const query = `
      mutation DeleteAppointment($id: ID!) {
        deleteAppointment(id: $id)
      }
    `;

    const res = await fetch("/api/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables: { id } }),
    });

    const data = await res.json();

    if (data.data?.deleteAppointment) {
      setAppointments((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const filteredAppointments = useMemo(() => {
    return appointments.filter((item) => {
      const matchesSearch = `${item.name} ${item.doctor} ${item.phone}`.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || (item.status || "Pending") === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [appointments, search, statusFilter]);

  const stats = [
    { label: "Appointments", value: appointments.length, icon: CalendarDays },
    { label: "Doctors", value: 4, icon: Users },
    { label: "Live API", value: "GraphQL", icon: Activity },
    { label: "Revenue", value: "$24.8k", icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(255,107,0,0.18),_transparent_35%),linear-gradient(135deg,_#060606_0%,_#101010_100%)] px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-[36px] border border-white/10 bg-black/25 p-8 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-orange-300">Admin Intelligence Center</p>
              <h1 className="mt-3 text-4xl font-semibold md:text-5xl">Operations that look like a real healthcare SaaS.</h1>
              <p className="mt-4 max-w-2xl text-lg text-gray-300">Monitor appointments, track progress, and manage care operations with a polished control center.</p>
            </div>
            <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-200">
              <Download size={16} />
              Export CSV
            </button>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">{stat.label}</span>
                  <stat.icon size={18} className="text-orange-400" />
                </div>
                <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[36px] border border-white/10 bg-black/25 p-6 backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-white">Appointment Analytics</h2>
              <div className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">+18% this week</div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { label: "Daily Visits", value: "84" },
                { label: "Doctor Performance", value: "92%" },
                { label: "Status Cards", value: "12 Open" },
              ].map((card) => (
                <div key={card.label} className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-gray-400">{card.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{card.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[36px] border border-white/10 bg-black/25 p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">Quick Filters</h2>
            <div className="mt-4 flex flex-col gap-3 md:flex-row">
              <div className="flex items-center gap-2 rounded-[18px] border border-white/10 bg-white/5 px-3 py-3">
                <Search size={16} className="text-orange-400" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search patient or doctor" className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-400" />
              </div>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-[18px] border border-white/10 bg-white/5 px-3 py-3 text-sm text-white outline-none">
                <option value="All">All status</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="overflow-hidden rounded-[36px] border border-white/10 bg-black/25 backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <div>
              <h2 className="text-2xl font-semibold text-white">Appointment Board</h2>
              <p className="mt-1 text-sm text-gray-400">Manage live bookings without leaving the dashboard.</p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-2 text-sm text-orange-300">
              <ShieldCheck size={16} />
              Real-time view
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white/5 text-sm text-gray-300">
                <tr>
                  <th className="p-4">Patient</th>
                  <th className="p-4">Doctor</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Time</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.map((item) => (
                  <tr key={item.id} className="border-t border-white/10 text-sm text-gray-200">
                    <td className="p-4">
                      <div className="font-medium text-white">{item.name}</div>
                      <div className="text-xs text-gray-400">{item.phone}</div>
                    </td>
                    <td className="p-4">{item.doctor}</td>
                    <td className="p-4">{item.date}</td>
                    <td className="p-4">{item.time}</td>
                    <td className="p-4">
                      <span className={`rounded-full border px-3 py-1 text-xs ${statusColors[item.status || "Pending"] || statusColors.Pending}`}>
                        {item.status || "Pending"}
                      </span>
                    </td>
                    <td className="p-4">
                      <button onClick={() => deleteAppointment(item.id)} className="rounded-full border border-rose-400/20 bg-rose-500/10 p-2 text-rose-300 transition hover:bg-rose-500/20">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredAppointments.length === 0 && <p className="p-6 text-center text-gray-400">No appointments match this view.</p>}
        </motion.div>
      </div>
    </div>
  );
}