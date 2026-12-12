import { Link } from 'react-router-dom';
import { Inbox, Plus } from 'lucide-react';

function EmptyState({
  title = 'No applications found',
  description = 'Get started by adding your first job application.',
  showAction = true,
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <Inbox size={28} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      {showAction && (
        <Link to="/add" className="btn btn-primary">
          <Plus size={16} />
          <span>Add Application</span>
        </Link>
      )}
    </div>
  );
}

export default EmptyState;
