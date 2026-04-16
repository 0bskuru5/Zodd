import os
import httpx

MOBSF_BASE = "http://mobsf:8000"
MOBSF_API_KEY = os.environ.get("MOBSF_API_KEY", "")

HEADERS = {"Authorization": MOBSF_API_KEY}


def run_mobsf(file_path: str) -> dict:
    """Upload a file to MobSF and return the scan report."""
    try:
        # Upload
        file_hash = _upload(file_path)

        # Scan
        _scan(file_hash)

        # Report
        report = _get_report(file_hash)

        return {
            "status": "completed",
            "file_hash": file_hash,
            "security_score": report.get("security_score"),
            "findings": {
                "high": report.get("high", 0),
                "warning": report.get("warning", 0),
                "info": report.get("info", 0),
                "secure": report.get("secure", 0),
            },
            "report": report,
        }
    except httpx.ConnectError:
        return {"status": "error", "error": "Cannot connect to MobSF"}
    except Exception as e:
        return {"status": "error", "error": str(e)}


def _upload(file_path: str) -> str:
    with open(file_path, "rb") as f:
        filename = os.path.basename(file_path)
        r = httpx.post(
            f"{MOBSF_BASE}/api/v1/upload",
            headers=HEADERS,
            files={"file": (filename, f, "application/octet-stream")},
            timeout=120,
        )
        r.raise_for_status()
        return r.json()["hash"]


def _scan(file_hash: str):
    r = httpx.post(
        f"{MOBSF_BASE}/api/v1/scan",
        headers=HEADERS,
        data={"hash": file_hash},
        timeout=300,
    )
    r.raise_for_status()


def _get_report(file_hash: str) -> dict:
    r = httpx.post(
        f"{MOBSF_BASE}/api/v1/report_json",
        headers=HEADERS,
        data={"hash": file_hash},
        timeout=60,
    )
    r.raise_for_status()
    return r.json()
