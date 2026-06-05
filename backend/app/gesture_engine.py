"""
Gesture Engine — the brain of the virtual mouse.

Responsibilities:
  1. Capture webcam frames via OpenCV (local mode)
     OR process frames sent from the browser (remote/headless mode)
  2. Detect hand landmarks via MediaPipe
  3. Classify the current gesture
  4. Return processed frame + gesture metadata
"""

import cv2
import numpy as np
import mediapipe as mp
import time
import base64
from .config import (
    CAMERA_WIDTH, CAMERA_HEIGHT, CAMERA_INDEX,
    MIN_DETECTION_CONFIDENCE, MIN_TRACKING_CONFIDENCE,
    PINCH_THRESHOLD, FINGER_UP_THRESHOLD, FINGERS_JOINED_THRESHOLD,
)

# ─── MediaPipe Setup ─────────────────────────────────────────────
mp_hands = mp.solutions.hands
mp_drawing = mp.solutions.drawing_utils
mp_drawing_styles = mp.solutions.drawing_styles

# Landmark indices
WRIST = 0
THUMB_TIP = 4
INDEX_TIP = 8
MIDDLE_TIP = 12
RING_TIP = 16
PINKY_TIP = 20

# PIP (proximal interphalangeal) joint indices — the "knuckle" below each tip
INDEX_PIP = 6
MIDDLE_PIP = 10
RING_PIP = 14
PINKY_PIP = 18

# Thumb uses IP joint instead
THUMB_IP = 3


