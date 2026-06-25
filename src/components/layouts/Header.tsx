"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Container, Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { navLinks } from "../home/constants";

export default function Header() {
   const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;

      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress =
        docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      setScrollProgress(progress);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className="
        fixed
        top-0
        left-0
        w-full
        z-50
        bg-[linear-gradient(182deg,rgba(33,25,73,1)_25%,rgba(65,46,117,1)_79%)]
        backdrop-blur-md
      "
    >
      <div className="relative">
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
            {/* Logo */}
            <Link href="/" className="text-3xl font-black">
              <img
                src="/logo.png"
                alt="logo"
                className="w-[140px] h-[45px] pb-1.5"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="
                    text-[#E0E0E0]
                    font-bold
                    transition-all
                    duration-300
                    hover:text-[#e879f9]
                    hover:drop-shadow-[0_0_10px_#e879f9]
                  "
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Side */}
            <div className="flex items-center gap-4">
            <Button
              onClick={() => router.push("/register")}
              sx={{
                display: {
                  xs: "none",
                  md: "flex",
                },
                px: 3,
                py: 1.5,
                borderRadius: "999px",
                backgroundColor: "#CF75E7",
                color: "#fff",
                fontWeight: 600,
                textTransform: "none",

                "&:hover": {
                  backgroundColor: "#7458D3",
                },

                transition: "all 0.3s ease",
              }}
            >
              Get Started
          </Button>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden text-white"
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

          {/* Mobile Navigation */}
          {menuOpen && (
            <div className="md:hidden py-6 flex flex-col gap-5 border-t border-white/10">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="
                    text-white/80
                    hover:text-[#e879f9]
                    transition-all
                    duration-300
                  "
                >
                  {link.label}
                </Link>
              ))}

              <button className="w-full py-3 rounded-xl bg-[#FF0099] font-semibold">
                Get Started
              </button>
            </div>
          )}
        </Container>

        {/* Neon Scroll Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-[3px] overflow-hidden">
          <div
            className="relative h-full transition-all duration-150"
            style={{
              width: `${scrollProgress}%`,
              background:
                "linear-gradient(90deg,#d946ef 0%,#e879f9 50%,#f0abfc 100%)",
              boxShadow:
                "0 0 6px #e879f9, 0 0 12px #e879f9, 0 0 24px #e879f9",
            }}
          >
            {/* Moving Glow Dot */}
            <div
              className="
                absolute
                right-0
                top-1/2
                -translate-y-1/2
                w-3
                h-3
                rounded-full
              "
              style={{
                background: "#e879f9",
                boxShadow:
                  "0 0 8px #e879f9, 0 0 16px #e879f9, 0 0 30px #e879f9",
              }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
