import { EMAIL_REGEX, PHONE_REGEX } from '../constants/registration';
import OtpVerificationCard from './OtpVerificationCard';

/** Section 2: Contact & OTP Verification. */
export default function ContactSection({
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
          formatVerifiedToastMessage={(val) => `Mobile number +91 ${val} has been verified.`}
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
          formatVerifiedToastMessage={(val) => `Email ${val} has been verified.`}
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
