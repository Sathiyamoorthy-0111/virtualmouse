/**
 * WebcamFeed — captures webcam from the browser and displays
 * the processed frame returned by the backend.
 *
 * Flow:
 *  1. Browser opens webcam via getUserMedia
 *  2. Captures frames on a canvas at ~15 FPS
 *  3. Sends base64-encoded JPEG to backend via WebSocket
 *  4. Displays the processed frame (with hand landmarks) from backend
 */

import { useEffect, useRef, useState } from "react";

export default function WebcamFeed({ frameBase64, isTracking, onSendFrame }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const intervalRef = useRef(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState(null);

  // ── Start/Stop camera based on tracking state ────────────────
  useEffect(() => {
    if (isTracking) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => stopCamera();
  }, [isTracking]);

  // ── Start camera and frame capture loop ──────────────────────
  async function startCamera() {
    try {
      setCameraError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: "user" },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setCameraReady(true);
      }

      // Start capturing frames and sending to backend
      intervalRef.current = setInterval(() => {
        captureAndSend();
      }, 1000 / 15); // ~15 FPS
    } catch (err) {
      setCameraError(
        err.name === "NotAllowedError"
          ? "Camera access denied. Please allow camera permissions."
          : "Could not access camera. Make sure it's connected."
      );
      setCameraReady(false);
    }
  }

  function stopCamera() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraReady(false);
  }

  // ── Capture frame from video and send to backend ─────────────
  function captureAndSend() {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState < 2) return;

    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext("2d");

    // Mirror the video horizontally for natural feel
    ctx.translate(640, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, 640, 480);
    ctx.setTransform(1, 0, 0, 1, 0, 0); // Reset

    // Convert to base64 JPEG
    const dataUrl = canvas.toDataURL("image/jpeg", 0.7);
    const base64 = dataUrl.split(",")[1];

    if (onSendFrame && base64) {
      onSendFrame(base64);
    }
  }

  // ── Render ───────────────────────────────────────────────────
  // Show processed frame from backend if available, otherwise show local preview
  const showProcessedFrame = frameBase64 && isTracking;

  return (
    <div
      className="overflow-hidden"
      style={{
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--color-line)",
        background: "var(--color-bg-card)",
        position: "relative",
      }}
    >
      {/* Hidden video element for capturing webcam */}
      <video
        ref={videoRef}
        style={{ display: "none" }}
        playsInline
        muted
      />
      {/* Hidden canvas for frame extraction */}
      <canvas ref={canvasRef} style={{ display: "none" }} />

      {showProcessedFrame ? (
        /* Processed frame from backend with hand landmarks */
        <img
          src={`data:image/jpeg;base64,${frameBase64}`}
          alt="Webcam feed with hand tracking"
          style={{ aspectRatio: "4/3", width: "100%", objectFit: "cover" }}
        />
      ) : (
        /* Placeholder / camera preview */
        <div
          className="flex w-full items-center justify-center"
          style={{ aspectRatio: "4/3" }}
        >
          <div className="text-center">
            {cameraError ? (
              <>
                <div
                  className="mx-auto mb-3 flex h-16 w-16 items-center justify-center"
                  style={{
                    borderRadius: "var(--radius-lg)",
                    background: "rgba(248,113,113,0.1)",
                  }}
                >
                  <span style={{ fontSize: "32px" }}>⚠️</span>
                </div>
                <p className="text-sm" style={{ color: "var(--color-red)" }}>
                  {cameraError}
                </p>
              </>
            ) : (
              <>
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
                <p
                  className="text-sm"
                  style={{ color: "var(--color-fg-muted)" }}
                >
                  Webcam feed will appear here
                </p>
                <p
                  className="mt-1 text-xs"
                  style={{ color: "var(--color-fg-muted)" }}
                >
                  Click &quot;Start Tracking&quot; to begin
                </p>
              </>
            )}
          </div>
        </div>
      )}

      {/* Camera ready indicator */}
      {isTracking && cameraReady && !showProcessedFrame && (
        <div
          style={{
            position: "absolute",
            bottom: "12px",
            left: "12px",
            padding: "6px 12px",
            borderRadius: "var(--radius-md)",
            background: "rgba(0,0,0,0.6)",
            color: "#fff",
            fontSize: "12px",
          }}
        >
          📷 Camera active — Waiting for backend…
        </div>
      )}
    </div>
  );
}
