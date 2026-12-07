import { LoginForm } from '../components/organisms/LoginForm';
import { MainLayout } from '../components/templates/MainLayout';
import type { AuthUser } from '../types/auth';
import './LoginPage.css';

type LoginPageProps = {
  onLoginSuccess: (user: AuthUser) => void;
};

export function LoginPage({ onLoginSuccess }: LoginPageProps) {
  return (
    <MainLayout>
      <section className="login-page" aria-labelledby="login-heading">
        <div className="login-page-intro">
          <p className="eyebrow">Welcome back</p>

          <h1 id="login-heading">
            Your next chapter
            <span>starts here.</span>
          </h1>

          <p className="login-page-description">
            Log in to continue your search for a roommate who feels
            like the right fit.
          </p>
        </div>

        <div className="login-page-card">
          <h2>Log in to RoomSync</h2>

          <p className="login-page-card-description">
            Enter your email address and password to continue.
          </p>

          <LoginForm onSuccess={onLoginSuccess} />
        </div>
      </section>
    </MainLayout>
  );
}