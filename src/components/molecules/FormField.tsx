import { useId } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import './FormField.css';

type FormFieldProps = ComponentPropsWithoutRef<'input'> & {
  label: string;
  error?: string;
  hint?: string;
};

export function FormField({
  label,
  error,
  hint,
  id,
  className = '',
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...inputProps
}: FormFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;

  const descriptionIds = [
    describedBy,
    hint ? hintId : undefined,
    error ? errorId : undefined,
  ]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <div className="form-field">
      <label className="form-label" htmlFor={inputId}>
        {label}
      </label>

      <input
        {...inputProps}
        id={inputId}
        className={`form-input ${className}`.trim()}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={descriptionIds}
      />

      {hint && (
        <p className="form-hint" id={hintId}>
          {hint}
        </p>
      )}

      {error && (
        <p className="form-error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}