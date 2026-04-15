import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { scansApi } from '../services/api';

export const ScanHistory = () => {
  const { isSuperAdmin } = useAuth();
  const { t } = useLanguage();
  const [scans, setScans] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const limit = 10;

  const [filters, setFilters] = useState({
    search: '',
    status: '',
    scanType: '',
    sortBy: 'date',
    sortOrder: 'desc'
  });

  useEffect(() => {
    const fetchScans = async () => {
      setLoading(true);
      setError('');
      try {
        const params = { page, limit };
        if (filters.search) params.search = filters.search;
        if (filters.status) params.status = filters.status;
        if (filters.scanType) params.scan_type = filters.scanType;
        
        const { data } = await scansApi.list(params);
        let fetchedScans = data.scans || [];
        
        fetchedScans = fetchedScans.sort((a, b) => {
          let aVal = a[filters.sortBy] || '';
          let bVal = b[filters.sortBy] || '';
          if (filters.sortBy === 'date') {
            aVal = new Date(a.created_at).getTime();
            bVal = new Date(b.created_at).getTime();
          } else if (filters.sortBy === 'critical') {
            aVal = a.stats?.critical || 0;
            bVal = b.stats?.critical || 0;
          }
          if (filters.sortOrder === 'asc') return aVal > bVal ? 1 : -1;
          return aVal < bVal ? 1 : -1;
        });
        
        setScans(fetchedScans);
        setTotal(data.total || 0);
      } catch (err) {
        setError('Failed to load scans. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchScans();
  }, [page, filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const totalPages = Math.ceil(total / limit);

  const statusOptions = ['queued', 'running', 'completed', 'failed'];
  const scanTypeOptions = ['sast', 'dast'];

  return (
    <div className="history-page">
      <h1>{isSuperAdmin ? 'All Scans' : 'My Scans'}</h1>
      
      <div className="history-filters">
        <input
          type="text"
          placeholder="Search target..."
          value={filters.search}
          onChange={(e) => handleFilterChange('search', e.target.value)}
          className="filter-search"
        />
        
        <select value={filters.status} onChange={(e) => handleFilterChange('status', e.target.value)}>
          <option value="">All Status</option>
          {statusOptions.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
        
        <select value={filters.scanType} onChange={(e) => handleFilterChange('scanType', e.target.value)}>
          <option value="">All Types</option>
          {scanTypeOptions.map(s => <option key={s} value={s}>{s.toUpperCase()}</option>)}
        </select>
        
        <select value={filters.sortBy} onChange={(e) => handleFilterChange('sortBy', e.target.value)}>
          <option value="date">Sort by Date</option>
          <option value="target">Sort by Target</option>
          <option value="critical">Sort by Critical</option>
        </select>
        
        <button
          className="sort-order-btn"
          onClick={() => handleFilterChange('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc')}
        >
          {filters.sortOrder === 'asc' ? '↑' : '↓'}
        </button>
        
        <button onClick={() => setFilters({ search: '', status: '', scanType: '', sortBy: 'date', sortOrder: 'desc' })} className="btn-link">
          Clear
        </button>
      </div>
      
      {error && (
        <div className="error-banner">
          {error}
          <button onClick={() => setError('')}>×</button>
        </div>
      )}
      
      {loading ? (
        <div className="page-loading">Loading...</div>
      ) : scans.length === 0 ? (
        <div className="empty-state">
          <p>No scans found.</p>
          <Link to="/scans/new" className="btn-primary">Run Your First Scan</Link>
        </div>
      ) : (
        <>
          <div className="history-count">Found {total} scan{total !== 1 ? 's' : ''}</div>
          
          <table className="scans-table">
            <thead>
              <tr>
                <th>Target</th>
                {isSuperAdmin && <th>User</th>}
                <th>Type</th>
                <th>Status</th>
                <th>Critical</th>
                <th>High</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {scans.map(scan => (
                <tr key={scan.id}>
                  <td className="target-cell">{scan.target}</td>
                  {isSuperAdmin && <td>{scan.user_name}</td>}
                  <td><span className="type-badge">{scan.scan_type?.toUpperCase() || 'SAST'}</span></td>
                  <td>
                    <span className={`status-badge status-${scan.status}`}>
                      {scan.status === 'running' && '⟳ '}
                      {scan.status === 'queued' && '⏳ '}
                      {scan.status}
                    </span>
                  </td>
                  <td className={scan.stats?.critical > 0 ? 'text-critical' : ''}>{scan.stats?.critical || 0}</td>
                  <td className={scan.stats?.high > 0 ? 'text-high' : ''}>{scan.stats?.high || 0}</td>
                  <td className="date-cell">{new Date(scan.created_at).toLocaleDateString()}</td>
                  <td>
                    <Link to={`/scans/${scan.id}`} className="btn-link">View</Link>
                    {scan.status === 'completed' && (
                      <> | <Link to={`/scans/${scan.id}/report`} className="btn-link">Report</Link></>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {totalPages > 1 && (
            <div className="pagination">
              <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="btn-secondary">← Previous</button>
              <span className="page-info">Page {page} of {totalPages}</span>
              <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="btn-secondary">Next →</button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ScanHistory;