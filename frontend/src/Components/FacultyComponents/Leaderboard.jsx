// src/components/Leaderboard.jsx
import React from "react";

const Leaderboard = ({ list = [] }) => (
  <div className="space-y-3">
    <div>
      <h2 className="text-sm font-semibold text-slate-900">Leaderboard</h2>
      <p className="text-xs text-slate-500">
        Top learners across your programs.
      </p>
    </div>

    <div className="bg-white rounded-2xl p-4 shadow-lg shadow-slate-200">
      <ol className="pl-5 space-y-2">
        {list.map((l, idx) => (
          <li
            key={idx}
            className="flex items-center justify-between gap-4 text-xs bg-slate-50 px-3 py-2 rounded-xl border border-slate-100"
          >
            <div>
              <div className="font-semibold text-slate-900">{l.name}</div>
              <div className="text-[11px] text-slate-500">{l.course}</div>
            </div>
            <div className="font-semibold text-slate-900">
              {l.points}
            </div>
          </li>
        ))}
      </ol>
    </div>
  </div>
);

export default Leaderboard;
