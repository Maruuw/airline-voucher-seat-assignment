import React, { useState } from 'react';
import VoucherForm from './components/VoucherForm';
import SeatMap from './components/SeatMap';
import BoardingPass from './components/BoardingPass';
import { Plane, AlertCircle, CheckCircle2, Ticket } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000/api';

export default function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const [voucherData, setVoucherData] = useState(null);
  const [assignedSeats, setAssignedSeats] = useState([]);
  const [previewAircraft, setPreviewAircraft] = useState('Airbus 320');

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    setPreviewAircraft(formData.aircraft);

    try {
      // 1. Check duplicate flight on date
      const checkResponse = await fetch(`${API_BASE_URL}/check`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          flightNumber: formData.flightNumber,
          date: formData.date
        })
      });

      if (!checkResponse.ok) {
        const errorData = await checkResponse.json();
        throw new Error(errorData.message || 'Error occurred during check.');
      }

      const checkData = await checkResponse.json();

      // 2. If vouchers already exist
      if (checkData.exists) {
        throw new Error(`Vouchers have already been generated for flight ${formData.flightNumber.toUpperCase()} on date ${formData.date}.`);
      }

      // 3. Generate and save
      const generateResponse = await fetch(`${API_BASE_URL}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          id: formData.id,
          flightNumber: formData.flightNumber,
          date: formData.date,
          aircraft: formData.aircraft
        })
      });

      if (!generateResponse.ok) {
        const errorData = await generateResponse.json();
        throw new Error(errorData.message || 'Error occurred during voucher generation.');
      }

      const generateData = await generateResponse.json();

      if (generateData.success) {
        setAssignedSeats(generateData.seats);
        setVoucherData(formData);
        setSuccess(true);
      } else {
        throw new Error('Voucher generation failed. Please try again.');
      }

    } catch (err) {
      setError(err.message);
      setAssignedSeats([]);
      setVoucherData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Clean Navbar */}
      <header className="bg-white shadow-[0_2px_15px_rgba(0,0,0,0.03)] border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-500/20">
              <Plane className="w-5 h-5 text-white rotate-45" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-slate-900">Astronacci Airlines</span>
              <span className="text-xs font-semibold text-blue-600 ml-1.5 px-2 py-0.5 rounded-md bg-blue-50">Voucher Manager</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest bg-slate-50 border border-slate-150 px-3 py-1.5 rounded-xl">
            <Ticket className="w-3.5 h-3.5 text-blue-600" />
            Seat Allocation
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

        {/* Notifications Banners */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3 text-red-800 animate-shake">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-sm text-red-950">Assignment Denied</h4>
              <p className="text-xs mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {success && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-start gap-3 text-emerald-800 animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-sm text-emerald-950">Seats Allocated Successfully</h4>
              <p className="text-xs mt-0.5">3 promotional seats have been successfully reserved and boarding vouchers generated below.</p>
            </div>
          </div>
        )}

        {/* Layout Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Column: Input Form Only */}
          <div className="w-full lg:col-span-5">
            <VoucherForm onSubmit={handleFormSubmit} loading={loading} />
          </div>

          {/* Right Column: Cabin Map */}
          <div className="w-full lg:col-span-7">
            <SeatMap
              aircraftType={voucherData ? voucherData.aircraft : previewAircraft}
              assignedSeats={assignedSeats}
            />
          </div>
        </div>

        {/* Boarding Passes (Printed under if success) */}
        {success && voucherData && (
          <BoardingPass
            crewName={voucherData.name}
            crewId={voucherData.id}
            flightNumber={voucherData.flightNumber}
            date={voucherData.date}
            aircraftType={voucherData.aircraft}
            seats={assignedSeats}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-6 text-center text-xs text-slate-400 font-semibold font-mono">
        <div className="max-w-7xl mx-auto px-4">
          &copy; 2026 Astronacci International. Full Stack Assessment.
        </div>
      </footer>
    </div>
  );
}
