import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export const NotFound = () => {
  const { t } = useLanguage();
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <div className="not-found-visual">
          <svg
            viewBox="0 0 200 200"
            className="not-found-svg"
            aria-hidden="true"
          >
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="4"
              opacity="0.3"
            />
            <text
              x="100"
              y="115"
              textAnchor="middle"
              fill="var(--primary)"
              fontSize="72"
              fontWeight="700"
            >
              404
            </text>
          </svg>
        </div>
        <h1>Page Not Found</h1>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <div className="not-found-actions">
          <Link to="/" className="btn-primary">
            Go Home
          </Link>
          <Link to="/contact" className="btn-outline-dark">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
