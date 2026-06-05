/**
 * GestureCard — used on the About page to explain each gesture in detail.
 */

import { motion } from "framer-motion";

export default function GestureCard({ icon, title, gesture, detection, action, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card p-6"
      id={`gesture-card-${index}`}
    >
      <div className="mb-4 text-4xl">{icon}</div>
      <h3
        className="mb-1 text-lg font-semibold"
        style={{ color: "var(--color-fg)" }}
      >
        {title}
      </h3>
      <p
        className="mb-4 text-sm font-medium"
        style={{ color: "var(--color-primary)" }}
      >
        {gesture}
      </p>

      <div className="flex flex-col gap-4">
        <div>
          <p
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--color-fg-muted)" }}
          >
            Detection
          </p>
          <p
            className="mt-1 text-sm"
            style={{ color: "var(--color-fg-secondary)" }}
          >
            {detection}
          </p>
        </div>
        <div>
          <p
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--color-fg-muted)" }}
          >
            Action
          </p>
          <p
            className="mt-1 text-sm"
            style={{ color: "var(--color-fg-secondary)" }}
          >
            {action}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
