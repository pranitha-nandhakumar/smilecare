"use client";

import { ScanSearch, Sparkles, ShieldCheck, Stethoscope } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type XRayReport = {
  status: string;
  findings: string[];
  confidence: string;
  recommendation: string;
};

const createReport = (): XRayReport => ({
  status: "Possible early cavity detected",
  findings: [
    "Subtle enamel irregularity near the upper premolar region.",
    "Low-level radiolucency suggests a developing lesion.",
    "No signs of severe infection in the surrounding tissue.",
  ],
  confidence: "92%",
  recommendation: "Schedule a diagnostic consultation within 7 days for a closer clinical review.",
});

export default function DentalXRayViewer() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [report, setReport] = useState<XRayReport | null>(null);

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
    }, 1900);
  };

  return (
    <section className="px-6 py-20 md:py-24">
      <div className="mx-auto max-w-7xl rounded-[36px] border border-white/10 bg-[linear-gradient(135deg,rgba(12,12,12,0.98),rgba(24,24,24,0.95))] p-6 shadow-[0_25px_80px_rgba(0,0,0,0.35)] md:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-300">
              <ScanSearch size={16} />
              Dental X-Ray Viewer
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-semibold text-white md:text-4xl">
                Review radiographs with a cinematic AI diagnostic layer.
              </h2>
              <p className="max-w-2xl text-lg text-gray-300">
                Upload an X-ray image and explore a premium report that highlights suspicious areas with clarity and precision.
              </p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-black/20 p-4 backdrop-blur-xl">
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-[24px] border border-dashed border-orange-400/40 bg-white/5 px-4 py-8 text-center transition hover:border-orange-400 hover:bg-orange-500/10">
                <Stethoscope className="mb-3 text-orange-400" size={28} />
                <span className="text-base font-semibold text-white">Upload dental X-ray</span>
                <span className="mt-2 text-sm text-gray-400">PNG, JPG, or DICOM-style preview</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
              </label>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  onClick={handleScan}
                  disabled={!selectedImage || isScanning}
                  className="rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-orange-500/40"
                >
                  {isScanning ? "Analyzing X-ray..." : "Run AI Review"}
                </button>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300">
                  <ShieldCheck size={16} className="text-orange-400" />
                  Secure diagnostic preview
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#111111] p-4 shadow-inner shadow-orange-500/10">
              <div className="relative rounded-[24px] border border-white/10 bg-white/5 p-3">
                {selectedImage ? (
                  <div className="relative h-80 overflow-hidden rounded-[20px]">
                    <Image
                      src={selectedImage}
                      alt="Uploaded dental x-ray"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    {report && (
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,107,0,0.25),transparent_25%),radial-gradient(circle_at_70%_65%,rgba(255,255,255,0.18),transparent_15%)]" />
                    )}
                  </div>
                ) : (
                  <div className="flex h-80 flex-col items-center justify-center rounded-[20px] border border-dashed border-white/15 bg-black/20 text-center text-gray-400">
                    <Sparkles size={40} className="mb-3 text-orange-400" />
                    <p className="text-lg font-medium text-gray-200">Upload an X-ray to begin</p>
                    <p className="mt-2 text-sm text-gray-400">The AI overlay will highlight possible concerns instantly.</p>
                  </div>
                )}

                {isScanning && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/75 backdrop-blur-sm">
                    <div className="flex flex-col items-center gap-4 rounded-[24px] border border-orange-400/20 bg-black/50 px-8 py-8 text-center">
                      <div className="relative h-16 w-16 rounded-full border-4 border-orange-400/20 border-t-orange-400 animate-spin" />
                      <p className="font-semibold text-orange-300">Scanning radiographic detail and suspicious zones</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-black/25 p-5 backdrop-blur-xl">
              {report ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm uppercase tracking-[0.28em] text-orange-300">AI interpretation</p>
                      <h3 className="text-2xl font-semibold text-white">{report.status}</h3>
                    </div>
                    <div className="rounded-full border border-orange-400/20 bg-orange-500/10 px-3 py-2 text-sm font-semibold text-orange-300">
                      {report.confidence} confidence
                    </div>
                  </div>

                  <div className="rounded-[22px] border border-orange-400/20 bg-orange-500/10 p-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-300">Findings</p>
                    <ul className="mt-3 space-y-2 text-sm text-gray-200">
                      {report.findings.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-1 h-2 w-2 rounded-full bg-orange-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[22px] border border-white/10 bg-white/5 p-4 text-sm text-gray-200">
                    <p className="font-semibold text-white">Recommendation</p>
                    <p className="mt-2">{report.recommendation}</p>
                  </div>
                </div>
              ) : (
                <div className="rounded-[22px] border border-dashed border-white/10 bg-white/5 p-6 text-center text-gray-400">
                  <p className="text-lg font-medium text-gray-200">No report yet</p>
                  <p className="mt-2 text-sm">Your AI review summary will appear after scanning.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
