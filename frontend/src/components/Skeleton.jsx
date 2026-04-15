export const Skeleton = ({ type = 'text', className = '' }) => {
  if (type === 'circle') {
    return <div className={`skeleton skeleton-circle ${className}`} />;
  }
  if (type === 'title') {
    return <div className={`skeleton skeleton-title ${className}`} />;
  }
  return <div className={`skeleton skeleton-text ${className}`} />;
};

export default Skeleton;
