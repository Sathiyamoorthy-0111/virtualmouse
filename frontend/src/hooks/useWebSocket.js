/**
 * useWebSocket — custom hook for managing WebSocket connections.
 *
 * Handles:
 *  - Connection / disconnection
 *  - Auto-reconnect on drop
 *  - Sending start/stop commands
 *  - Sending webcam frames to backend for processing
 *  - Parsing incoming frame data
 */

import { useState, useEffect, useRef, useCallback } from "react";
import { WS_URL } from "../utils/constants";

export default function useWebSocket() {
  const [isConnected, setIsConnected] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  const [frameData, setFrameData] = useState(null);
  const [error, setError] = useState(null);

  const wsRef = useRef(null);
  const reconnectTimer = useRef(null);
  const isConnectingRef = useRef(false);

  // ── Connect ──────────────────────────────────────────────────

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN || isConnectingRef.current) return;

    try {
      isConnectingRef.current = true;
      const ws = new WebSocket(WS_URL);

      ws.onopen = () => {
        setIsConnected(true);
        setError(null);
        isConnectingRef.current = false;
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);

          if (data.type === "frame_data") {
            setFrameData(data);
          } else if (data.type === "started") {
            setIsTracking(true);
          } else if (data.type === "stopped") {
            setIsTracking(false);
          } else if (data.type === "error") {
            setError(data.message);
          }
        } catch {
          // Ignore non-JSON messages
        }
      };

      ws.onclose = () => {
        setIsConnected(false);
        setIsTracking(false);
        isConnectingRef.current = false;

        // Auto-reconnect after 3 seconds
        clearTimeout(reconnectTimer.current);
        reconnectTimer.current = setTimeout(() => {
          connect();
        }, 3000);
      };

      ws.onerror = () => {
        setError("Connection failed. Is the backend running?");
        isConnectingRef.current = false;
        // Don't close here, wait for onclose to fire
      };

      wsRef.current = ws;
    } catch (err) {
      setError("Failed to create WebSocket connection.");
      isConnectingRef.current = false;
    }
  }, []);

  // ── Disconnect ───────────────────────────────────────────────

  const disconnect = useCallback(() => {
    clearTimeout(reconnectTimer.current);
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    setIsConnected(false);
    setIsTracking(false);
    isConnectingRef.current = false;
    setFrameData(null);
  }, []);

  // ── Start / Stop Tracking ────────────────────────────────────

  const startTracking = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ action: "start_tracking" }));
    }
  }, []);

  const stopTracking = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ action: "stop_tracking" }));
    }
  }, []);

  // ── Send Frame ───────────────────────────────────────────────

  const sendFrame = useCallback((base64Frame) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        action: "frame",
        frame: base64Frame,
      }));
    }
  }, []);

  // ── Cleanup on unmount ───────────────────────────────────────

  useEffect(() => {
    return () => {
      clearTimeout(reconnectTimer.current);
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  return {
    isConnected,
    isTracking,
    frameData,
    error,
    connect,
    disconnect,
    startTracking,
    stopTracking,
    sendFrame,
  };
}
