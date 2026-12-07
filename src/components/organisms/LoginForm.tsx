import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../atoms/Button';
import { FormField } from '../molecules/FormField';
import { ApiError, login } from '../../services/authApi';
import type { AuthUser } from '../../types/auth';
import './LoginForm.css';

type LoginFormProps = {
  onSuccess: (user: AuthUser) => void;
};

export function LoginForm({ onSuccess }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<
    Record<string, string[]>
  >({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');
    setFieldErrors({});

    try {
      const user = await login({
        email: email.trim(),
        password,
      });

      setPassword('');
      onSuccess(user);
    } catch (error) {
      if (error instanceof ApiError) {
        setErrorMessage(error.message);
        setFieldErrors(error.fieldErrors);
      } else {
        setErrorMessage(
          'Unable to connect. Please check your connection and try again.',
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className="login-form"
      onSubmit={handleSubmit}
      aria-label="Log in"
      aria-busy={isSubmitting}
    >
      {errorMessage && (
        <div className="login-form-alert" role="alert">
          {errorMessage}
        </div>
      )}

      <FormField
        label="Email address"
        name="email"
        type="email"
        autoComplete="username"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={254}
        required
        value={email}
        disabled={isSubmitting}
        error={fieldErrors.email?.join(' ')}
        onChange={(event) => {
          setEmail(event.target.value);
          setFieldErrors((previous) => ({
            ...previous,
            email: [],
          }));
        }}
      />

      <FormField
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        maxLength={128}
        required
        value={password}
        disabled={isSubmitting}
        error={fieldErrors.password?.join(' ')}
        onChange={(event) => {
          setPassword(event.target.value);
          setFieldErrors((previous) => ({
            ...previous,
            password: [],
          }));
        }}
      />

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Logging in…' : 'Log in'}
      </Button>
    </form>
  );
}