"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full sticky top-0 z-40 bg-white/70 backdrop-blur-md border-b border-black/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-extrabold tracking-tight select-none">ElevenLabs</span>
        </Link>
        <nav className="flex items-center gap-3">
          <button className="h-9 px-3 text-sm text-gray-600 hover:text-gray-900 transition-colors">
            Login
          </button>
          <button className="h-9 px-4 rounded-full text-sm bg-black text-white hover:bg-gray-800 transition-colors">
            Signup
          </button>
        </nav>
      </div>
    </header>
  );
}
