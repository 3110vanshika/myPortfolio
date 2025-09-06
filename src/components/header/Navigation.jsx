"use client";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "./resiable-navbar";
import { useState } from "react";

export default function Navigation() {
  const navItems = [
    { name: "About", link: "#about" },
    { name: "Work", link: "#work" },
    { name: "Contact", link: "#contact" },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // ✅ Smooth scroll handler
  const handleScroll = (e, link) => {
    e.preventDefault();
    const section = document.querySelector(link);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="relative w-full my-5">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody className="hidden sm:flex items-center justify-between w-full px-6">
          <NavbarLogo />
          <div className="flex gap-6">
            {navItems.map((item, idx) => (
              <button
                key={`desktop-link-${idx}`}
                onClick={(e) => handleScroll(e, item.link)}
                className="text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white"
              >
                {item.name}
              </button>
            ))}
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav className="flex sm:hidden">
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navItems.map((item, idx) => (
              <button
                key={`mobile-link-${idx}`}
                onClick={(e) => handleScroll(e, item.link)}
                className="relative text-neutral-600 dark:text-neutral-300 block"
              >
                {item.name}
              </button>
            ))}
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </div>
  );
}
