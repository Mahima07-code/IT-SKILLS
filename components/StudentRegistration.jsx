import { useCallback, useEffect, useRef, useState } from 'react';

// ===== Inlined from registration.js =====

const COURSE_OPTIONS = [
  { value: 'PYTHON FULLSTACK', label: 'PYTHON FULLSTACK' },
  { value: 'PYTHON FOR BEGINNERS', label: 'PYTHON FOR BEGINNERS' },
  { value: 'JAVA FULLSTACK', label: 'JAVA FULLSTACK' },
  { value: 'WEB DEVELOPMENT', label: 'WEB DEVELOPMENT' },
  { value: 'DBMS', label: 'DBMS' },
  { value: 'BEGINNERS COMPUTER', label: 'BASIC COMPUTER' },
];

const MAX_PHOTO_SIZE_BYTES = 2 * 1024 * 1024;
const ALLOWED_PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const INITIAL_FORM_STATE = {
  studentName: '',
  fatherName: '',
  course: '',
  photoDataUrl: null,
  phone: '',
  phoneVerified: false,
  email: '',
  emailVerified: false,
  streetAddress: '',
  city: '',
  state: '',
  pincode: '',
  declarationAccepted: false,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;
const OTP_REGEX = /^\d{4}$/;
const PINCODE_REGEX = /^\d{6}$/;

// ===== Inlined from Header.jsx =====

function Header() {
  return (
    <header className="bg-navy-900 text-white shadow-lg border-b border-navy-800 sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-navy-950 font-bold text-xl shadow-md">
            <i className="fa-solid fa-graduation-cap" />
          </div>
          <div>
            <h1 className="font-display font-bold text-lg sm:text-xl tracking-tight leading-none">
              IT Skills<span className="text-amber-400">Institute</span>
            </h1>
            <p className="text-xs text-slate-300 mt-1 tracking-wide">
              Your Coding Companion
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center space-x-2 text-xs font-medium bg-navy-800/80 px-3.5 py-2 rounded-full border border-navy-700 text-slate-200">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Online Admission Portal</span>
        </div>
      </div>
    </header>
  );
}

// ===== Inlined from ToastBanner.jsx =====

const TOAST_ICONS = {
  success: 'fa-solid fa-circle-check text-emerald-400',
  error: 'fa-solid fa-circle-exclamation text-rose-400',
  info: 'fa-solid fa-circle-info text-amber-400',
};

/** Non-blocking toast notification banner. */
function ToastBanner({ toast, onDismiss }) {
  if (!toast) return null;

  const iconClass = TOAST_ICONS[toast.type] || TOAST_ICONS.info;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-5 right-5 z-50 max-w-sm w-full bg-slate-900 text-white px-4 py-3.5 rounded-xl shadow-2xl border border-slate-700 flex items-start space-x-3 transition-all duration-300 animate-fadeIn"
    >
      <div className="mt-0.5 text-lg">
        <i className={iconClass} />
      </div>
      <div className="flex-1 text-sm">
        <p className="font-semibold text-white">{toast.title}</p>
        <p className="text-slate-300 text-xs mt-0.5">{toast.message}</p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="text-slate-400 hover:text-white p-1 cursor-pointer"
      >
        <i className="fa-solid fa-xmark" />
      </button>
    </div>
  );
}

// ===== Inlined from PhotoUpload.jsx =====

