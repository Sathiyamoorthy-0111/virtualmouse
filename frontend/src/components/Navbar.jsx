/**
 * Navbar — top navigation bar.
 * Minimal, Apple-inspired. Fixed at top with blur backdrop.
 */

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/demo", label: "Live Demo" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      id="main-nav"
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "rgba(6, 6, 10, 0.75)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--color-line)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group" id="nav-logo">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-300"
            style={{
              background: "var(--color-primary-soft)",
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </div>
          <span
            className="hidden sm:block text-sm font-semibold tracking-tight"
            style={{ color: "var(--color-fg)" }}
          >
            AI Virtual Mouse
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden sm:flex items-center gap-1">
          {NAV_LINKS.map(({ to, label }) => {
            const isActive = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                id={`nav-${label.toLowerCase().replace(/\s/g, "-")}`}
                className="relative rounded-lg px-4 py-2 text-sm font-medium transition-colors"
                style={{
                  color: isActive
                    ? "var(--color-fg)"
                    : "var(--color-fg-muted)",
                }}
                onMouseEnter={(e) => {
                  if (!isActive)
                    e.currentTarget.style.color = "var(--color-fg-secondary)";
                }}
                onMouseLeave={(e) => {
                  if (!isActive)
                    e.currentTarget.style.color = "var(--color-fg-muted)";
                }}
              >
                {label}
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-lg"
                    style={{
                      zIndex: -1,
                      background: "var(--color-bg-raised)",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link to="/demo" className="btn btn-primary hidden sm:inline-flex" id="nav-cta" style={{ padding: "8px 20px", fontSize: "13px" }}>
            Try Demo
          </Link>

          {/* Mobile hamburger */}
          <button
            className="sm:hidden p-2 rounded-lg"
            onClick={() => setMobileOpen(!mobileOpen)}
            id="mobile-menu-toggle"
            style={{ color: "var(--color-fg)" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
              ) : (
                <>
                  <path d="M4 8h16M4 16h16" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="sm:hidden overflow-hidden"
            style={{
              borderTop: "1px solid var(--color-line)",
              background: "rgba(6, 6, 10, 0.95)",
            }}
          >
            <div className="px-6 py-4 flex flex-col gap-2">
              {NAV_LINKS.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 px-3 rounded-lg text-sm font-medium transition-colors"
                  style={{
                    color:
                      location.pathname === to
                        ? "var(--color-fg)"
                        : "var(--color-fg-muted)",
                    background:
                      location.pathname === to
                        ? "var(--color-bg-raised)"
                        : "transparent",
                  }}
                >
                  {label}
                </Link>
              ))}
              <Link
                to="/demo"
                onClick={() => setMobileOpen(false)}
                className="btn btn-primary mt-2"
                style={{ justifyContent: "center" }}
              >
                Try Demo
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
