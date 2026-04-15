import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { scansApi, adminApi } from '../services/api';

export const Reports = () => {
  const navigate = useNavigate();
  const { user, isSuperAdmin, isTester } = useAuth();
  const [reportType, setReportType] = useState('vulnerabilities');
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (isSuperAdmin) {
      navigate('/dashboard');
    }
  }, [isSuperAdmin, navigate]);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (isTester) {
          const res = await scansApi.list({ limit: 50 });
          setData({
            scans: res.data.scans || [],
            stats: res.data.stats || { total: 0, critical: 0, high: 0, medium: 0 }
          });
        } else if (reportType === 'overview') {
          const scansRes = await scansApi.list({ limit: 100 });
          const userRes = await adminApi.getUsers({});
          setData({
            scans: scansRes.data.scans || [],
            stats: scansRes.data.stats || { total: 0, critical: 0, high: 0, medium: 0 },
            users: userRes.data.users || [],
            totalUsers: userRes.data.total || 0
          });
        } else if (reportType === 'companies') {
          const userRes = await adminApi.getUsers({});
          const scansRes = await scansApi.list({ limit: 100 });
          setData({
            users: userRes.data.users || [],
            scans: scansRes.data.scans || [],
            totalScans: scansRes.data.stats?.total || 0
          });
        } else if (reportType === 'scans') {
          const res = await scansApi.list({ limit: 100 });
          setData({
            scans: res.data.scans || [],
            stats: res.data.stats || { total: 0, critical: 0, high: 0, medium: 0 }
          });
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [reportType, isTester]);

  const exportReport = async (format) => {
    setExporting(true);
    let content = '';
    let filename = `vulnerability-report-${new Date().toISOString().split('T')[0]}`;
    
    try {
      if (format === 'csv') {
        content = 'Target,Type,Status,Critical,High,Medium,Date\n';
        data?.scans?.forEach(scan => {
          content += `"${scan.target}",${scan.scan_type},${scan.status},${scan.stats?.critical || 0},${scan.stats?.high || 0},${scan.stats?.medium || 0},${scan.created_at}\n`;
        });
        content += `\n\nSummary\n`;
        content += `Total Scans,${data?.stats?.total || 0}\n`;
        content += `Critical Findings,${data?.stats?.critical || 0}\n`;
        content += `High Findings,${data?.stats?.high || 0}\n`;
        content += `Medium Findings,${data?.stats?.medium || 0}\n`;
      } else if (format === 'json') {
        content = JSON.stringify(data, null, 2);
      } else if (format === 'pdf') {
        const res = await adminApi.exportPdf('vulnerabilities', {});
        const blob = new Blob([res.data], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'vulnerability-report.pdf';
        a.click();
        URL.revokeObjectURL(url);
        setExporting(false);
        return;
      }
      
      const blob = new Blob([content], { type: format === 'csv' ? 'text/csv' : 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename + '.' + format;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert('Failed to export report');
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return <div className="page-loading">Loading...</div>;
  }

  if (isTester) {
    return (
      <div className="reports-page">
        <h1>My Vulnerability Reports</h1>
        <p className="page-subtitle">Detailed vulnerabilities found in your scans</p>
        
        <div className="report-export-bar">
          <button onClick={() => exportReport('csv')} disabled={exporting} className="btn-export">CSV</button>
          <button onClick={() => exportReport('json')} disabled={exporting} className="btn-export">JSON</button>
          <button onClick={() => exportReport('pdf')} disabled={exporting} className="btn-export btn-pdf">PDF</button>
        </div>

        <div className="report-content">
          <div className="stats-cards">
            <div className="stat-card critical">
              <div className="stat-value">{data?.stats?.critical || 0}</div>
              <div className="stat-label">Critical Issues</div>
            </div>
            <div className="stat-card high">
              <div className="stat-value">{data?.stats?.high || 0}</div>
              <div className="stat-label">High Issues</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{data?.stats?.medium || 0}</div>
              <div className="stat-label">Medium Issues</div>
            </div>
          </div>

          <h3>Scan Results</h3>
          {data?.scans?.length === 0 ? (
            <p>No scans found. Run a scan to see vulnerability results.</p>
          ) : (
            <div className="vuln-list">
              {data?.scans?.map(scan => (
                <div key={scan.id} className="vuln-card">
                  <div className="vuln-header">
                    <span className="vuln-target">{scan.target}</span>
                    <span className={`vuln-severity severity-${scan.status === 'completed' ? 'completed' : 'pending'}`}>
                      {scan.status}
                    </span>
                  </div>
                  <div className="vuln-summary">
                    <span className="vuln-count critical">{scan.stats?.critical || 0} Critical</span>
                    <span className="vuln-count high">{scan.stats?.high || 0} High</span>
                    <span className="vuln-count medium">{scan.stats?.medium || 0} Medium</span>
                  </div>
                  <p className="vuln-date">Scanned on {new Date(scan.created_at).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="reports-page">
      <h1>Platform Reports</h1>
      
      <div className="report-type-selector">
        <button 
          className={`report-tab ${reportType === 'overview' ? 'active' : ''}`}
          onClick={() => setReportType('overview')}
        >
          Platform Overview
        </button>
        <button 
          className={`report-tab ${reportType === 'companies' ? 'active' : ''}`}
          onClick={() => setReportType('companies')}
        >
          Companies
        </button>
        <button 
          className={`report-tab ${reportType === 'scans' ? 'active' : ''}`}
          onClick={() => setReportType('scans')}
        >
          All Scans
        </button>
      </div>

      <div className="report-export-bar">
        <button onClick={() => exportReport('csv')} className="btn-export">CSV</button>
        <button onClick={() => exportReport('json')} className="btn-export">JSON</button>
      </div>

      {reportType === 'scans' && (
        <div className="report-content">
          <div className="stats-cards">
            <div className="stat-card">
              <div className="stat-value">{data?.stats?.total || 0}</div>
              <div className="stat-label">Total Scans</div>
            </div>
            <div className="stat-card critical">
              <div className="stat-value">{data?.stats?.critical || 0}</div>
              <div className="stat-label">Critical</div>
            </div>
            <div className="stat-card high">
              <div className="stat-value">{data?.stats?.high || 0}</div>
              <div className="stat-label">High</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{data?.stats?.medium || 0}</div>
              <div className="stat-label">Medium</div>
            </div>
          </div>

          <table className="report-table">
            <thead>
              <tr>
                <th>Target</th>
                <th>User</th>
                <th>Scan Type</th>
                <th>Status</th>
                <th>Critical</th>
                <th>High</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {data?.scans?.map(scan => (
                <tr key={scan.id}>
                  <td>{scan.target}</td>
                  <td>{scan.user_name}</td>
                  <td>{scan.scan_type?.toUpperCase()}</td>
                  <td className={`status-${scan.status}`}>{scan.status}</td>
                  <td>{scan.stats?.critical || 0}</td>
                  <td>{scan.stats?.high || 0}</td>
                  <td>{new Date(scan.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {reportType === 'overview' && (
        <div className="report-content">
          <h2>Platform Overview</h2>
          <div className="stats-cards">
            <div className="stat-card">
              <div className="stat-value">{data?.totalUsers || 0}</div>
              <div className="stat-label">Total Users</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{data?.users?.filter(u => u.status === 'active').length || 0}</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat-card critical">
              <div className="stat-value">{data?.stats?.critical || 0}</div>
              <div className="stat-label">Total Critical Findings</div>
            </div>
            <div className="stat-card high">
              <div className="stat-value">{data?.stats?.high || 0}</div>
              <div className="stat-label">Total High Findings</div>
            </div>
          </div>

          <div className="platform-summary">
            <h3>Platform Statistics</h3>
            <p><strong>Total Scans Run:</strong> {data?.stats?.total || 0}</p>
            <p><strong>Average Critical per Scan:</strong> {data?.stats?.total ? (data.stats.critical / data.stats.total).toFixed(1) : 0}</p>
            <p><strong>Platform Health:</strong> {data?.stats?.critical > 10 ? 'Needs Attention' : 'Good'}</p>
          </div>
        </div>
      )}

      {reportType === 'companies' && (
        <div className="report-content">
          <h2>Company Reports</h2>
          <div className="stats-cards">
            <div className="stat-card">
              <div className="stat-value">{data?.totalScans || 0}</div>
              <div className="stat-label">Total Scans</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{data?.users?.length || 0}</div>
              <div className="stat-label">Companies</div>
            </div>
          </div>

          <table className="report-table">
            <thead>
              <tr>
                <th>Company/User</th>
                <th>Email</th>
                <th>Status</th>
                <th>Total Scans</th>
              </tr>
            </thead>
            <tbody>
              {data?.users?.map(u => (
                <tr key={u.id}>
                  <td>{u.full_name}</td>
                  <td>{u.email}</td>
                  <td className={u.status === 'active' ? 'text-success' : 'text-danger'}>{u.status}</td>
                  <td>{u.scan_count || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {reportType === 'scans' && (
        <div className="report-content">
          <h2>All Platform Scans</h2>
          <div className="stats-cards">
            <div className="stat-card">
              <div className="stat-value">{data?.stats?.total || 0}</div>
              <div className="stat-label">Total Scans</div>
            </div>
            <div className="stat-card critical">
              <div className="stat-value">{data?.stats?.critical || 0}</div>
              <div className="stat-label">Critical</div>
            </div>
            <div className="stat-card high">
              <div className="stat-value">{data?.stats?.high || 0}</div>
              <div className="stat-label">High</div>
            </div>
          </div>

          <table className="report-table">
            <thead>
              <tr>
                <th>Target</th>
                <th>User</th>
                <th>Scan Type</th>
                <th>Status</th>
                <th>Critical</th>
                <th>High</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {data?.scans?.map(scan => (
                <tr key={scan.id}>
                  <td>{scan.target}</td>
                  <td>{scan.user_name}</td>
                  <td>{scan.scan_type?.toUpperCase()}</td>
                  <td className={`status-${scan.status}`}>{scan.status}</td>
                  <td>{scan.stats?.critical || 0}</td>
                  <td>{scan.stats?.high || 0}</td>
                  <td>{new Date(scan.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Reports;