/** Passport photo uploader with drag-and-drop and live preview. */
function PhotoUpload({ photoDataUrl, error, onChange, onNotify }) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const processFile = (file) => {
    if (!file) return;

    if (!ALLOWED_PHOTO_TYPES.includes(file.type)) {
      onNotify(
        'Invalid File Type',
        'Please select a JPG, PNG, or WEBP image.',
        'error'
      );
      return;
    }

    if (file.size > MAX_PHOTO_SIZE_BYTES) {
      onNotify(
        'File Too Large',
        'Passport photo must be smaller than 2MB.',
        'error'
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      onChange(event.target?.result || null);
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onChange(null);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openFilePicker();
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    processFile(event.dataTransfer.files?.[0]);
  };

  const borderClass = error
    ? 'border-rose-500'
    : isDragging
      ? 'bg-indigo-50 border-indigo-600'
      : photoDataUrl
        ? 'border-indigo-500'
        : 'border-slate-300';

  return (
    <div className="lg:col-span-4 flex flex-col items-center">
      <label className="block text-sm font-semibold text-slate-700 mb-1.5 self-start lg:self-center">
        Student Passport Photo <span className="text-rose-500">*</span>
      </label>

      <div
        tabIndex={0}
        role="button"
        aria-label="Upload student passport photo"
        onClick={openFilePicker}
        onKeyDown={handleKeyDown}
        onDragEnter={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragging(false);
        }}
        onDrop={handleDrop}
        className={`w-48 h-56 rounded-2xl border-2 border-dashed bg-slate-50 hover:bg-indigo-50/40 hover:border-indigo-500 transition-all duration-200 flex flex-col items-center justify-center ${
          photoDataUrl ? 'p-0' : 'p-3'
        } text-center cursor-pointer relative overflow-hidden group focus:outline-none focus:ring-2 focus:ring-indigo-600 ${borderClass}`}
      >
        {photoDataUrl ? (
          <>
            <img
              src={photoDataUrl}
              alt="Student passport preview"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-navy-950/65 text-white flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <i className="fa-solid fa-rotate text-lg mb-1" />
              <span className="text-xs font-medium">Change Photo</span>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center space-y-2 pointer-events-none">
            <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-camera" />
            </div>
            <p className="text-xs font-semibold text-slate-700">Select Photo</p>
            <p className="text-[11px] text-slate-400 leading-tight px-1">
              Passport size (JPG, PNG, WEBP • Max 2MB)
            </p>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png, image/jpeg, image/webp"
        className="hidden"
        onChange={(e) => processFile(e.target.files?.[0])}
      />

      <div className="mt-2.5 flex items-center space-x-3">
        <button
          type="button"
          onClick={openFilePicker}
          className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 underline underline-offset-2 cursor-pointer"
        >
          Browse File
        </button>
        {photoDataUrl && (
          <button
            type="button"
            onClick={handleRemove}
            className="text-xs font-semibold text-rose-600 hover:text-rose-800 cursor-pointer"
          >
            Remove
          </button>
        )}
      </div>

      {error && (
        <p className="text-xs text-rose-600 mt-1.5 text-center font-medium">
          <i className="fa-solid fa-circle-exclamation mr-1" />
          {error}
        </p>
      )}
    </div>
  );
}

// ===== Inlined from OtpVerificationCard.jsx =====

/** Reusable contact input with simulated 4-digit OTP verification flow. */
function OtpVerificationCard({
  id,
  label,
  value,
  verified,
  error,
  inputType = 'text',
  inputMode,
  maxLength,
  placeholder,
  prefix,
  iconClass,
  verifyButtonLabel,
  otpPromptLabel,
  digitsOnly = false,
  validateValue,
  invalidValueMessage,
  verifiedToastTitle,
  formatVerifiedToastMessage,
  resetSignal,
  onValueChange,
  onVerifiedChange,
  onClearError,
  onNotify,
}) {
  const [otpOpen, setOtpOpen] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [otpError, setOtpError] = useState('');
  const [localError, setLocalError] = useState('');

  const mainInputRef = useRef(null);
  const otpInputRef = useRef(null);

  useEffect(() => {
    setOtpOpen(false);
    setOtpValue('');
    setOtpError('');
    setLocalError('');
  }, [resetSignal]);

  const handleMainChange = (event) => {
    const raw = event.target.value;
    const nextValue = digitsOnly ? raw.replace(/\D/g, '') : raw;
    onValueChange(nextValue);
    setLocalError('');
    onClearError?.();

    if (verified) {
      onVerifiedChange(false);
    }
  };

  const handleOpenOtp = () => {
    if (!validateValue(value.trim())) {
      setLocalError(invalidValueMessage);
      mainInputRef.current?.focus();
      return;
    }

    setLocalError('');
    onClearError?.();
    setOtpOpen(true);
    setOtpValue('');
    setOtpError('');
    setTimeout(() => otpInputRef.current?.focus(), 0);
    onNotify(
      'Verification Ready',
      `Enter any 4-digit code in the ${label.toLowerCase()} OTP box to verify.`,
      'info'
    );
  };

  const handleConfirmOtp = () => {
    if (!OTP_REGEX.test(otpValue.trim())) {
      setOtpError('Please enter a 4-digit numeric OTP.');
      otpInputRef.current?.focus();
      return;
    }

    setOtpError('');
    setLocalError('');
    onClearError?.();
    setOtpOpen(false);
    onVerifiedChange(true);
    onNotify(
      verifiedToastTitle,
      formatVerifiedToastMessage(value.trim()),
      'success'
    );
  };

  const displayError = localError || error;
  const triggerLabel = verified
    ? 'Verified'
    : otpOpen
      ? 'OTP Box Open'
      : verifyButtonLabel;

  return (
    <div
      className={`p-5 rounded-2xl bg-slate-50/90 border space-y-3.5 transition-all ${
        verified ? 'border-emerald-300' : 'border-slate-200'
      }`}
    >
      <div className="flex items-center justify-between">
        <label
          htmlFor={id}
          className="block text-sm font-semibold text-slate-700"
        >
          {label} <span className="text-rose-500">*</span>
        </label>
        {verified && (
          <span className="inline-flex items-center space-x-1 text-xs font-semibold text-emerald-700 bg-emerald-100 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            <i className="fa-solid fa-circle-check" />
            <span>Verified</span>
          </span>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          {prefix ? (
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 text-xs font-semibold border-r border-slate-200 pr-2 my-2">
              {prefix}
            </span>
          ) : (
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
              <i className={iconClass} />
            </span>
          )}
          <input
            ref={mainInputRef}
            id={id}
            type={inputType}
            inputMode={inputMode}
            maxLength={maxLength}
            value={value}
            onChange={handleMainChange}
            placeholder={placeholder}
            className={`w-full ${prefix ? 'pl-12' : 'pl-10'} pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition`}
          />
        </div>
        <button
          type="button"
          disabled={verified}
          onClick={handleOpenOtp}
          className={`px-4 py-2.5 bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold rounded-xl shadow-sm transition shrink-0 ${
            verified ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
          }`}
        >
          {triggerLabel}
        </button>
      </div>

      {displayError && (
        <p className="text-xs text-rose-600 font-medium">
          <i className="fa-solid fa-circle-exclamation mr-1" />
          {displayError}
        </p>
      )}

      {otpOpen && (
        <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-indigo-900">
              <i className="fa-solid fa-shield-halved text-indigo-600 mr-1" />
              {otpPromptLabel}
            </span>
            <span className="text-slate-400">Any 4 digits accepted</span>
          </div>
          <div className="flex gap-2">
            <input
              ref={otpInputRef}
              type="text"
              maxLength={4}
              inputMode="numeric"
              value={otpValue}
              onChange={(e) => {
                setOtpValue(e.target.value.replace(/\D/g, ''));
                setOtpError('');
              }}
              placeholder="• • • •"
              className="w-full px-3.5 py-2 bg-white border border-indigo-300 rounded-xl text-center tracking-[0.4em] font-bold text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
            <button
              type="button"
              onClick={handleConfirmOtp}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl shadow-sm transition shrink-0 cursor-pointer"
            >
              Confirm OTP
            </button>
          </div>
          {otpError && (
            <p className="text-xs text-rose-600 font-medium">{otpError}</p>
          )}
        </div>
      )}
    </div>
  );
}

// ===== Inlined from PersonalInfoSection.jsx =====

/** Section 1: Candidate Personal Information & Photograph. */
function PersonalInfoSection({
  formData,
  errors,
  onFieldChange,
  onPhotoChange,
  onNotify,
}) {
  return (
    <div>
      <div className="flex items-center space-x-2.5 pb-3 border-b border-slate-200 mb-6">
        <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-sm">
          1
        </div>
        <h3 className="font-display font-bold text-lg text-navy-900">
          Candidate Personal Information &amp; Photograph
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-5">
          {/* Student Name */}
          <div>
            <label
              htmlFor="studentName"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Student Full Name <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                <i className="fa-solid fa-user" />
              </span>
              <input
                type="text"
                id="studentName"
                name="studentName"
                required
                value={formData.studentName}
                onChange={(e) => onFieldChange('studentName', e.target.value)}
                placeholder="e.g., Aarav Sharma"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
              />
            </div>
            {errors.studentName && (
              <p className="text-xs text-rose-600 mt-1.5 font-medium">
                <i className="fa-solid fa-circle-exclamation mr-1" />
                {errors.studentName}
              </p>
            )}
          </div>

          {/* Father's Name */}
          <div>
            <label
              htmlFor="fatherName"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Father&apos;s / Guardian&apos;s Name{' '}
              <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                <i className="fa-solid fa-user-tie" />
              </span>
              <input
                type="text"
                id="fatherName"
                name="fatherName"
                required
                value={formData.fatherName}
                onChange={(e) => onFieldChange('fatherName', e.target.value)}
                placeholder="e.g., Rajesh Sharma"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
              />
            </div>
            {errors.fatherName && (
              <p className="text-xs text-rose-600 mt-1.5 font-medium">
                <i className="fa-solid fa-circle-exclamation mr-1" />
                {errors.fatherName}
              </p>
            )}
          </div>

          {/* Course Selection */}
          <div>
            <label
              htmlFor="courseSelect"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Select Program / Course <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                <i className="fa-solid fa-book-open-reader" />
              </span>
              <select
                id="courseSelect"
                name="courseSelect"
                required
                value={formData.course}
                onChange={(e) => onFieldChange('course', e.target.value)}
                className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm appearance-none focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition cursor-pointer"
              >
                <option value="" disabled>
                  -- Choose Your Target Course --
                </option>
                {COURSE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 pointer-events-none">
                <i className="fa-solid fa-chevron-down text-xs" />
              </span>
            </div>
            {errors.course && (
              <p className="text-xs text-rose-600 mt-1.5 font-medium">
                <i className="fa-solid fa-circle-exclamation mr-1" />
                {errors.course}
              </p>
            )}
          </div>
        </div>

        <PhotoUpload
          photoDataUrl={formData.photoDataUrl}
          error={errors.photo}
          onChange={onPhotoChange}
          onNotify={onNotify}
        />
      </div>
    </div>
  );
}

// ===== Inlined from ContactSection.jsx =====

/** Section 2: Contact & OTP Verification. */
function ContactSection({
  formData,
  errors,
  resetSignal,
  onFieldChange,
  onClearError,
  onNotify,
}) {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-3 border-b border-slate-200 mb-6 gap-1">
        <div className="flex items-center space-x-2.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-sm">
            2
          </div>
          <h3 className="font-display font-bold text-lg text-navy-900">
            Contact &amp; OTP Verification
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <OtpVerificationCard
          id="phoneInput"
          label="Mobile Number"
          value={formData.phone}
          verified={formData.phoneVerified}
          error={errors.phone}
          inputType="tel"
          inputMode="numeric"
          maxLength={10}
          placeholder="10-digit mobile number"
          prefix="+91"
          verifyButtonLabel="Verify Number"
          otpPromptLabel="Enter 4-digit OTP code"
          digitsOnly
          validateValue={(val) => PHONE_REGEX.test(val)}
          invalidValueMessage="Enter a valid 10-digit mobile number."
          verifiedToastTitle="Mobile Verified"
          formatVerifiedToastMessage={(val) =>
            `Mobile number +91 ${val} has been verified.`
          }
          resetSignal={resetSignal}
          onValueChange={(val) => onFieldChange('phone', val)}
          onVerifiedChange={(status) => onFieldChange('phoneVerified', status)}
          onClearError={() => onClearError('phone')}
          onNotify={onNotify}
        />

        <OtpVerificationCard
          id="emailInput"
          label="Email Address"
          value={formData.email}
          verified={formData.emailVerified}
          error={errors.email}
          inputType="email"
          placeholder="student@example.com"
          iconClass="fa-solid fa-envelope"
          verifyButtonLabel="Verify Email"
          otpPromptLabel="Enter 4-digit Email OTP"
          validateValue={(val) => EMAIL_REGEX.test(val)}
          invalidValueMessage="Enter a valid email address."
          verifiedToastTitle="Email Verified"
          formatVerifiedToastMessage={(val) =>
            `Email ${val} has been verified.`
          }
          resetSignal={resetSignal}
          onValueChange={(val) => onFieldChange('email', val)}
          onVerifiedChange={(status) => onFieldChange('emailVerified', status)}
          onClearError={() => onClearError('email')}
          onNotify={onNotify}
        />
      </div>
    </div>
  );
}

// ===== Inlined from AddressSection.jsx =====

/** Section 3: Residential Address Details. */
function AddressSection({ formData, errors, onFieldChange }) {
  return (
    <div>
      <div className="flex items-center space-x-2.5 pb-3 border-b border-slate-200 mb-6">
        <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-sm">
          3
        </div>
        <h3 className="font-display font-bold text-lg text-navy-900">
          Residential Address Details
        </h3>
      </div>

      <div className="space-y-4">
        {/* Street Address */}
        <div>
          <label
            htmlFor="streetAddress"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            Street Address / House No. / Locality{' '}
            <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute top-3.5 left-3.5 text-slate-400 pointer-events-none">
              <i className="fa-solid fa-location-dot" />
            </span>
            <textarea
              id="streetAddress"
              name="streetAddress"
              rows={2}
              required
              value={formData.streetAddress}
              onChange={(e) => onFieldChange('streetAddress', e.target.value)}
              placeholder="House/Flat No., Building Name, Street, Sector or Landmark..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition resize-none"
            />
          </div>
          {errors.streetAddress && (
            <p className="text-xs text-rose-600 mt-1 font-medium">
              <i className="fa-solid fa-circle-exclamation mr-1" />
              {errors.streetAddress}
            </p>
          )}
        </div>

        {/* City, State, PIN Code */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="cityInput"
              className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5"
            >
              City / District <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              id="cityInput"
              value={formData.city}
              onChange={(e) => onFieldChange('city', e.target.value)}
              placeholder="e.g., Greater Noida"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
            />
            {errors.city && (
              <p className="text-xs text-rose-600 mt-1 font-medium">
                {errors.city}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="stateInput"
              className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5"
            >
              State <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              id="stateInput"
              value={formData.state}
              onChange={(e) => onFieldChange('state', e.target.value)}
              placeholder="e.g., Uttar Pradesh"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
            />
            {errors.state && (
              <p className="text-xs text-rose-600 mt-1 font-medium">
                {errors.state}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="pincodeInput"
              className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5"
            >
              PIN Code <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              id="pincodeInput"
              maxLength={6}
              inputMode="numeric"
              value={formData.pincode}
              onChange={(e) =>
                onFieldChange('pincode', e.target.value.replace(/\D/g, ''))
              }
              placeholder="e.g., 201310"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
            />
            {errors.pincode && (
              <p className="text-xs text-rose-600 mt-1 font-medium">
                {errors.pincode}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== Inlined from ConfirmationModal.jsx =====

/** Registration summary and admission slip confirmation modal. */
function ConfirmationModal({ submission, onClose, onCloseAndReset }) {
  if (!submission) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      className="print-modal fixed inset-0 z-50 bg-navy-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-fadeIn">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl">
              <i className="fa-solid fa-check-double" />
            </div>
            <div>
              <h3 id="modalTitle" className="font-display font-bold text-lg">
                Registration Confirmed!
              </h3>
              <p className="text-emerald-100 text-xs">
                Student Admission Slip • IT Skills
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="no-print text-white/80 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer"
          >
            <i className="fa-solid fa-xmark text-lg" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <img
              src={submission.photoDataUrl}
              alt="Student Photo"
              className="w-24 h-28 object-cover rounded-xl border-2 border-white shadow-md shrink-0 bg-slate-200"
            />
            <div className="text-center sm:text-left space-y-1 flex-1">
              <div className="inline-block px-2.5 py-0.5 rounded-md bg-indigo-100 text-indigo-800 text-[11px] font-bold tracking-wider uppercase">
                REG NO: {submission.registrationId}
              </div>
              <h4 className="font-display font-bold text-xl text-navy-900">
                {submission.studentName}
              </h4>
              <p className="text-xs text-slate-600">
                S/O or D/O:{' '}
                <span className="font-semibold text-slate-800">
                  {submission.fatherName}
                </span>
              </p>
              <div className="pt-1">
                <span className="inline-flex items-center px-3 py-1 rounded-lg bg-amber-100/80 text-amber-900 text-xs font-semibold border border-amber-200">
                  <i className="fa-solid fa-graduation-cap mr-1.5 text-amber-700" />
                  <span>{submission.course}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Verified Contact & Address Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl border border-slate-200 bg-white">
              <span className="text-slate-400 block mb-0.5">
                Verified Mobile Number
              </span>
              <div className="font-semibold text-slate-800 flex items-center justify-between">
                <span>+91 {submission.phone}</span>
                <span className="text-emerald-600 font-bold">
                  <i className="fa-solid fa-circle-check" /> Verified
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl border border-slate-200 bg-white">
              <span className="text-slate-400 block mb-0.5">
                Verified Email Address
              </span>
              <div className="font-semibold text-slate-800 flex items-center justify-between gap-1">
                <span className="truncate">{submission.email}</span>
                <span className="text-emerald-600 font-bold shrink-0">
                  <i className="fa-solid fa-circle-check" /> Verified
                </span>
              </div>
            </div>

            <div className="sm:col-span-2 p-3 rounded-xl border border-slate-200 bg-white">
              <span className="text-slate-400 block mb-0.5">
                Residential Address
              </span>
              <p className="font-medium text-slate-800 leading-relaxed">
                {submission.fullAddress}
              </p>
            </div>
          </div>

          {/* Modal Footer Buttons */}
          <div className="no-print flex flex-col sm:flex-row justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-semibold flex items-center justify-center space-x-2 transition cursor-pointer"
            >
              <i className="fa-solid fa-print" />
              <span>Print Admission Slip</span>
            </button>
            <button
              type="button"
              onClick={onCloseAndReset}
              className="px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold transition cursor-pointer"
            >
              Done &amp; Register Another
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== Inlined from Main.jsx =====

function validateRegistration(data) {
  const nextErrors = {};

  if (data.studentName.trim().length < 2) {
    nextErrors.studentName = "Please enter the student's full name.";
  }
  if (data.fatherName.trim().length < 2) {
    nextErrors.fatherName = 'Please enter name.';
  }
  if (!data.course) {
    nextErrors.course = 'Please select a course.';
  }
  if (!data.photoDataUrl) {
    nextErrors.photo = 'Please upload a valid student photo.';
  }
  if (!PHONE_REGEX.test(data.phone.trim()) || !data.phoneVerified) {
    nextErrors.phone = 'Enter and verify a valid 10-digit mobile number.';
  }
  if (!EMAIL_REGEX.test(data.email.trim()) || !data.emailVerified) {
    nextErrors.email = 'Enter and verify a valid email address.';
  }
  if (data.streetAddress.trim().length < 5) {
    nextErrors.streetAddress = 'Please enter your address.';
  }
  if (data.city.trim().length < 2) {
    nextErrors.city = 'City is required.';
  }
  if (data.state.trim().length < 2) {
    nextErrors.state = 'State is required.';
  }
  if (!PINCODE_REGEX.test(data.pincode.trim())) {
    nextErrors.pincode = 'Enter valid 6-digit PIN.';
  }

  return nextErrors;
}

function StudentRegistration() {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [resetSignal, setResetSignal] = useState(0);
  const toastTimerRef = useRef(null);

  const dismissToast = useCallback(() => {
    clearTimeout(toastTimerRef.current);
    setToast(null);
  }, []);

  const showToast = useCallback((title, message, type = 'info') => {
    clearTimeout(toastTimerRef.current);
    setToast({ title, message, type });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 4000);
  }, []);

  useEffect(() => {
    return () => clearTimeout(toastTimerRef.current);
  }, []);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const updated = { ...prev };
      delete updated[field];
      return updated;
    });
  };

  const handleClearError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const updated = { ...prev };
      delete updated[field];
      return updated;
    });
  };

  const resetAllFields = () => {
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
    setResetSignal((prev) => prev + 1);
  };

  const handleResetClick = () => {
    resetAllFields();
    showToast(
      'Form Cleared',
      'All registration fields have been reset.',
      'info'
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateRegistration(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      showToast(
        'Incomplete Details',
        'Please complete all highlighted fields and OTP verifications.',
        'error'
      );
      return;
    }

    if (!formData.declarationAccepted) {
      setErrors((prev) => ({
        ...prev,
        declarationAccepted:
          'Please accept the student declaration before submitting.',
      }));
      showToast(
        'Declaration Required',
        'Please check the student declaration box before submitting.',
        'error'
      );
      return;
    }

    const randomId = Math.floor(1000 + Math.random() * 9000);
    setSubmission({
      registrationId: `APX-2026-${randomId}`,
      photoDataUrl: formData.photoDataUrl,
      studentName: formData.studentName.trim(),
      fatherName: formData.fatherName.trim(),
      course: formData.course,
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      fullAddress: `${formData.streetAddress.trim()}, ${formData.city.trim()}, ${formData.state.trim()} - ${formData.pincode.trim()}`,
    });
  };

  const handleCloseAndReset = () => {
    setSubmission(null);
    resetAllFields();
  };

  return (
    <>
      <Header />

      <main className="flex-grow max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <ToastBanner toast={toast} onDismiss={dismissToast} />

        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-200/80 overflow-hidden">
          {/* Card Top Accent Banner */}
          <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-indigo-900 px-6 sm:px-10 py-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-amber-400 bg-amber-400/10 border border-amber-400/30 px-2.5 py-0.5 rounded-md mb-2">
                Student Registration Form
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                New Student Registration
              </h2>
              <p className="text-slate-300 text-sm mt-1">
                Complete your personal, contact verification, and details below.
              </p>
            </div>
            <div className="text-xs text-slate-300 bg-white/10 backdrop-blur-sm px-4 py-2.5 rounded-xl border border-white/15 shrink-0">
              <div className="text-amber-300 mt-0.5">
                Form ID: #ITSkills-2026
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-6 sm:p-10 space-y-8"
          >
            <PersonalInfoSection
              formData={formData}
              errors={errors}
              onFieldChange={handleFieldChange}
              onPhotoChange={(dataUrl) =>
                handleFieldChange('photoDataUrl', dataUrl)
              }
              onNotify={showToast}
            />

            <ContactSection
              formData={formData}
              errors={errors}
              resetSignal={resetSignal}
              onFieldChange={handleFieldChange}
              onClearError={handleClearError}
              onNotify={showToast}
            />

            <AddressSection
              formData={formData}
              errors={errors}
              onFieldChange={handleFieldChange}
            />

            {/* Declaration & Submit Actions */}
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <label className="flex items-start space-x-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    id="declarationCheck"
                    checked={formData.declarationAccepted}
                    onChange={(e) =>
                      handleFieldChange('declarationAccepted', e.target.checked)
                    }
                    className="mt-1 w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-600"
                  />
                  <span className="text-xs text-slate-600 leading-relaxed">
                    I hereby declare that the information provided above is
                    accurate and belongs to the enrolling student.
                  </span>
                </label>
                {errors.declarationAccepted && (
                  <p className="text-xs text-rose-600 mt-1.5 font-medium">
                    <i className="fa-solid fa-circle-exclamation mr-1" />
                    {errors.declarationAccepted}
                  </p>
                )}
              </div>

              <div className="flex items-center space-x-3 shrink-0">
                <button
                  type="button"
                  onClick={handleResetClick}
                  className="px-5 py-3 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-sm font-semibold transition cursor-pointer"
                >
                  Reset Form
                </button>
                <button
                  type="submit"
                  disabled={!formData.declarationAccepted}
                  title={
                    !formData.declarationAccepted
                      ? 'Please check the declaration box to complete registration'
                      : undefined
                  }
                  className={`px-7 py-3 rounded-xl bg-gradient-to-r from-navy-900 to-indigo-800 text-white text-sm font-semibold shadow-lg shadow-indigo-900/20 flex items-center space-x-2 transition transform ${
                    formData.declarationAccepted
                      ? 'hover:from-navy-800 hover:to-indigo-700 active:scale-[0.99] cursor-pointer'
                      : 'opacity-50 cursor-not-allowed'
                  }`}
                >
                  <span>Complete Registration</span>
                  <i className="fa-solid fa-arrow-right" />
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>

      <ConfirmationModal
        submission={submission}
        onClose={() => setSubmission(null)}
        onCloseAndReset={handleCloseAndReset}
      />

      <footer className="bg-white border-t border-slate-200 py-5 text-center text-xs text-slate-500" />
    </>
  );
}

export default StudentRegistration;
