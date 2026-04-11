from app.celery_app import celery


@celery.task(bind=True, name="run_scan")
def run_scan(self, scan_id: str, target: str, tools: list[str]):
    """
    Dispatch a security scan job.
    Runs the requested tools against the target (repo URL or uploaded file path).
    """
    results = {}

    for tool in tools:
        try:
            results[tool] = _run_tool(tool, target)
        except Exception as exc:
            results[tool] = {"error": str(exc)}

    return {"scan_id": scan_id, "results": results}


def _run_tool(tool: str, target: str) -> dict:
    """Placeholder — replace with real tool integrations."""
    supported = ["zap", "mobsf", "trivy", "semgrep", "npm_audit", "docker_bench", "hadolint"]
    if tool not in supported:
        raise ValueError(f"Unknown tool: {tool}")
    return {"status": "pending", "tool": tool, "target": target}
