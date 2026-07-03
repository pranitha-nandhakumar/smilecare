export default function Stats() {
  return (
    <section className="border-y border-white/10 bg-[#121212] py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 text-center md:grid-cols-4">
        <div className="rounded-[24px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-4xl font-semibold text-orange-400">5000+</h2>
          <p className="mt-2 text-gray-300">Happy Patients</p>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-4xl font-semibold text-orange-400">20+</h2>
          <p className="mt-2 text-gray-300">Specialists</p>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-4xl font-semibold text-orange-400">98%</h2>
          <p className="mt-2 text-gray-300">Satisfaction</p>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-4xl font-semibold text-orange-400">24/7</h2>
          <p className="mt-2 text-gray-300">Support</p>
        </div>
      </div>
    </section>
  );
}