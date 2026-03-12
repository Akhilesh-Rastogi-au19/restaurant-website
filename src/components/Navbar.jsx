import React, { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 px-6 py-4 text-white bg-black">
      <div className="flex items-center justify-between">

        <h1 className="text-2xl font-bold text-yellow-400">
          Foodie
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden gap-6 md:flex">
          <li><a href="#home" className="hover:text-yellow-400">Home</a></li>
          <li><a href="#menu" className="hover:text-yellow-400">Menu</a></li>
          <li><a href="#about" className="hover:text-yellow-400">About</a></li>
          <li><a href="#contact" className="hover:text-yellow-400">Contact</a></li>
        </ul>

        {/* Hamburger Button */}
        <button
          className="text-3xl md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="flex flex-col gap-4 p-4 mt-4 bg-black md:hidden">
          <li><a href="#home" className="hover:text-yellow-400">Home</a></li>
          <li><a href="#menu" className="hover:text-yellow-400">Menu</a></li>
          <li><a href="#about" className="hover:text-yellow-400">About</a></li>
          <li><a href="#contact" className="hover:text-yellow-400">Contact</a></li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;