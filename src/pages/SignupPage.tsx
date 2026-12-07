import { useState } from 'react';
import { Link } from 'react-router';
import { SignupForm } from '../components/organisms/SignupForm';
import { MainLayout } from '../components/templates/MainLayout';
import './SignupPage.css';

export function SignupPage() {
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(
    null,
  );

  return (
    <MainLayout>
      <section
        className="signup-page"
        aria-labelledby="signup-heading"
      >
        <div className="signup-page-intro">
          <p className="eyebrow">Find your people</p>

          <h1 id="signup-heading">
            A new account.
            <span>A better beginning.</span>
          </h1>

          <p className="signup-page-description">
            Join RoomSync and start your search for a roommate
            who fits your everyday life.
          </p>
        </div>

        <div className="signup-page-card">
          {registeredEmail ? (
            <div>
              <h2>Account created</h2>

              <p role="status">
                Your account for <strong>{registeredEmail}</strong>
                {' '}is ready. Log in to continue.
              </p>

              <Link className="button" to="/login">
                Go to login
              </Link>
            </div>
          ) : (
            <>
              <h2>Create your account</h2>

              <p className="signup-page-description">
                Already have an account?{' '}
                <Link to="/login">Log in</Link>
              </p>

              <SignupForm onSuccess={setRegisteredEmail} />
            </>
          )}
        </div>
      </section>
    </MainLayout>
  );
}