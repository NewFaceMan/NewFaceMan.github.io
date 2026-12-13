"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollProgress } from "./motion/MotionWrappers";

const navItems = [
  { name: "Career", href: "#career" },
  { name: "Projects", href: "#project-experience" },
  { name: "Problem Solving", href: "#problem-solving" },
  { name: "Security", href: "#security-experience" },
  { name: "Learning", href: "#learning" },
  { name: "Contact", href: "#contact" },
];

export default function CyberNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pendingSection = useRef<string | null>(null);

  const revealSection = () => {
    const href = pendingSection.current;
    pendingSection.current = null;
    if (!href || href !== window.location.hash) return;
    // The closing menu can interrupt the browser's smooth anchor navigation.
    const section = document.getElementById(href.slice(1));
    if (!section) return;
    section.scrollIntoView({ behavior: "instant", block: "start" });
    section.focus({ preventScroll: true });
  };

  return (
    <>
    <ScrollProgress />
    <nav className="print-hide fixed top-0 w-full z-50 bg-bg/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <a
            href="#"
            className="text-lg font-bold text-heading tracking-tight"
          >
            박상우
          </a>

          <div className="hidden md:flex items-center gap-5 lg:gap-8 whitespace-nowrap">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm text-body hover:text-accent transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </div>

          <button
            className="md:hidden p-2 text-heading"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        <AnimatePresence onExitComplete={revealSection}>
          {isOpen && (
            <motion.div
              className="md:hidden py-4 space-y-1 border-t border-border overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block py-2 text-sm text-body hover:text-accent"
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    pendingSection.current = item.href;
                    setIsOpen(false);
                  }}
                >
                  {item.name}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
    </>
  );
}
