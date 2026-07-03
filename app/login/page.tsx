"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const username = form.get("username");
    const password = form.get("password");

    if (username === "admin" && password === "admin123") {
      router.push("/admin");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8efe3] flex items-center justify-center px-6">
      <div className="bg-white p-10 rounded-3xl shadow-lg max-w-md w-full">
        <h1 className="text-4xl font-bold text-center text-[#3b3028]">
          Admin Login
        </h1>

        <p className="text-center text-gray-600 mt-3 mb-8">
          Login to manage appointments
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <input
            name="username"
            type="text"
            placeholder="Username"
            className="w-full p-4 border rounded-xl"
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            className="w-full p-4 border rounded-xl"
            required
          />

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button className="w-full bg-[#3b3028] text-white py-4 rounded-xl">
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-5">
          Demo: admin / admin123
        </p>
      </div>
    </div>
  );
}