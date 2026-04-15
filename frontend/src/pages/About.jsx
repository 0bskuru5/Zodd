import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { ThemeToggle } from "../components/ThemeToggle";
import { LanguageToggle } from "../components/LanguageToggle";
import { Footer } from "../components/Footer";
import { Logo } from "../components/Logo";
import { useLanguage } from "../context/LanguageContext";
import { publicApi } from "../services/api";

const TRUSTED_COMPANIES = [
  { name: "TechCorp", industry: "Technology" },
  { name: "SecureBank", industry: "Banking" },
  { name: "CloudBase", industry: "Cloud Services" },
  { name: "DataFlow", industry: "Data Analytics" },
  { name: "NetShield", industry: "Security" },
  { name: "CodeLabs", industry: "Software" },
  { name: "FinTech Pro", industry: "Finance" },
  { name: "SysAdmin", industry: "IT Services" },
];

export const About = () => {
  const { t } = useLanguage();
  const [stats, setStats] = useState({
    companies: 0,
    scans: 0,
    vulnerabilities: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await publicApi.getPlatformStats();
        setStats({
          companies: res.data?.total_users || res.data?.companies || 0,
          scans: res.data?.total_scans || 0,
          vulnerabilities: res.data?.total_findings || 0,
        });
      } catch (err) {
        setStats({ companies: 0, scans: 0, vulnerabilities: 0 });
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="about-page">
      <header className="about-header" role="banner">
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
              <Link to="/about" className="nav-link active">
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

      <section className="about-hero" role="main">
        <h1>
          {t('navAbout')} <span className="gradient-text">Zodd</span>
        </h1>
        <p className="about-intro">
          {t('aboutIntro')}
        </p>
      </section>

      <section className="about-mission">
        <div className="mission-content">
          <h2>{t('ourMission')}</h2>
          <p>
            {t('missionDesc')}
          </p>
        </div>
      </section>

      <section className="about-values">
        <h2>{t('ourValues')}</h2>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">🎯</div>
            <h3>{t('precision')}</h3>
            <p>{t('precisionDesc')}</p>
          </div>
          <div className="value-card">
            <div className="value-icon">⚡</div>
            <h3>{t('speed')}</h3>
            <p>{t('speedDesc')}</p>
          </div>
          <div className="value-card">
            <div className="value-icon">🔒</div>
            <h3>{t('security')}</h3>
            <p>{t('securityDesc')}</p>
          </div>
          <div className="value-card">
            <div className="value-icon">📊</div>
            <h3>{t('transparency')}</h3>
            <p>{t('transparencyDesc')}</p>
          </div>
        </div>
      </section>

      <section className="about-history">
        <h2>{t('platformHistory')}</h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-date">2026</div>
            <div className="timeline-content">
              <h3>{t('platformLaunch')}</h3>
              <p>{t('platformLaunchDesc')}</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-date">2025</div>
            <div className="timeline-content">
              <h3>{t('development')}</h3>
              <p>{t('developmentDesc')}</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-date">2024</div>
            <div className="timeline-content">
              <h3>{t('research')}</h3>
              <p>{t('researchDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-stats">
        <h2>{t('platformStatistics')}</h2>
        <div className="stats-grid">
          <div className="stat-card-lg">
            <div className="stat-value">
              {loading ? "..." : stats.companies.toLocaleString()}+
            </div>
            <div className="stat-label">{t('companiesProtected')}</div>
          </div>
          <div className="stat-card-lg">
            <div className="stat-value">
              {loading ? "..." : stats.scans.toLocaleString()}+
            </div>
            <div className="stat-label">{t('securityScans')}</div>
          </div>
          <div className="stat-card-lg">
            <div className="stat-value">
              {loading ? "..." : stats.vulnerabilities.toLocaleString()}+
            </div>
            <div className="stat-label">{t('vulnerabilitiesFound')}</div>
          </div>
        </div>
      </section>

      <section className="about-trusted">
        <h2>{t('trustedByCompanies')}</h2>
        <p className="trusted-intro">
          {t('trustedIntro')}
        </p>
        <div className="trusted-grid">
          {TRUSTED_COMPANIES.map((company, idx) => (
            <div key={idx} className="trusted-card">
              <span className="trusted-name">{company.name}</span>
              <span className="trusted-industry">{company.industry}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <h2>{t('joinUs')}</h2>
        <p>{t('startSecurityJourney')}</p>
        <div className="cta-buttons">
          <Link to="/register" className="btn-cta">
            {t('getStarted')}
          </Link>
          <Link to="/services" className="btn-outline-dark">
            {t('navServices')}
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
