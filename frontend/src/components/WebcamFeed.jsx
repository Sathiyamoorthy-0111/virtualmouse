/**
 * WebcamFeed — renders the base64-encoded JPEG frame from the backend.
 */

export default function WebcamFeed({ frameBase64 }) {
  if (!frameBase64) {
    return (
      <div
        className="flex w-full items-center justify-center"
        style={{
          aspectRatio: "16/9",
          borderRadius: "var(--radius-lg)",
          border: "1px solid var(--color-line)",
          background: "var(--color-bg-card)",
        }}
      >
        <div className="text-center">
          <div
            className="mx-auto mb-3 flex h-16 w-16 items-center justify-center"
            style={{
              borderRadius: "var(--radius-lg)",
              background: "var(--color-bg-raised)",
            }}
          >
            <svg
              className="h-8 w-8"
              style={{ color: "var(--color-fg-muted)" }}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z"
              />
            </svg>
          </div>
          <p className="text-sm" style={{ color: "var(--color-fg-muted)" }}>
            Webcam feed will appear here
          </p>
          <p
            className="mt-1 text-xs"
            style={{ color: "var(--color-fg-muted)" }}
          >
            Click &quot;Start Tracking&quot; to begin
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="overflow-hidden"
      style={{
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--color-line)",
        background: "var(--color-bg-card)",
      }}
    >
      <img
        src={`data:image/jpeg;base64,${frameBase64}`}
        alt="Webcam feed with hand tracking"
        style={{ aspectRatio: "16/9", width: "100%", objectFit: "cover" }}
      />
    </div>
  );
}
