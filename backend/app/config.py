"""
Configuration constants for the AI Virtual Mouse System.
All tunable parameters live here for easy adjustment.
"""

import pyautogui

# ─── Screen Settings ─────────────────────────────────────────────
SCREEN_WIDTH, SCREEN_HEIGHT = pyautogui.size()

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

# ─── PyAutoGUI Safety ────────────────────────────────────────────
pyautogui.FAILSAFE = True   # Move mouse to top-left corner to abort
pyautogui.PAUSE = 0.01      # Tiny pause between PyAutoGUI calls
