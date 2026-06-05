"""
Mouse Controller — translates gestures into system mouse actions.

Uses PyAutoGUI to:
  - Move the cursor (with smoothing)
  - Perform left-clicks
  - Scroll up / down

Note: On headless servers (e.g. Render), mouse actions are skipped
since there is no display or physical mouse to control.
"""

import time
from .config import (
    IS_HEADLESS,
    SCREEN_WIDTH, SCREEN_HEIGHT,
    SMOOTHING_FACTOR, FRAME_MARGIN,
    CLICK_COOLDOWN, SCROLL_COOLDOWN,
)

if not IS_HEADLESS:
    import pyautogui


class MouseController:
    """Executes mouse actions based on recognised gestures."""

    def __init__(self):
        # Previous smoothed cursor position
        self._prev_x = SCREEN_WIDTH / 2
        self._prev_y = SCREEN_HEIGHT / 2

        # Cooldown timestamps
        self._last_click_time = 0.0
        self._last_scroll_time = 0.0

    # ── Public API ────────────────────────────────────────────────

    def execute(self, gesture: str, index_pos: list):
        """
        Execute the mouse action corresponding to `gesture`.

        Parameters
        ----------
        gesture   : "click" | "move" | "scroll_down" | "scroll_up" | "none"
        index_pos : [norm_x, norm_y] — normalised index-finger-tip position
        """
        if IS_HEADLESS:
            return  # No mouse to control on headless servers

        if gesture == "move":
            self._move_cursor(index_pos)
        elif gesture == "click":
            # Don't move the cursor during click to prevent jitter/jumping
            self._click()
        elif gesture == "scroll_down":
            self._scroll(direction="down")
        elif gesture == "scroll_up":
            self._scroll(direction="up")
        # "none" → do nothing

    # ── Cursor Movement ───────────────────────────────────────────

    def _move_cursor(self, index_pos):
        """
        Map the normalised finger position to screen coordinates,
        apply smoothing, and move the cursor.
        """
        norm_x, norm_y = index_pos

        # Clamp to the usable frame region (removes edge jitter)
        norm_x = (norm_x - FRAME_MARGIN) / (1 - 2 * FRAME_MARGIN)
        norm_y = (norm_y - FRAME_MARGIN) / (1 - 2 * FRAME_MARGIN)
        norm_x = max(0.0, min(1.0, norm_x))
        norm_y = max(0.0, min(1.0, norm_y))

        # Map to screen pixels
        target_x = norm_x * SCREEN_WIDTH
        target_y = norm_y * SCREEN_HEIGHT

        # Apply exponential smoothing
        smooth_x = self._prev_x + (target_x - self._prev_x) * SMOOTHING_FACTOR
        smooth_y = self._prev_y + (target_y - self._prev_y) * SMOOTHING_FACTOR

        self._prev_x = smooth_x
        self._prev_y = smooth_y

        # Move mouse (disable PyAutoGUI's built-in tween for speed)
        pyautogui.moveTo(int(smooth_x), int(smooth_y), _pause=False)

    # ── Click ─────────────────────────────────────────────────────

    def _click(self):
        """Perform a left-click with cooldown to prevent rapid-fire."""
        now = time.time()
        if now - self._last_click_time > CLICK_COOLDOWN:
            pyautogui.click(_pause=False)
            self._last_click_time = now

    # ── Scroll ────────────────────────────────────────────────────

    def _scroll(self, direction: str):
        """Scroll up or down with cooldown."""
        now = time.time()
        if now - self._last_scroll_time > SCROLL_COOLDOWN:
            amount = -30 if direction == "down" else 30
            pyautogui.scroll(amount, _pause=False)
            self._last_scroll_time = now
