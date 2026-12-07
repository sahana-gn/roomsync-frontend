import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { Button } from './components/atoms/Button';
import { MainLayout } from './components/templates/MainLayout';
import { AuthProvider } from './context/AuthProvider';
import { useAuth } from './hooks/useAuth';
import { AccountPage } from './pages/AccountPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { WelcomePage } from './pages/WelcomePage';

function AppRoutes() {
  const {
    user,
    isLoading,
    sessionError,
    completeLogin,
  } = useAuth();

  if (isLoading) {
    return (
      <MainLayout>
        <p role="status">Checking your session…</p>
      </MainLayout>
    );
  }

  if (sessionError) {
    return (
      <MainLayout>
        <h1>Unable to connect</h1>
        <p role="alert">{sessionError}</p>

        <Button onClick={() => window.location.reload()}>
          Try again
        </Button>
      </MainLayout>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />

      <Route
        path="/login"
        element={
          user
            ? <Navigate to="/account" replace />
            : <LoginPage onLoginSuccess={completeLogin} />
        }
      />

      <Route
        path="/signup"
        element={
          user
            ? <Navigate to="/account" replace />
            : <SignupPage />
        }
      />

      <Route
        path="/account"
        element={
          user
            ? <AccountPage />
            : <Navigate to="/login" replace />
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}