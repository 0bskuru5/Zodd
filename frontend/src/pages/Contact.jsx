import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "../components/ThemeToggle";
import { LanguageToggle } from "../components/LanguageToggle";
import { Footer } from "../components/Footer";
import { Logo } from "../components/Logo";
import { useLanguage } from "../context/LanguageContext";

const MAX_MESSAGE_LENGTH = 5000;

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const Contact = () => {
  const { t, language } = useLanguage();
  const [, setRender] = useState(0);
  
  useEffect(() => {
    setRender(prev => prev + 1);
  }, [language]);
  
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({});
  const submitRef = useRef(null);

  const validate = (fieldName = null) => {
    const newErrors = {};
    const fields = fieldName
      ? [fieldName]
      : ["name", "email", "subject", "message"];

    fields.forEach((field) => {
      if (field === "name" && (!form.name.trim() || form.name.length < 2)) {
        newErrors.name =
          form.name.trim() === ""
            ? t("nameRequired")
            : t("nameMinLength");
      }
      if (field === "email") {
        if (!form.email.trim()) {
          newErrors.email = t("emailRequired");
        } else if (!isValidEmail(form.email)) {
          newErrors.email = t("emailInvalid");
        }
      }
      if (
        field === "subject" &&
        (!form.subject.trim() || form.subject.length < 3)
      ) {
        newErrors.subject =
          form.subject.trim() === ""
            ? t("subjectRequired")
            : t("subjectMinLength");
      }
      if (field === "message") {
        if (!form.message.trim()) {
          newErrors.message = t("messageRequired");
        } else if (form.message.length > MAX_MESSAGE_LENGTH) {
          newErrors.message = t("messageMaxLength");
        }
      }
    });

    setErrors((prev) => ({ ...prev, ...newErrors }));
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validate(field);
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      validate(field);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setTouched({ name: true, email: true, subject: true, message: true });
    if (!validate()) return;

    setLoading(true);
    submitRef.current?.blur();
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitted(true);
    setLoading(false);
  };

  const getFieldError = (field) => (touched[field] ? errors[field] : null);

  if (submitted) {
    return (
      <div className="contact-page">
        <header className="contact-header" role="banner">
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
                  {t("navHome")}
                </Link>
                <Link to="/about" className="nav-link">
                  {t("navAbout")}
                </Link>
                <Link to="/services" className="nav-link">
                  {t("navServices")}
                </Link>
                <Link to="/contact" className="nav-link active">
                  {t("navContact")}
                </Link>
              </div>
               <div className="nav-auth">
                 <LanguageToggle />
                 <ThemeToggle />
                 <Link to="/login" className="btn-outline-dark">
                   {t("signIn")}
                 </Link>
                 <Link to="/register" className="btn-start-scan">
                   {t("getStarted")}
                 </Link>
               </div>
            </div>
          </nav>
        </header>

        <section className="contact-success" role="main">
          <div className="success-icon-large">✓</div>
          <h2>{t("messageSent")}</h2>
          <p>{t("thankYouContact")}</p>
          <Link to="/" className="btn-start-scan">
            {t("backToHome")}
          </Link>
        </section>

        <Footer />
      </div>
    );
  }

  const isFormValid =
    form.name.trim() &&
    form.email.trim() &&
    form.subject.trim() &&
    form.message.trim() &&
    isValidEmail(form.email) &&
    form.message.length <= MAX_MESSAGE_LENGTH;

  return (
    <div className="contact-page">
      <header className="contact-header" role="banner">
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
                {t("navHome")}
              </Link>
              <Link to="/about" className="nav-link">
                {t("navAbout")}
              </Link>
              <Link to="/services" className="nav-link">
                {t("navServices")}
              </Link>
              <Link to="/contact" className="nav-link active">
                {t("navContact")}
              </Link>
            </div>
               <div className="nav-auth">
                 <LanguageToggle />
                 <ThemeToggle />
                 <Link to="/login" className="btn-outline-dark">
                   {t("signIn")}
                 </Link>
                 <Link to="/register" className="btn-start-scan">
                   {t("getStarted")}
                 </Link>
               </div>
          </div>
        </nav>
      </header>

      <section className="contact-hero" role="main">
        <h1>{t("getInTouch")}</h1>
        <p>{t("haveQuestions")}</p>
      </section>

      <section className="contact-content">
        <div className="contact-info">
          <div className="info-card">
            <div className="info-icon">✉</div>
            <h3>{t("email")}</h3>
            <p>contact@zodd.security</p>
          </div>
          <div className="info-card">
            <div className="info-icon">☎</div>
            <h3>{t("phone")}</h3>
            <p>+1 (555) 123-4567</p>
          </div>
          <div className="info-card">
            <div className="info-icon">◉</div>
            <h3>{t("office")}</h3>
            <p>BiT, Bahir Dar</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="contact-form" noValidate>
          <h2>{t("sendMessage")}</h2>
          <div
            className={`form-group ${getFieldError("name") ? "has-error" : ""}`}
          >
            <label htmlFor="name">{t("name")}</label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              onBlur={() => handleBlur("name")}
              placeholder={t("yourName")}
              autoComplete="name"
            />
            {getFieldError("name") && (
              <span className="error-text">{getFieldError("name")}</span>
            )}
          </div>
          <div
            className={`form-group ${getFieldError("email") ? "has-error" : ""}`}
          >
            <label htmlFor="email">{t("email")}</label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              onBlur={() => handleBlur("email")}
              placeholder={t("yourEmail")}
              autoComplete="email"
            />
            {getFieldError("email") && (
              <span className="error-text">{getFieldError("email")}</span>
            )}
          </div>
          <div
            className={`form-group ${getFieldError("subject") ? "has-error" : ""}`}
          >
            <label htmlFor="subject">{t("subject")}</label>
            <input
              id="subject"
              type="text"
              value={form.subject}
              onChange={(e) => handleChange("subject", e.target.value)}
              onBlur={() => handleBlur("subject")}
              placeholder={t("howCanWeHelp")}
            />
            {getFieldError("subject") && (
              <span className="error-text">{getFieldError("subject")}</span>
            )}
          </div>
          <div
            className={`form-group ${getFieldError("message") ? "has-error" : ""}`}
          >
            <label htmlFor="message">{t("message")}</label>
            <textarea
              id="message"
              value={form.message}
              onChange={(e) => handleChange("message", e.target.value)}
              onBlur={() => handleBlur("message")}
              placeholder={t("yourMessage")}
              rows={5}
              maxLength={MAX_MESSAGE_LENGTH}
            />
            <div className="form-help">
              <span>
                {form.message.length} / {MAX_MESSAGE_LENGTH}
              </span>
            </div>
            {getFieldError("message") && (
              <span className="error-text">{getFieldError("message")}</span>
            )}
          </div>
          <button
            type="submit"
            ref={submitRef}
            disabled={loading || !isFormValid}
            className="btn-start-scan"
            style={{ width: '100%' }}
          >
            {loading ? t("sending") : t("send")}
          </button>
        </form>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
