/**
 * Application constants.
 */

// Detect environment: use Render backend in production, localhost for local dev
const isLocalDev = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";

// WebSocket URL
export const WS_URL = import.meta.env.VITE_WS_URL || (isLocalDev
  ? "ws://localhost:8000/ws"
  : "wss://virtualmouse-v39x.onrender.com/ws");

// API base URL
export const API_URL = import.meta.env.VITE_API_URL || (isLocalDev
  ? "http://localhost:8000"
  : "https://virtualmouse-v39x.onrender.com");

// Gesture labels
export const GESTURE_LABELS = {
  click: "Left Click",
  move: "Cursor Move",
  scroll_down: "Scroll Down",
  scroll_up: "Scroll Up",
  none: "No Gesture",
};

// Gesture colours (for status display)
export const GESTURE_COLORS = {
  click: "#3b82f6",
  move: "#22c55e",
  scroll_down: "#f59e0b",
  scroll_up: "#a855f7",
  none: "#71717a",
};

// Feature list for home page
export const FEATURES = [
  {
    id: "click",
    title: "Click Action",
    gesture: "Thumb + Index Finger Pinch",
    description: "Pinch your thumb and index finger together to perform a left click. Open apps, select files, and interact with your desktop.",
    icon: "👆",
  },
  {
    id: "move",
    title: "Cursor Movement",
    gesture: "Index + Middle Finger Up",
    description: "Raise your index and middle fingers to smoothly control the cursor. Advanced motion interpolation reduces jitter.",
    icon: "✌️",
  },
  {
    id: "scroll_down",
    title: "Scroll Down",
    gesture: "Open Palm — 5 Fingers",
    description: "Show all five fingers to scroll the page down. Natural, intuitive gesture for browsing content.",
    icon: "🖐️",
  },
  {
    id: "scroll_up",
    title: "Scroll Up",
    gesture: "All Fingers Joined",
    description: "Bring all fingertips together to scroll up. Quick navigation without touching the keyboard.",
    icon: "🤏",
  },
];

// Tech stack for home page
export const TECH_STACK = [
  { name: "React", category: "Frontend" },
  { name: "Vite", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Framer Motion", category: "Frontend" },
  { name: "FastAPI", category: "Backend" },
  { name: "WebSockets", category: "Backend" },
  { name: "OpenCV", category: "AI / CV" },
  { name: "MediaPipe", category: "AI / CV" },
  { name: "NumPy", category: "AI / CV" },
  { name: "PyAutoGUI", category: "AI / CV" },
];

// Architecture steps
export const ARCHITECTURE_STEPS = [
  { step: 1, label: "Webcam", description: "Camera captures real-time video frames" },
  { step: 2, label: "OpenCV", description: "Processes and prepares each frame" },
  { step: 3, label: "MediaPipe", description: "Detects 21 hand landmarks" },
  { step: 4, label: "Gesture AI", description: "Classifies the hand gesture" },
  { step: 5, label: "PyAutoGUI", description: "Executes the mouse action" },
  { step: 6, label: "WebSocket", description: "Streams data to the frontend" },
];
