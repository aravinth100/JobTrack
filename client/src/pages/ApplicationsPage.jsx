import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Plus, Pencil, Trash2, ExternalLink, Loader2 } from 'lucide-react';
import { deleteApplication, getApplications } from '../services/api.js';
import { APPLICATION_STATUSES } from '../components/ApplicationForm.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import Notification from '../components/Notification.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';

function formatDate(dateString) {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function ApplicationsPage() {
  const location = useLocation();
  const [applications, setApplications] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState(location.state?.message || '');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchApplications = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getApplications({
        search: debouncedSearch,
        status: statusFilter,
      });
      setApplications(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load applications.');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, statusFilter]);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setError('');
    try {
      await deleteApplication(deleteTarget._id);
      setSuccessMsg(`Deleted application for ${deleteTarget.companyName} (${deleteTarget.jobTitle}).`);
      setDeleteTarget(null);
      await fetchApplications();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete application.');
      setDeleteTarget(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const hasActiveFilters = Boolean(debouncedSearch.trim() || statusFilter);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>My Applications</h1>
          <p className="page-subtitle">Manage, search, and track all your job applications</p>
        </div>
        <Link to="/add" className="btn btn-primary">
          <Plus size={16} />
          <span>Add Application</span>
        </Link>
      </div>

      {successMsg && (
        <Notification
          type="success"
          message={successMsg}
          onClose={() => setSuccessMsg('')}
        />
      )}

      {error && (
        <Notification
          type="error"
          message={error}
          onClose={() => setError('')}
        />
      )}

      <div className="card toolbar-card">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search by company name or job title..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            aria-label="Search applications"
          />
        </div>

        <div className="filter-box">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="">All Statuses</option>
            {APPLICATION_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="card section-card">
        {loading ? (
          <div className="loading-state">
            <Loader2 size={24} className="spin" />
            <span>Loading applications...</span>
          </div>
        ) : applications.length === 0 ? (
          <EmptyState
            title={hasActiveFilters ? 'No matching applications' : 'No applications yet'}
            description={
              hasActiveFilters
                ? 'Try adjusting your search query or status filter.'
                : 'Add your first job application to start tracking your progress.'
            }
            showAction={!hasActiveFilters}
          />
        ) : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Title</th>
                  <th>Location</th>
                  <th>Details</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app._id}>
                    <td className="font-semibold">
                      <div className="company-cell">
                        <span>{app.companyName}</span>
                        {app.jobUrl && (
                          <a
                            href={app.jobUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="external-link"
                            title="Open job posting"
                            aria-label={`Open job posting for ${app.companyName}`}
                          >
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </td>
                    <td>{app.jobTitle}</td>
                    <td className="text-muted">{app.location || '—'}</td>
                    <td className="text-muted">
                      {[app.jobType, app.workMode].filter(Boolean).join(' • ') || '—'}
                    </td>
                    <td>{formatDate(app.applicationDate)}</td>
                    <td>
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="text-right">
                      <div className="action-buttons">
                        <Link
                          to={`/applications/${app._id}/edit`}
                          className="btn-icon"
                          title="Edit application"
                          aria-label={`Edit ${app.companyName} ${app.jobTitle}`}
                        >
                          <Pencil size={16} />
                        </Link>
                        <button
                          type="button"
                          className="btn-icon btn-icon-danger"
                          onClick={() => setDeleteTarget(app)}
                          title="Delete application"
                          aria-label={`Delete ${app.companyName} ${app.jobTitle}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Application"
        message={
          deleteTarget
            ? `Are you sure you want to delete "${deleteTarget.jobTitle}" at ${deleteTarget.companyName}? This action cannot be undone.`
            : ''
        }
        confirmText="Delete Application"
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default ApplicationsPage;
