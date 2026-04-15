import { useState, useEffect } from 'react';
import { adminApi } from '../services/api';

export const Settings = () => {
  const [systemHealth, setSystemHealth] = useState(null);
  const [toolSettings, setToolSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const tools = [
    { id: 'zap', name: 'Web Scanner (ZAP)', desc: 'Dynamic web application security testing', enabled: true },
    { id: 'semgrep', name: 'Static Code Analyzer', desc: 'Static analysis for code vulnerabilities', enabled: true },
    { id: 'trivy', name: 'Container Scanner', desc: 'Scan container images for vulnerabilities', enabled: true },
    { id: 'npm_audit', name: 'Dependency Scanner', desc: 'Check npm dependencies for vulnerabilities', enabled: true },
    { id: 'docker_bench', name: 'Docker Benchmark', desc: 'Security configuration audit for Docker', enabled: true },
    { id: 'hadolint', name: 'Dockerfile Linter', desc: 'Lint Dockerfiles for best practices', enabled: true },
    { id: 'bandit', name: 'Python Security', desc: 'Python code security analysis', enabled: true },
  ];

  useEffect(() => {
    adminApi.getSystemHealth()
      .then(res => setSystemHealth(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const toggleTool = (toolId) => {
    setToolSettings(prev => ({
      ...prev,
      [toolId]: !prev[toolId]
    }));
    setSaved(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminApi.updateToolSettings(toolSettings);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="page-loading">Loading...</div>;
  }

  return (
    <div className="settings-page">
      <h1>System Settings</h1>

      <div className="settings-section">
        <h2>Security Tools Configuration</h2>
        <p className="section-desc">Enable or disable security tools for scanning</p>
        
        <div className="tools-config-grid">
          {tools.map(tool => (
            <div key={tool.id} className="tool-config-card">
              <div className="tool-config-info">
                <h4>{tool.name}</h4>
                <p>{tool.desc}</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={toolSettings[tool.id] ?? tool.enabled}
                  onChange={() => toggleTool(tool.id)}
                />
                <span className="slider"></span>
              </label>
            </div>
          ))}
        </div>

        <button onClick={handleSave} disabled={saving} className="btn-primary" style={{ marginTop: '1rem' }}>
          {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Tool Settings'}
        </button>
      </div>

      <div className="settings-section">
        <h2>System Health</h2>
        {systemHealth ? (
          <div className="health-grid">
            {Object.entries(systemHealth).map(([key, status]) => (
              <div key={key} className={`health-card ${status ? 'healthy' : 'unhealthy'}`}>
                <span className="health-name">{key}</span>
                <span className="health-status">{status ? 'Running' : 'Down'}</span>
              </div>
            ))}
          </div>
        ) : (
          <p>Unable to load system health</p>
        )}
      </div>

      <div className="settings-section">
        <h2>Compliance Settings</h2>
        <div className="compliance-options">
          <label className="compliance-option">
            <input type="checkbox" defaultChecked />
            <span>Enable OWASP Top 10 reporting</span>
          </label>
          <label className="compliance-option">
            <input type="checkbox" defaultChecked />
            <span>Enable SOC 2 compliance checks</span>
          </label>
          <label className="compliance-option">
            <input type="checkbox" />
            <span>Enable PCI-DSS reporting</span>
          </label>
          <label className="compliance-option">
            <input type="checkbox" defaultChecked />
            <span>Enable GDPR security checks</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Settings;