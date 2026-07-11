import React from 'react';
import { Ticket, PlaneTakeoff, Award } from 'lucide-react';

export default function BoardingPass({ crewName, crewId, flightNumber, date, aircraftType, seats }) {
  if (!seats || seats.length === 0) return null;

  const formatDate = (dateStr) => {
    try {
      const options = { year: 'numeric', month: 'short', day: 'numeric' };
      return new Date(dateStr).toLocaleDateString('en-US', options);
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center gap-2 mb-2">
        <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
          <Award className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">Assigned Voucher Boarding Passes</h3>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {seats.map((seat, index) => (
          <div 
            key={seat}
            className="flex flex-col bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.02)] relative transition-all duration-300 hover:shadow-[0_20px_45px_rgba(0,0,0,0.06)] hover:-translate-y-1 group"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            {/* Top Header */}
            <div className="bg-slate-50 px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#0066ff] flex items-center gap-1.5">
                <Ticket className="w-3.5 h-3.5 rotate-45" />
                Astronacci Promotional
              </span>
              <span className="text-[10px] text-slate-400 font-mono font-bold">
                PASS {index + 1} OF 3
              </span>
            </div>

            {/* Ticket Body */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              {/* Route segment */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Origin</p>
                  <p className="text-xl font-bold text-slate-950">JKT</p>
                  <p className="text-[10px] text-slate-500">Jakarta</p>
                </div>
                
                <div className="flex flex-col items-center flex-1 px-4">
                  <span className="text-[10px] font-mono font-bold text-slate-400 mb-1">{aircraftType}</span>
                  <div className="w-full flex items-center justify-center relative">
                    <div className="w-full h-[1px] border-t border-dashed border-slate-200 absolute" />
                    <PlaneTakeoff className="w-5 h-5 text-blue-600 bg-white z-10 px-1" />
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Destination</p>
                  <p className="text-xl font-bold text-slate-950">PROMO</p>
                  <p className="text-[10px] text-slate-500">Voucher Winner</p>
                </div>
              </div>

              {/* Grid details */}
              <div className="grid grid-cols-2 gap-y-3 gap-x-4 border-t border-slate-100 pt-4 text-xs">
                <div>
                  <p className="text-[9px] text-slate-400 font-bold uppercase">Passenger</p>
                  <p className="font-bold text-slate-800">Winner #{index + 1}</p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-bold uppercase">Flight Number</p>
                  <p className="font-mono font-extrabold text-blue-600 uppercase">{flightNumber}</p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-bold uppercase">Date</p>
                  <p className="font-bold text-slate-800">{formatDate(date)}</p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-bold uppercase">Issued By</p>
                  <p className="font-bold text-slate-700 truncate" title={`${crewName} (ID: ${crewId})`}>
                    {crewName} ({crewId})
                  </p>
                </div>
              </div>

              {/* Highlighting seat card */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between mt-2">
                <div>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">ASSIGNED SEAT</p>
                  <p className="text-2xl font-black text-slate-950 tracking-tight">{seat}</p>
                </div>
                <div className="bg-blue-50 border border-blue-100 text-blue-600 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                  Boarding Zone 1
                </div>
              </div>
            </div>

            {/* Barcode section */}
            <div className="bg-slate-50 border-t border-dashed border-slate-200/80 p-5 flex flex-col items-center justify-center space-y-2 relative">
              <div className="w-4 h-4 bg-slate-200/40 border-r border-slate-100 rounded-full absolute -top-2 -left-2 z-10" />
              <div className="w-4 h-4 bg-slate-200/40 border-l border-slate-100 rounded-full absolute -top-2 -right-2 z-10" />

              {/* Pseudo Barcode */}
              <div className="w-full h-8 flex items-center justify-center gap-[2.5px] opacity-80 group-hover:opacity-100 transition-opacity">
                {[1, 3, 1, 2, 4, 1, 2, 3, 1, 4, 2, 1, 3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 4, 1].map((weight, i) => (
                  <div 
                    key={i} 
                    className="bg-slate-800 h-full rounded-sm"
                    style={{ width: `${weight}px` }} 
                  />
                ))}
              </div>
              <span className="text-[9px] font-mono text-slate-400 font-bold tracking-widest">
                *ASTRONACCI-{flightNumber}-{seat}*
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
