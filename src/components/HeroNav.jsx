
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "About Me", id: "about" },
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Technical Skills", id: "skills" },
    // { label: "AI Work", id: "aiwork" },
    { label: "Contact", id: "contact" },
  ];

  const scrollTo = (id) => {
    setMenuOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <nav className="portfolio-nav" aria-label="Main navigation">

      {/* Portfolio Logo */}
      <a href="#home" className="portfolio-logo">
        SK<span>.</span>
        <small>Portfolio</small>
      </a>

      {/* Desktop Navigation */}
      <div className="desktop-nav">
        {navItems.map((item) => (
          <motion.button
            type="button"
            key={item.id}
            className="nav-link-btn"
            onClick={() => scrollTo(item.id)}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            {item.label}
          </motion.button>
        ))}
      </div>

      {/* Mobile Hamburger Button */}
      <button
        type="button"
        className={`menu-toggle ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
      >
        <span />
        <span />
        <span />
      </button>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-nav"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {navItems.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="mobile-nav-link"
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
}
