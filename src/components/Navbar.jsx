import { useState } from "react";
import profileImage from "../assets/portfolio_icon.png";

import Container from "./Container";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-white/10 sticky top-0 bg-black/80 backdrop-blur-md z-50">
      <Container>
        <nav className="py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src={profileImage}
              alt="Atikur"
              className="w-10 h-10 rounded-full object-cover"
            />

            <h1 className="text-xl font-bold text-white">Atikur</h1>
          </div>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            <li className="hover:text-white transition">
              <a href="#about">About</a>
            </li>

            <li className="hover:text-white transition">
              <a href="#projects">Projects</a>
            </li>

            <li className="hover:text-white transition">
              <a href="#contact">Contact</a>
            </li>
          </ul>

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-6">
            <ul className="flex flex-col gap-4 text-gray-300">
              <li>
                <a href="#about" onClick={() => setMenuOpen(false)}>
                  About
                </a>
              </li>

              <li>
                <a href="#projects" onClick={() => setMenuOpen(false)}>
                  Projects
                </a>
              </li>

              <li>
                <a href="#contact" onClick={() => setMenuOpen(false)}>
                  Contact
                </a>
              </li>
            </ul>
          </div>
        )}
      </Container>
    </header>
  );
}
