import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { authApi, notificationsApi } from '../services/api';

export const Profile = () => {
  const { user, refreshUser } = useAuth();
  const { t } = useLanguage();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ full_name: user?.full_name || '', company: user?.company || '', phone: user?.phone || '' });
  const [passwordForm, setPasswordForm] = useState({ current_password: '', new_password: '', confirm_password: '' });
  const [notifSettings, setNotifSettings] = useState({ email_scan_complete: true, email_critical: true, tg_bot: false });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchNotifSettings = async () => {
      try {
        const res = await notificationsApi.settings();
        setNotifSettings(res.data || notifSettings);
      } catch (err) {
        console.error(err);
      }
    };
    fetchNotifSettings();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await authApi.updateMe(form);
      await refreshUser();
      setEditing(false);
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
      await authApi.changePassword({
        current_password: passwordForm.current_password,
        new_password: passwordForm.new_password
      });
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
    try {
      await notificationsApi.updateSettings(newSettings);
      setSuccess('Notification settings saved');
    } catch (err) {
      setError('Failed to save settings');
    }
  };

  const handleClearData = async () => {
    if (!confirm('Clear all your scan history? This cannot be undone.')) return;
    try {
      await authApi.clearData?.();
      setSuccess('Data cleared');
    } catch (err) {
      setError('Failed to clear data');
    }
  };

  const roleBadgeClass = user?.role === 'super_admin' ? 'role-super_admin' : 'role-tester';

  return (
    <div className="profile-page">
      <h1>My Profile</h1>
      
      {success && (
        <div className="success-banner">
          {success}
          <button onClick={() => setSuccess('')}>×</button>
        </div>
      )}
      {error && (
        <div className="error-banner">
          {error}
          <button onClick={() => setError('')}>×</button>
        </div>
      )}
      
      <div className="profile-grid">
        <div className="profile-card">
          <h2>Account Info</h2>
          <div className="info-list">
            <div className="info-row">
              <span className="label">Name</span>
              <span className="value">{user?.full_name}</span>
            </div>
            <div className="info-row">
              <span className="label">Email</span>
              <span className="value">{user?.email}</span>
            </div>
            <div className="info-row">
              <span className="label">Company</span>
              <span className="value">{user?.company || '-'}</span>
            </div>
            <div className="info-row">
              <span className="label">Phone</span>
              <span className="value">{user?.phone || '-'}</span>
            </div>
            <div className="info-row">
              <span className="label">Role</span>
              <span className={`role-badge ${roleBadgeClass}`}>
                {user?.role === 'super_admin' ? 'Super Admin' : 'Tester'}
              </span>
            </div>
            <div className="info-row">
              <span className="label">Scans Run</span>
              <span className="value">{user?.scan_count || 0}</span>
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
            <div className="form-group">
              <label>Phone</label>
              <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <button type="button" onClick={handleUpdate} disabled={loading} className="btn-primary">
              {loading ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </div>
      </div>

      <div className="profile-card">
        <h2>Notification Settings</h2>
        <div className="toggle-list">
          <label className="toggle-item">
            <span>Email when scan completes</span>
            <input
              type="checkbox"
              checked={notifSettings.email_scan_complete}
              onChange={(e) => handleNotifSettings('email_scan_complete', e.target.checked)}
            />
          </label>
          <label className="toggle-item">
            <span>Email for critical vulnerabilities</span>
            <input
              type="checkbox"
              checked={notifSettings.email_critical}
              onChange={(e) => handleNotifSettings('email_critical', e.target.checked)}
            />
          </label>
          <label className="toggle-item">
            <span>Telegram Bot Notifications</span>
            <input
              type="checkbox"
              checked={notifSettings.tg_bot}
              onChange={(e) => handleNotifSettings('tg_bot', e.target.checked)}
            />
          </label>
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

      <div className="profile-card danger-zone">
        <h2>Danger Zone</h2>
        <p>These actions are irreversible. Please proceed with caution.</p>
        <div className="danger-actions">
          <button onClick={handleClearData} className="btn-danger">Clear My Data</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;