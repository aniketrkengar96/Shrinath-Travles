"use client";

import { useState } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function SignupModal({ isOpen, onClose }: Props) {
  const [email, setEmail] = useState("");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white w-[90%] md:w-[400px] p-6 rounded-2xl shadow-xl relative">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500"
        >
          ✖
        </button>

        <h2 className="text-2xl font-bold mb-6 text-center">
          Sign Up
        </h2>

        {/* Email Field */}
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded-lg mb-6"
        />

        {/* Button */}
        <button
          disabled={!email}
          className={`w-full py-3 rounded-full transition 
            ${
              email
                ? "bg-blue-900 text-white hover:bg-blue-800"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
        >
          Continue
        </button>

      </div>
    </div>
  );
}