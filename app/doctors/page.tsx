import Navbar from "@/components/Navbar";
import Image from "next/image";
import { Award, Clock3, Star, Stethoscope, Users } from "lucide-react";

const doctors = [
  {
    id: "sarah",
    name: "Dr. Sarah Johnson",
    role: "Orthodontist",
    experience: "10+ Years Experience",
    timing: "10:00 AM - 2:00 PM",
    rating: "4.9",
    patients: "3.2k",
    certs: ["Smile Design", "Aligner Expert"],
    languages: ["English", "Hindi"],
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500",
  },
  {
    id: "michael",
    name: "Dr. Michael Lee",
    role: "Root Canal Specialist",
    experience: "8+ Years Experience",
    timing: "2:00 PM - 6:00 PM",
    rating: "4.8",
    patients: "2.7k",
    certs: ["Endodontics", "Microscope Care"],
    languages: ["English", "Tamil"],
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500",
  },
  {
    id: "emily",
    name: "Dr. Emily Brown",
    role: "Pediatric Dentist",
    experience: "12+ Years Experience",
    timing: "11:00 AM - 4:00 PM",
    rating: "4.95",
    patients: "4.1k",
    certs: ["Pediatric Care", "Sedation Certified"],
    languages: ["English", "Spanish"],
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500",
  },
  {
    id: "arjun",
    name: "Dr. Arjun Menon",
    role: "Dental Implant Specialist",
    experience: "9+ Years Experience",
    timing: "4:00 PM - 8:00 PM",
    rating: "4.9",
    patients: "2.4k",
    certs: ["Implantology", "Digital Planning"],
    languages: ["English", "Hindi"],
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500",
  },
];

export default function DoctorsPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(255,107,0,0.18),_transparent_35%),linear-gradient(135deg,_#060606_0%,_#101010_100%)] px-6 py-28 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-300">Specialist Team</p>
            <h1 className="mt-3 text-4xl font-semibold md:text-5xl">Meet the experts behind SmileCare.</h1>
            <p className="mt-4 text-lg text-gray-300">A curated team of compassionate clinicians with advanced expertise in cosmetic, surgical, and preventive care.</p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="overflow-hidden rounded-[32px] border border-white/10 bg-black/25 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-orange-400/40">
                <div className="relative h-72">
                  <Image src={doctor.image} alt={doctor.name} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-semibold text-white">{doctor.name}</h2>
                      <p className="mt-1 text-sm text-orange-300">{doctor.role}</p>
                    </div>
                    <div className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">Available</div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-sm text-gray-300">
                    <Star size={14} className="text-orange-400" />
                    <span>{doctor.rating} rating</span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-300">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{doctor.experience}</span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{doctor.patients} patients</span>
                  </div>

                  <div className="mt-5 space-y-2 text-sm text-gray-300">
                    <div className="flex items-center gap-2"><Award size={15} className="text-orange-400" />{doctor.certs.join(" • ")}</div>
                    <div className="flex items-center gap-2"><Clock3 size={15} className="text-orange-400" />{doctor.timing}</div>
                    <div className="flex items-center gap-2"><Users size={15} className="text-orange-400" />{doctor.languages.join(" • ")}</div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <a href="/appointment" className="flex-1 rounded-full bg-orange-500 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-orange-600">Book</a>
                    <a href={`/doctors/${doctor.id}`} className="flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-center text-sm font-semibold text-gray-200 transition hover:border-orange-400/30 hover:text-orange-300">Profile</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}