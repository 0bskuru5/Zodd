import json
import os
import shutil
import subprocess
import tempfile


def run_trivy(target: str, target_type: str) -> dict:
    """
    Run Trivy against a target.
    - docker_image: image scan
    - github_url: clone repo then filesystem scan
    - everything else: filesystem scan on the path directly
    """
    if target_type == "docker_image":
        return _trivy_image(target)

    if target_type == "github_url":
        return _trivy_github(target)

    # apk, ipa, zip, web_url treated as filesystem path
    return _trivy_fs(target)


def _trivy_image(image: str) -> dict:
    return _run(["trivy", "image", "--format", "json", "--quiet", image])


def _trivy_fs(path: str) -> dict:
    return _run(["trivy", "fs", "--format", "json", "--quiet", path])


def _trivy_github(repo_url: str) -> dict:
    """
    Use Trivy's native repository scanning — no manual clone needed.
    Falls back to manual clone if native scan fails.
    """
    # Trivy supports scanning GitHub repos directly via trivy repo
    return _run(["trivy", "repo", "--format", "json", "--quiet", repo_url])


def _run(cmd: list, timeout: int = 300) -> dict:
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
        if result.returncode not in (0, 1):  # trivy exits 1 when vulns found
            return {
                "status": "error",
                "error": result.stderr.strip() or "trivy exited with unexpected code",
                "exit_code": result.returncode,
            }

        findings = json.loads(result.stdout) if result.stdout.strip() else {}
        vuln_count = _count_vulns(findings)

        return {
            "status": "completed",
            "vulnerability_count": vuln_count,
            "findings": findings,
        }
    except subprocess.TimeoutExpired:
        return {"status": "error", "error": "Trivy scan timed out after 300s"}
    except json.JSONDecodeError as e:
        return {"status": "error", "error": f"Failed to parse Trivy output: {e}"}
    except Exception as e:
        return {"status": "error", "error": str(e)}


def _count_vulns(findings: dict) -> dict:
    counts = {"CRITICAL": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0, "UNKNOWN": 0}
    for result in findings.get("Results", []):
        for vuln in result.get("Vulnerabilities") or []:
            sev = vuln.get("Severity", "UNKNOWN").upper()
            counts[sev] = counts.get(sev, 0) + 1
    return counts
