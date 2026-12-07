import React, { useEffect, useState } from 'react';
import './portal.css';
import learningIllustration from './student-learning.svg';
import {
  getRememberedEmail,
  loginStudent,
  registerStudent,
  requestPasswordReset,
  saveRememberedEmail,
} from './authService';
import {
  validateEmail,
  validateFullName,
  validatePassword,
} from './validation';

/* ---------- Icons ---------- */

export function BookOpenIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

export function NotebookIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
      <path d="M8 7h8" />
      <path d="M8 11h6" />
    </svg>
  );
}

export function EyeIcon({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function EyeOffIcon({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  );
}

export function HelpCircleIcon({ size = 14, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function ArrowLeftIcon({ size = 15, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

export function AlertCircleIcon({ size = 15, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

export function CheckCircleIcon({ size = 15, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

/* ---------- Shared UI Primitives ---------- */

export function PortalBrand({ className = '' }) {
  return (
    <div className={`brand ${className}`.trim()}>
      <span>IT-Skills</span>
    </div>
  );
}

function StatusBanner({ status }) {
  if (!status?.text) return null;

  return (
    <div className={`status-banner ${status.type}`} role="status">
      {status.type === 'error' ? (
        <AlertCircleIcon size={15} />
      ) : (
        <CheckCircleIcon size={15} />
      )}
      <span>{status.text}</span>
    </div>
  );
}

export function FormInput({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  error,
  passwordToggle = false,
  required = false,
  hint,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordField = type === 'password' && passwordToggle;
  const resolvedType = isPasswordField && showPassword ? 'text' : type;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  const describedBy =
    [error ? errorId : null, hint && !error ? hintId : null]
      .filter(Boolean)
      .join(' ') || undefined;

  return (
    <div
      className={`field${isPasswordField ? ' has-toggle' : ''}${error ? ' has-error' : ''
        }`}
    >
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        <input
          id={id}
          name={name}
          type={resolvedType}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
        />
        {isPasswordField && (
          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            title={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOffIcon size={17} /> : <EyeIcon size={17} />}
          </button>
        )}
      </div>
      {error ? (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/* ---------- Portal Panels ---------- */

export function VisualPanel() {
  return (
    <section className="visual" aria-label="Welcome to Student Portal">
      <img
        src={learningIllustration}
        alt=""
        className="visual-art"
        aria-hidden="true"
      />

      <div className="visual-top">
        <PortalBrand />
      </div>

      <div className="visual-copy">
        <p className="eyebrow">Academic Learning Access</p>
        <h1>
          Welcome to <em>Student Portal</em>
        </h1>
        <p>Your learning journey starts here</p>
      </div>
    </section>
  );
}

export function LoginForm({ onNavigate, isActive = true }) {
  const initialRememberedEmail = getRememberedEmail();
  const [email, setEmail] = useState(initialRememberedEmail);
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(Boolean(initialRememberedEmail));
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [touched, setTouched] = useState({ email: false, password: false });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLinkClick = (event, path) => {
    event.preventDefault();
    onNavigate?.(path);
  };

  const handleFieldChange = (field, value) => {
    if (field === 'email') {
      setEmail(value);
      if (touched.email) {
        setErrors((prev) => ({ ...prev, email: validateEmail(value) }));
      }
    } else if (field === 'password') {
      setPassword(value);
      if (touched.password) {
        setErrors((prev) => ({ ...prev, password: validatePassword(value, 6) }));
      }
    }
    if (status.text) {
      setStatus({ type: '', text: '' });
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (field === 'email') {
      setErrors((prev) => ({ ...prev, email: validateEmail(email) }));
    } else if (field === 'password') {
      setErrors((prev) => ({ ...prev, password: validatePassword(password, 6) }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password, 6);

    setTouched({ email: true, password: true });
    setErrors({ email: emailError, password: passwordError });

    if (emailError || passwordError) {
      setStatus({
        type: 'error',
        text: 'Please check the highlighted fields and try again.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      saveRememberedEmail(email, rememberMe);
      const result = await loginStudent({
        email: email.trim(),
        password,
        rememberMe,
      });
      setStatus({
        type: result.backendConnected ? 'success' : 'info',
        text: result.message,
      });
    } catch {
      setStatus({
        type: 'error',
        text: 'Unable to process login right now. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="form-panel login-panel"
      aria-label="Student Login"
      aria-hidden={!isActive}
      inert={!isActive ? '' : undefined}
    >
      <div className="form-wrap">
        <PortalBrand className="mobile-brand" />

        <div className="form-heading">
          <h2>Student Login</h2>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <FormInput
            id="emailId"
            name="email"
            label="Email ID"
            type="email"
            value={email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            placeholder="student@example.com"
            autoComplete="email"
            error={errors.email}
            required
          />

          <FormInput
            id="loginPassword"
            name="password"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => handleFieldChange('password', e.target.value)}
            onBlur={() => handleBlur('password')}
            placeholder="Enter your password"
            autoComplete="current-password"
            error={errors.password}
            passwordToggle
            required
          />

          <div className="row">
            <label className="remember">
              <input
                type="checkbox"
                name="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>
            <a
              className="text-link"
              href="/forgot-password"
              onClick={(e) => handleLinkClick(e, '/forgot-password')}
            >
              Forgot password?
            </a>
          </div>

          <button className="submit" type="submit" disabled={isSubmitting}>
            <span>{isSubmitting ? 'Validating...' : 'Login'}</span>
            <ArrowRightIcon size={16} className="arrow" />
          </button>

          <StatusBanner status={status} />
        </form>

        <div className="form-footer">
          <p className="register-prompt">
            Don&apos;t have an account?{' '}
            <a
              className="text-link"
              href="/register"
              onClick={(e) => handleLinkClick(e, '/register')}
            >
              Register here
            </a>
          </p>

          <a
            className="support-link"
            href="/support"
            onClick={(e) => handleLinkClick(e, '/support')}
          >
            <HelpCircleIcon size={14} />
            <span>Help &amp; Support</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function RegisterForm({ onNavigate, isActive = true }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    acceptedTerms: false,
  });
  const [errors, setErrors] = useState({
    fullName: '',
    email: '',
    password: '',
    acceptedTerms: '',
  });
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name, value) => {
    switch (name) {
      case 'fullName':
        return validateFullName(value);
      case 'email':
        return validateEmail(value);
      case 'password':
        return validatePassword(value, 6);
      case 'acceptedTerms':
        return value ? '' : 'Please confirm your enrollment declaration.';
      default:
        return '';
    }
  };

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
    if (status.text) {
      setStatus({ type: '', text: '' });
    }
  };

  const handleBlur = (name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, formData[name]),
    }));
  };

  const handleLinkClick = (event, path) => {
    event.preventDefault();
    onNavigate?.(path);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {
      fullName: validateField('fullName', formData.fullName),
      email: validateField('email', formData.email),
      password: validateField('password', formData.password),
      acceptedTerms: validateField('acceptedTerms', formData.acceptedTerms),
    };

    setTouched({
      fullName: true,
      email: true,
      password: true,
      acceptedTerms: true,
    });
    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      setStatus({
        type: 'error',
        text: 'Please complete all required registration fields.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      const result = await registerStudent({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });
      setStatus({
        type: result.backendConnected ? 'success' : 'info',
        text: result.message,
      });
    } catch {
      setStatus({
        type: 'error',
        text: 'Unable to submit registration right now. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="form-panel register-panel"
      aria-label="Student Registration"
      aria-hidden={!isActive}
      inert={!isActive ? '' : undefined}
    >
      <div className="form-wrap">
        <PortalBrand className="mobile-brand" />

        <div className="topline">
          <span>Already registered?</span>
          <a
            className="text-link"
            href="/login"
            onClick={(e) => handleLinkClick(e, '/login')}
          >
            Login here
          </a>
        </div>

        <div className="form-heading">
          <h2>Student Registration</h2>
          <p>Activate your portal account using your enrolled Email ID.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <FormInput
            id="registerName"
            name="fullName"
            label="Full Name"
            type="text"
            value={formData.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            onBlur={() => handleBlur('fullName')}
            placeholder="e.g. Aarav Sharma"
            autoComplete="name"
            error={errors.fullName}
            required
          />

          <FormInput
            id="registerEmail"
            name="email"
            label="Email ID"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            placeholder="student@example.com"
            autoComplete="email"
            error={errors.email}
            required
          />

          <FormInput
            id="registerPassword"
            name="password"
            label="Create Password"
            type="password"
            value={formData.password}
            onChange={(e) => handleChange('password', e.target.value)}
            onBlur={() => handleBlur('password')}
            placeholder="At least 6 characters"
            autoComplete="new-password"
            error={errors.password}
            passwordToggle
            required
          />

          <div className="row column-row">
            <label className="remember">
              <input
                type="checkbox"
                name="acceptedTerms"
                checked={formData.acceptedTerms}
                onChange={(e) => handleChange('acceptedTerms', e.target.checked)}
              />
              <span>I confirm my coaching institute enrollment details</span>
            </label>
            {errors.acceptedTerms && (
              <p className="field-error" role="alert">
                {errors.acceptedTerms}
              </p>
            )}
          </div>

          <button className="submit" type="submit" disabled={isSubmitting}>
            <span>{isSubmitting ? 'Validating...' : 'Register Account'}</span>
            <ArrowRightIcon size={16} className="arrow" />
          </button>

          <StatusBanner status={status} />
        </form>

        <div className="form-footer">
          <a
            className="support-link"
            href="/support"
            onClick={(e) => handleLinkClick(e, '/support')}
          >
            <HelpCircleIcon size={14} />
            <span>Help &amp; Support</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function ForgotPasswordForm({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLinkClick = (event, path) => {
    event.preventDefault();
    onNavigate?.(path);
  };

  const handleChange = (value) => {
    setEmail(value);
    if (touched) {
      setError(validateEmail(value));
    }
    if (status.text) {
      setStatus({ type: '', text: '' });
    }
  };

  const handleBlur = () => {
    setTouched(true);
    setError(validateEmail(email));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextError = validateEmail(email);
    setTouched(true);
    setError(nextError);

    if (nextError) {
      setStatus({
        type: 'error',
        text: 'Please provide a valid Email ID.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      const result = await requestPasswordReset({
        email: email.trim(),
      });
      setStatus({
        type: result.backendConnected ? 'success' : 'info',
        text: result.message,
      });
    } catch {
      setStatus({
        type: 'error',
        text: 'Unable to submit reset request right now.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="form-panel subview-panel" aria-label="Forgot Password">
      <div className="form-wrap">
        <PortalBrand className="mobile-brand" />

        <div className="topline left-align">
          <a
            className="back-link"
            href="/login"
            onClick={(e) => handleLinkClick(e, '/login')}
          >
            <ArrowLeftIcon size={15} />
            <span>Back to Student Login</span>
          </a>
        </div>

        <div className="form-heading">
          <h2>Reset Password</h2>
          <p>
            Enter your registered Email ID to receive password recovery
            instructions.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <FormInput
            id="recoveryEmail"
            name="email"
            label="Email ID"
            type="email"
            value={email}
            onChange={(e) => handleChange(e.target.value)}
            onBlur={handleBlur}
            placeholder="student@example.com"
            autoComplete="email"
            error={error}
            required
          />

          <button className="submit" type="submit" disabled={isSubmitting}>
            <span>
              {isSubmitting ? 'Validating...' : 'Request Reset Instructions'}
            </span>
            <ArrowRightIcon size={16} className="arrow" />
          </button>

          <StatusBanner status={status} />
        </form>

        <div className="form-footer">
          <p className="register-prompt">
            Don&apos;t have an account?{' '}
            <a
              className="text-link"
              href="/register"
              onClick={(e) => handleLinkClick(e, '/register')}
            >
              Register here
            </a>
          </p>
          <a
            className="support-link"
            href="/support"
            onClick={(e) => handleLinkClick(e, '/support')}
          >
            <HelpCircleIcon size={14} />
            <span>Help &amp; Support</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function SupportPanel({ onNavigate }) {
  const handleLinkClick = (event, path) => {
    event.preventDefault();
    onNavigate?.(path);
  };

  return (
    <section className="form-panel subview-panel" aria-label="Help and Support">
      <div className="form-wrap">
        <PortalBrand className="mobile-brand" />

        <div className="topline left-align">
          <a
            className="back-link"
            href="/login"
            onClick={(e) => handleLinkClick(e, '/login')}
          >
            <ArrowLeftIcon size={15} />
            <span>Back to Student Login</span>
          </a>
        </div>

        <div className="form-heading">
          <h2>Help &amp; Support</h2>
          <p>Quick answers for accessing your Student Portal account.</p>
        </div>

        <div className="support-list">
          <article className="support-card">
            <div className="support-icon">
              <BookOpenIcon size={17} />
            </div>
            <div>
              <h3>Using your Email ID</h3>
              <p>
                Log in using the Email ID registered during your coaching
                institute admission process.
              </p>
            </div>
          </article>

          <article className="support-card">
            <div className="support-icon">
              <NotebookIcon size={17} />
            </div>
            <div>
              <h3>Locked out or forgot password?</h3>
              <p>
                Use the{' '}
                <a
                  className="text-link"
                  href="/forgot-password"
                  onClick={(e) => handleLinkClick(e, '/forgot-password')}
                >
                  Forgot password
                </a>{' '}
                option or contact your institute&apos;s academic helpdesk during
                office hours.
              </p>
            </div>
          </article>

          <article className="support-card">
            <div className="support-icon">
              <BookOpenIcon size={17} />
            </div>
            <div>
              <h3>New batch registration</h3>
              <p>
                If your enrollment was completed recently, use{' '}
                <a
                  className="text-link"
                  href="/register"
                  onClick={(e) => handleLinkClick(e, '/register')}
                >
                  Register here
                </a>{' '}
                with your enrolled Email ID.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

const PORTAL_ROUTES = new Set([
  '/login',
  '/register',
  '/forgot-password',
  '/support',
]);

function resolvePortalRoute(pathname) {
  return PORTAL_ROUTES.has(pathname) ? pathname : '/login';
}

export function StudentPortal({ initialRoute }) {
  const [route, setRoute] = useState(() =>
    resolvePortalRoute(
      initialRoute ||
        (typeof window !== 'undefined' ? window.location.pathname : '/login')
    )
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolvePortalRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (path) => {
    const nextRoute = resolvePortalRoute(path);
    setRoute(nextRoute);
    if (typeof window !== 'undefined' && window.location.pathname !== nextRoute) {
      window.history.pushState(null, '', nextRoute);
    }
  };

  const isRegistering = route === '/register';

  return (
    <main className={`shell${isRegistering ? ' registering' : ''}`}>
      <VisualPanel />

      <div className="form-side">
        {route === '/forgot-password' ? (
          <ForgotPasswordForm onNavigate={handleNavigate} />
        ) : route === '/support' ? (
          <SupportPanel onNavigate={handleNavigate} />
        ) : (
          <div className="form-rail">
            <RegisterForm
              onNavigate={handleNavigate}
              isActive={route === '/register'}
            />
            <LoginForm
              onNavigate={handleNavigate}
              isActive={route === '/login'}
            />
          </div>
        )}
      </div>
    </main>
  );
}

export default StudentPortal;
