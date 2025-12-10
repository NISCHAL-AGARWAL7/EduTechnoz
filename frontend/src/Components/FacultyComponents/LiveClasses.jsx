// src/components/LiveClasses.jsx
import React from "react";

const LiveClasses = ({ sessions = [] }) => (
  <div className="space-y-3">
    <div>
      <h2 className="text-sm font-semibold text-slate-900">Live classes</h2>
      <p className="text-xs text-slate-500">
        Manage and start your live sessions.
      </p>
    </div>

    <div className="bg-white rounded-2xl p-4 shadow-lg shadow-slate-200">
      <div className="flex flex-col gap-3">
        {sessions.map((s) => (
          <div
            key={s.id}
            className="flex items-center justify-between gap-4 bg-slate-50 rounded-xl px-3 py-3 border border-slate-100"
          >
            <div>
              <div className="text-sm font-semibold text-slate-900">
                {s.title}
              </div>
              <div className="text-[11px] text-slate-500">
                {s.time} · {s.batch}
              </div>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 rounded-lg bg-pink-500 text-white text-[11px] hover:bg-pink-600 transition">
                Start
              </button>
              <button className="px-3 py-1 rounded-lg border border-slate-200 text-[11px] hover:bg-slate-50">
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default LiveClasses;
