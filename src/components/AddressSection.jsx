/** Section 3: Residential Address Details. */
export default function AddressSection({ formData, errors, onFieldChange }) {
  return (
    <div>
      <div className="flex items-center space-x-2.5 pb-3 border-b border-slate-200 mb-6">
        <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-sm">
          3
        </div>
        <h3 className="font-display font-bold text-lg text-navy-900">Residential Address Details</h3>
      </div>

      <div className="space-y-4">
        {/* Street Address */}
        <div>
          <label htmlFor="streetAddress" className="block text-sm font-semibold text-slate-700 mb-1.5">
            Street Address / House No. / Locality <span className="text-rose-500">*</span>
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
            {errors.city && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.city}</p>}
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
            {errors.state && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.state}</p>}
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
              onChange={(e) => onFieldChange('pincode', e.target.value.replace(/\D/g, ''))}
              placeholder="e.g., 201310"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
            />
            {errors.pincode && (
              <p className="text-xs text-rose-600 mt-1 font-medium">{errors.pincode}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
