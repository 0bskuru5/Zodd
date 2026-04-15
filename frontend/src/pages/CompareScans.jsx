import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { scansApi } from '../services/api';

export const CompareScans = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { isSuperAdmin } = useAuth();
  const [scans, setScans] = useState([]);
  const [scan1, setScan1] = useState(searchParams.get('scan1') || '');
  const [scan2, setScan2] = useState(searchParams.get('scan2') || '');
  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comparing, setComparing] = useState(false);

  useEffect(() => {
    const fetchScans = async () => {
      try {
        const res = await scansApi.list({ limit: 50 });
        setScans(res.data.scans || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchScans();
  }, []);

  const handleCompare = async () => {
    if (!scan1 || !scan2 || scan1 === scan2) return;
    
    setComparing(true);
    try {
      const res = await scansApi.compare(scan1, scan2);
      setComparison(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setComparing(false);
    }
  };

  const scan1Data = scans.find(s => s.id === scan1);
  const scan2Data = scans.find(s => s.id === scan2);

  if (loading) {
    return <div className="page-loading">Loading...</div>;
  }

  return (
    <div className="compare-page">
      <h1>Compare Scans</h1>
      <p className="page-subtitle">Compare vulnerabilities between two scans</p>

      <div className="compare-selector">
        <div className="form-group">
          <label>First Scan</label>
          <select value={scan1} onChange={(e) => setScan1(e.target.value)}>
            <option value="">Select scan...</option>
            {scans.map(scan => (
              <option key={scan.id} value={scan.id} disabled={scan.id === scan2}>
                {scan.target} - {scan.scan_type?.toUpperCase()} - {new Date(scan.created_at).toLocaleDateString()}
              </option>
            ))}
          </select>
        </div>

        <div className="compare-vs">VS</div>

        <div className="form-group">
          <label>Second Scan</label>
          <select value={scan2} onChange={(e) => setScan2(e.target.value)}>
            <option value="">Select scan...</option>
            {scans.map(scan => (
              <option key={scan.id} value={scan.id} disabled={scan.id === scan1}>
                {scan.target} - {scan.scan_type?.toUpperCase()} - {new Date(scan.created_at).toLocaleDateString()}
              </option>
            ))}
          </select>
        </div>

        <button onClick={handleCompare} disabled={!scan1 || !scan2 || scan1 === scan2 || comparing} className="btn-primary">
          {comparing ? 'Comparing...' : 'Compare'}
        </button>
      </div>

      {comparison && (
        <div className="compare-results">
          <div className="compare-summary">
            <div className="summary-card">
              <div className="summary-value text-critical">{comparison.new_critical || 0}</div>
              <div className="summary-label">New Critical</div>
            </div>
            <div className="summary-card">
              <div className="summary-value text-high">{comparison.new_high || 0}</div>
              <div className="summary-label">New High</div>
            </div>
            <div className="summary-card">
              <div className="summary-value text-success">{comparison.fixed || 0}</div>
              <div className="summary-label">Fixed</div>
            </div>
            <div className="summary-card">
              <div className="summary-value">{comparison.same || 0}</div>
              <div className="summary-label">Same</div>
            </div>
          </div>

          <div className="comparison-columns">
            <div className="comparison-column scan1">
              <h3>{scan1Data?.target}</h3>
              <p className="scan-info">{scan1Data?.scan_type?.toUpperCase()} - {new Date(scan1Data?.created_at).toLocaleDateString()}</p>
              
              {comparison.findings1?.length === 0 ? (
                <p>No vulnerabilities found</p>
              ) : (
                <div className="findings-list">
                  {comparison.findings1?.map((finding, idx) => (
                    <div key={idx} className={`finding-item severity-${finding.severity?.toLowerCase()}`}>
                      <span className="finding-severity">{finding.severity}</span>
                      <span className="finding-title">{finding.title}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="comparison-column scan2">
              <h3>{scan2Data?.target}</h3>
              <p className="scan-info">{scan2Data?.scan_type?.toUpperCase()} - {new Date(scan2Data?.created_at).toLocaleDateString()}</p>
              
              {comparison.findings2?.length === 0 ? (
                <p>No vulnerabilities found</p>
              ) : (
                <div className="findings-list">
                  {comparison.findings2?.map((finding, idx) => (
                    <div key={idx} className={`finding-item severity-${finding.severity?.toLowerCase()}`}>
                      <span className="finding-severity">{finding.severity}</span>
                      <span className="finding-title">{finding.title}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {(!comparison || comparing) && (
        <div className="compare-tips">
          <h3>How to Compare</h3>
          <ul>
            <li>Select two scans from the same target to see what changed between them</li>
            <li>Use compare to track progress - fixed vulnerabilities should decrease over time</li>
            <li>New vulnerabilities show up in red, fixed ones in green</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default CompareScans;