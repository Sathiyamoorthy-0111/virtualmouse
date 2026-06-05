"""
Configuration constants for the AI Virtual Mouse System.
All tunable parameters live here for easy adjustment.
"""

import os
import sys

# ─── Environment Detection ──────────────────────────────────────
# Detect if we're running on a headless server (e.g. Render)
# PyAutoGUI requires a display; skip it on headless environments.
IS_HEADLESS = bool(os.environ.get("RENDER")) or (
    sys.platform.startswith("linux") and not os.environ.get("DISPLAY")
)

# ─── Screen Settings ─────────────────────────────────────────────
if not IS_HEADLESS:
    import pyautogui
    SCREEN_WIDTH, SCREEN_HEIGHT = pyautogui.size()
    # ─── PyAutoGUI Safety ────────────────────────────────────────────
    pyautogui.FAILSAFE = True   # Move mouse to top-left corner to abort
    pyautogui.PAUSE = 0.01      # Tiny pause between PyAutoGUI calls
else:
    # Sensible defaults for headless environments
    SCREEN_WIDTH, SCREEN_HEIGHT = 1920, 1080

# ─── Camera Settings ─────────────────────────────────────────────
CAMERA_WIDTH = 640
CAMERA_HEIGHT = 480
CAMERA_INDEX = 0  # Default webcam

# ─── Gesture Thresholds ──────────────────────────────────────────
# Distance (normalised) between thumb-tip and index-tip to register a click
PINCH_THRESHOLD = 0.05

# Minimum finger-tip-to-MCP vertical distance to count a finger as "up"
FINGER_UP_THRESHOLD = 0.03

# Threshold for "all fingers joined" (scroll-up gesture)
FINGERS_JOINED_THRESHOLD = 0.06

# ─── Cursor Smoothing ────────────────────────────────────────────
# Lower = smoother but more lag  |  Higher = responsive but jittery
SMOOTHING_FACTOR = 0.35

# Frame region to map hand coordinates to screen (avoids edge jitter)
FRAME_MARGIN = 0.1  # 10 % margin on each side

# ─── Performance ──────────────────────────────────────────────────
# MediaPipe detection / tracking confidence
MIN_DETECTION_CONFIDENCE = 0.7
MIN_TRACKING_CONFIDENCE = 0.7

# Target FPS for the processing loop
TARGET_FPS = 30

# Click cooldown in seconds (prevents accidental double-clicks)
CLICK_COOLDOWN = 0.4

# Scroll cooldown in seconds
SCROLL_COOLDOWN = 0.3
