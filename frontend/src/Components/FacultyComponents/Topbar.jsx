// src/components/Topbar.jsx
import React from "react";

const Topbar = ({ mentorName = "Mentor", liveCount = 0 }) => {
  const firstName = mentorName.split(" ")[0];

  return (
    <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-5 sticky top-0 z-10">
      <div className="flex flex-col">
        <span className="text-xs text-slate-500">Mentor dashboard</span>
        <span className="text-sm font-semibold text-slate-900">
          Hi, {firstName} 👋
        </span>
      </div>

      <div className="flex items-center gap-4 text-xs text-slate-600">
        <span>
          Live classes today:{" "}
          <strong className="text-slate-900 font-semibold">{liveCount}</strong>
        </span>

        <div className="w-9 h-9 rounded-full bg-rose-50 flex items-center justify-center font-semibold text-rose-700 text-sm shadow-md shadow-rose-300 hover:shadow-lg hover:-translate-y-[1px] transition">
          {mentorName.trim().charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
