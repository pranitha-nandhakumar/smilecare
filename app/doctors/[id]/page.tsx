import Navbar from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";

const doctors = [
  {
    id: "sarah",
    name: "Dr. Sarah Johnson",
    role: "Orthodontist",
    experience: "10+ Years Experience",
    timing: "10:00 AM - 2:00 PM",
    rating: "4.9",
    patients: "1800+",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=700",
    about:
      "Specializes in braces, aligners, and smile correction treatments with gentle and modern orthodontic care.",
  },
  {
    id: "michael",
    name: "Dr. Michael Lee",
    role: "Root Canal Specialist",
    experience: "8+ Years Experience",
    timing: "2:00 PM - 6:00 PM",
    rating: "4.8",
    patients: "1400+",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700",
    about:
      "Provides advanced and painless root canal treatments using modern dental technology.",
  },
  {
    id: "emily",
    name: "Dr. Emily Brown",
    role: "Pediatric Dentist",
    experience: "12+ Years Experience",
    timing: "11:00 AM - 4:00 PM",
    rating: "5.0",
    patients: "2200+",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=700",
    about:
      "Expert in child-friendly dental care, preventive dentistry, and painless treatment for kids.",
  },
  {
    id: "arjun",
    name: "Dr. Arjun Menon",
    role: "Dental Implant Specialist",
    experience: "9+ Years Experience",
    timing: "4:00 PM - 8:00 PM",
    rating: "4.7",
    patients: "1200+",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=700",
    about:
      "Specializes in dental implants, smile restoration, and advanced cosmetic dental procedures.",
  },
];

export default async function DoctorDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const doctor = doctors.find((doc) => doc.id === id);

  if (!doctor) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-[#0f0b08] text-white flex items-center justify-center">
          <h1 className="text-3xl font-bold">Doctor not found</h1>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#0f0b08] text-white pt-28 px-6 pb-16">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div className="relative h-[620px] rounded-[40px] overflow-hidden border border-white/10 shadow-2xl">
            <Image
              src={doctor.image}
              alt={doctor.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />

            <div className="absolute top-5 left-5 bg-green-500/90 text-white px-4 py-2 rounded-full text-sm font-semibold">
              ● Available Today
            </div>

            <div className="absolute bottom-5 left-5 right-5 bg-black/60 backdrop-blur-xl rounded-3xl p-5 border border-white/10">
              <p className="text-orange-400 font-semibold">{doctor.role}</p>
              <h1 className="text-3xl font-bold mt-1">{doctor.name}</h1>
            </div>
          </div>

          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-orange-400">
              Doctor Profile
            </p>

            <h2 className="text-5xl font-bold mt-4 leading-tight">
              Expert Care For Your{" "}
              <span className="text-orange-400">Perfect Smile</span>
            </h2>

            <p className="text-gray-300 mt-6 text-lg">{doctor.about}</p>

            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="bg-white/10 p-5 rounded-3xl border border-white/10">
                <h3 className="text-3xl font-bold text-orange-400">
                  {doctor.rating}
                </h3>
                <p className="text-gray-400 text-sm">Rating</p>
              </div>

              <div className="bg-white/10 p-5 rounded-3xl border border-white/10">
                <h3 className="text-3xl font-bold text-orange-400">
                  {doctor.patients}
                </h3>
                <p className="text-gray-400 text-sm">Patients</p>
              </div>

              <div className="bg-white/10 p-5 rounded-3xl border border-white/10">
                <h3 className="text-3xl font-bold text-orange-400">
                  {doctor.experience.split("+")[0]}+
                </h3>
                <p className="text-gray-400 text-sm">Years</p>
              </div>
            </div>

            <div className="mt-8 bg-[#1a1a1a] rounded-3xl p-6 border border-white/10 space-y-4">
              <p>⭐ <b>Experience:</b> {doctor.experience}</p>
              <p>🕒 <b>Available Time:</b> {doctor.timing}</p>
              <p>🏥 <b>Hospital:</b> SmileCare Dental Hospital</p>
              <p>🦷 <b>Special Care:</b> Personalized dental treatment plan</p>
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/appointment"
                className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-4 rounded-full font-semibold"
              >
                Book Appointment
              </Link>

              <Link
                href="/doctors"
                className="border border-orange-400 text-orange-400 px-7 py-4 rounded-full font-semibold hover:bg-orange-400 hover:text-black"
              >
                Back to Doctors
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}