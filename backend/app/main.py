"""
FastAPI main application.

- CORS middleware for frontend access
- Health / status REST endpoints
- WebSocket route for real-time streaming
"""

from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
from .websocket import websocket_endpoint
import cv2

# ─── App Instance ─────────────────────────────────────────────────
app = FastAPI(
    title="AI Virtual Mouse API",
    description="Real-time hand gesture recognition for virtual mouse control",
    version="1.0.0",
)

# ─── CORS — allow frontend origins ───────────────────────────────
# Using allow_origin_regex to match any localhost port.
# This avoids the known Starlette issue where allow_origins=["*"]
# rejects WebSocket upgrade requests with 403 Forbidden.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:3000",
    ],
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?|https://.*\.onrender\.com|https://.*\.vercel\.app|https://.*\.netlify\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── REST Endpoints ──────────────────────────────────────────────

@app.get("/", tags=["Health"])
async def root():
    """Health-check endpoint."""
    return {"status": "ok", "message": "AI Virtual Mouse API is running"}


@app.get("/api/status", tags=["Status"])
async def system_status():
    """Return whether a camera is available on this machine."""
    camera_available = False
    try:
        cap = cv2.VideoCapture(0)
        if cap.isOpened():
            camera_available = True
            cap.release()
    except Exception:
        pass

    return {
        "camera_available": camera_available,
        "version": "1.0.0",
    }

# ─── WebSocket Route ─────────────────────────────────────────────

@app.websocket("/ws")
async def ws_route(websocket: WebSocket):
    """WebSocket endpoint for real-time gesture streaming."""
    await websocket_endpoint(websocket)
