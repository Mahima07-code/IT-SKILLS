import { useEffect, useRef, useState } from 'react';
import { OTP_REGEX } from '../constants/registration';

/** Reusable contact input with simulated 4-digit OTP verification flow. */
export default function OtpVerificationCard({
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
    onNotify('Verification Ready', `Enter any 4-digit code in the ${label.toLowerCase()} OTP box to verify.`, 'info');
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
    onNotify(verifiedToastTitle, formatVerifiedToastMessage(value.trim()), 'success');
  };

  const displayError = localError || error;
  const triggerLabel = verified ? 'Verified' : otpOpen ? 'OTP Box Open' : verifyButtonLabel;

  return (
    <div
      className={`p-5 rounded-2xl bg-slate-50/90 border space-y-3.5 transition-all ${
        verified ? 'border-emerald-300' : 'border-slate-200'
      }`}
    >
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="block text-sm font-semibold text-slate-700">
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
          {otpError && <p className="text-xs text-rose-600 font-medium">{otpError}</p>}
        </div>
      )}
    </div>
  );
}
