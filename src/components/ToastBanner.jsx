const TOAST_ICONS = {
  success: 'fa-solid fa-circle-check text-emerald-400',
  error: 'fa-solid fa-circle-exclamation text-rose-400',
  info: 'fa-solid fa-circle-info text-amber-400',
};

/** Non-blocking toast notification banner. */
export default function ToastBanner({ toast, onDismiss }) {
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
