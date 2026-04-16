from datetime import datetime, timezone
from app.celery_app import celery


@celery.task(bind=True, name="run_scan")
def run_scan(self, scan_id: str, target: str, tools: list[str]):
    from app.database import SessionLocal
    from app.models.scan import Scan, ScanStatus, TargetType

    db = SessionLocal()
    try:
        scan = db.query(Scan).filter(Scan.id == int(scan_id)).first()
        if not scan:
            return {"error": f"Scan {scan_id} not found"}

        results = {}
        failed = False
        target_type = scan.target_type.value

        for tool in tools:
            try:
                results[tool] = _dispatch(tool, target, target_type)
            except Exception as exc:
                results[tool] = {"status": "error", "error": str(exc)}
                failed = True

        scan.results = results
        scan.status = ScanStatus.failed if failed else ScanStatus.completed
        scan.completed_at = datetime.now(timezone.utc)
        db.commit()

        return {"scan_id": scan_id, "status": scan.status.value}

    except Exception as exc:
        try:
            from app.models.scan import Scan, ScanStatus
            scan = db.query(Scan).filter(Scan.id == int(scan_id)).first()
            if scan:
                scan.status = ScanStatus.failed
                scan.completed_at = datetime.now(timezone.utc)
                scan.results = {"error": str(exc)}
                db.commit()
        except Exception:
            pass
        raise
    finally:
        db.close()


def _dispatch(tool: str, target: str, target_type: str) -> dict:
    if tool == "trivy":
        from app.tools.trivy import run_trivy
        return run_trivy(target, target_type)

    if tool == "zap":
        from app.tools.zap import run_zap
        return run_zap(target)

    if tool == "mobsf":
        from app.tools.mobsf import run_mobsf
        return run_mobsf(target)

    # Remaining tools — semgrep, npm_audit, docker_bench, hadolint
    return {
        "status": "pending_integration",
        "tool": tool,
        "message": f"{tool} integration coming soon",
    }
