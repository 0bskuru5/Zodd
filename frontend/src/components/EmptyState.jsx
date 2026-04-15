export const EmptyState = ({ 
  icon = '📭', 
  title = 'No Data', 
  description = 'Nothing to display here yet.',
  action = null,
  actionLabel = 'Get Started'
}) => {
  return (
    <div className="empty-state-container">
      <div className="empty-state-icon">{icon}</div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-description">{description}</p>
      {action && (
        <button onClick={action} className="btn-primary">
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
