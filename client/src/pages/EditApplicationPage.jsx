import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { getApplicationById, updateApplication } from '../services/api.js';
import ApplicationForm from '../components/ApplicationForm.jsx';
import Notification from '../components/Notification.jsx';

function EditApplicationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApplication = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getApplicationById(id);
        setApplication(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load application details.');
      } finally {
        setLoading(false);
      }
    };

    fetchApplication();
  }, [id]);

  const handleUpdate = async (payload) => {
    setIsSubmitting(true);
    setError('');
    try {
      await updateApplication(id, payload);
      navigate('/applications', {
        state: { message: `Updated application for ${payload.companyName} (${payload.jobTitle}).` },
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update application.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Edit Application</h1>
          <p className="page-subtitle">Update application details and current stage</p>
        </div>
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
          <span>Loading application...</span>
        </div>
      ) : application ? (
        <ApplicationForm
          initialData={application}
          onSubmit={handleUpdate}
          onCancel={() => navigate('/applications')}
          submitLabel="Update Application"
          isSubmitting={isSubmitting}
        />
      ) : null}
    </div>
  );
}

export default EditApplicationPage;
