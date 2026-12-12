import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createApplication } from '../services/api.js';
import ApplicationForm from '../components/ApplicationForm.jsx';
import Notification from '../components/Notification.jsx';

function AddApplicationPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = async (payload) => {
    setIsSubmitting(true);
    setError('');
    try {
      await createApplication(payload);
      navigate('/applications', {
        state: { message: `Added application for ${payload.companyName} (${payload.jobTitle}).` },
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create application.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Add Application</h1>
          <p className="page-subtitle">Record a new internship or job application</p>
        </div>
      </div>

      {error && (
        <Notification
          type="error"
          message={error}
          onClose={() => setError('')}
        />
      )}

      <ApplicationForm
        onSubmit={handleCreate}
        onCancel={() => navigate('/applications')}
        submitLabel="Create Application"
        isSubmitting={isSubmitting}
      />
    </div>
  );
}

export default AddApplicationPage;
