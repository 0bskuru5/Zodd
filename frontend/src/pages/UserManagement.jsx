import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { adminApi } from '../services/api';

export const UserManagement = () => {
  const { t } = useLanguage();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showResetModal, setShowResetModal] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await adminApi.getUsers({ search });
      setUsers(Array.isArray(data) ? data : (data.users || []));
    } catch (err) {
      setError('Failed to load users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search]);

  const handleResetPassword = async (userId) => {
    try {
      await adminApi.resetPassword(userId, { new_password: newPassword });
      setShowResetModal(null);
      setNewPassword('');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to reset password');
    }
  };

  const handleToggleStatus = async (userId, active) => {
    try {
      await adminApi.updateUserStatus(userId, { active });
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to update status');
    }
  };

  const handleDelete = async (userId) => {
    try {
      await adminApi.deleteUser(userId);
      setShowDeleteModal(null);
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to delete user');
    }
  };

  return (
    <div className="user-management-page">
      <h1>User Management</h1>
      
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="page-loading">Loading...</div>
      ) : (
        <table className="users-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Scan Count</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.full_name}</td>
                <td>{user.email}</td>
                <td>
                  <span className={`status-badge ${user.status === 'active' ? 'active' : 'inactive'}`}>
                    {user.status === 'active' ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>{user.scan_count || 0}</td>
                <td className="actions">
                  <button onClick={() => setShowResetModal(user.id)}>Reset Password</button>
                  <button 
                    onClick={() => handleToggleStatus(user.id, user.status !== 'active')}
                    className={user.status === 'active' ? 'deactivate' : 'activate'}
                  >
                    {user.status === 'active' ? 'Deactivate' : 'Activate'}
                  </button>
                  <button onClick={() => setShowDeleteModal(user.id)} className="btn-danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showResetModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>Reset Password</h3>
            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <div className="modal-actions">
              <button onClick={() => handleResetPassword(showResetModal)}>Reset</button>
              <button onClick={() => setShowResetModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>Delete User</h3>
            <p>Are you sure you want to delete this user? This action cannot be undone.</p>
            <div className="modal-actions">
              <button onClick={() => handleDelete(showDeleteModal)} className="btn-danger">Delete</button>
              <button onClick={() => setShowDeleteModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};