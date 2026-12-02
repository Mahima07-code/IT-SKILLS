import { useRef, useState } from 'react';
import { ALLOWED_PHOTO_TYPES, MAX_PHOTO_SIZE_BYTES } from '../constants/registration';

/** Passport photo uploader with drag-and-drop and live preview. */
export default function PhotoUpload({ photoDataUrl, error, onChange, onNotify }) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const processFile = (file) => {
    if (!file) return;

    if (!ALLOWED_PHOTO_TYPES.includes(file.type)) {
      onNotify('Invalid File Type', 'Please select a JPG, PNG, or WEBP image.', 'error');
      return;
    }

    if (file.size > MAX_PHOTO_SIZE_BYTES) {
      onNotify('File Too Large', 'Passport photo must be smaller than 2MB.', 'error');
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
