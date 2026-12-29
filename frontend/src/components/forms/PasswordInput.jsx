import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

/**
 * Accessible password input with show/hide eye toggle.
 */
export function PasswordInput({
  id,
  name,
  autoComplete,
  value,
  onChange,
  placeholder = 'Enter password',
  required = false,
  className = 'min-h-[46px] w-full rounded-2xl border border-border-strong bg-ivory py-2 pr-11 pl-4 text-sm text-charcoal',
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        id={id}
        name={name || id}
        autoComplete={autoComplete}
        type={visible ? 'text' : 'password'}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={className}
      />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        aria-label={visible ? 'Hide password' : 'Show password'}
        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1.5 text-olive transition-colors hover:text-charcoal cursor-pointer"
      >
        {visible ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
      </button>
    </div>
  );
}
