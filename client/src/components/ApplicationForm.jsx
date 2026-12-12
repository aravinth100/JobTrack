import { useEffect, useState } from 'react';
import { Loader2, Save } from 'lucide-react';

export const JOB_TYPES = ['Internship', 'Full-time', 'Part-time', 'Contract'];
export const WORK_MODES = ['Remote', 'Hybrid', 'On-site'];
export const APPLICATION_STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected', 'Withdrawn'];

const INITIAL_FORM_STATE = {
  companyName: '',
  jobTitle: '',
  location: '',
  jobType: '',
  workMode: '',
  applicationDate: new Date().toISOString().split('T')[0],
  status: 'Applied',
  jobUrl: '',
  notes: '',
};

function formatDateInput(value) {
  if (!value) return '';
  return new Date(value).toISOString().split('T')[0];
}

function ApplicationForm({
  initialData = null,
  onSubmit,
  onCancel,
  submitLabel = 'Save Application',
  isSubmitting = false,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        companyName: initialData.companyName || '',
        jobTitle: initialData.jobTitle || '',
        location: initialData.location || '',
        jobType: initialData.jobType || '',
        workMode: initialData.workMode || '',
        applicationDate: formatDateInput(initialData.applicationDate),
        status: initialData.status || 'Applied',
        jobUrl: initialData.jobUrl || '',
        notes: initialData.notes || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.companyName.trim()) {
      nextErrors.companyName = 'Company name is required.';
    }
    if (!formData.jobTitle.trim()) {
      nextErrors.jobTitle = 'Job title is required.';
    }
    if (!formData.applicationDate) {
      nextErrors.applicationDate = 'Application date is required.';
    }
    if (formData.jobUrl.trim()) {
      try {
        new URL(formData.jobUrl.trim());
      } catch {
        nextErrors.jobUrl = 'Please enter a valid URL (including https://).';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      companyName: formData.companyName.trim(),
      jobTitle: formData.jobTitle.trim(),
      location: formData.location.trim(),
      applicationDate: formData.applicationDate,
      status: formData.status,
      jobUrl: formData.jobUrl.trim(),
      notes: formData.notes.trim(),
    };

    // Only include optional enum fields when a value is selected
    if (formData.jobType) {
      payload.jobType = formData.jobType;
    }
    if (formData.workMode) {
      payload.workMode = formData.workMode;
    }

    onSubmit(payload);
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="companyName">
            Company Name <span className="required">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            placeholder="e.g. Acme Corp"
            value={formData.companyName}
            onChange={handleChange}
            className={errors.companyName ? 'input-error' : ''}
          />
          {errors.companyName && <span className="field-error">{errors.companyName}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="jobTitle">
            Job Title <span className="required">*</span>
          </label>
          <input
            id="jobTitle"
            name="jobTitle"
            type="text"
            placeholder="e.g. Software Engineering Intern"
            value={formData.jobTitle}
            onChange={handleChange}
            className={errors.jobTitle ? 'input-error' : ''}
          />
          {errors.jobTitle && <span className="field-error">{errors.jobTitle}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="e.g. Bengaluru, India"
            value={formData.location}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="applicationDate">
            Application Date <span className="required">*</span>
          </label>
          <input
            id="applicationDate"
            name="applicationDate"
            type="date"
            value={formData.applicationDate}
            onChange={handleChange}
            className={errors.applicationDate ? 'input-error' : ''}
          />
          {errors.applicationDate && <span className="field-error">{errors.applicationDate}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="jobType">Job Type</label>
          <select id="jobType" name="jobType" value={formData.jobType} onChange={handleChange}>
            <option value="">Select job type</option>
            {JOB_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="workMode">Work Mode</label>
          <select id="workMode" name="workMode" value={formData.workMode} onChange={handleChange}>
            <option value="">Select work mode</option>
            {WORK_MODES.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={formData.status} onChange={handleChange}>
            {APPLICATION_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="jobUrl">Job URL</label>
          <input
            id="jobUrl"
            name="jobUrl"
            type="url"
            placeholder="https://company.com/careers/role"
            value={formData.jobUrl}
            onChange={handleChange}
            className={errors.jobUrl ? 'input-error' : ''}
          />
          {errors.jobUrl && <span className="field-error">{errors.jobUrl}</span>}
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            name="notes"
            rows={4}
            placeholder="Interviewers, referral details, key requirements, or follow-up reminders..."
            value={formData.notes}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 size={16} className="spin" /> : <Save size={16} />}
          <span>{isSubmitting ? 'Saving...' : submitLabel}</span>
        </button>
      </div>
    </form>
  );
}

export default ApplicationForm;
