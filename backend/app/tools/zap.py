import os
import time
import httpx


ZAP_BASE = "http://zap:8080"
ZAP_API_KEY = os.environ.get("ZAP_API_KEY", "")


def run_zap(target: str) -> dict:
    """Run a ZAP spider + active scan against a web URL."""
    try:
        # Start spider
        spider_id = _start_spider(target)
        _wait_for_spider(spider_id)

        # Start active scan
        scan_id = _start_active_scan(target)
        _wait_for_scan(scan_id)

        # Get alerts
        alerts = _get_alerts(target)
        counts = _count_alerts(alerts)

        return {
            "status": "completed",
            "alert_count": counts,
            "alerts": alerts[:100],  # cap at 100 to avoid huge payloads
        }
    except httpx.ConnectError:
        return {"status": "error", "error": "Cannot connect to ZAP daemon"}
    except Exception as e:
        return {"status": "error", "error": str(e)}


def _api(path: str, params: dict = {}) -> dict:
    params = {**params, "apikey": ZAP_API_KEY}
    r = httpx.get(f"{ZAP_BASE}/JSON/{path}", params=params, timeout=30)
    r.raise_for_status()
    return r.json()


def _start_spider(target: str) -> str:
    resp = _api("spider/action/scan/", {"url": target, "recurse": "true"})
    return resp["scan"]


def _wait_for_spider(spider_id: str, timeout: int = 120):
    for _ in range(timeout):
        resp = _api("spider/view/status/", {"scanId": spider_id})
        if int(resp["status"]) >= 100:
            return
        time.sleep(1)
    raise TimeoutError("ZAP spider timed out")


def _start_active_scan(target: str) -> str:
    resp = _api("ascan/action/scan/", {"url": target, "recurse": "true"})
    return resp["scan"]


def _wait_for_scan(scan_id: str, timeout: int = 300):
    for _ in range(timeout):
        resp = _api("ascan/view/status/", {"scanId": scan_id})
        if int(resp["status"]) >= 100:
            return
        time.sleep(1)
    raise TimeoutError("ZAP active scan timed out")


def _get_alerts(target: str) -> list:
    resp = _api("core/view/alerts/", {"baseurl": target, "start": "0", "count": "200"})
    return resp.get("alerts", [])


def _count_alerts(alerts: list) -> dict:
    counts = {"High": 0, "Medium": 0, "Low": 0, "Informational": 0}
    for alert in alerts:
        risk = alert.get("risk", "Informational")
        counts[risk] = counts.get(risk, 0) + 1
    return counts
