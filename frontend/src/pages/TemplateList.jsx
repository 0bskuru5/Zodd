import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { templatesApi } from '../services/api';

export const TemplateList = () => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', scan_type: 'sast', target: '' });

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      const res = await templatesApi.list();
      setTemplates(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await templatesApi.create(form);
      setForm({ name: '', scan_type: 'sast', target: '' });
      setShowForm(false);
      fetchTemplates();
    } catch (err) {
      alert('Failed to create template');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this template?')) return;
    try {
      await templatesApi.delete(id);
      fetchTemplates();
    } catch (err) {
      alert('Failed to delete template');
    }
  };

  const handleRun = async (id) => {
    try {
      const res = await templatesApi.run(id);
      window.location.href = `/scans/${res.data.id}`;
    } catch (err) {
      alert('Failed to run template');
    }
  };

  if (loading) {
    return <div className="page-loading">Loading...</div>;
  }

  return (
    <div className="templates-page">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem'}}>
        <h1>Scan Templates</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : '+ New Template'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="template-form">
          <h3>Create New Template</h3>
          <div className="form-group">
            <label>Template Name</label>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="My Scan Template" required />
          </div>
          <div className="form-group">
            <label>Scan Type</label>
            <select value={form.scan_type} onChange={(e) => setForm({ ...form, scan_type: e.target.value })}>
              <option value="sast">SAST</option>
              <option value="dast">DAST</option>
            </select>
          </div>
          <div className="form-group">
            <label>Target</label>
            <input type="text" value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} placeholder="https://github.com/owner/repo" required />
          </div>
          <button type="submit" className="btn-primary">Save Template</button>
        </form>
      )}

      {templates.length === 0 ? (
        <div className="empty-state">
          <p>No templates saved yet.</p>
          <p>Create templates for quick access to your favorite scan targets.</p>
        </div>
      ) : (
        <div className="templates-grid">
          {templates.map(template => (
            <div key={template.id} className="template-card">
              <div className="template-header">
                <h3>{template.name}</h3>
                <span className="template-type-badge">{template.scan_type?.toUpperCase()}</span>
              </div>
              <p className="template-target">{template.target}</p>
              <div className="template-actions">
                <button onClick={() => handleRun(template.id)} className="btn-primary btn-sm">Run Now</button>
                <button onClick={() => handleDelete(template.id)} className="btn-link text-danger">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TemplateList;