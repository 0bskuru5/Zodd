import { NavLink, useNavigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { authApi, adminApi, clearAuth } from "../services/api";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";
import { Logo } from "./Logo";
import { useState, useEffect, useCallback } from "react";

export const Layout = ({ children }) => {
  const { user, isSuperAdmin, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [pendingCount, setPendingCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isSuperAdmin) {
      adminApi
        .getPending()
        .then((res) => setPendingCount(res.data?.length || 0))
        .catch(() => {});
    }
  }, [isSuperAdmin]);

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch {
    } finally {
      clearAuth();
      logout();
      navigate("/login");
    }
  };

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    },
    [mobileMenuOpen],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

    user?.role === "super_admin" ? "role-super_admin" : "role-tester";

  return (
    <div className="layout">
      <aside
        className="sidebar"
        role="complementary"
        aria-label="Sidebar navigation"
      >
        <div className="sidebar-logo">
          <Logo size={28} title="Zodd" />
        </div>
        <nav
          className="sidebar-nav"
          role="navigation"
          aria-label="Sidebar navigation"
        >
          {isSuperAdmin ? (
            <>
              <NavLink to="/dashboard">{t("dashboard")}</NavLink>
              <NavLink to="/users">{t("userManagement")}</NavLink>
              <NavLink to="/users/pending">
                {t("pendingApprovals")}
                {pendingCount > 0 && (
                  <span className="badge">{pendingCount}</span>
                )}
              </NavLink>
              <NavLink to="/reports">Reports</NavLink>
              <NavLink to="/settings">{t("settings")}</NavLink>
            </>
          ) : (
            <>
              <NavLink to="/dashboard">{t("dashboard")}</NavLink>
              <NavLink to="/scans/new">{t("newScan")}</NavLink>
              <NavLink to="/history">{t("myScans")}</NavLink>
              <NavLink to="/reports">Reports</NavLink>
            </>
          )}
        </nav>
      </aside>

      <div className="main-content">
        <header className="topbar" role="banner">
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
          <div className="topbar-controls">
            <LanguageToggle />
            <ThemeToggle />
            <button 
              onClick={() => navigate('/profile')} 
              className="profile-btn"
              title="Profile"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </button>
          </div>
          <div className="topbar-user">
            <span>{user?.full_name}</span>
          </div>
          <button
            onClick={handleLogout}
            className="logout-btn"
            aria-label="Log out"
          >
            {t("logout")}
          </button>
        </header>
        <main className="page-content" role="main">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
