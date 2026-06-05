/**
 * TechBadge — pill badge showing a tech stack item.
 */

import { motion } from "framer-motion";

const CATEGORY_STYLES = {
  Frontend: {
    bg: "rgba(99, 102, 241, 0.1)",
    color: "#818cf8",
    border: "rgba(99, 102, 241, 0.2)",
    dot: "#818cf8",
  },
  Backend: {
    bg: "rgba(52, 211, 153, 0.1)",
    color: "#34d399",
    border: "rgba(52, 211, 153, 0.2)",
    dot: "#34d399",
  },
  "AI / CV": {
    bg: "rgba(167, 139, 250, 0.1)",
    color: "#a78bfa",
    border: "rgba(167, 139, 250, 0.2)",
    dot: "#a78bfa",
  },
};

const DEFAULT_STYLE = {
  bg: "rgba(113, 113, 122, 0.1)",
  color: "#a1a1aa",
  border: "rgba(113, 113, 122, 0.2)",
  dot: "#a1a1aa",
};

export default function TechBadge({ name, category, index }) {
  const styles = CATEGORY_STYLES[category] || DEFAULT_STYLE;

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="inline-flex items-center gap-2 text-sm font-medium"
      style={{
        borderRadius: "var(--radius-full)",
        border: `1px solid ${styles.border}`,
        background: styles.bg,
        color: styles.color,
        padding: "8px 16px",
      }}
    >
      <span
        className="inline-block h-1.5 w-1.5 rounded-full"
        style={{ background: styles.dot }}
      />
      {name}
    </motion.span>
  );
}
