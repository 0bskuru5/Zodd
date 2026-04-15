import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { scansApi } from '../services/api';

export const ScanDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [scan, setScan] = useState(null);
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCompare, setShowCompare] = useState(false);
  const [compareScan, setCompareScan] = useState('');
  const [rerunning, setRerunning] = useState(false);

  const fetchScan = async () => {
    try {
      const { data } = await scansApi.get(id);
      setScan(data);
    } catch (err) {
      setError('Scan not found');
    } finally {
      setLoading(false);
    }
  };

  const fetchScans = async () => {
    try {
      const res = await scansApi.list({ limit: 50 });
      setScans(res.data.scans || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchScan();
    fetchScans();
  }, [id]);

  useEffect(() => {
    if (!scan) return;
    if (scan.status === 'queued' || scan.status === 'running') {
      const interval = setInterval(fetchScan, 5000);
      return () => clearInterval(interval);
    }
  }, [scan?.status, scan]);

  const handleCompare = () => {
    if (!compareScan) return;
    navigate(`/scans/compare?scan1=${id}&scan2=${compareScan}`);
  };

  const handleRerun = async () => {
    if (!confirm('Run a new scan with the same settings?')) return;
    setRerunning(true);
    try {
      const { data } = await scansApi.create({
        scan_type: scan.scan_type,
        target: scan.target
      });
      navigate(`/scans/${data.id}`);
    } catch (err) {
      alert('Failed to start new scan');
    } finally {
      setRerunning(false);
    }
  };

  if (loading) {
    return <div className="page-loading">Loading...</div>;
  }

  if (error || !scan) {
    return (
      <div className="page-error-container">
        <div className="page-error">{error || 'Scan not found'}</div>
        <Link to="/scans/new" className="btn-primary">Run New Scan</Link>
      </div>
    );
  }

  const isPending = scan.status === 'queued' || scan.status === 'running';

  const statsData = [
    { name: 'Critical', value: scan.stats?.critical || 0, color: '#dc2626' },
    { name: 'High', value: scan.stats?.high || 0, color: '#ea580c' },
    { name: 'Medium', value: scan.stats?.medium || 0, color: '#d97706' },
    { name: 'Low', value: scan.stats?.low || 0, color: '#65a30d' }
  ];

  return (
    <div className="scan-detail-page">
      <div className="detail-header">
        <div>
          <h1>{scan.target}</h1>
          <span className={`status-badge-lg status-${scan.status}`}>
            {scan.status === 'running' && '⟳ '}
            {scan.status === 'queued' && '⏳ '}
            {scan.status}
          </span>
        </div>
        <div className="detail-actions">
          {scan.status === 'completed' && (
            <>
              <button onClick={handleRerun} disabled={rerunning} className="btn-secondary">
                🔄 Re-run Scan
              </button>
              <Link to={`/scans/${id}/report`} className="btn-primary">
                View Report
              </Link>
              <button onClick={() => setShowCompare(!showCompare)} className="btn-secondary">
                ⚖️ Compare
              </button>
            </>
          )}
          {scan.status === 'failed' && (
            <button onClick={handleRerun} disabled={rerunning} className="btn-primary">
              🔄 Try Again
            </button>
          )}
        </div>
      </div>

      {showCompare && (
        <div className="compare-dropdown">
          <select value={compareScan} onChange={(e) => setCompareScan(e.target.value)}>
            <option value="">Select scan to compare...</option>
            {scans.filter(s => s.id !== parseInt(id)).map(s => (
              <option key={s.id} value={s.id}>
                {s.target} - {s.scan_type?.toUpperCase()} - {new Date(s.created_at).toLocaleDateString()}
              </option>
            ))}
          </select>
          <button onClick={handleCompare} disabled={!compareScan} className="btn-primary btn-sm">
            Compare
          </button>
        </div>
      )}

      <div className="detail-grid">
        <div className="detail-card">
          <h3>Scan Info</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Target</span>
              <span className="info-value">{scan.target}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Type</span>
              <span className="info-value">{scan.scan_type?.toUpperCase()}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Tools</span>
              <span className="info-value">{scan.tools?.join(', ') || 'N/A'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Submitted</span>
              <span className="info-value">{new Date(scan.created_at).toLocaleString()}</span>
            </div>
            {scan.completed_at && (
              <div className="info-item">
                <span className="info-label">Completed</span>
                <span className="info-value">{new Date(scan.completed_at).toLocaleString()}</span>
              </div>
            )}
          </div>
        </div>

        <div className="detail-card findings-summary">
          <h3>Findings</h3>
          <div className="findings-stats">
            {statsData.map(stat => (
              <div key={stat.name} className="finding-stat" style={{ borderLeftColor: stat.color }}>
                <span className="finding-count" style={{ color: stat.color }}>{stat.value}</span>
                <span className="finding-label">{stat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {isPending && (
        <div className="progress-card">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: scan.status === 'running' ? '50%' : '10%' }}
            >
              {scan.progress || 0}%
            </div>
          </div>
          <p>Scan is {scan.status}... Please wait.</p>
          {scan.status === 'running' && (
            <p className="progress-detail">Running: {scan.current_tool || '...'}</p>
          )}
        </div>
      )}

      {scan.status === 'failed' && (
        <div className="error-card">
          <h3>Scan Failed</h3>
          <p>{scan.error || 'An error occurred during the scan. Please try again.'}</p>
          <button onClick={handleRerun} className="btn-primary">Try Again</button>
        </div>
      )}

      <div className="findings-list-card">
        <h3>Detailed Findings</h3>
        {scan.findings?.length === 0 ? (
          <p className="no-findings">No vulnerabilities found 🎉</p>
        ) : (
          <div className="findings-list">
            {scan.findings?.map((finding, idx) => (
              <div key={idx} className={`finding-detail severity-${finding.severity?.toLowerCase()}`}>
                <div className="finding-header">
                  <span className={`severity-badge severity-${finding.severity?.toLowerCase()}`}>
                    {finding.severity}
                  </span>
                  <h4>{finding.title}</h4>
                </div>
                <p className="finding-description">{finding.description}</p>
                {finding.file && (
                  <p className="finding-location">📁 {finding.file}:{finding.line}</p>
                )}
                {finding.cve && (
                  <p className="finding-cve">🔗 {finding.cve}</p>
                )}
                {finding.recommendation && (
                  <div className="finding-fix">
                    <strong>Fix:</strong> {finding.recommendation}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ScanDetail;