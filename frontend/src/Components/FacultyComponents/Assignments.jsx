// src/components/Assignments.jsx
import React from "react";

const Assignments = ({ list = [] }) => (
  <div className="space-y-3">
    <div>
      <h2 className="text-sm font-semibold text-slate-900">Assignments</h2>
      <p className="text-xs text-slate-500">
        Review and grade submissions.
      </p>
    </div>

    <div className="bg-white rounded-2xl p-4 shadow-lg shadow-slate-200">
      <div className="flex flex-col gap-3">
        {list.map((a) => (
          <div
            key={a.id}
            className="flex items-center justify-between gap-4 bg-slate-50 rounded-xl px-3 py-3 border border-slate-100"
          >
            <div>
              <div className="text-sm font-semibold text-slate-900">
                {a.title}
              </div>
              <div className="text-[11px] text-slate-500">
                {a.course} · Due {a.dueDate}
              </div>
            </div>
            <div className="text-right text-xs">
              <div className="mb-1 text-slate-600">
                {a.submissions} submissions
              </div>
              <div
                className={
                  a.status === "Reviewing"
                    ? "text-amber-500 font-medium"
                    : "text-emerald-600 font-medium"
                }
              >
                {a.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Assignments;
