type ServiceCardProps = {
  icon: React.ReactNode;
  title: string;
  desc: string;
};

export default function ServiceCard({ icon, title, desc }: ServiceCardProps) {
  return (
    <div className="bg-[#f8efe3] p-8 rounded-3xl shadow-sm hover:shadow-xl transition">
      <div className="w-14 h-14 bg-[#3b3028] text-white rounded-2xl flex items-center justify-center mb-6">
        {icon}
      </div>

      <h3 className="text-xl font-bold text-[#3b3028] mb-3">
        {title}
      </h3>

      <p className="text-gray-600">{desc}</p>
    </div>
  );
}