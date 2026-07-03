import { Smile, Sparkles, HeartPulse, ShieldCheck } from "lucide-react";
import ServiceCard from "./ServiceCard";

const services = [
  {
    icon: <Smile size={28} />,
    title: "Teeth Cleaning",
    desc: "Professional cleaning to keep your teeth fresh and healthy.",
  },
  {
    icon: <Sparkles size={28} />,
    title: "Teeth Whitening",
    desc: "Safe whitening treatments for a bright confident smile.",
  },
  {
    icon: <HeartPulse size={28} />,
    title: "Root Canal",
    desc: "Pain-free root canal treatment with advanced dental care.",
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "Dental Implants",
    desc: "Natural-looking replacement for missing teeth.",
  },
];

export default function Services() {
  return (
    <section className="bg-white py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <p className="text-center uppercase tracking-widest text-sm text-[#8b5e3c]">
          Our Treatments
        </p>

        <h2 className="text-4xl font-bold text-center text-[#3b3028] mt-3 mb-12">
          Complete Dental Care For Your Family
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              desc={service.desc}
            />
          ))}
        </div>
      </div>
    </section>
  );
}