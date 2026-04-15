import { Link, useLocation } from 'react-router-dom';

const BREADCRUMB_LABELS = {
  dashboard: 'Dashboard',
  scans: 'Scans',
  new: 'New Scan',
  history: 'History',
  profile: 'Profile',
  users: 'Users',
  pending: 'Pending Approvals',
  settings: 'Settings',
  reports: 'Reports',
  report: 'Report',
};

export const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);

  if (pathnames.length === 0) return null;

  const breadcrumbs = pathnames.map((name, index) => {
    const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
    const isLast = index === pathnames.length - 1;
    const label = BREADCRUMB_LABELS[name] || name.charAt(0).toUpperCase() + name.slice(1);

    return (
      <div key={routeTo} className="breadcrumb-item">
        {isLast ? (
          <span className="breadcrumb-current">{label}</span>
        ) : (
          <>
            <Link to={routeTo} className="breadcrumb-link">{label}</Link>
            <span className="breadcrumb-separator">/</span>
          </>
        )}
      </div>
    );
  });

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <div className="breadcrumb-container">
        <Link to="/" className="breadcrumb-home" title="Home">
          🏠
        </Link>
        {breadcrumbs}
      </div>
    </nav>
  );
};

export default Breadcrumb;
