
import { useEffect, useState } from "react";
import { Coffee, Menu, X } from "lucide-react";

import Button from "./UI/Button";
import { CAFE, NAV_LINKS } from "../constants";

export default function Navbar() {
  const [isSticky, setIsSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Handle sticky navbar
  // useEffect(() => {
  //   const handleScroll = () => {
  //     setIsSticky(window.scrollY > 40);
  //   };

  //   window.addEventListener("scroll", handleScroll);

  //   // Cleanup event listener
  //   return () => {
  //     window.removeEventListener("scroll", handleScroll);
  //   };
  // }, []);

  // Close mobile menu
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${isSticky ? "is-sticky" : ""}`} style={{position:'fixed'}}>
      <div className="cafe-wrap nav-inner">

        {/* Logo */}
        <a href="#top" className="wordmark">
          <Coffee />

          <span>
            {CAFE.name}
            <span className="text-primary">.</span>
            <small>{CAFE.tagline.toUpperCase()}</small>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="nav-links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">

          <Button href="#booking" arrow>
            Book a table
          </Button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="mobile-nav md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2 font-medium"
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
