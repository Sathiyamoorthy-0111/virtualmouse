/**
 * Footer — minimal site footer.
 */

export default function Footer() {
  return (
    <footer
      className="section-divider"
      style={{ background: "var(--color-bg)" }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p
          className="text-sm"
          style={{ color: "var(--color-fg-muted)" }}
        >
          © {new Date().getFullYear()} AI Virtual Mouse System. Built with
          OpenCV & MediaPipe.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-colors hover:underline"
            style={{ color: "var(--color-fg-muted)" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--color-fg-secondary)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--color-fg-muted)")
            }
          >
            GitHub
          </a>
          <a
            href="https://mediapipe.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-colors hover:underline"
            style={{ color: "var(--color-fg-muted)" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--color-fg-secondary)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--color-fg-muted)")
            }
          >
            MediaPipe
          </a>
        </div>
      </div>
    </footer>
  );
}
