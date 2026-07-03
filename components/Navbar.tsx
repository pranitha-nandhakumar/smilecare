import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black/70 backdrop-blur-xl border-b border-white/10 z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="text-3xl font-bold text-white"
        >
          🦷 <span className="text-orange-400">SmileCare</span>
        </Link>

        {/* Menu */}
        <div className="hidden lg:flex items-center gap-8 text-gray-300 font-medium">

          <Link href="/" className="hover:text-orange-400 transition">
            Home
          </Link>

          <Link href="/services" className="hover:text-orange-400 transition">
            Services
          </Link>

          <Link href="/doctors" className="hover:text-orange-400 transition">
            Doctors
          </Link>

          <Link href="/appointment" className="hover:text-orange-400 transition">
            Appointment
          </Link>

          <Link href="/predictor" className="hover:text-orange-400 transition">
            AI Predictor
          </Link>

          <Link href="/smile-score" className="hover:text-orange-400 transition">
            Smile Quiz
          </Link>

          <Link href="/assistant" className="hover:text-orange-400 transition">
            AI Assistant
          </Link>

          <Link href="/contact" className="hover:text-orange-400 transition">
            Contact
          </Link>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-gray-300 hover:text-white"
          >
            Login
          </Link>

          <Link
            href="/appointment"
            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-full font-semibold transition"
          >
            Book Now
          </Link>
        </div>

      </div>
    </nav>
  );
}