import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../atoms/Button';
import { FormField } from '../molecules/FormField';
import { ApiError, signup } from '../../services/authApi';
import './SignupForm.css';

type SignupFormProps = {
  onSuccess: (email: string) => void;
};

export function SignupForm({ onSuccess }: SignupFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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

    setErrorMessage('');
    setFieldErrors({});

    if (password !== confirmPassword) {
      setFieldErrors({
        confirmPassword: ['Passwords do not match.'],
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const account = await signup({
        email: email.trim(),
        password,
      });

      setPassword('');
      setConfirmPassword('');
      onSuccess(account.email);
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
      className="signup-form"
      onSubmit={handleSubmit}
      aria-label="Create an account"
      aria-busy={isSubmitting}
    >
      {errorMessage && (
        <div className="signup-form-alert" role="alert">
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
        autoComplete="new-password"
        minLength={15}
        maxLength={128}
        required
        hint="Use 15–128 characters. A long passphrase works well."
        value={password}
        disabled={isSubmitting}
        error={fieldErrors.password?.join(' ')}
        onChange={(event) => {
          setPassword(event.target.value);
          setFieldErrors((previous) => ({
            ...previous,
            password: [],
            confirmPassword: [],
          }));
        }}
      />

      <FormField
        label="Confirm password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        maxLength={128}
        required
        value={confirmPassword}
        disabled={isSubmitting}
        error={fieldErrors.confirmPassword?.join(' ')}
        onChange={(event) => {
          setConfirmPassword(event.target.value);
          setFieldErrors((previous) => ({
            ...previous,
            confirmPassword: [],
          }));
        }}
      />

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creating account…' : 'Create account'}
      </Button>
    </form>
  );
}