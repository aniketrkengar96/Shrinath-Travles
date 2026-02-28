"use client";

import { useState } from "react";
import Image from "next/image";
import LoginModal from "./LoginModal";
import SignupModal from "./SignupModal";


export default function Navbar() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);

  return (
    <>
      <nav className="bg-blue-900 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

          <Image
            src="/logo.png"
            alt="Shrinath Logo"
            width={50}
            height={50}
            className="rounded-full"
          />

          <div className="hidden md:flex space-x-6">
            <a href="#">Home</a>
            <a href="#">Manage Booking</a>
            <a href="#">Contact</a>
          </div>

          <div className="hidden md:flex space-x-3">
            <button
              onClick={() => setIsLoginOpen(true)}
              className="bg-yellow-400 text-black px-4 py-1 rounded-full hover:bg-yellow-500"
            >
              Login
            </button>

            <button
              onClick={() => setIsSignupOpen(true)}
              className="bg-yellow-400 text-black px-4 py-1 rounded-full hover:bg-yellow-500"
            >
              Sign Up
            </button>
          </div>

        </div>
      </nav>

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
      />

      <SignupModal
        isOpen={isSignupOpen}
        onClose={() => setIsSignupOpen(false)}
      />
    </>
  );
}