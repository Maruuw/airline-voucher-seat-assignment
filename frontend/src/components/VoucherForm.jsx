import React, { useState } from 'react';
import { User, Shield, Plane, Calendar, Send } from 'lucide-react';

export default function VoucherForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    name: '',
    id: '',
    flightNumber: '',
    date: '',
    aircraft: 'Airbus 320'
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear error for that field when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Crew Name is required';
    if (!formData.id.trim()) newErrors.id = 'Crew ID is required';
    if (!formData.flightNumber.trim()) newErrors.flightNumber = 'Flight Number is required';
    if (!formData.date) newErrors.date = 'Flight Date is required';
    if (!formData.aircraft) newErrors.aircraft = 'Aircraft Type is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white border border-slate-100 px-6 py-8 rounded-[32px] shadow-[0_15px_40px_rgba(0,0,0,0.03)] relative overflow-hidden transition-all duration-300 hover:shadow-[0_20px_20px_rgba(0,0,0,0.06)]">
      <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-blue-600 to-indigo-500" />

      <h2 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2.5">
        <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
          <Plane className="w-5 h-5 rotate-45" />
        </div>
        Voucher Details
      </h2>

      {/* Crew Name */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">Crew Name</label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <User className="w-4 h-4" />
          </span>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Sarah Jenkins"
            disabled={loading}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-600 transition duration-200 text-sm"
          />
        </div>
        {errors.name && <p className="text-red-500 text-xs mt-1 font-medium">{errors.name}</p>}
      </div>

      {/* Crew ID */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">Crew ID</label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Shield className="w-4 h-4" />
          </span>
          <input
            type="text"
            name="id"
            value={formData.id}
            onChange={handleChange}
            placeholder="98123"
            disabled={loading}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-600 transition duration-200 text-sm"
          />
        </div>
        {errors.id && <p className="text-red-500 text-xs mt-1 font-medium">{errors.id}</p>}
      </div>

      {/* Flight Number & Date */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Flight Number */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">Flight Number</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Plane className="w-4 h-4" />
            </span>
            <input
              type="text"
              name="flightNumber"
              value={formData.flightNumber}
              onChange={handleChange}
              placeholder="GA102"
              disabled={loading}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-600 transition duration-200 uppercase text-sm font-semibold"
            />
          </div>
          {errors.flightNumber && <p className="text-red-500 text-xs mt-1 font-medium">{errors.flightNumber}</p>}
        </div>

        {/* Flight Date */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">Flight Date</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Calendar className="w-4 h-4" />
            </span>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              disabled={loading}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-600 transition duration-200 text-sm"
            />
          </div>
          {errors.date && <p className="text-red-500 text-xs mt-1 font-medium">{errors.date}</p>}
        </div>
      </div>

      {/* Aircraft Type */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">Aircraft Type</label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Plane className="w-4 h-4" />
          </span>
          <select
            name="aircraft"
            value={formData.aircraft}
            onChange={handleChange}
            disabled={loading}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-600 transition duration-200 appearance-none text-sm font-medium"
          >
            <option value="ATR">ATR (Rows 1-18, A/C/D/F)</option>
            <option value="Airbus 320">Airbus 320 (Rows 1-32, A-F)</option>
            <option value="Boeing 737 Max">Boeing 737 Max (Rows 1-32, A-F)</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </div>
        </div>
        {errors.aircraft && <p className="text-red-500 text-xs mt-1 font-medium">{errors.aircraft}</p>}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full mt-2 py-3 bg-[#0066ff] hover:bg-[#0052cc] text-white font-bold rounded-xl transition duration-200 shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group text-sm"
      >
        {loading ? (
          <>
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating Allocations...
          </>
        ) : (
          <>
            <Send className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            Generate Vouchers
          </>
        )}
      </button>
    </form>
  );
}
