import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { scansApi } from '../services/api';

export const NewScan = () => {
  const navigate = useNavigate();
  const { user, isTester } = useAuth();
  const { t } = useLanguage();
  const [scanType, setScanType] = useState('sast');
  const [target, setTarget] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const isSuperAdmin = user?.role === 'super_admin';

  useEffect(() => {
    if (isSuperAdmin) {
      navigate('/dashboard');
    }
  }, [isSuperAdmin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!target.trim()) {
      setError('Enter a target URL or repository');
      return;
    }
    
    setLoading(true);
    try {
      const payload = {
        scan_type: scanType,
        target: target.trim()
      };
      const { data } = await scansApi.create(payload);
      navigate(`/scans/${data.id}`);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create scan');
    } finally {
      setLoading(false);
    }
  };

  const scanOptions = isTester 
    ? [
        { id: 'sast', title: 'SAST', desc: 'Static Security Analysis', icon: '📝' },
        { id: 'dast', title: 'DAST', desc: 'Dynamic Security Testing', icon: '🌐' }
      ]
    : [
        { id: 'sast', title: 'SAST', desc: 'Static Security Analysis', icon: '📝' },
        { id: 'dast', title: 'DAST', desc: 'Dynamic Security Testing', icon: '🌐' }
      ];

  return (
    <div className="new-scan-page">
      <h1>New Security Scan</h1>
      <p className="page-subtitle">Select scan type and enter target</p>
      
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="scan-type-selector">
          <h3>Select Scan Type</h3>
          <div className="scan-type-options">
            {scanOptions.map(opt => (
              <label key={opt.id} className={`scan-type-card ${scanType === opt.id ? 'active' : ''}`}>
                <input
                  type="radio"
                  name="scanType"
                  value={opt.id}
                  checked={scanType === opt.id}
                  onChange={() => setScanType(opt.id)}
                />
                <div className="scan-type-icon">{opt.icon}</div>
                <div className="scan-type-title">{opt.title}</div>
                <div className="scan-type-desc">{opt.desc}</div>
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Target</label>
          <input
            type="text"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="https://github.com/owner/repo or https://example.com"
          />
          <small>Enter a GitHub repository URL or web application URL</small>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Starting Scan...' : `Start ${scanType.toUpperCase()} Scan`}
        </button>
      </form>
    </div>
  );
};

export default NewScan;