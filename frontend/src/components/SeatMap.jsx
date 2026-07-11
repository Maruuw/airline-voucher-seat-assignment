import React, { useEffect, useRef } from 'react';

export default function SeatMap({ aircraftType, assignedSeats }) {
  const cabinRef = useRef(null);
  const seatRefs = useRef({});

  const isATR = aircraftType === 'ATR';
  const totalRows = isATR ? 18 : 32;
  const leftSide = isATR ? ['A', 'C'] : ['A', 'B', 'C'];
  const rightSide = isATR ? ['D', 'F'] : ['D', 'E', 'F'];

  // Scroll to first assigned seat
  useEffect(() => {
    if (assignedSeats && assignedSeats.length > 0) {
      const sortedSeats = [...assignedSeats].sort((a, b) => parseInt(a) - parseInt(b));
      const firstSeat = sortedSeats[0];
      const targetElement = seatRefs.current[firstSeat];
      if (targetElement) {
        setTimeout(() => {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
        }, 300);
      }
    }
  }, [assignedSeats]);

  const getSeatState = (row, letter) => {
    const seatId = `${row}${letter}`;
    if (assignedSeats.includes(seatId)) return 'selected';
    const charVal = letter.charCodeAt(0);
    const sum = (row * 13) + (charVal * 7);
    const mod = sum % 5;
    if (mod === 0 || mod === 2) return 'booked';
    return 'available';
  };

  const renderSeat = (row, letter) => {
    const seatId = `${row}${letter}`;
    const state = getSeatState(row, letter);

    let seatClasses = '';
    if (state === 'selected') {
      seatClasses = 'bg-[#0066ff] text-white border-transparent font-bold shadow-[0_4px_12px_rgba(0,102,255,0.35)] scale-110 ring-2 ring-blue-400/30';
    } else if (state === 'booked') {
      seatClasses = 'bg-[#cfd8dc] text-slate-500 border-transparent';
    } else {
      seatClasses = 'bg-white border-2 border-[#ff9800] text-slate-800 font-semibold';
    }

    return (
      <div
        key={seatId}
        ref={(el) => (seatRefs.current[seatId] = el)}
        className={`w-[30px] h-[30px] md:w-[36px] md:h-[36px] rounded-[10px] flex items-center justify-center text-[9px] md:text-[11px] transition-all duration-300 border ${seatClasses}`}
        title={`${seatId} (${state.toUpperCase()})`}
      >
        <span className="font-semibold leading-none">{seatId}</span>
      </div>
    );
  };

  const renderCabin = () => {
    const rowList = [];
    for (let r = 1; r <= totalRows; r++) {
      rowList.push(
        <div key={`cabin-row-${r}`} className="flex items-center justify-center gap-[6px] md:gap-2 my-[5px]">
          <div className="flex gap-[5px] md:gap-[7px]">
            {leftSide.map((letter) => renderSeat(r, letter))}
          </div>
          <div className="w-7 text-center text-[10px] font-bold text-slate-400/70 select-none">
            {r}
          </div>
          <div className="flex gap-[5px] md:gap-[7px]">
            {rightSide.map((letter) => renderSeat(r, letter))}
          </div>
        </div>
      );
    }
    return rowList;
  };

  return (
    <div className="flex flex-col items-center w-full">
      {/* Legend */}
      <div className="flex gap-5 mb-4 text-[11px] justify-center bg-white py-2.5 px-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-white border-2 border-[#ff9800] rounded-md" />
          <span className="text-slate-600 font-medium">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[#cfd8dc] rounded-md" />
          <span className="text-slate-600 font-medium">Booked</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[#0066ff] rounded-md shadow-[0_2px_6px_rgba(0,102,255,0.2)]" />
          <span className="text-slate-600 font-medium">Selected</span>
        </div>
      </div>

      {/* ===== AIRPLANE FUSELAGE SHAPE ===== */}
      <div
        className="relative flex flex-col items-center w-full max-w-[400px]"
        style={{ filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.08))' }}
      >
        {/* Cockpit Nose */}
        <svg
          viewBox="0 0 400 200"
          className="w-full block relative z-10"
          preserveAspectRatio="xMidYMax meet"
        >
          {/* Dome background */}
          <path
            d="M0,200 C0,50 100,0 200,0 C300,0 400,50 400,200 Z"
            fill="#ffffff"
            stroke="#dbe2eb"
            strokeWidth="1.5"
          />
          {/* Cover bottom seam */}
          <rect x="0" y="198" width="400" height="3" fill="#ffffff" />

          {/* Crescent window band — thicker to match reference */}
          <path
            d="
              M42,155
              C55,90 108,38 200,18
              C292,38 345,90 358,155
              L335,155
              C325,108 282,72 200,58
              C118,72 75,108 65,155
              Z
            "
            fill="#e2e8f0"
          />

          {/* White radial dividers — 3 lines creating 4 window panes */}
          <path d="M150,30 L143,155 L153,155 L158,30 Z" fill="#ffffff" />
          <path d="M197,18 L197,155 L203,155 L203,18 Z" fill="#ffffff" />
          <path d="M242,30 L247,155 L257,155 L250,30 Z" fill="#ffffff" />
        </svg>

        {/* Fuselage body */}
        <div
          className="relative w-full bg-white -mt-[2px] z-0"
          style={{
            borderLeft: '1.5px solid #dbe2eb',
            borderRight: '1.5px solid #dbe2eb',
          }}
        >
          <div
            ref={cabinRef}
            className="w-full overflow-y-auto max-h-[calc(100vh-320px)] px-3 md:px-5 pt-2 pb-3"
          >
            {renderCabin()}
          </div>
        </div>

        {/* Fuselage tail */}
        <svg
          viewBox="0 0 400 50"
          className="w-full block relative -mt-[1px]"
          preserveAspectRatio="xMidYMin meet"
        >
          {/* Cover top seam */}
          <rect x="0" y="0" width="400" height="2" fill="#ffffff" />
          <path
            d="M0,0 L0,15 Q0,50 50,50 L350,50 Q400,50 400,15 L400,0 Z"
            fill="#ffffff"
            stroke="#dbe2eb"
            strokeWidth="1.5"
          />
          {/* Cover top stroke overlap */}
          <rect x="1" y="0" width="398" height="2" fill="#ffffff" />
        </svg>
      </div>
    </div>
  );
}
