/**
 * Home Page — product landing page.
 *
 * Sections:
 *   1. Hero
 *   2. Features (4 gesture cards)
 *   3. Architecture pipeline
 *   4. Tech stack
 *   5. CTA
 */

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import FeatureCard from "../components/FeatureCard";
import TechBadge from "../components/TechBadge";
import { FEATURES, TECH_STACK, ARCHITECTURE_STEPS } from "../utils/constants";

export default function Home() {
  return (
    <main style={{ paddingTop: "64px" }}>
      {/* ─── HERO ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden hero-gradient">
        {/* Subtle grid bg */}
        <div className="pointer-events-none absolute inset-0 grid-bg" />

        <div className="mx-auto max-w-6xl px-6 pb-24 pt-32 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 text-xs font-medium"
            style={{
              borderRadius: "var(--radius-full)",
              border: "1px solid var(--color-line)",
              background: "var(--color-bg-alt)",
              color: "var(--color-fg-secondary)",
              padding: "6px 16px",
            }}
          >
            <span className="status-dot active" />
            Powered by Computer Vision
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto max-w-3xl text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl"
            style={{ color: "var(--color-fg)" }}
          >
            Control your computer
            <br />
            <span className="gradient-text">with hand gestures</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed"
            style={{ color: "var(--color-fg-secondary)" }}
          >
            An AI-powered virtual mouse that uses real-time hand tracking to
            move your cursor, click, and scroll — no hardware needed.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/demo" className="btn btn-primary" id="hero-cta-demo">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
              </svg>
              Try Live Demo
            </Link>
            <Link to="/about" className="btn btn-secondary" id="hero-cta-about">
              Learn How It Works
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </motion.div>

          {/* Hero Visual — Stats Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mx-auto mt-16 max-w-3xl"
          >
            <div
              className="relative overflow-hidden glow-border"
              style={{
                borderRadius: "var(--radius-xl)",
                border: "1px solid var(--color-line)",
                background: "var(--color-bg-alt)",
                padding: "4px",
              }}
            >
              <div
                className="flex items-center justify-center"
                style={{
                  aspectRatio: "16/9",
                  borderRadius: "20px",
                  background: "linear-gradient(135deg, var(--color-bg-raised), var(--color-bg-alt))",
                }}
              >
                <div className="text-center">
                  <div className="mb-4 text-6xl animate-float">🖐️</div>
                  <p
                    className="text-lg font-medium"
                    style={{ color: "var(--color-fg)" }}
                  >
                    AI Virtual Mouse
                  </p>
                  <p
                    className="mt-1 text-sm"
                    style={{ color: "var(--color-fg-muted)" }}
                  >
                    Real-time hand gesture recognition
                  </p>
                  <div className="mt-6 flex items-center justify-center gap-8">
                    <div className="text-center">
                      <p
                        className="text-2xl font-bold"
                        style={{ color: "var(--color-primary)" }}
                      >
                        4
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "var(--color-fg-muted)" }}
                      >
                        Gestures
                      </p>
                    </div>
                    <div
                      className="h-8"
                      style={{
                        width: "1px",
                        background: "var(--color-line)",
                      }}
                    />
                    <div className="text-center">
                      <p
                        className="text-2xl font-bold"
                        style={{ color: "var(--color-green)" }}
                      >
                        30
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "var(--color-fg-muted)" }}
                      >
                        FPS
                      </p>
                    </div>
                    <div
                      className="h-8"
                      style={{
                        width: "1px",
                        background: "var(--color-line)",
                      }}
                    />
                    <div className="text-center">
                      <p
                        className="text-2xl font-bold"
                        style={{ color: "var(--color-amber)" }}
                      >
                        21
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "var(--color-fg-muted)" }}
                      >
                        Landmarks
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FEATURES ──────────────────────────────────────────── */}
      <section
        id="features"
        className="section-divider py-24"
        style={{ background: "rgba(12, 12, 18, 0.5)" }}
      >
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-14 text-center"
          >
            <p
              className="mb-2 text-sm font-semibold uppercase tracking-wider"
              style={{ color: "var(--color-primary)" }}
            >
              Features
            </p>
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--color-fg)" }}
            >
              Four gestures. Full control.
            </h2>
            <p
              className="mx-auto mt-4 max-w-lg"
              style={{ color: "var(--color-fg-secondary)" }}
            >
              Each gesture maps to a distinct mouse action, recognised in real time
              with sub-100ms latency.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2">
            {FEATURES.map((feature, i) => (
              <FeatureCard key={feature.id} {...feature} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── ARCHITECTURE ──────────────────────────────────────── */}
      <section className="section-divider py-24">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-14 text-center"
          >
            <p
              className="mb-2 text-sm font-semibold uppercase tracking-wider"
              style={{ color: "var(--color-primary)" }}
            >
              Architecture
            </p>
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--color-fg)" }}
            >
              How it works
            </h2>
          </motion.div>

          {/* Pipeline */}
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {ARCHITECTURE_STEPS.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group relative flex flex-col items-center text-center"
              >
                <div
                  className="mb-3 flex h-12 w-12 items-center justify-center text-sm font-bold transition-all duration-300"
                  style={{
                    borderRadius: "var(--radius-md)",
                    border: "1px solid var(--color-line)",
                    background: "var(--color-bg-raised)",
                    color: "var(--color-primary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--color-primary)";
                    e.currentTarget.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "var(--color-bg-raised)";
                    e.currentTarget.style.color = "var(--color-primary)";
                  }}
                >
                  {item.step}
                </div>
                <p
                  className="text-sm font-semibold"
                  style={{ color: "var(--color-fg)" }}
                >
                  {item.label}
                </p>
                <p
                  className="mt-1 text-xs"
                  style={{ color: "var(--color-fg-muted)" }}
                >
                  {item.description}
                </p>

                {/* Arrow connector (skip last) */}
                {i < ARCHITECTURE_STEPS.length - 1 && (
                  <div
                    className="absolute -right-2 top-6 hidden lg:block"
                    style={{ color: "var(--color-fg-muted)" }}
                  >
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TECH STACK ────────────────────────────────────────── */}
      <section
        className="section-divider py-24"
        style={{ background: "rgba(12, 12, 18, 0.5)" }}
      >
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-14 text-center"
          >
            <p
              className="mb-2 text-sm font-semibold uppercase tracking-wider"
              style={{ color: "var(--color-primary)" }}
            >
              Tech Stack
            </p>
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--color-fg)" }}
            >
              Built with modern tools
            </h2>
          </motion.div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {TECH_STACK.map((tech, i) => (
              <TechBadge key={tech.name} {...tech} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ───────────────────────────────────────────────── */}
      <section className="section-divider py-24">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--color-fg)" }}
            >
              Ready to try it?
            </h2>
            <p
              className="mx-auto mt-4 max-w-md"
              style={{ color: "var(--color-fg-secondary)" }}
            >
              Experience gesture-controlled computing. All you need is a webcam.
            </p>
            <Link
              to="/demo"
              className="btn btn-primary mt-8"
              id="cta-launch-demo"
              style={{ padding: "14px 32px" }}
            >
              Launch Live Demo
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