class GestureEngine:
    """Processes webcam frames and classifies hand gestures."""

    def __init__(self):
        self.cap = None
        self.hands = None
        self.running = False

        # FPS tracking
        self._prev_time = 0
        self.fps = 0.0

    # ── Lifecycle ─────────────────────────────────────────────────

    def start(self):
        """Open the webcam and initialise MediaPipe (local mode)."""
        if self.running:
            return

        self.cap = cv2.VideoCapture(CAMERA_INDEX)
        self.cap.set(cv2.CAP_PROP_FRAME_WIDTH, CAMERA_WIDTH)
        self.cap.set(cv2.CAP_PROP_FRAME_HEIGHT, CAMERA_HEIGHT)

        self.hands = mp_hands.Hands(
            static_image_mode=False,
            max_num_hands=1,
            min_detection_confidence=MIN_DETECTION_CONFIDENCE,
            min_tracking_confidence=MIN_TRACKING_CONFIDENCE,
        )
        self.running = True

    def start_headless(self):
        """Initialise MediaPipe only — no webcam (remote/headless mode)."""
        if self.running:
            return

        self.hands = mp_hands.Hands(
            static_image_mode=False,
            max_num_hands=1,
            min_detection_confidence=MIN_DETECTION_CONFIDENCE,
            min_tracking_confidence=MIN_TRACKING_CONFIDENCE,
        )
        self.running = True

    def stop(self):
        """Release resources."""
        self.running = False
        if self.cap and self.cap.isOpened():
            self.cap.release()
            self.cap = None
        if self.hands:
            self.hands.close()
            self.hands = None

    # ── Main Processing (Local Mode) ─────────────────────────────

    def process_frame(self):
        """
        Capture one frame from local webcam, detect the hand, classify gesture.

        Returns
        -------
        dict with keys:
            frame       : base64-encoded JPEG string (or None)
            gesture     : str — "click" | "move" | "scroll_down" | "scroll_up" | "none"
            hand_detected : bool
            fps         : float
            landmarks   : list of [x, y] normalised coords (21 points) or []
            index_pos   : [norm_x, norm_y] of index finger tip (for cursor mapping)
        """
        if not self.running or not self.cap or not self.cap.isOpened():
            return self._empty_result()

        success, frame = self.cap.read()
        if not success:
            return self._empty_result()

        # Flip horizontally so it feels like a mirror
        frame = cv2.flip(frame, 1)

        return self._process_frame_image(frame)

    # ── Browser Frame Processing (Remote/Headless Mode) ──────────

    def process_browser_frame(self, frame_b64):
        """
        Process a base64-encoded JPEG frame sent from the browser.

        Parameters
        ----------
        frame_b64 : str — base64-encoded JPEG image

        Returns
        -------
        Same dict as process_frame()
        """
        if not self.running or not self.hands:
            return self._empty_result()

        try:
            # Decode base64 → numpy array → OpenCV image
            img_bytes = base64.b64decode(frame_b64)
            nparr = np.frombuffer(img_bytes, np.uint8)
            frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

            if frame is None:
                return self._empty_result()

            return self._process_frame_image(frame)

        except Exception:
            return self._empty_result()

    # ── Shared Frame Processing ──────────────────────────────────

    def _process_frame_image(self, frame):
        """Process an OpenCV frame image: detect hand, classify gesture, annotate."""
        # Convert BGR → RGB for MediaPipe
        rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        results = self.hands.process(rgb_frame)

        gesture = "none"
        hand_detected = False
        landmarks_list = []
        index_pos = [0.0, 0.0]

        if results.multi_hand_landmarks:
            hand_landmarks = results.multi_hand_landmarks[0]
            hand_detected = True

            # Draw landmarks on the frame
            mp_drawing.draw_landmarks(
                frame,
                hand_landmarks,
                mp_hands.HAND_CONNECTIONS,
                mp_drawing_styles.get_default_hand_landmarks_style(),
                mp_drawing_styles.get_default_hand_connections_style(),
            )

            # Extract normalised landmarks as [[x, y], ...]
            landmarks_list = [
                [lm.x, lm.y] for lm in hand_landmarks.landmark
            ]

            # Index finger tip position (used for cursor movement)
            index_pos = landmarks_list[INDEX_TIP]

            # Classify gesture
            gesture = self._classify_gesture(landmarks_list)

        # Draw gesture label on frame
        self._draw_overlay(frame, gesture, hand_detected)

        # Calculate FPS
        current_time = time.time()
        if self._prev_time > 0:
            self.fps = 1.0 / max(current_time - self._prev_time, 0.001)
        self._prev_time = current_time

        # Encode frame as JPEG → base64
        _, buffer = cv2.imencode('.jpg', frame, [cv2.IMWRITE_JPEG_QUALITY, 70])
        frame_b64 = base64.b64encode(buffer).decode('utf-8')

        return {
            "frame": frame_b64,
            "gesture": gesture,
            "hand_detected": hand_detected,
            "fps": round(self.fps, 1),
            "landmarks": landmarks_list,
            "index_pos": index_pos,
        }

    # ── Gesture Classification ────────────────────────────────────

    def _classify_gesture(self, lm):
        """
        Classify gesture from 21 normalised landmarks.

        Priority order (first match wins):
            1. Click   — thumb + index pinch
            2. Move    — index + middle up, others down
            3. Scroll Down — all 5 fingers open
            4. Scroll Up   — all fingers joined / fist
        """

        # 1. CLICK — pinch between thumb tip and index tip
        pinch_dist = self._distance(lm[THUMB_TIP], lm[INDEX_TIP])
        if pinch_dist < PINCH_THRESHOLD:
            return "click"

        # Count which fingers are up
        fingers_up = self._count_fingers_up(lm)

        # 2. MOVE — only index + middle are up
        if fingers_up == [False, True, True, False, False]:
            return "move"

        # 3. SCROLL DOWN — all 5 fingers open
        if all(fingers_up):
            return "scroll_down"

        # 4. SCROLL UP — 4 fingers open, thumb closed
        if fingers_up == [False, True, True, True, True]:
            return "scroll_up"

        return "none"

    def _count_fingers_up(self, lm):
        """
        Returns a list of 5 booleans: [thumb, index, middle, ring, pinky].
        True = finger is extended / up.
        """
        fingers = []

        # Thumb: compare tip.x vs IP.x (works for right hand in mirror mode)
        # Since frame is flipped, thumb-up means tip is to the LEFT of IP
        fingers.append(lm[THUMB_TIP][0] < lm[THUMB_IP][0])

        # Other fingers: tip.y < PIP.y means finger is up
        for tip, pip in [
            (INDEX_TIP, INDEX_PIP),
            (MIDDLE_TIP, MIDDLE_PIP),
            (RING_TIP, RING_PIP),
            (PINKY_TIP, PINKY_PIP),
        ]:
            fingers.append(lm[tip][1] < lm[pip][1] - FINGER_UP_THRESHOLD)

        return fingers

    def _fingers_joined(self, lm):
        """Check if all fingertips are close together (fist / joined gesture)."""
        tips = [lm[THUMB_TIP], lm[INDEX_TIP], lm[MIDDLE_TIP], lm[RING_TIP], lm[PINKY_TIP]]
        # Calculate max distance between any pair of fingertips
        max_dist = 0.0
        for i in range(len(tips)):
            for j in range(i + 1, len(tips)):
                d = self._distance(tips[i], tips[j])
                if d > max_dist:
                    max_dist = d
        return max_dist < FINGERS_JOINED_THRESHOLD

    # ── Utilities ─────────────────────────────────────────────────

    @staticmethod
    def _distance(p1, p2):
        """Euclidean distance between two [x, y] points."""
        return np.sqrt((p1[0] - p2[0]) ** 2 + (p1[1] - p2[1]) ** 2)

    def _draw_overlay(self, frame, gesture, hand_detected):
        """Draw gesture name and status on the frame."""
        h, w, _ = frame.shape

        # Gesture label
        label = gesture.upper().replace("_", " ")
        color = (0, 255, 0) if hand_detected else (0, 0, 255)

        cv2.putText(frame, f"Gesture: {label}", (10, 30),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.8, color, 2)
        cv2.putText(frame, f"FPS: {self.fps:.0f}", (10, 60),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 1)

        # Hand status indicator
        status_color = (0, 200, 0) if hand_detected else (0, 0, 200)
        cv2.circle(frame, (w - 20, 20), 8, status_color, -1)

    def _empty_result(self):
        """Return a result dict when no frame is available."""
        return {
            "frame": None,
            "gesture": "none",
            "hand_detected": False,
            "fps": 0.0,
            "landmarks": [],
            "index_pos": [0.0, 0.0],
        }
