import Navbar from "@/components/Navbar";

const services = [
  {
    title: "Teeth Cleaning",
    desc: "Removes plaque, tartar, and stains to keep your teeth healthy and fresh.",
    price: "₹799 onwards",
    icon: "🦷",
  },
  {
    title: "Teeth Whitening",
    desc: "Brightens your smile with safe and professional whitening treatment.",
    price: "₹1499 onwards",
    icon: "✨",
  },
  {
    title: "Root Canal Treatment",
    desc: "Pain-free treatment for infected teeth using modern dental technology.",
    price: "₹2999 onwards",
    icon: "🩺",
  },
  {
    title: "Braces & Aligners",
    desc: "Corrects teeth alignment and improves your smile confidence.",
    price: "₹9999 onwards",
    icon: "😁",
  },
  {
    title: "Dental Implants",
    desc: "Permanent replacement for missing teeth with natural-looking implants.",
    price: "₹15000 onwards",
    icon: "🛡️",
  },
  {
    title: "Pediatric Dentistry",
    desc: "Gentle dental care specially designed for children and teens.",
    price: "₹599 onwards",
    icon: "👶",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#f8efe3] py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-center uppercase tracking-widest text-sm text-[#8b5e3c]">
            Our Services
          </p>

          <h1 className="text-4xl font-bold text-center text-[#3b3028] mt-3 mb-12">
            Advanced Dental Treatments
          </h1>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow hover:shadow-xl transition"
              >
                <div className="text-5xl mb-5">{service.icon}</div>

                <h2 className="text-2xl font-bold text-[#3b3028]">
                  {service.title}
                </h2>

                <p className="text-gray-600 mt-3">{service.desc}</p>

                <p className="mt-5 font-semibold text-[#8b5e3c]">
                  {service.price}
                </p>

                <a
                  href="/appointment"
                  className="inline-block mt-6 bg-[#3b3028] text-white px-5 py-3 rounded-full"
                >
                  Book Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}