import { useState } from "react";
import { Link } from "react-router-dom";
import { authApi } from "../services/api";
import {
  PasswordInput,
  checkPasswordStrength,
} from "../components/PasswordInput";
import { ThemeToggle } from "../components/ThemeToggle";
import { LanguageToggle } from "../components/LanguageToggle";
import { useLanguage } from "../context/LanguageContext";
import { Logo } from "../components/Logo";

export const Register = () => {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    company: "",
    password: "",
    confirm_password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const strength = checkPasswordStrength(form.password);
    if (!strength.valid) {
      setError(
        "Password does not meet requirements. Please ensure all criteria are met.",
      );
      return;
    }

    if (form.password !== form.confirm_password) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const response = await authApi.register({
        full_name: form.full_name,
        email: form.email,
        company: form.company,
        password: form.password,
        confirm_password: form.confirm_password,
      });
      setSuccess(true);
      setSuccessMessage(response.data?.message || "Registration submitted successfully.");
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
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
            </div>
            <div className="success-message-modern">
              <div className="success-icon-modern">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <h2>{t('registrationSuccess')}</h2>
              <p className="pending-message">{successMessage || t('registrationPendingMessage') || "Your registration is pending approval. You will be able to login once an administrator approves your account."}</p>
            </div>
            <div className="pending-info-modern">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="16" x2="12" y2="12"/>
                <line x1="12" y1="8" x2="12.01" y2="8"/>
              </svg>
              <span>Wait for admin approval before logging in</span>
            </div>
            <div className="pending-actions">
              <Link to="/" className="btn-auth-modern">
                {t('backToHome')}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="19" y1="12" x2="5" y2="12"/>
                  <polyline points="12 19 5 12 12 5"/>
                </svg>
              </Link>
              <Link to="/login" className="auth-link-modern" style={{ marginTop: '1rem', display: 'block' }}>
                Go to Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
        <div className="auth-card-modern auth-card-register">
          <div className="auth-header-modern">
            <div className="auth-logo-modern">
              <Logo size={60} className="logo-icon" />
            </div>
            <h1 className="auth-title-modern">Zodd</h1>
            <h2 className="auth-heading-modern">{t('register')}</h2>
            <p className="auth-subtitle-modern">{t('securityAuditPlatform')}</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form-modern">
            <div className="form-group-modern">
              <label htmlFor="full_name">
                {t('fullName')} <span className="required">*</span>
              </label>
              <div className="input-wrapper-modern">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                <input
                  id="full_name"
                  type="text"
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  placeholder={t('fullName')}
                  required
                />
              </div>
            </div>

            <div className="form-group-modern">
              <label htmlFor="email">
                {t('authEmail')} <span className="required">*</span>
              </label>
              <div className="input-wrapper-modern">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder={t('yourEmail')}
                  required
                />
              </div>
            </div>

            <div className="form-group-modern">
              <label htmlFor="company">
                {t('company')} <span className="required">*</span>
              </label>
              <div className="input-wrapper-modern">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
                <input
                  id="company"
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder={t('company')}
                  required
                />
              </div>
            </div>

            <PasswordInput
              name="password"
              value={form.password}
              onChange={(password) => setForm({ ...form, password })}
              label={t('authPassword')}
              required
              showStrength={true}
            />

            <div className="form-group-modern">
              <label htmlFor="confirm_password">
                {t('confirmPassword')} <span className="required">*</span>
              </label>
              <div className="input-wrapper-modern">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <input
                  id="confirm_password"
                  type="password"
                  value={form.confirm_password}
                  onChange={(e) =>
                    setForm({ ...form, confirm_password: e.target.value })
                  }
                  placeholder={t('confirmPassword')}
                  required
                />
              </div>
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

            <button type="submit" disabled={loading} className="btn-auth-modern">
              {loading ? (
                <>
                  <svg className="spinner-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                  </svg>
                  {t('creating')}
                </>
              ) : (
                <>
                  {t('register')}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </>
              )}
            </button>
          </form>

          <div className="auth-footer-modern">
            <p>{t('alreadyHaveAccount')}</p>
            <Link to="/login" className="auth-link-modern">{t('signIn')}</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
