import React, { useState, useEffect } from "react";
import logo from "../assets/logo.jpg";
import branch from "../assets/branch.png";
import { Menu, X } from "lucide-react";

const sections = ["home", "about", "courses", "contact"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const linkClass = (id) =>
    `font-bold pb-1.5 text-lg transition-colors ${
      active === id
        ? "text-[#bfa15f] border-b-4 border-[#bfa15f]"
        : "text-gray-900 hover:text-[#bfa15f]"
    }`;

  return (
    <nav className="w-full bg-white fixed top-0 z-50 shadow-md">
      <img
        src={branch}
        alt="Branch"
        className="absolute top-2 right-4 h-24 w-24 -rotate-12 hidden md:block"
      />

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end pb-1">
          <img src={logo} className="h-16 md:h-20" alt="Logo" />

          <div className="flex space-x-12">
            {sections.map((id) => (
              <a key={id} href={`#${id}`} className={linkClass(id)}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden"
            >
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      <div className="h-2 bg-[#1e4d2b]" />
    </nav>
  );
};

export default Navbar;
