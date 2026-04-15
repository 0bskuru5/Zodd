import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { scansApi, adminApi, notificationsApi } from "../services/api";
import { useLanguage } from "../context/LanguageContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";
import { Skeleton } from "../components/Skeleton";

export const Dashboard = () => {
  const navigate = useNavigate();
  const { user, isSuperAdmin } = useAuth();
  const { t } = useLanguage();
  const [recentScans, setRecentScans] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    critical: 0,
    high: 0,
    medium: 0,
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [templates, setTemplates] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [scheduledScans, setScheduledScans] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const scansRes = await scansApi.list({ limit: 20 });
        setRecentScans(scansRes.data.scans || []);
        setStats(scansRes.data.stats || { total: 0, critical: 0, high: 0, medium: 0 });
      } catch (err) {
        console.log('Scans API not available');
      }
      
      try {
        const userRes = await adminApi.getProfile();
        if (userRes.data) {
          setTemplates(userRes.data.templates || []);
          setNotifications(userRes.data.notifications || []);
          setScheduledScans(userRes.data.scheduled_scans || []);
        }
      } catch (err) {
        console.log('Profile API not available');
      }
      
      setLoading(false);
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (user && !isSuperAdmin && user.role !== "tester") {
      navigate("/login");
    }
  }, [user, isSuperAdmin, navigate]);

  if (!user || loading) {
    return (
      <div className="page-loading">
        <Skeleton type="title" />
        <div className="stats-cards">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="stat-card">
              <Skeleton type="title" />
              <Skeleton />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isSuperAdmin) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-header-row">
          <h1>Admin Dashboard</h1>
        </div>

        <div className="admin-dashboard-grid">
          <div className="admin-card">
            <h3>User Management</h3>
            <div className="admin-actions">
              <Link to="/users" className="admin-action-btn">
                Manage Users
              </Link>
              <Link to="/users/pending" className="admin-action-btn">
                Pending Approvals
              </Link>
            </div>
          </div>

          <div className="admin-card">
            <h3>Platform Reports</h3>
            <div className="admin-actions">
              <Link to="/reports" className="admin-action-btn">
                View Reports
              </Link>
              <Link to="/reports?type=overview" className="admin-action-btn">
                Overview
              </Link>
            </div>
          </div>

          <div className="admin-card">
            <h3>System</h3>
            <div className="admin-actions">
              <Link to="/settings" className="admin-action-btn">
                Settings
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header-row">
        <h1>Dashboard</h1>
        <Link to="/scans/new" className="btn-modern-primary">
          + New Scan
        </Link>
      </div>

      <div className="quick-actions">
        <Link to="/scans" className="quick-action-btn">
          📋 All Scans
        </Link>
        <Link to="/scans/compare" className="quick-action-btn">
          ⚖️ Compare
        </Link>
        <Link to="/scans/templates" className="quick-action-btn">
          📑 Templates
        </Link>
        <Link to="/scans/schedule" className="quick-action-btn">
          ⏰ Schedule
        </Link>
        <Link to="/reports" className="quick-action-btn">
          📊 Reports
        </Link>
      </div>

      <div className="dashboard-tabs">
        <button
          className={`dash-tab ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>
        <button
          className={`dash-tab ${activeTab === "trends" ? "active" : ""}`}
          onClick={() => setActiveTab("trends")}
        >
          Trends
        </button>
        <button
          className={`dash-tab ${activeTab === "templates" ? "active" : ""}`}
          onClick={() => setActiveTab("templates")}
        >
          Templates
        </button>
        <button
          className={`dash-tab ${activeTab === "scheduled" ? "active" : ""}`}
          onClick={() => setActiveTab("scheduled")}
        >
          Scheduled
        </button>
      </div>

      {activeTab === "overview" && (
        <>
          <div className="stats-cards">
            <div className="stat-card">
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">Total Scans</div>
            </div>
            <div className="stat-card critical">
              <div className="stat-value">{stats.critical}</div>
              <div className="stat-label">Critical</div>
            </div>
            <div className="stat-card high">
              <div className="stat-value">{stats.high}</div>
              <div className="stat-label">High</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.medium}</div>
              <div className="stat-label">Medium</div>
            </div>
          </div>

          <div className="dashboard-widgets">
            <div className="widget widget-chart">
              <h3>Severity Distribution</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={[
                      { name: "Critical", value: stats.critical || 0 },
                      { name: "High", value: stats.high || 0 },
                      { name: "Medium", value: stats.medium || 0 },
                    ]}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={70}
                    label
                  >
                    <Cell fill="#dc2626" />
                    <Cell fill="#ea580c" />
                    <Cell fill="#d97706" />
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="widget widget-notifications">
              <div className="flex-between">
                <h3>Notifications</h3>
                <button
                  onClick={async () => {
                    try {
                      await notificationsApi.markAllRead();
                    } catch (e) {}
                  }}
                  className="btn-link btn-sm"
                >
                  Mark all read
                </button>
              </div>
              {notifications.length === 0 ? (
                <p className="widget-empty">No notifications</p>
              ) : (
                <div className="notification-list">
                  {notifications.slice(0, 5).map((notif, idx) => (
                    <div
                      key={idx}
                      className={`notification-item ${notif.read ? "" : "unread"}`}
                      onClick={async () => {
                        if (!notif.read) {
                          try {
                            await notificationsApi.markRead(notif.id);
                          } catch (e) {}
                        }
                      }}
                    >
                      <span className="notif-icon">🔔</span>
                      <span className="notif-message">{notif.message}</span>
                      <span className="notif-time">
                        {new Date(notif.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="recent-scans">
            <div className="flex-between">
              <h2>Recent Scans</h2>
              <Link to="/scans" className="btn-link">
                View All
              </Link>
            </div>
            {recentScans.length === 0 ? (
              <p>No scans yet. Start a new scan to get started.</p>
            ) : (
              <table className="scans-table">
                <thead>
                  <tr>
                    <th>Target</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Critical</th>
                    <th>High</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentScans.slice(0, 10).map((scan) => (
                    <tr key={scan.id}>
                      <td>{scan.target}</td>
                      <td>{scan.scan_type?.toUpperCase() || "SAST"}</td>
                      <td className={`status-${scan.status}`}>{scan.status}</td>
                      <td className="text-critical">
                        {scan.stats?.critical || 0}
                      </td>
                      <td className="text-high">{scan.stats?.high || 0}</td>
                      <td>{new Date(scan.created_at).toLocaleDateString()}</td>
                      <td>
                        <Link to={`/scans/${scan.id}`}>View</Link>
                        <Link to={`/scans/${scan.id}/report`}> | Report</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}

      {activeTab === "trends" && (
        <div className="dashboard-trends">
          <div className="widget">
            <h3>Vulnerability Trends</h3>
            {recentScans.length === 0 ? (
              <p className="widget-empty">No scan data for trends</p>
            ) : (
              <>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart
                    data={[...recentScans].reverse().map((s) => ({
                      date: new Date(s.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      }),
                      critical: s.stats?.critical || 0,
                      high: s.stats?.high || 0,
                      medium: s.stats?.medium || 0,
                    }))}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="critical"
                      stroke="#dc2626"
                      strokeWidth={2}
                    />
                    <Line
                      type="monotone"
                      dataKey="high"
                      stroke="#ea580c"
                      strokeWidth={2}
                    />
                    <Line
                      type="monotone"
                      dataKey="medium"
                      stroke="#d97706"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </>
            )}
          </div>
        </div>
      )}

      {activeTab === "templates" && (
        <div className="dashboard-templates">
          <div className="dashboard-header-row">
            <h3>Scan Templates</h3>
            <button className="btn-modern-primary btn-sm">+ Save Current</button>
          </div>

          {templates.length === 0 ? (
            <div className="widget widget-empty">
              <p>No templates saved yet.</p>
              <p>
                Save your favorite scan settings as templates for quick access.
              </p>
            </div>
          ) : (
            <div className="template-list">
              {templates.map((template, idx) => (
                <div key={idx} className="template-card">
                  <h4>{template.name}</h4>
                  <p className="template-type">
                    {template.scan_type?.toUpperCase()}
                  </p>
                  <p className="template-target">{template.target}</p>
                  <div className="template-actions">
                    <Link
                      to={`/scans/new?template=${template.id}`}
                      className="btn-link"
                    >
                      Run
                    </Link>
                    <button className="btn-link text-danger">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "scheduled" && (
        <div className="dashboard-scheduled">
          <div className="dashboard-header-row">
            <h3>Scheduled Scans</h3>
            <Link to="/scans/schedule" className="btn-modern-primary btn-sm">
              + Schedule Scan
            </Link>
          </div>

          {scheduledScans.length === 0 ? (
            <div className="widget widget-empty">
              <p>No scheduled scans.</p>
              <p>Schedule scans to run automatically at specific times.</p>
            </div>
          ) : (
            <div className="scheduled-list">
              {scheduledScans.map((scan, idx) => (
                <div key={idx} className="scheduled-card">
                  <div className="scheduled-info">
                    <h4>{scan.target}</h4>
                    <p className="scheduled-type">
                      {scan.scan_type?.toUpperCase()}
                    </p>
                  </div>
                  <div className="scheduled-time">
                    <span className="schedule-label">Schedule:</span>
                    <span>{scan.schedule}</span>
                  </div>
                  <div className="scheduled-actions">
                    <button className="btn-link">Run Now</button>
                    <button className="btn-link text-danger">Cancel</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
