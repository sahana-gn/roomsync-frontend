import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Brand } from '../atoms/Brand';
import { useAuth } from '../../hooks/useAuth';

type MainLayoutProps = {
  children: ReactNode;
};

export function MainLayout({ children }: MainLayoutProps) {
  const { user, isLoading, sessionError } = useAuth();

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="site-layout">
        <header className="site-header">
          <Brand />

          <nav className="site-nav" aria-label="Main navigation">
            <Link className="nav-link" to="/#roomsync-idea">
              How it works
            </Link>

            {!isLoading && !sessionError && (
              user ? (
                <Link className="button button-small" to="/account">
                  My account
                </Link>
              ) : (
                <>
                  <Link className="button button-text" to="/login">
                    Log in
                  </Link>

                  <Link className="button button-small" to="/signup">
                    Get started
                  </Link>
                </>
              )
            )}
          </nav>
        </header>

        <main id="main-content" className="site-main" tabIndex={-1}>
          {children}
        </main>
      </div>
    </div>
  );
}