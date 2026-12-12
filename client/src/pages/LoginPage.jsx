import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import Notification from '../components/Notification.jsx';

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message || 'Failed to log in.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="card form-card auth-card">
        <div className="auth-header">
          <h1>Welcome back</h1>
          <p className="page-subtitle">Log in to your JobTrack account</p>
        </div>

        {error && (
          <Notification type="error" message={error} onClose={() => setError('')} />
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="email">
              Email <span className="required">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              Password <span className="required">*</span>
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary auth-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? <Loader2 size={16} className="spin" /> : <LogIn size={16} />}
            <span>{isSubmitting ? 'Logging in...' : 'Log In'}</span>
          </button>
        </form>

        <p className="auth-switch">
          Don’t have an account?{' '}
          <Link to="/register" className="link-btn">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
