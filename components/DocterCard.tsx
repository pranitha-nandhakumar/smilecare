type DoctorCardProps = {
  name: string;
  role: string;
  experience: string;
  emoji: string;
};

export default function DoctorCard({ name, role, experience, emoji }: DoctorCardProps) {
  return (
    <div className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl transition text-center">
      <div className="text-6xl mb-4">{emoji}</div>
      <h3 className="text-xl font-bold text-[#3b3028]">{name}</h3>
      <p className="text-[#8b5e3c] font-medium mt-1">{role}</p>
      <p className="text-gray-600 mt-2">{experience}</p>
    </div>
  );
}