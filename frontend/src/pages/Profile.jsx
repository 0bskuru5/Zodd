import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { authApi } from '../services/api';

export const Profile = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [form, setForm] = useState({ full_name: '', company: '', email: '' });
  const [passwordForm, setPasswordForm] = useState({ current_password: '', new_password: '', confirm_password: '' });
  const [notifSettings, setNotifSettings] = useState({ email_scan_complete: true, email_critical: true });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({ full_name: user.full_name || '', company: user.company || '', email: user.email || '' });
    }
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await authApi.updateMe(form);
      setSuccess('Profile updated successfully');
    } catch (err) {
      setError(err.response?.data?.detail || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (passwordForm.new_password !== passwordForm.confirm_password) {
      setError('Passwords do not match');
      return;
    }
    
    if (passwordForm.new_password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    
    setLoading(true);
    try {
      await authApi.changePassword(passwordForm);
      setPasswordForm({ current_password: '', new_password: '', confirm_password: '' });
      setSuccess('Password changed successfully');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  const handleNotifSettings = async (key, value) => {
    const newSettings = { ...notifSettings, [key]: value };
    setNotifSettings(newSettings);
    setSuccess('Notification settings saved');
  };

  return (
    <div className="profile-page">
      <h1>My Profile</h1>
      
      {success && <div className="success-banner">{success}</div>}
      {error && <div className="error-banner">{error}</div>}
      
      <div className="profile-grid">
        <div className="profile-card">
          <h2>Account Info</h2>
          <div className="info-list">
            <div className="info-row">
              <span className="label">Name</span>
              <span className="value">{user?.full_name || '-'}</span>
            </div>
            <div className="info-row">
              <span className="label">Email</span>
              <span className="value">{user?.email || '-'}</span>
            </div>
            <div className="info-row">
              <span className="label">Company</span>
              <span className="value">{user?.company || '-'}</span>
            </div>
            <div className="info-row">
              <span className="label">Role</span>
              <span className={`role-badge ${user?.role === 'super_admin' ? 'role-super_admin' : 'role-tester'}`}>
                {user?.role === 'super_admin' ? 'Super Admin' : 'Tester'}
              </span>
            </div>
            <div className="info-row">
              <span className="label">Status</span>
              <span className="value">{user?.status || '-'}</span>
            </div>
            <div className="info-row">
              <span className="label">Member Since</span>
              <span className="value">{user?.created_at ? new Date(user.created_at).toLocaleDateString() : '-'}</span>
            </div>
          </div>
        </div>

        <div className="profile-card">
          <h2>Edit Profile</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Company</label>
              <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            </div>
            <button type="button" onClick={handleUpdate} disabled={loading} className="btn-primary">
              {loading ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </div>
      </div>

      <div className="profile-card">
        <h2>Change Password</h2>
        <div className="form-grid narrow">
          <div className="form-group">
            <label>Current Password</label>
            <input type="password" value={passwordForm.current_password} onChange={(e) => setPasswordForm({ ...passwordForm, current_password: e.target.value })} />
          </div>
          <div className="form-group">
            <label>New Password</label>
            <input type="password" value={passwordForm.new_password} onChange={(e) => setPasswordForm({ ...passwordForm, new_password: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Confirm New Password</label>
            <input type="password" value={passwordForm.confirm_password} onChange={(e) => setPasswordForm({ ...passwordForm, confirm_password: e.target.value })} />
          </div>
          <button type="button" onClick={handleChangePassword} disabled={loading} className="btn-primary">
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;