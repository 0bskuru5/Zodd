import { Link, useSearchParams } from "react-router-dom";
import { ThemeToggle } from "../components/ThemeToggle";
import { LanguageToggle } from "../components/LanguageToggle";
import { Footer } from "../components/Footer";
import { Logo } from "../components/Logo";
import { useLanguage } from "../context/LanguageContext";

const SERVICE_DETAILS = {
  sast: {
    name: "SAST",
    title: "staticApplicationSecurityTesting",
    subtitle: "analyzeSourceCode",
    description: "sastDescription",
    howItWorks: "uploadCodeConnect",
    whatItFinds: [
      { label: "sqlInjection", desc: "databaseAttackPrevention" },
      { label: "xss", desc: "crossSiteScripting" },
      { label: "dataExposure", desc: "insecureDataHandling" },
      { label: "secrets", desc: "hardcodedCredentials" },
      { label: "dependencies", desc: "vulnerableLibraries" },
      { label: "codeQuality", desc: "codeIssues" },
    ],
    benefits: [
      { label: "earlyDetection", desc: "findsIssuesBeforeDeployment" },
      { label: "fast", desc: "quickAnalysis" },
      { label: "coverage", desc: "fullCodeCoverage" },
      { label: "safe", desc: "noCodeExecution" },
    ],
    useCases: [
      { title: "developmentPhase", desc: "developmentPhaseDesc" },
      { title: "codeReview", desc: "codeReviewDesc" },
      { title: "cicdIntegration", desc: "cicdIntegrationDesc" },
    ],
    stats: [
      { value: "95%", label: "vulnerabilitiesFound" },
      { value: "< 5min", label: "averageScanTime" },
      { value: "50+", label: "supportedLanguages" },
    ],
  },
  dast: {
    name: "DAST",
    title: "dynamicApplicationSecurityTesting",
    subtitle: "testRunningApplications",
    description: "dastDescription",
    howItWorks: "enterWebApplication",
    whatItFinds: [
      { label: "sqlInjection", desc: "databaseAttackPrevention" },
      { label: "xss", desc: "crossSiteScripting" },
      { label: "csrf", desc: "crossSiteRequestForgery" },
      { label: "auth", desc: "authenticationIssues" },
      { label: "config", desc: "securityMisconfig" },
      { label: "redirects", desc: "openRedirects" },
    ],
    benefits: [
      { label: "realTest", desc: "testsRunningApp" },
      { label: "exploitable", desc: "findsRealVulnerabilities" },
      { label: "noCode", desc: "noSourceNeeded" },
      { label: "owasp", desc: "owaspTop10Coverage" },
    ],
    useCases: [
      { title: "preProduction", desc: "preProductionDesc" },
      { title: "apiTesting", desc: "apiTestingDesc" },
      { title: "complianceAudit", desc: "complianceAuditDesc" },
    ],
    stats: [
      { value: "90%", label: "runtimeVulnerabilities" },
      { value: "< 15min", label: "averageScanTime" },
      { value: "100%", label: "owaspCoverage" },
    ],
  },
};

