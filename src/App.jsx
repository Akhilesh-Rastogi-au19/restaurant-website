import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { FaBars } from "react-icons/fa";

function App() {
  return (
    
    <div className="min-h-screen bg-gray-50">
    
      <Navbar />
      <Hero />
      <Menu />
      <About />
      <Contact />
      <Footer />
      <FaBars />
    </div>
  );
}

export default App;