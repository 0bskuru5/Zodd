import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { authApi, setAuth } from "../services/api";
import { LanguageToggle } from "../components/LanguageToggle";
import { ThemeToggle } from "../components/ThemeToggle";
import { Logo } from "../components/Logo";

export const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await authApi.login({ email, password });
      await login({ role: data.role }, data.access_token);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      const status = err.response?.status;
      const detail = err.response?.data?.detail;

      if (status === 403 && detail === "Account pending approval") {
        setError(
          "Your account is pending approval. You will be able to log in once an admin approves your request.",
        );
      } else if (status === 403 && detail?.includes("deactivated")) {
        setError(
          "Your account has been deactivated. Contact your administrator.",
        );
      } else if (status === 403 && detail?.includes("rejected")) {
        setError(
          "Your account registration was rejected. Contact your administrator for more information.",
        );
      } else {
        setError("Invalid email or password");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-modern">
      <nav className="auth-nav-modern">
        <div className="auth-nav-inner">
          <Link to="/" className="auth-nav-brand">
            <Logo size={32} className="auth-nav-logo" />
            <span>Zodd</span>
          </Link>
          <div className="auth-nav-links">
            <Link to="/" className="nav-link">{t('navHome')}</Link>
            <Link to="/about" className="nav-link">{t('navAbout')}</Link>
            <Link to="/services" className="nav-link">{t('navServices')}</Link>
            <Link to="/contact" className="nav-link">{t('navContact')}</Link>
          </div>
          <div className="auth-nav-controls">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <div className="auth-container-modern">
        <div className="auth-card-modern">
          <div className="auth-header-modern">
            <div className="auth-logo-modern">
              <Logo size={60} className="logo-icon" />
            </div>
            <h1 className="auth-title-modern">Zodd</h1>
            <h2 className="auth-heading-modern">{t('signIn')}</h2>
            <p className="auth-subtitle-modern">{t('securityAuditPlatform')}</p>
          </div>

          {error && (
            <div className="error-message-modern">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form-modern">
            <div className="form-group-modern">
              <label htmlFor="email">{t('authEmail')}</label>
              <div className="input-wrapper-modern">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('yourEmail')}
                  required
                />
              </div>
            </div>

            <div className="form-group-modern">
              <label htmlFor="password">{t('authPassword')}</label>
              <div className="password-input-container">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t('authPassword')}
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-auth-modern" disabled={loading}>
              {loading ? (
                <>
                  <svg className="spinner-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                  </svg>
                  {t('loading')}
                </>
              ) : (
                <>
                  {t('signIn')}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </>
              )}
            </button>
          </form>

          <div className="auth-footer-modern">
            <p>{t('dontHaveAccount')}</p>
            <Link to="/register" className="auth-link-modern">{t('register')}</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
