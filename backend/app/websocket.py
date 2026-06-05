"""
WebSocket handler for streaming processed webcam frames
and gesture data to the frontend in real time.

Supports two modes:
  1. LOCAL mode  — backend captures webcam via OpenCV (when camera is available)
  2. REMOTE mode — browser captures webcam, sends frames to backend for processing
"""

import asyncio
import json
import base64
import numpy as np
import cv2
from fastapi import WebSocket, WebSocketDisconnect
from .gesture_engine import GestureEngine
from .mouse_controller import MouseController
from .config import TARGET_FPS, IS_HEADLESS


class JsonEncoder(json.JSONEncoder):
    """Handle numpy/float types that standard json can't serialise."""
    def default(self, obj):
        try:
            return float(obj)
        except (TypeError, ValueError):
            return super().default(obj)


async def websocket_endpoint(websocket: WebSocket):
    """
    Main WebSocket handler.

    Protocol:
      Client sends: { "action": "start_tracking" | "stop_tracking" }
      Client sends: { "action": "frame", "frame": "<base64 JPEG>" }  (remote mode)
      Server sends: { "type": "frame_data", ... } at ~TARGET_FPS
    """
    await websocket.accept()

    engine = GestureEngine()
    controller = MouseController()
    tracking = False

    try:
        # Send initial connection confirmation
        await websocket.send_json({"type": "connected", "message": "WebSocket connected"})

        while True:
            if tracking and not IS_HEADLESS:
                # ── LOCAL MODE: backend has camera access ────────
                result = await asyncio.get_event_loop().run_in_executor(
                    None, engine.process_frame
                )

                if result["frame"] is not None:
                    try:
                        await asyncio.get_event_loop().run_in_executor(
                            None,
                            controller.execute,
                            result["gesture"],
                            result["index_pos"],
                        )
                    except Exception:
                        pass

                    await websocket.send_text(json.dumps({
                        "type": "frame_data",
                        "frame": result["frame"],
                        "gesture": result["gesture"],
                        "hand_detected": result["hand_detected"],
                        "fps": result["fps"],
                        "landmarks": result["landmarks"],
                    }, cls=JsonEncoder))

                await asyncio.sleep(1 / TARGET_FPS)

                # Check for incoming messages (non-blocking)
                try:
                    data = await asyncio.wait_for(
                        websocket.receive_text(), timeout=0.001
                    )
                    msg = json.loads(data)
                    if msg.get("action") == "stop_tracking":
                        tracking = False
                        engine.stop()
                        await websocket.send_json({
                            "type": "stopped",
                            "message": "Tracking stopped",
                        })
                except asyncio.TimeoutError:
                    pass

            else:
                # ── REMOTE / IDLE MODE: wait for messages ────────
                data = await websocket.receive_text()
                msg = json.loads(data)

                if msg.get("action") == "start_tracking":
                    if not IS_HEADLESS:
                        engine.start()
                    else:
                        engine.start_headless()
                    tracking = True
                    await websocket.send_json({
                        "type": "started",
                        "message": "Tracking started",
                    })

                elif msg.get("action") == "stop_tracking":
                    tracking = False
                    engine.stop()
                    await websocket.send_json({
                        "type": "stopped",
                        "message": "Tracking stopped",
                    })

                elif msg.get("action") == "frame" and tracking and IS_HEADLESS:
                    # ── REMOTE MODE: process frame from browser ──
                    frame_b64 = msg.get("frame", "")
                    if frame_b64:
                        result = await asyncio.get_event_loop().run_in_executor(
                            None, engine.process_browser_frame, frame_b64
                        )

                        if result["frame"] is not None:
                            await websocket.send_text(json.dumps({
                                "type": "frame_data",
                                "frame": result["frame"],
                                "gesture": result["gesture"],
                                "hand_detected": result["hand_detected"],
                                "fps": result["fps"],
                                "landmarks": result["landmarks"],
                            }, cls=JsonEncoder))

    except WebSocketDisconnect:
        pass
    except Exception as e:
        try:
            await websocket.send_json({
                "type": "error",
                "message": str(e),
            })
        except Exception:
            pass
    finally:
        engine.stop()
