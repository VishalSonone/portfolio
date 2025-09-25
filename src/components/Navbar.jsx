import React, { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  HiOutlineMenu,
  HiX,
  HiHome,
  HiUser,
  HiCode,
  HiFolder,
  HiMail,
} from "react-icons/hi";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  const navLinks = [
    { id: "home", label: "Home", icon: <HiHome className="inline-block mr-1" /> },
    { id: "about", label: "About", icon: <HiUser className="inline-block mr-1" /> },
    { id: "skills", label: "Skills", icon: <HiCode className="inline-block mr-1" /> },
    { id: "projects", label: "Projects", icon: <HiFolder className="inline-block mr-1" /> },
    { id: "contact", label: "Contact", icon: <HiMail className="inline-block mr-1" /> },
  ];

  // Track scroll progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Observe sections for active nav
  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((link) =>
        document.getElementById(link.id)
      );
      const scrollY = window.scrollY + 120; // offset for navbar height

      for (let sec of sections) {
        if (
          sec &&
          scrollY >= sec.offsetTop &&
          scrollY < sec.offsetTop + sec.offsetHeight
        ) {
          setActive(sec.id);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll to section
  const handleNavClick = (e, id) => {
    e.preventDefault();
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setActive(id);
      setOpen(false);
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50"
        style={{ scaleX }}
      />

      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="fixed top-0 left-0 w-full z-40 bg-white/95 backdrop-blur shadow"
      >
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "home")}
              className="flex items-center gap-2 font-semibold text-lg text-primary"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-primary to-primary-dark flex items-center justify-center text-white font-bold">
                V
              </div>
              <span className="hidden sm:inline">Vishal</span>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex space-x-6 items-center">
              {navLinks.map((link) => (
                <div key={link.id} className="relative">
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className={`flex items-center gap-1 pb-1 transition ${
                      active === link.id
                        ? "text-primary font-medium"
                        : "text-secondary hover:text-primary"
                    }`}
                  >
                    {link.icon}
                    {link.label}
                  </a>
                  {active === link.id && (
                    <motion.div
                      layoutId="underline"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-primary rounded"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <button onClick={() => setOpen(!open)}>
                {open ? (
                  <HiX className="w-6 h-6 text-primary" />
                ) : (
                  <HiOutlineMenu className="w-6 h-6 text-primary" />
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="md:hidden bg-white/95 px-4 pb-4 space-y-2"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`flex items-center gap-2 ${
                  active === link.id
                    ? "text-primary font-medium"
                    : "text-secondary hover:text-primary"
                }`}
              >
                {link.icon}
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </motion.header>
    </>
  );
}
