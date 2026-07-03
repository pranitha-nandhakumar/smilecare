"use client";

import { Camera, Sparkles, ScanLine, ShieldCheck, Stethoscope } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

type ScanReport = {
  smileScore: number;
  alignment: number;
  gumHealth: number;
  plaqueDetection: number;
  recommendations: string[];
};

const createReport = (): ScanReport => ({
  smileScore: 94,
  alignment: 91,
  gumHealth: 89,
  plaqueDetection: 14,
  recommendations: [
    "Keep your brushing routine consistent for a brighter finish.",
    "A gentle whitening polish can enhance your natural glow.",
    "Monitor gum comfort and schedule a polishing visit this month.",
  ],
});

export default function SmileScanSimulator() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [report, setReport] = useState<ScanReport | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setSelectedImage(reader.result as string);
    reader.readAsDataURL(file);
    setReport(null);
  };

  const handleScan = () => {
    if (!selectedImage) return;

    setIsScanning(true);
    setReport(null);

    window.setTimeout(() => {
      setReport(createReport());
      setIsScanning(false);
    }, 1800);
  };

  const scoreTone = useMemo(() => {
    if (!report) return "text-white";
    if (report.smileScore >= 92) return "text-emerald-300";
    if (report.smileScore >= 85) return "text-amber-300";
    return "text-orange-300";
  }, [report]);

  return (
    <section className="px-6 py-20 md:py-24">
      <div className="max-w-7xl mx-auto rounded-[36px] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(255,107,0,0.18),_transparent_35%),linear-gradient(135deg,rgba(15,15,15,0.98),rgba(24,24,24,0.96))] p-6 md:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.35)]">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 items-start">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-300">
              <Sparkles size={16} />
              AI Smile Scan Simulator
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-semibold text-white">
                Preview your smile with a premium AI experience.
              </h2>
              <p className="max-w-2xl text-lg text-gray-300">
                Upload a smile photo and let our cinematic scan engine generate a polished report that feels like a real-world diagnostic preview.
              </p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-black/20 p-4 backdrop-blur-xl">
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-[24px] border border-dashed border-orange-400/40 bg-white/5 px-4 py-8 text-center transition hover:border-orange-400 hover:bg-orange-500/10">
                <Camera className="mb-3 text-orange-400" size={28} />
                <span className="text-base font-semibold text-white">
                  Drop in a smile photo
                </span>
                <span className="mt-2 text-sm text-gray-400">
                  JPG, PNG, or WEBP up to 10MB
                </span>
                <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
              </label>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  onClick={handleScan}
                  disabled={!selectedImage || isScanning}
                  className="rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-orange-500/40"
                >
                  {isScanning ? "Scanning Smile..." : "Run AI Scan"}
                </button>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300">
                  <ShieldCheck size={16} className="text-orange-400" />
                  Private preview only
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#111111] p-4 shadow-inner shadow-orange-500/10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,107,0,0.16),_transparent_45%)]" />
              <div className="relative rounded-[24px] border border-white/10 bg-white/5 p-3">
                {selectedImage ? (
                  <div className="relative h-72 overflow-hidden rounded-[20px]">
                    <Image
                      src={selectedImage}
                      alt="Selected smile preview"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-72 flex-col items-center justify-center rounded-[20px] border border-dashed border-white/15 bg-black/20 text-center text-gray-400">
                    <Stethoscope size={40} className="mb-3 text-orange-400" />
                    <p className="text-lg font-medium text-gray-200">Your scan preview will appear here</p>
                    <p className="mt-2 text-sm text-gray-400">A refined AI report will follow instantly after upload.</p>
                  </div>
                )}

                {isScanning && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm">
                    <div className="flex flex-col items-center gap-4 rounded-[24px] border border-orange-400/20 bg-black/50 px-8 py-8 text-center">
                      <div className="relative h-16 w-16 rounded-full border-4 border-orange-400/20 border-t-orange-400 animate-spin" />
                      <div className="flex items-center gap-2 text-orange-300">
                        <ScanLine size={18} />
                        <span className="font-semibold">Analyzing facial symmetry and enamel quality</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-black/25 p-5 backdrop-blur-xl">
              {report ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.28em] text-orange-300">AI diagnostic summary</p>
                      <h3 className="text-2xl font-semibold text-white">Smile Profile</h3>
                    </div>
                    <div className={`rounded-full border border-white/10 bg-white/5 px-4 py-2 text-2xl font-bold ${scoreTone}`}>
                      {report.smileScore}/100
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      { label: "Teeth Alignment", value: report.alignment },
                      { label: "Gum Health", value: report.gumHealth },
                      { label: "Plaque Detection", value: report.plaqueDetection },
                    ].map((item) => (
                      <div key={item.label} className="rounded-[20px] border border-white/10 bg-white/5 p-3">
                        <p className="text-sm text-gray-400">{item.label}</p>
                        <p className="mt-1 text-xl font-semibold text-white">{item.value}%</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-[22px] border border-orange-400/20 bg-orange-500/10 p-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-300">Recommendations</p>
                    <ul className="mt-3 space-y-2 text-sm text-gray-200">
                      {report.recommendations.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-1 h-2 w-2 rounded-full bg-orange-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="rounded-[22px] border border-dashed border-white/10 bg-white/5 p-6 text-center text-gray-400">
                  <p className="text-lg font-medium text-gray-200">No report yet</p>
                  <p className="mt-2 text-sm">Upload a photo to generate your polished AI smile preview.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
