import { useState } from 'react';

const PASSWORD_REQUIREMENTS = [
  { key: 'length', label: 'At least 8 characters', test: p => p.length >= 8 },
  { key: 'upper', label: 'One uppercase letter', test: p => /[A-Z]/.test(p) },
  { key: 'lower', label: 'One lowercase letter', test: p => /[a-z]/.test(p) },
  { key: 'number', label: 'One number', test: p => /[0-9]/.test(p) },
  { key: 'special', label: 'One special character (!@#$%^&*)', test: p => /[!@#$%^&*]/.test(p) },
];

export const checkPasswordStrength = (password) => {
  if (!password) return { score: 0, level: 'empty', valid: false };
  
  const passed = PASSWORD_REQUIREMENTS.filter(r => r.test(password)).length;
  const score = (passed / PASSWORD_REQUIREMENTS.length) * 100;
  
  let level = 'weak';
  let valid = false;
  
  if (passed >= 5) { level = 'strong'; valid = true; }
  else if (passed >= 3) { level = 'medium'; valid = false; }
  else if (passed >= 1) { level = 'weak'; valid = false; }
  
  return { score, level, valid, passed };
};

export const PasswordInput = ({ value, onChange, name, label, required, showStrength = true }) => {
  const [showPassword, setShowPassword] = useState(false);
  const strength = checkPasswordStrength(value);
  
  return (
    <div className="password-input-wrapper">
      {label && <label>{label}{required && <span className="required">*</span>}</label>}
      <div className="password-input-container">
        <input
          type={showPassword ? 'text' : 'password'}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          placeholder="Enter password"
        />
        <button
          type="button"
          className="toggle-password"
          onClick={() => setShowPassword(!showPassword)}
          tabIndex={-1}
        >
          {showPassword ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.72a3 3 0 1 1 4.24 4.24"/>
              <line x1="1" y1="1" x2="23" y2="23"/>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          )}
        </button>
      </div>
      
      {showStrength && value && (
        <div className="password-strength">
          <div className="strength-bar">
            <div 
              className={`strength-fill ${strength.level}`}
              style={{ width: `${strength.score}%` }}
            />
          </div>
          <div className="strength-requirements">
            {PASSWORD_REQUIREMENTS.map(req => (
              <span key={req.key} className={`requirement ${req.test(value) ? 'met' : ''}`}>
                {req.test(value) ? '✓' : '○'} {req.label}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PasswordInput;