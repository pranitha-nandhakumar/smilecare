"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

type Result = {
  title: string;
  emoji: string;
  badge: string;
  superpower: string;
  weakness: string;
  tip: string;
};

export default function SmileScorePage() {
  const [score, setScore] = useState<number | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  const calculateScore = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    let total = 0;

    total += Number(form.get("brush"));
    total += Number(form.get("drink"));
    total += Number(form.get("sweet"));
    total += Number(form.get("visit"));
    total += Number(form.get("floss"));

    setScore(total);

    if (total >= 85) {
      setResult({
        title: "Sparkling Smile Champion",
        emoji: "👑",
        badge: "Tooth Fairy's Favorite",
        superpower: "Cavity Resistance",
        weakness: "Taking too many selfies",
        tip: "Keep brushing, flossing, and smiling like a superstar!",
      });
    } else if (total >= 65) {
      setResult({
        title: "Cool Mint Smiler",
        emoji: "😎",
        badge: "Mint Master",
        superpower: "Fresh Breath Energy",
        weakness: "Skipping floss sometimes",
        tip: "You’re doing well! Add regular flossing for extra shine.",
      });
    } else if (total >= 40) {
      setResult({
        title: "Sugar Monster Alert",
        emoji: "🍭",
        badge: "Cavity Warning Club",
        superpower: "Snack Detection",
        weakness: "Sweet cravings",
        tip: "Reduce sugary drinks and rinse your mouth after sweets.",
      });
    } else {
      setResult({
        title: "Emergency Tooth Warrior",
        emoji: "🚨",
        badge: "Dentist Calling",
        superpower: "Surviving Tooth Trouble",
        weakness: "Avoiding checkups",
        tip: "Book a dental checkup soon. Your teeth need backup!",
      });
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#f8efe3] py-28 px-6">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8 items-start">
          <div className="bg-white rounded-3xl shadow-lg p-10">
            <p className="text-center uppercase tracking-widest text-sm text-[#8b5e3c]">
              Fun Oral Health Quiz
            </p>

            <h1 className="text-4xl font-bold text-center text-[#3b3028] mt-3">
              What Kind of Smile Are You? 😁
            </h1>

            <p className="text-center text-gray-600 mt-4 mb-8">
              Answer these funny questions and discover your smile personality.
            </p>

            <form onSubmit={calculateScore} className="space-y-6">
              <div>
                <p className="font-semibold text-[#3b3028] mb-2">
                  How often do you brush?
                </p>
                <select name="brush" className="w-full p-4 border rounded-xl" required>
                  <option value="">Choose your truth</option>
                  <option value="25">😇 Twice daily</option>
                  <option value="15">🙂 Once daily</option>
                  <option value="5">😬 Sometimes</option>
                </select>
              </div>

              <div>
                <p className="font-semibold text-[#3b3028] mb-2">
                  Your favorite drink?
                </p>
                <select name="drink" className="w-full p-4 border rounded-xl" required>
                  <option value="">Pick one</option>
                  <option value="20">💧 Water</option>
                  <option value="12">☕ Coffee / Tea</option>
                  <option value="5">🥤 Soft drinks</option>
                </select>
              </div>

              <div>
                <p className="font-semibold text-[#3b3028] mb-2">
                  After eating sweets, what do you do?
                </p>
                <select name="sweet" className="w-full p-4 border rounded-xl" required>
                  <option value="">Be honest 😭</option>
                  <option value="20">😁 Brush / clean properly</option>
                  <option value="12">🤔 Rinse mouth</option>
                  <option value="3">😅 Nothing</option>
                </select>
              </div>

              <div>
                <p className="font-semibold text-[#3b3028] mb-2">
                  Dental visit habit?
                </p>
                <select name="visit" className="w-full p-4 border rounded-xl" required>
                  <option value="">Choose one</option>
                  <option value="20">🦷 Every 6 months</option>
                  <option value="10">😎 Only when needed</option>
                  <option value="2">😭 Never</option>
                </select>
              </div>

              <div>
                <p className="font-semibold text-[#3b3028] mb-2">
                  Flossing status?
                </p>
                <select name="floss" className="w-full p-4 border rounded-xl" required>
                  <option value="">Choose one</option>
                  <option value="15">🏅 Flossing legend</option>
                  <option value="8">🙂 Sometimes</option>
                  <option value="0">🤫 What is floss?</option>
                </select>
              </div>

              <button className="w-full bg-[#3b3028] text-white py-4 rounded-xl hover:bg-[#5a4638]">
                Reveal My Smile Personality ✨
              </button>
            </form>
          </div>

          <div className="bg-[#3b3028] text-white rounded-3xl shadow-lg p-10 min-h-[500px] flex items-center justify-center">
            {score === null || !result ? (
              <div className="text-center">
                <div className="text-8xl mb-6">🦷</div>
                <h2 className="text-3xl font-bold">Your Smile Result Awaits!</h2>
                <p className="text-gray-300 mt-4">
                  Complete the quiz to unlock your funny dental personality.
                </p>
              </div>
            ) : (
              <div className="w-full text-center">
                <div className="text-8xl mb-4">{result.emoji}</div>

                <p className="uppercase tracking-widest text-sm text-[#d6c0b3]">
                  Smile Type
                </p>

                <h2 className="text-4xl font-bold mt-3">{result.title}</h2>

                <h3 className="text-5xl font-bold mt-6">{score}/100</h3>

                <div className="w-full bg-white/20 rounded-full h-4 mt-5">
                  <div
                    className="bg-white h-4 rounded-full"
                    style={{ width: `${score}%` }}
                  />
                </div>

                <div className="mt-8 text-left bg-white/10 rounded-2xl p-6 space-y-3">
                  <p>🏅 <b>Badge:</b> {result.badge}</p>
                  <p>⚡ <b>Superpower:</b> {result.superpower}</p>
                  <p>🍫 <b>Weakness:</b> {result.weakness}</p>
                  <p>💡 <b>Tip:</b> {result.tip}</p>
                </div>

                <Link
                  href="/appointment"
                  className="inline-block mt-8 bg-white text-[#3b3028] px-7 py-3 rounded-full font-semibold"
                >
                  Book Dental Backup
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}