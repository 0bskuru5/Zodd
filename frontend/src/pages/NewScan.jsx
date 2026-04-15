import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { scansApi } from "../services/api";

export const NewScan = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLanguage();
  const [scanType, setScanType] = useState("sast");
  const [target, setTarget] = useState("");
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isSuperAdmin = user?.role === "super_admin";

  if (isSuperAdmin) {
    navigate("/dashboard");
    return null;
  }

  const showFileUpload = scanType === "sast";

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const allowedTypes = [".zip", ".apk", ".ipa", ".tar.gz", ".tar"];
      const fileName = selectedFile.name.toLowerCase();
      const isAllowed = allowedTypes.some((ext) => fileName.endsWith(ext));

      if (!isAllowed) {
        setError("Invalid file type. Allowed: .zip, .apk, .ipa, .tar.gz");
        return;
      }
      setFile(selectedFile);
      setError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (showFileUpload && file) {
      setLoading(true);
      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("scan_type", scanType);
        formData.append("input_mode", "file");
        const { data } = await scansApi.createFile(formData);
        navigate(`/scans/${data.id}`);
      } catch (err) {
        setError(err.response?.data?.detail || "Failed to create scan");
      } finally {
        setLoading(false);
      }
      return;
    }

    if (!target.trim()) {
      setError("Enter a GitHub repository URL");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        scan_type: scanType,
        target: target.trim(),
        input_mode: "url",
      };
      const { data } = await scansApi.create(payload);
      navigate(`/scans/${data.id}`);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to create scan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="new-scan-full">
      <div className="new-scan-container">
        <div className="new-scan-header">
          <h1>
            <span className="scan-title-accent">Security</span> Scan
          </h1>
          <p>Select scan type and configure your target to launch an audit run</p>
        </div>

        <form onSubmit={handleSubmit} className="new-scan-form">
          <div className="scan-type-section">
            <label className="section-label">1. Select Scan Type</label>
            <div className="scan-type-buttons">
              <button
                type="button"
                className={`scan-type-btn ${scanType === "sast" ? "active" : ""}`}
                onClick={() => setScanType("sast")}
              >
                <span className="scan-icon">📝</span>
                <span className="scan-name">SAST</span>
                <span className="scan-desc">Static Analysis</span>
              </button>
              <button
                type="button"
                className={`scan-type-btn ${scanType === "dast" ? "active" : ""}`}
                onClick={() => setScanType("dast")}
              >
                <span className="scan-icon">🌐</span>
                <span className="scan-name">DAST</span>
                <span className="scan-desc">Dynamic Testing</span>
              </button>
            </div>
          </div>

          {showFileUpload && (
            <div className="input-section">
              <label className="section-label">2. Choose Input Method</label>
              <div className="input-toggle-group">
                <button type="button" className={`input-toggle-btn active`}>
                  🔗 GitHub Repository
                </button>
                <button
                  type="button"
                  className={`input-toggle-btn file-btn`}
                  onClick={() => document.getElementById("file-upload").click()}
                >
                  📁 Upload File
                </button>
              </div>
            </div>
          )}

          <div className="target-section">
            <label className="section-label">
              {showFileUpload ? "3. " : "2. "}Enter Target
            </label>

            {showFileUpload && file ? (
              <div className="file-selected-box">
                <div className="file-info">
                  <span className="file-icon">📦</span>
                  <div>
                    <div className="file-name">{file.name}</div>
                    <div className="file-size">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="remove-file"
                  onClick={() => setFile(null)}
                >
                  ✕
                </button>
              </div>
            ) : (
              <div className="target-input-wrapper">
                <input
                  type="text"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder="https://github.com/owner/repo"
                  className="target-input"
                />
                <div className="input-hint">
                  Enter a public GitHub repository URL
                </div>
              </div>
            )}

            {showFileUpload && (
              <input
                type="file"
                id="file-upload"
                onChange={handleFileChange}
                accept=".zip,.apk,.ipa,.tar.gz,.tar"
                style={{ display: "none" }}
              />
            )}
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? (
              <>
                <span className="spinner"></span>
                Initializing Security Audit...
              </>
            ) : (
              <>
                <span className="submit-main">Launch {scanType.toUpperCase()} Audit</span>
                <span className="submit-sub">Run vulnerability assessment pipeline</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default NewScan;
