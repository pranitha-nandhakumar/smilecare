import DoctorCard from "./DocterCard";

const doctors = [
  {
    name: "Dr. Sarah Johnson",
    role: "Orthodontist",
    experience: "10+ years experience",
    emoji: "👩‍⚕️",
  },
  {
    name: "Dr. Michael Lee",
    role: "Root Canal Specialist",
    experience: "8+ years experience",
    emoji: "👨‍⚕️",
  },
  {
    name: "Dr. Emily Brown",
    role: "Pediatric Dentist",
    experience: "12+ years experience",
    emoji: "👩‍⚕️",
  },
];

export default function Doctors() {
  return (
    <section className="bg-[#0f0b08] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <p className="text-center uppercase tracking-[0.3em] text-orange-400 text-sm">
          Our Specialists
        </p>

        <h2 className="text-5xl font-bold text-center text-white mt-4">
          Meet Our Experts
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-14">
          Experienced dentists dedicated to your healthy smile.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="bg-[#1a1a1a] rounded-[30px] p-8 border border-white/10 hover:border-orange-500 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-7xl mb-6 text-center">
                {doctor.emoji}
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-white">
                  {doctor.name}
                </h3>

                <p className="text-orange-400 mt-2">
                  {doctor.role}
                </p>

                <p className="text-gray-400 mt-3">
                  {doctor.experience}
                </p>

                <div className="mt-6">
                  <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm">
                    ● Available Today
                  </span>
                </div>

                <button className="mt-8 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold">
                  Book Doctor
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}