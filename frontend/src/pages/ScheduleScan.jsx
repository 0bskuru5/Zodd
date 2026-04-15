import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { scheduledApi } from '../services/api';

export const ScheduleScan = () => {
  const navigate = useNavigate();
  const [scheduled, setScheduled] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    scan_type: 'sast',
    target: '',
    schedule_type: 'daily',
    schedule_time: '09:00',
    schedule_day: 1
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchScheduled();
  }, []);

  const fetchScheduled = async () => {
    try {
      const res = await scheduledApi.list();
      setScheduled(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await scheduledApi.create(form);
      setForm({ scan_type: 'sast', target: '', schedule_type: 'daily', schedule_time: '09:00', schedule_day: 1 });
      setShowForm(false);
      fetchScheduled();
    } catch (err) {
      alert('Failed to schedule scan');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Cancel this scheduled scan?')) return;
    try {
      await scheduledApi.delete(id);
      fetchScheduled();
    } catch (err) {
      alert('Failed to cancel');
    }
  };

  const handleRunNow = async (id) => {
    try {
      const res = await scheduledApi.runNow(id);
      navigate(`/scans/${res.data.id}`);
    } catch (err) {
      alert('Failed to run scan');
    }
  };

  if (loading) {
    return <div className="page-loading">Loading...</div>;
  }

  return (
    <div className="schedule-page">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem'}}>
        <h1>Scheduled Scans</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : '+ Schedule Scan'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="schedule-form">
          <h3>Schedule New Scan</h3>
          
          <div className="form-group">
            <label>Scan Type</label>
            <select value={form.scan_type} onChange={(e) => setForm({ ...form, scan_type: e.target.value })}>
              <option value="sast">SAST - Static Security Analysis</option>
              <option value="dast">DAST - Dynamic Security Testing</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Target</label>
            <input type="text" value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} placeholder="https://github.com/owner/repo" required />
          </div>
          
          <div className="form-group">
            <label>Frequency</label>
            <select value={form.schedule_type} onChange={(e) => setForm({ ...form, schedule_type: e.target.value })}>
              <option value="once">Once</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
          
          {form.schedule_type !== 'once' && (
            <div className="form-group">
              <label>Time</label>
              <input type="time" value={form.schedule_time} onChange={(e) => setForm({ ...form, schedule_time: e.target.value })} />
            </div>
          )}
          
          {form.schedule_type === 'monthly' && (
            <div className="form-group">
              <label>Day of Month</label>
              <input type="number" min="1" max="28" value={form.schedule_day} onChange={(e) => setForm({ ...form, schedule_day: e.target.value })} />
            </div>
          )}
          
          <button type="submit" disabled={submitting} className="btn-primary">
            {submitting ? 'Scheduling...' : 'Schedule Scan'}
          </button>
        </form>
      )}

      {scheduled.length === 0 ? (
        <div className="empty-state">
          <p>No scheduled scans.</p>
          <p>Schedule scans to run automatically at specific times.</p>
        </div>
      ) : (
        <div className="scheduled-list">
          {scheduled.map(scan => (
            <div key={scan.id} className="scheduled-card">
              <div className="scheduled-info">
                <h3>{scan.target}</h3>
                <p className="scheduled-type">{scan.scan_type?.toUpperCase()}</p>
              </div>
              <div className="scheduled-details">
                <span className="schedule-label">Frequency:</span>
                <span>{scan.schedule_type}</span>
                <span className="schedule-label">Time:</span>
                <span>{scan.schedule_time}</span>
              </div>
              <div className="scheduled-actions">
                <button onClick={() => handleRunNow(scan.id)} className="btn-secondary btn-sm">Run Now</button>
                <button onClick={() => handleDelete(scan.id)} className="btn-link text-danger">Cancel</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ScheduleScan;