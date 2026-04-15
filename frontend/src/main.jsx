import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import { ToastProvider } from "./components/Toast";
import { ProtectedRoute, AdminRoute } from "./components/ProtectedRoute";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Services } from "./pages/Services";
import { Contact } from "./pages/Contact";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Dashboard } from "./pages/Dashboard";
import { NewScan } from "./pages/NewScan";
import { ScanDetail } from "./pages/ScanDetail";
import { ScanReport } from "./pages/ScanReport";
import { ScanHistory } from "./pages/ScanHistory";
import { Profile } from "./pages/Profile";
import { UserManagement } from "./pages/UserManagement";
import { PendingApprovals } from "./pages/PendingApprovals";
import { Settings } from "./pages/Settings";
import { Reports } from "./pages/Reports";
import { CompareScans } from "./pages/CompareScans";
import { TemplateList } from "./pages/TemplateList";
import { ScheduleScan } from "./pages/ScheduleScan";
import { NotFound } from "./pages/NotFound";
import { AIAssistant } from "./components/AIAssistant";
import "./index.css";

const App = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <ToastProvider>
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected routes - any authenticated user */}
                <Route element={<ProtectedRoute />}>
                  <Route element={<Layout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/scans/new" element={<NewScan />} />
                    <Route path="/scans" element={<ScanHistory />} />
                    <Route path="/scans/:id" element={<ScanDetail />} />
                    <Route path="/scans/:id/report" element={<ScanReport />} />
                    <Route path="/scans/compare" element={<CompareScans />} />
                    <Route path="/scans/templates" element={<TemplateList />} />
                    <Route path="/scans/schedule" element={<ScheduleScan />} />
                    <Route path="/history" element={<ScanHistory />} />
                    <Route path="/reports" element={<Reports />} />
                    <Route path="/profile" element={<Profile />} />
                  </Route>
                </Route>

                {/* Super Admin only routes */}
                <Route element={<ProtectedRoute />}>
                  <Route element={<Layout />}>
                    <Route element={<AdminRoute />}>
                      <Route path="/users" element={<UserManagement />} />
                      <Route
                        path="/users/pending"
                        element={<PendingApprovals />}
                      />
                      <Route path="/settings" element={<Settings />} />
                    </Route>
                  </Route>
                </Route>

                {/* 404 - Not Found */}
                <Route path="*" element={<NotFound />} />
              </Routes>
              <AIAssistant />
            </ToastProvider>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
