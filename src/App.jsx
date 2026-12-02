import { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import ToastBanner from './components/ToastBanner';
import PersonalInfoSection from './components/PersonalInfoSection';
import ContactSection from './components/ContactSection';
import AddressSection from './components/AddressSection';
import ConfirmationModal from './components/ConfirmationModal';
import {
  EMAIL_REGEX,
  INITIAL_FORM_STATE,
  PHONE_REGEX,
  PINCODE_REGEX,
} from './constants/registration';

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

export default function App() {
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
    showToast('Form Cleared', 'All registration fields have been reset.', 'info');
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
        declarationAccepted: 'Please accept the student declaration before submitting.',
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
              <div className="text-amber-300 mt-0.5">Form ID: #ITSkills-2026</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-10 space-y-8">
            <PersonalInfoSection
              formData={formData}
              errors={errors}
              onFieldChange={handleFieldChange}
              onPhotoChange={(dataUrl) => handleFieldChange('photoDataUrl', dataUrl)}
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
                    onChange={(e) => handleFieldChange('declarationAccepted', e.target.checked)}
                    className="mt-1 w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-600"
                  />
                  <span className="text-xs text-slate-600 leading-relaxed">
                    I hereby declare that the information provided above is accurate and belongs to
                    the enrolling student.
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
                  className={`px-7 py-3 rounded-xl bg-gradient-to-r from-navy-900 to-indigo-800 text-white text-sm font-semibold shadow-lg shadow-indigo-900/20 flex items-center space-x-2 transition transform ${formData.declarationAccepted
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
