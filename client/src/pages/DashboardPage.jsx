import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Send,
  MessageSquare,
  Award,
  XCircle,
  MinusCircle,
  Plus,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { getApplications, getApplicationStats } from '../services/api.js';
import StatCard from '../components/StatCard.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import Notification from '../components/Notification.jsx';
import EmptyState from '../components/EmptyState.jsx';

function formatDate(dateString) {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [recentApps, setRecentApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    setLoading(true);
    setError('');
    try {
      const [statsData, appsData] = await Promise.all([
        getApplicationStats(),
        getApplications(),
      ]);
      setStats(statsData);
      setRecentApps(appsData.slice(0, 5));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="page-subtitle">Overview of your job application pipeline</p>
        </div>
        <Link to="/add" className="btn btn-primary">
          <Plus size={16} />
          <span>Add Application</span>
        </Link>
      </div>

      {error && (
        <Notification
          type="error"
          message={error}
          onClose={() => setError('')}
        />
      )}

      {loading ? (
        <div className="loading-state">
          <Loader2 size={24} className="spin" />
          <span>Loading dashboard...</span>
        </div>
      ) : (
        <>
          <section className="stats-grid" aria-label="Application statistics">
            <StatCard label="Total Applications" value={stats?.total ?? 0} icon={Briefcase} accent="blue" />
            <StatCard label="Applied" value={stats?.Applied ?? 0} icon={Send} accent="indigo" />
            <StatCard label="Interview" value={stats?.Interview ?? 0} icon={MessageSquare} accent="amber" />
            <StatCard label="Offers" value={stats?.Offer ?? 0} icon={Award} accent="green" />
            <StatCard label="Rejected" value={stats?.Rejected ?? 0} icon={XCircle} accent="red" />
            <StatCard label="Withdrawn" value={stats?.Withdrawn ?? 0} icon={MinusCircle} accent="slate" />
          </section>

          <section className="card section-card">
            <div className="section-header">
              <div>
                <h2>Recent Applications</h2>
                <p className="section-subtitle">Your latest submitted job applications</p>
              </div>
              <Link to="/applications" className="link-btn">
                <span>View all</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            {recentApps.length === 0 ? (
              <EmptyState
                title="No applications yet"
                description="Start tracking your internship and job search by adding your first application."
              />
            ) : (
              <div className="table-responsive">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Role</th>
                      <th>Type & Mode</th>
                      <th>Applied Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentApps.map((app) => (
                      <tr key={app._id}>
                        <td className="font-semibold">{app.companyName}</td>
                        <td>{app.jobTitle}</td>
                        <td className="text-muted">
                          {[app.jobType, app.workMode].filter(Boolean).join(' • ') || '—'}
                        </td>
                        <td>{formatDate(app.applicationDate)}</td>
                        <td>
                          <StatusBadge status={app.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

export default DashboardPage;
