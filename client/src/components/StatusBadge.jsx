const STATUS_CLASS_MAP = {
  Applied: 'status-applied',
  Interview: 'status-interview',
  Offer: 'status-offer',
  Rejected: 'status-rejected',
  Withdrawn: 'status-withdrawn',
};

function StatusBadge({ status }) {
  const badgeClass = STATUS_CLASS_MAP[status] || 'status-withdrawn';
  return <span className={`status-badge ${badgeClass}`}>{status}</span>;
}

export default StatusBadge;
