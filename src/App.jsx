import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './store/AuthContext';
import { ToastProvider } from './store/ToastContext';
import ProtectedRoute from './routes/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import CustomCursor from './components/shared/CustomCursor';

// Pages
import LandingPage    from './pages/landing/LandingPage';
import LoginPage      from './pages/auth/LoginPage';
import DashboardPage  from './pages/dashboard/DashboardPage';
import UsersPage      from './pages/users/UsersPage';
import ResourcesPage  from './pages/resources/ResourcesPage';
import AnalyticsPage  from './pages/analytics/AnalyticsPage';
import SettingsPage   from './pages/settings/SettingsPage';

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <CustomCursor />
          <Routes>
            {/* Public */}
            <Route path="/"      element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Protected — Dashboard Shell */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard"  element={<DashboardPage />} />
              <Route path="users"      element={<UsersPage />} />
              <Route path="resources"  element={<ResourcesPage />} />
              <Route path="analytics"  element={<AnalyticsPage />} />
              <Route path="settings"   element={<SettingsPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
