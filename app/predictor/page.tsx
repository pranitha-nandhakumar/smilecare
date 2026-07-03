"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

const symptoms = [
  "Tooth Pain",
  "Bleeding Gums",
  "Sensitivity",
  "Swollen Gums",
  "Bad Breath",
  "Broken Tooth",
];

export default function PredictorPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [result, setResult] = useState("");

  const toggleSymptom = (symptom: string) => {
    if (selected.includes(symptom)) {
      setSelected(selected.filter((item) => item !== symptom));
    } else {
      setSelected([...selected, symptom]);
    }
  };

  const predictDisease = () => {
    if (selected.length === 0) {
      setResult("Please select at least one symptom.");
      return;
    }

    if (selected.includes("Bleeding Gums") && selected.includes("Swollen Gums")) {
      setResult(
        "Possible Condition: Gum Infection 🩸\nRisk Level: Medium\nRecommended Specialist: Periodontist\nAction: Book an appointment within 3 days."
      );
    } else if (selected.includes("Tooth Pain") && selected.includes("Sensitivity")) {
      setResult(
        "Possible Condition: Tooth Decay 🦷\nRisk Level: Medium to High\nRecommended Specialist: General Dentist\nAction: Avoid cold/sweet foods and book an appointment."
      );
    } else if (selected.includes("Broken Tooth")) {
      setResult(
        "Possible Condition: Dental Trauma 🚨\nRisk Level: High\nRecommended Specialist: Emergency Dentist\nAction: Visit the dentist immediately."
      );
    } else if (selected.includes("Bad Breath")) {
      setResult(
        "Possible Condition: Poor Oral Hygiene / Gum Issue 😷\nRisk Level: Low to Medium\nRecommended Specialist: General Dentist\nAction: Brush twice daily and schedule cleaning."
      );
    } else {
      setResult(
        "Possible Condition: Mild Dental Issue\nRisk Level: Low\nRecommended Specialist: General Dentist\nAction: Monitor symptoms and book a checkup if it continues."
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#f8efe3] py-28 px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-10">
          <p className="text-center uppercase tracking-widest text-sm text-[#8b5e3c]">
            Smart Dental Check
          </p>

          <h1 className="text-4xl font-bold text-center text-[#3b3028] mt-3">
            AI Dental Disease Predictor
          </h1>

          <p className="text-center text-gray-600 mt-4 mb-10">
            Select your symptoms and get a basic dental risk prediction.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            {symptoms.map((symptom) => (
              <button
                key={symptom}
                onClick={() => toggleSymptom(symptom)}
                className={`p-5 rounded-2xl border font-semibold ${
                  selected.includes(symptom)
                    ? "bg-[#3b3028] text-white"
                    : "bg-[#f8efe3] text-[#3b3028]"
                }`}
              >
                {symptom}
              </button>
            ))}
          </div>

          <button
            onClick={predictDisease}
            className="w-full mt-8 bg-[#3b3028] text-white py-4 rounded-xl"
          >
            Predict Dental Risk
          </button>

          {result && (
            <div className="mt-8 bg-[#f8efe3] p-6 rounded-2xl whitespace-pre-line text-gray-700">
              {result}
            </div>
          )}
        </div>
      </div>
    </>
  );
}