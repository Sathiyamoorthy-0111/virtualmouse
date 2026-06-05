/**
 * About Page — explains how the AI Virtual Mouse works.
 */

import { motion } from "framer-motion";
import GestureCard from "../components/GestureCard";

const GESTURES = [
  { icon: "👆", title: "Click Action", gesture: "Thumb + Index Pinch", detection: "Euclidean distance between thumb tip (landmark 4) and index tip (landmark 8) falls below the pinch threshold.", action: "PyAutoGUI performs a left click at the current cursor position." },
  { icon: "✌️", title: "Cursor Movement", gesture: "Index + Middle Finger Up", detection: "Index and middle fingertips are above their PIP joints while ring, pinky, and thumb are down.", action: "Index finger position is mapped to screen coordinates with exponential smoothing to reduce jitter." },
  { icon: "🖐️", title: "Scroll Down", gesture: "Open Palm — All 5 Fingers", detection: "All five fingertips are above their respective PIP joints, indicating an open palm.", action: "PyAutoGUI scrolls down by 3 units with a cooldown to prevent over-scrolling." },
  { icon: "🤏", title: "Scroll Up", gesture: "All Fingers Joined", detection: "Maximum distance between any pair of fingertips is below the joined threshold.", action: "PyAutoGUI scrolls up by 3 units with a cooldown to prevent over-scrolling." },
];

const PIPELINE = [
  { step: "1", title: "Frame Capture", desc: "OpenCV reads frames from your webcam at 30 FPS. Each frame is flipped horizontally for a mirror effect." },
  { step: "2", title: "Colour Conversion", desc: "Frames are converted from BGR to RGB colour space, as required by MediaPipe's processing pipeline." },
  { step: "3", title: "Hand Detection", desc: "MediaPipe Hands detects the hand and returns 21 3D landmarks with x, y, z normalised coordinates." },
  { step: "4", title: "Gesture Classification", desc: "Custom logic analyses finger positions to classify one of four gestures: click, move, scroll down, or scroll up." },
  { step: "5", title: "Mouse Execution", desc: "PyAutoGUI translates the recognised gesture into a system mouse action with smoothing and cooldowns." },
  { step: "6", title: "WebSocket Stream", desc: "The processed frame and gesture metadata are streamed to the React frontend via WebSocket at real-time speeds." },
];

const cardStyle = {
  borderRadius: "var(--radius-lg)",
  border: "1px solid var(--color-line)",
  background: "var(--color-bg-card)",
};

export default function About() {
  return (
    <main style={{ paddingTop: "64px" }}>
      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-16 text-center">
          <p style={{ color: "var(--color-primary)", fontSize: "13px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "8px" }}>About</p>
          <h1 className="text-4xl font-bold tracking-tight" style={{ color: "var(--color-fg)" }}>How It Works</h1>
          <p className="mx-auto mt-4 max-w-xl" style={{ color: "var(--color-fg-secondary)" }}>A deep dive into the computer vision pipeline that powers the AI Virtual Mouse system.</p>
        </motion.div>

        {/* MediaPipe Section */}
        <section className="mb-20">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <h2 className="text-2xl font-bold" style={{ color: "var(--color-fg)" }}>MediaPipe Hand Tracking</h2>
            <p className="mt-3 max-w-2xl" style={{ color: "var(--color-fg-secondary)" }}>Google&apos;s MediaPipe provides a pre-trained ML model that detects hands in real time and returns 21 landmarks per hand.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ ...cardStyle, padding: "32px" }}>
            <div className="grid gap-6 sm:grid-cols-3">
              <div>
                <p className="text-3xl font-bold" style={{ color: "var(--color-primary)" }}>21</p>
                <p className="mt-1 text-sm" style={{ color: "var(--color-fg-muted)" }}>Hand landmarks per frame</p>
              </div>
              <div>
                <p className="text-3xl font-bold" style={{ color: "var(--color-green)" }}>30+</p>
                <p className="mt-1 text-sm" style={{ color: "var(--color-fg-muted)" }}>Frames per second</p>
              </div>
              <div>
                <p className="text-3xl font-bold" style={{ color: "var(--color-amber)" }}>{"<100ms"}</p>
                <p className="mt-1 text-sm" style={{ color: "var(--color-fg-muted)" }}>Detection latency</p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Pipeline */}
        <section className="mb-20">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <h2 className="text-2xl font-bold" style={{ color: "var(--color-fg)" }}>Processing Pipeline</h2>
            <p className="mt-3 max-w-2xl" style={{ color: "var(--color-fg-secondary)" }}>Every webcam frame goes through this six-step pipeline before a mouse action is executed.</p>
          </motion.div>

          <div className="flex flex-col gap-4">
            {PIPELINE.map((item, i) => (
              <motion.div key={item.step} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="flex gap-5" style={{ ...cardStyle, padding: "20px" }}>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center text-sm font-bold" style={{ borderRadius: "var(--radius-md)", background: "var(--color-primary-soft)", color: "var(--color-primary)" }}>
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold" style={{ color: "var(--color-fg)" }}>{item.title}</h3>
                  <p className="mt-1 text-sm" style={{ color: "var(--color-fg-secondary)" }}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Gesture Details */}
        <section>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <h2 className="text-2xl font-bold" style={{ color: "var(--color-fg)" }}>Gesture Recognition</h2>
            <p className="mt-3 max-w-2xl" style={{ color: "var(--color-fg-secondary)" }}>Each gesture is detected by analysing the relative positions of the 21 hand landmarks.</p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2">
            {GESTURES.map((g, i) => (
              <GestureCard key={g.title} {...g} index={i} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
