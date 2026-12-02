export const COURSE_OPTIONS = [
  { value: 'PYTHON FULLSTACK', label: 'PYTHON FULLSTACK' },
  { value: 'PYTHON FOR BEGINNERS', label: 'PYTHON FOR BEGINNERS' },
  { value: 'JAVA FULLSTACK', label: 'JAVA FULLSTACK' },
  { value: 'WEB DEVELOPMENT', label: 'WEB DEVELOPMENT' },
  { value: 'DBMS', label: 'DBMS' },
  { value: 'BEGINNERS COMPUTER', label: 'BASIC COMPUTER' },
];

export const MAX_PHOTO_SIZE_BYTES = 2 * 1024 * 1024;
export const ALLOWED_PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const INITIAL_FORM_STATE = {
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

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_REGEX = /^\d{10}$/;
export const OTP_REGEX = /^\d{4}$/;
export const PINCODE_REGEX = /^\d{6}$/;
