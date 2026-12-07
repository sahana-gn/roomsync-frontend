import { useState } from 'react';
import { Link } from 'react-router';
import { Button } from '../components/atoms/Button';
import { MainLayout } from '../components/templates/MainLayout';
import { useAuth } from '../hooks/useAuth';
import './AccountPage.css';

export function AccountPage() {
  const { user, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  async function handleLogout() {
    setIsLoggingOut(true);
    setErrorMessage('');

    try {
      await logout();
    } catch {
      setErrorMessage('Unable to log out. Please try again.');
    } finally {
      setIsLoggingOut(false);
    }
  }

  if (!user) {
    return null;
  }

  return (
    <MainLayout>
      <section
        className="account-page"
        aria-labelledby="account-heading"
      >
        <p className="eyebrow">Your account</p>

        <h1 id="account-heading">Welcome to RoomSync</h1>

        <p>
          You’re logged in as <strong>{user.email}</strong>.
        </p>

        {errorMessage && <p role="alert">{errorMessage}</p>}

        <div className="account-page-actions">
          <Link className="button button-secondary" to="/">
            Back to home
          </Link>

          <Button
            disabled={isLoggingOut}
            onClick={() => void handleLogout()}
          >
            {isLoggingOut ? 'Logging out…' : 'Log out'}
          </Button>
        </div>
      </section>
    </MainLayout>
  );
}