/** Registration summary and admission slip confirmation modal. */
export default function ConfirmationModal({ submission, onClose, onCloseAndReset }) {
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
              <p className="text-emerald-100 text-xs">Student Admission Slip • IT Skills</p>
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
                <span className="font-semibold text-slate-800">{submission.fatherName}</span>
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
              <span className="text-slate-400 block mb-0.5">Verified Mobile Number</span>
              <div className="font-semibold text-slate-800 flex items-center justify-between">
                <span>+91 {submission.phone}</span>
                <span className="text-emerald-600 font-bold">
                  <i className="fa-solid fa-circle-check" /> Verified
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl border border-slate-200 bg-white">
              <span className="text-slate-400 block mb-0.5">Verified Email Address</span>
              <div className="font-semibold text-slate-800 flex items-center justify-between gap-1">
                <span className="truncate">{submission.email}</span>
                <span className="text-emerald-600 font-bold shrink-0">
                  <i className="fa-solid fa-circle-check" /> Verified
                </span>
              </div>
            </div>

            <div className="sm:col-span-2 p-3 rounded-xl border border-slate-200 bg-white">
              <span className="text-slate-400 block mb-0.5">Residential Address</span>
              <p className="font-medium text-slate-800 leading-relaxed">{submission.fullAddress}</p>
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
