function StatCard({ label, value, icon: Icon, accent = 'blue' }) {
  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <span className="stat-label">{label}</span>
        {Icon && (
          <div className={`stat-icon stat-icon-${accent}`}>
            <Icon size={18} />
          </div>
        )}
      </div>
      <div className="stat-value">{value}</div>
    </div>
  );
}

export default StatCard;
