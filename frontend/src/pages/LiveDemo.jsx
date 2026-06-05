/**
 * Live Demo Page — webcam feed with gesture tracking.
 */

import { useEffect } from "react";
import { motion } from "framer-motion";
import useWebSocket from "../hooks/useWebSocket";
import WebcamFeed from "../components/WebcamFeed";
import StatusIndicator from "../components/StatusIndicator";
import { GESTURE_LABELS, GESTURE_COLORS } from "../utils/constants";

const cardStyle = {
  borderRadius: "var(--radius-lg)",
  border: "1px solid var(--color-line)",
  background: "var(--color-bg-card)",
  padding: "20px",
};

const labelStyle = {
  color: "var(--color-fg-muted)",
  fontSize: "11px",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  marginBottom: "12px",
};

export default function LiveDemo() {
  const {
    isConnected, isTracking, frameData, error,
    connect, disconnect, startTracking, stopTracking, sendFrame,
  } = useWebSocket();

  useEffect(() => { connect(); return () => disconnect(); }, [connect, disconnect]);

  const gesture = frameData?.gesture || "none";
  const fps = frameData?.fps || 0;
  const handDetected = frameData?.hand_detected || false;

  return (
    <main style={{ paddingTop: "64px" }}>
      <div className="mx-auto max-w-6xl px-6 py-12">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <p style={{ color: "var(--color-primary)", fontSize: "13px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "8px" }}>Live Demo</p>
          <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--color-fg)" }}>Hand Gesture Tracking</h1>
          <p className="mt-2" style={{ color: "var(--color-fg-secondary)" }}>Connect to the backend for real-time hand gesture tracking.</p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2">
            <WebcamFeed
              frameBase64={frameData?.frame}
              isTracking={isTracking}
              onSendFrame={sendFrame}
            />
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {!isTracking ? (
                <button onClick={startTracking} disabled={!isConnected} className="btn btn-primary" id="btn-start" style={{ opacity: !isConnected ? 0.5 : 1, cursor: !isConnected ? "not-allowed" : "pointer" }}>▶ Start Tracking</button>
              ) : (
                <button onClick={stopTracking} className="btn" id="btn-stop" style={{ background: "rgba(248,113,113,0.1)", color: "var(--color-red)", border: "none" }}>■ Stop Tracking</button>
              )}
              {!isConnected && <button onClick={connect} className="btn btn-secondary" id="btn-reconnect">Reconnect</button>}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-col gap-4">
            <div style={cardStyle}>
              <h3 style={labelStyle}>Status</h3>
              <div className="flex flex-col gap-3">
                <StatusIndicator connected={isConnected} label={isConnected ? "Connected" : "Disconnected"} />
                <StatusIndicator connected={isTracking} label={isTracking ? "Tracking Active" : "Idle"} />
                <StatusIndicator connected={handDetected} label={handDetected ? "Hand Detected" : "No Hand"} />
              </div>
            </div>

            <div style={cardStyle}>
              <h3 style={labelStyle}>Active Gesture</h3>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center" style={{ borderRadius: "var(--radius-md)", backgroundColor: `${GESTURE_COLORS[gesture]}15` }}>
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: GESTURE_COLORS[gesture] }} />
                </div>
                <p className="text-sm font-semibold" style={{ color: "var(--color-fg)" }}>{GESTURE_LABELS[gesture]}</p>
              </div>
            </div>

            <div style={cardStyle}>
              <h3 style={labelStyle}>Performance</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold" style={{ color: "var(--color-fg)", fontVariantNumeric: "tabular-nums" }}>{fps}</span>
                <span className="text-sm" style={{ color: "var(--color-fg-muted)" }}>FPS</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full" style={{ background: "var(--color-bg-raised)" }}>
                <div className="h-full rounded-full transition-all duration-300" style={{ width: `${Math.min((fps / 30) * 100, 100)}%`, background: "var(--color-primary)" }} />
              </div>
            </div>

            <div style={cardStyle}>
              <h3 style={labelStyle}>Quick Guide</h3>
              <div className="flex flex-col gap-2 text-sm" style={{ color: "var(--color-fg-secondary)" }}>
                <p>👆 Pinch → Click</p>
                <p>✌️ 2 Fingers → Move</p>
                <p>🖐️ Open Palm → Scroll ↓</p>
                <p>🤏 Joined → Scroll ↑</p>
              </div>
            </div>

            {error && <div className="text-sm" style={{ ...cardStyle, borderColor: "rgba(248,113,113,0.3)", background: "rgba(248,113,113,0.05)", color: "var(--color-red)" }}>{error}</div>}
          </motion.div>
        </div>
      </div>
    </main>
  );
}
