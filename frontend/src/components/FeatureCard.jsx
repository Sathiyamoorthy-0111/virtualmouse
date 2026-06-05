/**
 * FeatureCard — displays a gesture feature with icon, title, and description.
 */

import { motion } from "framer-motion";

export default function FeatureCard({ icon, title, gesture, description, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card p-6"
      id={`feature-card-${index}`}
    >
      {/* Icon */}
      <div
        className="mb-4 flex h-12 w-12 items-center justify-center text-2xl"
        style={{
          borderRadius: "var(--radius-md)",
          background: "var(--color-primary-soft)",
        }}
      >
        {icon}
      </div>

      {/* Title */}
      <h3
        className="mb-1 text-lg font-semibold"
        style={{ color: "var(--color-fg)" }}
      >
        {title}
      </h3>

      {/* Gesture Label */}
      <p
        className="mb-3 text-sm font-medium"
        style={{ color: "var(--color-primary)" }}
      >
        {gesture}
      </p>

      {/* Description */}
      <p
        className="text-sm leading-relaxed"
        style={{ color: "var(--color-fg-secondary)" }}
      >
        {description}
      </p>
    </motion.div>
  );
}
