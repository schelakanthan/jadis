'use client';

import { useState, forwardRef } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';

interface PasswordInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Field label */
  label: string;
  /** Error message to display under the field */
  error?: string;
  /** Hide the label (used when a custom label is rendered above) */
  hideLabel?: boolean;
}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ label, error, id, hideLabel = false, className = '', ...props }, ref) => {
    const [visible, setVisible] = useState(false);
    const fieldId =
      id ?? `password-${(label ?? '').toLowerCase().replace(/\s+/g, '-')}`;
    const errorId = error ? `${fieldId}-error` : undefined;

    return (
      <div className="space-y-1.5">
        {!hideLabel && (
          <label htmlFor={fieldId} className="block text-sm font-medium text-[#F8FAFC]">
            {label}
          </label>
        )}

        <div className="relative">
          <Lock
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
            aria-hidden="true"
          />
          <input
            ref={ref}
            id={fieldId}
            type={visible ? 'text' : 'password'}
            aria-invalid={error ? true : undefined}
            aria-describedby={errorId}
            className={`w-full rounded-lg border bg-[#0E1422] py-2.5 pl-10 pr-10 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition-colors ${
              error
                ? 'border-rose-500/50 focus:border-rose-500/70'
                : 'border-slate-700/40 focus:border-[#8B5CF6]/60'
            } ${className}`}
            {...props}
          />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#94A3B8] transition-colors hover:text-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]/60"
          >
            {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        {error && (
          <p id={errorId} role="alert" className="text-xs text-rose-400">
            {error}
          </p>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';

export default PasswordInput;