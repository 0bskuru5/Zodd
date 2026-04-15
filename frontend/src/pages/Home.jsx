import { Link } from "react-router-dom";
import { ThemeToggle } from "../components/ThemeToggle";
import { LanguageToggle } from "../components/LanguageToggle";
import { Footer } from "../components/Footer";
import { Logo } from "../components/Logo";
import { useLanguage } from "../context/LanguageContext";

export const Home = () => {
  const { t } = useLanguage();
  return (
    <div className="home-page">
      <header className="home-header" role="banner">
        <nav
          className="home-nav"
          role="navigation"
          aria-label="Main navigation"
        >
          <div className="nav-inner">
            <div className="nav-brand">
              <Logo size={40} className="nav-logo" />
              <span>Zodd</span>
            </div>
            <div className="nav-links">
              <Link to="/" className="nav-link">
                {t('navHome')}
              </Link>
              <Link to="/about" className="nav-link">
                {t('navAbout')}
              </Link>
              <Link to="/services" className="nav-link">
                {t('navServices')}
              </Link>
              <Link to="/contact" className="nav-link">
                {t('navContact')}
              </Link>
            </div>
             <div className="nav-auth">
               <LanguageToggle />
               <ThemeToggle />
               <Link to="/login" className="btn-outline-dark">
                 {t('signIn')}
               </Link>
               <Link to="/register" className="btn-start-scan">
                 {t('getStarted')}
               </Link>
             </div>
          </div>
        </nav>
      </header>

      <section
        className="hero-section"
        aria-labelledby="hero-heading"
        role="main"
      >
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" aria-hidden="true"></span>
            {t('securityAuditPlatform')}
          </div>
          <h1 id="hero-heading">
            {t('comprehensiveSecurity')}
          </h1>
          <p className="hero-description">
            {t('zoddDescription')}
          </p>
           <div className="hero-actions">
             <Link to="/register" className="btn-start-scan">
               {t('startFreeScan')}
               <svg
                 xmlns="http://www.w3.org/2000/svg"
                 width="20"
                 height="20"
                 viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 strokeWidth="2"
               >
                 <path d="M5 12h14M12 5l7 7-7 7" />
               </svg>
             </Link>
             <Link to="/services" className="btn-outline-dark">
               {t('viewServices')}
             </Link>
           </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">7+</span>
              <span className="stat-label">{t('securityEngines')}</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">99.9%</span>
              <span className="stat-label">{t('accuracy')}</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">{t('monitoring')}</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-illustration">
            <svg viewBox="0 0 700 600" className="dashboard-svg" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="cardGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.15"/>
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.15"/>
                </linearGradient>
                <linearGradient id="iconGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--primary)"/>
                  <stop offset="100%" stopColor="#8b5cf6"/>
                </linearGradient>
                <linearGradient id="criticalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#dc2626"/>
                  <stop offset="100%" stopColor="#ef4444"/>
                </linearGradient>
                <linearGradient id="highGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ea580c"/>
                  <stop offset="100%" stopColor="#f97316"/>
                </linearGradient>
                <linearGradient id="successGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981"/>
                  <stop offset="100%" stopColor="#22c55e"/>
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              
              {/* Main Dashboard Card */}
              <rect x="50" y="50" width="600" height="500" rx="24" fill="url(#cardGradient)" stroke="var(--primary)" strokeWidth="2" opacity="0.4"/>
              
              {/* Header */}
              <rect x="50" y="50" width="600" height="60" rx="24" fill="var(--primary)" opacity="0.2"/>
              <circle cx="80" cy="80" r="8" fill="#ff5f56"/>
              <circle cx="105" cy="80" r="8" fill="#ffbd2e"/>
              <circle cx="130" cy="80" r="8" fill="#27c93f"/>
              <text x="350" y="88" textAnchor="middle" fill="var(--text-primary)" fontSize="20" fontWeight="700">Security Scan Results</text>
              
              {/* Zodd Logo - Top Right */}
              <g className="shield-icon">
                <circle cx="590" cy="80" r="35" fill="url(#iconGradient)" opacity="0.95"/>
                <text x="590" y="90" textAnchor="middle" fill="white" fontSize="20" fontWeight="900" fontFamily="Inter, sans-serif">Z</text>
              </g>
              
              {/* SAST Scan Result Card */}
              <g className="scan-result-1">
                <rect x="80" y="140" width="260" height="180" rx="16" fill="url(#cardGradient)" stroke="var(--primary)" strokeWidth="2" opacity="0.8"/>
                
                {/* SAST Header */}
                <circle cx="110" cy="170" r="20" fill="url(#iconGradient)"/>
                <text x="110" y="177" textAnchor="middle" fill="white" fontSize="16" fontWeight="700">&lt;/&gt;</text>
                <text x="145" y="177" fill="var(--text-primary)" fontSize="18" fontWeight="700">SAST Scan</text>
                <rect x="250" y="160" width="70" height="24" rx="12" fill="url(#successGrad)" opacity="0.2"/>
                <text x="285" y="177" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Complete</text>
                
                {/* Vulnerability Counts */}
                <g className="vuln-critical">
                  <rect x="100" y="210" width="60" height="50" rx="8" fill="#dc2626" opacity="0.15"/>
                  <text x="130" y="235" textAnchor="middle" fill="#dc2626" fontSize="24" fontWeight="800">3</text>
                  <text x="130" y="250" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="600">CRITICAL</text>
                </g>
                
                <g className="vuln-high">
                  <rect x="170" y="210" width="60" height="50" rx="8" fill="#ea580c" opacity="0.15"/>
                  <text x="200" y="235" textAnchor="middle" fill="#ea580c" fontSize="24" fontWeight="800">7</text>
                  <text x="200" y="250" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="600">HIGH</text>
                </g>
                
                <g className="vuln-medium">
                  <rect x="240" y="210" width="60" height="50" rx="8" fill="#f59e0b" opacity="0.15"/>
                  <text x="270" y="235" textAnchor="middle" fill="#f59e0b" fontSize="24" fontWeight="800">12</text>
                  <text x="270" y="250" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="600">MEDIUM</text>
                </g>
                
                {/* Progress Bar */}
                <text x="100" y="285" fill="var(--text-secondary)" fontSize="11" fontWeight="600">Code Coverage: 94%</text>
                <rect x="100" y="290" width="220" height="8" rx="4" fill="var(--primary)" opacity="0.2"/>
                <rect x="100" y="290" width="207" height="8" rx="4" fill="url(#iconGradient)">
                  <animate attributeName="width" from="0" to="207" dur="2s" fill="freeze"/>
                </rect>
              </g>
              
              {/* DAST Scan Result Card */}
              <g className="scan-result-2">
                <rect x="360" y="140" width="260" height="180" rx="16" fill="url(#cardGradient)" stroke="#8b5cf6" strokeWidth="2" opacity="0.8"/>
                
                {/* DAST Header */}
                <circle cx="390" cy="170" r="20" fill="url(#iconGradient)"/>
                <text x="390" y="177" textAnchor="middle" fill="white" fontSize="20" fontWeight="700">⚡</text>
                <text x="425" y="177" fill="var(--text-primary)" fontSize="18" fontWeight="700">DAST Scan</text>
                <rect x="530" y="160" width="70" height="24" rx="12" fill="url(#successGrad)" opacity="0.2"/>
                <text x="565" y="177" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Complete</text>
                
                {/* Vulnerability Counts */}
                <g className="vuln-critical-2">
                  <rect x="380" y="210" width="60" height="50" rx="8" fill="#dc2626" opacity="0.15"/>
                  <text x="410" y="235" textAnchor="middle" fill="#dc2626" fontSize="24" fontWeight="800">1</text>
                  <text x="410" y="250" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="600">CRITICAL</text>
                </g>
                
                <g className="vuln-high-2">
                  <rect x="450" y="210" width="60" height="50" rx="8" fill="#ea580c" opacity="0.15"/>
                  <text x="480" y="235" textAnchor="middle" fill="#ea580c" fontSize="24" fontWeight="800">5</text>
                  <text x="480" y="250" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="600">HIGH</text>
                </g>
                
                <g className="vuln-medium-2">
                  <rect x="520" y="210" width="60" height="50" rx="8" fill="#f59e0b" opacity="0.15"/>
                  <text x="550" y="235" textAnchor="middle" fill="#f59e0b" fontSize="24" fontWeight="800">9</text>
                  <text x="550" y="250" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="600">MEDIUM</text>
                </g>
                
                {/* Progress Bar */}
                <text x="380" y="285" fill="var(--text-secondary)" fontSize="11" fontWeight="600">Endpoints Tested: 156</text>
                <rect x="380" y="290" width="220" height="8" rx="4" fill="#8b5cf6" opacity="0.2"/>
                <rect x="380" y="290" width="220" height="8" rx="4" fill="url(#iconGradient)">
                  <animate attributeName="width" from="0" to="220" dur="2s" fill="freeze"/>
                </rect>
              </g>
              
              {/* Summary Stats Row */}
              <g className="summary-stats">
                <rect x="80" y="350" width="540" height="80" rx="16" fill="url(#cardGradient)" stroke="var(--primary)" strokeWidth="1.5" opacity="0.6"/>
                
                <g className="stat-1">
                  <text x="150" y="385" textAnchor="middle" fill="var(--primary)" fontSize="28" fontWeight="800">37</text>
                  <text x="150" y="405" textAnchor="middle" fill="var(--text-secondary)" fontSize="12" fontWeight="600">Total Issues</text>
                </g>
                
                <g className="stat-2">
                  <text x="280" y="385" textAnchor="middle" fill="#10b981" fontSize="28" fontWeight="800">2.4s</text>
                  <text x="280" y="405" textAnchor="middle" fill="var(--text-secondary)" fontSize="12" fontWeight="600">Scan Time</text>
                </g>
                
                <g className="stat-3">
                  <text x="410" y="385" textAnchor="middle" fill="#8b5cf6" fontSize="28" fontWeight="800">94%</text>
                  <text x="410" y="405" textAnchor="middle" fill="var(--text-secondary)" fontSize="12" fontWeight="600">Accuracy</text>
                </g>
                
                <g className="stat-4">
                  <text x="540" y="385" textAnchor="middle" fill="var(--primary)" fontSize="28" fontWeight="800">A+</text>
                  <text x="540" y="405" textAnchor="middle" fill="var(--text-secondary)" fontSize="12" fontWeight="600">Security Score</text>
                </g>
              </g>
              
              {/* Recent Activity */}
              <g className="activity-log">
                <text x="80" y="465" fill="var(--text-primary)" fontSize="14" fontWeight="700">Recent Activity</text>
                
                <circle cx="90" cy="485" r="4" fill="#10b981"/>
                <text x="105" y="489" fill="var(--text-secondary)" fontSize="12">SQL Injection vulnerability fixed</text>
                <text x="520" y="489" fill="var(--text-secondary)" fontSize="11">2m ago</text>
                
                <circle cx="90" cy="510" r="4" fill="#f59e0b"/>
                <text x="105" y="514" fill="var(--text-secondary)" fontSize="12">XSS detected in user input form</text>
                <text x="520" y="514" fill="var(--text-secondary)" fontSize="11">5m ago</text>
              </g>
              
              {/* Floating particles */}
              <circle cx="620" cy="200" r="3" fill="var(--primary)" opacity="0.6" className="particle-1"/>
              <circle cx="660" cy="250" r="2" fill="#8b5cf6" opacity="0.6" className="particle-2"/>
              <circle cx="70" cy="180" r="2.5" fill="var(--primary)" opacity="0.6" className="particle-3"/>
            </svg>
          </div>
        </div>
      </section>

      <section className="features-section" aria-labelledby="features-heading">
        <h2 id="features-heading">{t('whyChooseZodd')}</h2>
        <p className="section-subtitle">
          {t('enterpriseGradeSecurity')}
        </p>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <h3>{t('sastDast')}</h3>
            <p>
              {t('sastDastDesc')}
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <h3>{t('lightningFast')}</h3>
            <p>{t('lightningFastDesc')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </div>
            <h3>{t('detailedReports')}</h3>
            <p>
              {t('detailedReportsDesc')}
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <h3>{t('enterpriseSecurity')}</h3>
            <p>{t('enterpriseSecurityDesc')}</p>
          </div>
        </div>
      </section>

      <section className="tools-section" aria-labelledby="tools-heading">
        <h2 id="tools-heading">{t('securityEngines')}</h2>
        <p className="section-subtitle">
          {t('securityEnginesDesc')}
        </p>
        <div className="tools-grid">
          <div className="tool-item">
            <span className="tool-name">{t('codeAnalyzer')}</span>
            <span className="tool-type">{t('static')}</span>
          </div>
          <div className="tool-item">
            <span className="tool-name">{t('webScanner')}</span>
            <span className="tool-type">{t('dynamic')}</span>
          </div>
          <div className="tool-item">
            <span className="tool-name">{t('containerScan')}</span>
            <span className="tool-type">{t('container')}</span>
          </div>
          <div className="tool-item">
            <span className="tool-name">{t('dependencyCheck')}</span>
            <span className="tool-type">{t('package')}</span>
          </div>
          <div className="tool-item">
            <span className="tool-name">{t('apiSecurity')}</span>
            <span className="tool-type">{t('api')}</span>
          </div>
          <div className="tool-item">
            <span className="tool-name">{t('configAudit')}</span>
            <span className="tool-type">{t('config')}</span>
          </div>
          <div className="tool-item">
            <span className="tool-name">{t('infrastructure')}</span>
            <span className="tool-type">{t('runtime')}</span>
          </div>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="cta-heading">
        <div className="cta-content">
          <h2 id="cta-heading">{t('readyToSecure')}</h2>
          <p>
            {t('startFirstScan')}
          </p>
          <Link to="/register" className="btn-cta">
            {t('getStarted')}
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
