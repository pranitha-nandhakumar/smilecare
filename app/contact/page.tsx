export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#f8efe3] py-24 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-10 shadow-lg">
        <h1 className="text-4xl font-bold text-[#3b3028] mb-8">
          Contact Us
        </h1>

        <div className="space-y-4 text-lg">
          <p>📍 SmileCare Dental Hospital, Coimbatore</p>
          <p>📞 +91 9876543210</p>
          <p>📧 support@smilecare.com</p>
          <p>🕒 Mon - Sat : 9 AM - 8 PM</p>
        </div>

        <div className="mt-10 rounded-2xl overflow-hidden">
          <iframe
            src="https://maps.google.com/maps?q=coimbatore&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="350"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}