export const Services = () => {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const serviceType = searchParams.get("type");
  const service = serviceType ? SERVICE_DETAILS[serviceType] : null;

  const handleSelect = (type) => {
    setSearchParams({ type });
  };

  return (
    <div className="services-page">
      <header className="services-header" role="banner">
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
            </div>
          </div>
        </nav>
      </header>

      <section className="services-hero" role="main">
        <h1>
          {t('ourServices')} <span className="gradient-text">{t('navServices')}</span>
        </h1>
        <p className="services-intro">
          {t('freeSecurityScanning')}
        </p>
      </section>

      {!service && (
        <section className="services-selector-modern">
          <div className="selector-container-modern">
            <h2 className="selector-title">{t('chooseYourService')}</h2>
            <p className="selector-subtitle">{t('selectServiceToLearnMore')}</p>
            <div className="service-cards-grid">
              <div 
                className="service-card-modern"
                onClick={() => handleSelect('sast')}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => e.key === 'Enter' && handleSelect('sast')}
              >
                <div className="service-card-icon">
                  <div className="icon-circle sast-gradient">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                      <polyline points="10 9 9 9 8 9"/>
                    </svg>
                  </div>
                </div>
                <h3 className="service-card-title">{t('sast')}</h3>
                <p className="service-card-desc">{t('staticApplicationSecurityTesting')}</p>
                <p className="service-card-detail">{t('analyzeSourceCode')}</p>
                <div className="service-card-arrow">→</div>
              </div>

              <div 
                className="service-card-modern"
                onClick={() => handleSelect('dast')}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => e.key === 'Enter' && handleSelect('dast')}
              >
                <div className="service-card-icon">
                  <div className="icon-circle dast-gradient">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </div>
                </div>
                <h3 className="service-card-title">{t('dast')}</h3>
                <p className="service-card-desc">{t('dynamicApplicationSecurityTesting')}</p>
                <p className="service-card-detail">{t('testRunningApplications')}</p>
                <div className="service-card-arrow">→</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {service && (
        <section className="service-detail-modern">
          <div className="detail-header-modern">
            <div className="detail-badge">{service.name}</div>
            <h2 className="detail-title-modern">{t(service.title)}</h2>
            <p className="detail-subtitle-modern">{t(service.subtitle)}</p>
            <p className="detail-description-modern">{t(service.description)}</p>
          </div>

          <div className="stats-grid">
            {service.stats.map((stat, idx) => (
              <div key={idx} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{t(stat.label)}</div>
              </div>
            ))}
          </div>

          <div className="detail-card-modern how-it-works-card">
            <div className="card-icon-header">
              <div className="card-icon-circle">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M12 1v6m0 6v6m5.2-13.2l-4.2 4.2m0 6l4.2 4.2M23 12h-6m-6 0H1m18.2 5.2l-4.2-4.2m0-6l4.2-4.2"/>
                </svg>
              </div>
              <h3>{t('howItWorks')}</h3>
            </div>
            <p className="card-text-modern">{t(service.howItWorks)}</p>
          </div>

          <div className="detail-grid-modern">
            <div className="detail-card-modern">
              <div className="card-icon-header">
                <div className="card-icon-circle">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                    <line x1="12" y1="9" x2="12" y2="13"/>
                    <line x1="12" y1="17" x2="12.01" y2="17"/>
                  </svg>
                </div>
                <h3>{t('whatItFinds')}</h3>
              </div>
              <div className="detail-list-modern">
                {service.whatItFinds.map((item, idx) => (
                  <div key={idx} className="detail-list-item-modern">
                    <div className="item-bullet"></div>
                    <div>
                      <div className="item-label-modern">{t(item.label)}</div>
                      <div className="item-desc-modern">{t(item.desc)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-card-modern">
              <div className="card-icon-header">
                <div className="card-icon-circle">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                </div>
                <h3>{t('benefits')}</h3>
              </div>
              <div className="detail-list-modern">
                {service.benefits.map((item, idx) => (
                  <div key={idx} className="detail-list-item-modern">
                    <div className="item-bullet"></div>
                    <div>
                      <div className="item-label-modern">{t(item.label)}</div>
                      <div className="item-desc-modern">{t(item.desc)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="use-cases-section">
            <h3 className="section-title">{t('whenToUse')}</h3>
            <div className="use-cases-grid">
              {service.useCases.map((useCase, idx) => (
                <div key={idx} className="use-case-card">
                  <div className="use-case-number">{idx + 1}</div>
                  <h4 className="use-case-title">{t(useCase.title)}</h4>
                  <p className="use-case-desc">{t(useCase.desc)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="detail-actions-modern">
            <Link to="/register" className="btn-start-scan">
              <span>{t('startSastScanFree')}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
          </div>
        </section>
      )}

      <section className="services-cta">
        <h2>{t('readyToStartScanning')}</h2>
        <p>{t('createAccountScan')}</p>
        <div className="cta-buttons">
          <Link to="/register" className="btn-cta">
            {t('getStarted')}
          </Link>
          <Link to="/login" className="btn-outline-dark">
            {t('signIn')}
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
