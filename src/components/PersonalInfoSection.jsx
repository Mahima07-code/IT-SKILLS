import { COURSE_OPTIONS } from '../constants/registration';
import PhotoUpload from './PhotoUpload';

/** Section 1: Candidate Personal Information & Photograph. */
export default function PersonalInfoSection({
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
            <label htmlFor="studentName" className="block text-sm font-semibold text-slate-700 mb-1.5">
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
            <label htmlFor="fatherName" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Father&apos;s / Guardian&apos;s Name <span className="text-rose-500">*</span>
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
            <label htmlFor="courseSelect" className="block text-sm font-semibold text-slate-700 mb-1.5">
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
