"""
WebSocket handler for streaming processed webcam frames
and gesture data to the frontend in real time.
"""

import asyncio
import json
from fastapi import WebSocket, WebSocketDisconnect
from .gesture_engine import GestureEngine
from .mouse_controller import MouseController
from .config import TARGET_FPS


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
            # ── If tracking, process frames in a tight loop ──────
            if tracking:
                result = await asyncio.get_event_loop().run_in_executor(
                    None, engine.process_frame
                )

                if result["frame"] is not None:
                    # Execute mouse action on the host machine
                    try:
                        await asyncio.get_event_loop().run_in_executor(
                            None,
                            controller.execute,
                            result["gesture"],
                            result["index_pos"],
                        )
                    except Exception:
                        pass  # PyAutoGUI may fail on headless servers

                    # Stream result to frontend
                    await websocket.send_text(json.dumps({
                        "type": "frame_data",
                        "frame": result["frame"],
                        "gesture": result["gesture"],
                        "hand_detected": result["hand_detected"],
                        "fps": result["fps"],
                        "landmarks": result["landmarks"],
                    }, cls=JsonEncoder))

                # Throttle to target FPS
                await asyncio.sleep(1 / TARGET_FPS)

                # ── Check for incoming messages (non-blocking) ───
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
                    pass  # No message — continue processing

            else:
                # ── Waiting for start command (blocking) ─────────
                data = await websocket.receive_text()
                msg = json.loads(data)

                if msg.get("action") == "start_tracking":
                    engine.start()
                    tracking = True
                    await websocket.send_json({
                        "type": "started",
                        "message": "Tracking started",
                    })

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
