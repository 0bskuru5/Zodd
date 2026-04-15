import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { adminApi } from '../services/api';

export const PendingApprovals = () => {
  const { t } = useLanguage();
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRejectModal, setShowRejectModal] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [error, setError] = useState('');

  const fetchPending = async () => {
    setLoading(true);
    try {
      const { data } = await adminApi.getPending();
      setPending(data);
    } catch (err) {
      setError('Failed to load pending registrations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const handleApprove = async (id) => {
    try {
      await adminApi.approvePending(id);
      fetchPending();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to approve');
    }
  };

  const handleReject = async (id) => {
    try {
      await adminApi.rejectPending(id, { reason: rejectReason });
      setShowRejectModal(null);
      setRejectReason('');
      fetchPending();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to reject');
    }
  };

  return (
    <div className="pending-approvals-page">
      <h1>Pending Approvals</h1>
      
      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="page-loading">Loading...</div>
      ) : pending.length === 0 ? (
        <p>No pending registrations.</p>
      ) : (
        <table className="pending-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Company</th>
              <th>Registration Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pending.map(user => (
              <tr key={user.id}>
                <td>{user.full_name}</td>
                <td>{user.email}</td>
                <td>{user.company}</td>
                <td>{user.created_at ? new Date(user.created_at).toLocaleDateString() : '-'}</td>
                <td className="actions">
                  <button onClick={() => handleApprove(user.id)} className="btn-success">Approve</button>
                  <button onClick={() => setShowRejectModal(user.id)} className="btn-danger">Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showRejectModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>Reject Registration</h3>
            <div className="form-group">
              <label>Reason (optional)</label>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Reason for rejection..."
              />
            </div>
            <div className="modal-actions">
              <button onClick={() => handleReject(showRejectModal)} className="btn-danger">Reject</button>
              <button onClick={() => setShowRejectModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};