"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@mui/material";
import { navLinks } from "../home/constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#4B2BBE]/90 backdrop-blur-md">
      <Container
        maxWidth="xl"
        sx={{
          px: {
            xs: 3,
            sm: 4,
            md: 6,
            lg: 8,
          },
        }}
      >
        <div className="h-20 flex items-center justify-between">
          {/* LOGO */}
          <Link href="/" className="text-3xl font-black">
            <img
              src="/logo.png"
              alt="logo"
              className="w-[140px] h-[45px] pb-1.5"
            />
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[#E0E0E0] font-bold hover:text-yellow-300 transition"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4">
            <button className="hidden md:flex px-6 py-3 rounded-xl bg-[#FF5722] hover:bg-[#ff6f47] transition font-semibold">
              Get Started
            </button>

            {/* MOBILE MENU */}
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-8 h-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={
                    menuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        {/* MOBILE NAV */}
        {menuOpen && (
          <div className="md:hidden py-6 flex flex-col gap-5 border-t border-white/10">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-white/80 hover:text-yellow-300 transition"
              >
                {link.label}
              </Link>
            ))}

            <button className="w-full py-3 rounded-xl bg-[#FF5722] font-semibold">
              Get Started
            </button>
          </div>
        )}
      </Container>
    </header>
  );
}
