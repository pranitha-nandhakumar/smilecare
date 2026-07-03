const reviews = [
  {
    name: "Ananya R",
    text: "The doctors were very kind and explained everything clearly. Best dental experience!",
  },
  {
    name: "Rahul M",
    text: "I booked my appointment online and the treatment was smooth and painless.",
  },
  {
    name: "Meera S",
    text: "My child felt very comfortable. The clinic is clean, friendly, and professional.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <p className="text-center uppercase tracking-widest text-sm text-[#8b5e3c]">
          Testimonials
        </p>

        <h2 className="text-4xl font-bold text-center text-[#3b3028] mt-3 mb-12">
          What Our Patients Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-[#f8efe3] p-8 rounded-3xl shadow-sm">
              <div className="text-yellow-500 text-xl mb-4">★★★★★</div>
              <p className="text-gray-700">"{review.text}"</p>
              <h3 className="mt-5 font-bold text-[#3b3028]">{review.name}</h3>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-[#3b3028] text-white rounded-3xl p-10 text-center">
          <h2 className="text-3xl font-bold">Need Emergency Dental Care?</h2>
          <p className="mt-3 text-gray-200">
            Our dental specialists are ready to help you with urgent care and consultation.
          </p>
          <a
            href="/appointment"
            className="inline-block mt-6 bg-white text-[#3b3028] px-7 py-3 rounded-full font-semibold"
          >
            Book Appointment
          </a>
        </div>
      </div>
    </section>
  );
}