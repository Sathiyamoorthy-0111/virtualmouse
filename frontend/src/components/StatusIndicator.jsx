/**
 * StatusIndicator — green/red dot with label showing connection status.
 */

export default function StatusIndicator({ connected, label }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`status-dot ${connected ? "active" : "inactive"}`}
      />
      <span
        className="text-sm"
        style={{ color: "var(--color-fg-secondary)" }}
      >
        {label}
      </span>
    </div>
  );
}
