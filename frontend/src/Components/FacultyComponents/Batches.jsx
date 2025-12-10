// src/components/Batches.jsx
import React from "react";

const Batches = ({ list = [], studentsByCourse = [] }) => (
  <div className="space-y-3">
    <div>
      <h2 className="text-sm font-semibold text-slate-900">Batches</h2>
      <p className="text-xs text-slate-500">
        Overview of your batches and active learners.
      </p>
    </div>

    <div className="bg-white rounded-2xl p-4 shadow-lg shadow-slate-200 space-y-4">
      <div className="flex flex-col gap-3">
        {list.map((b) => (
          <div
            key={b.id}
            className="flex items-center justify-between gap-4 bg-slate-50 rounded-xl px-3 py-3 border border-slate-100"
          >
            <div>
              <div className="text-sm font-semibold text-slate-900">
                {b.name}
              </div>
              <div className="text-[11px] text-slate-500">{b.course}</div>
            </div>
            <div className="text-right text-xs">
              <div className="text-slate-700">{b.learners} learners</div>
              <div className="text-slate-500">{b.active} active</div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h4 className="text-xs font-semibold text-slate-800 mb-2">
          Students by course
        </h4>
        <div className="flex flex-col gap-2">
          {studentsByCourse.map((g) => (
            <div
              key={g.course}
              className="bg-slate-50 rounded-xl px-3 py-2 border border-slate-100"
            >
              <div className="text-xs font-semibold text-slate-900">
                {g.course} · {g.batch}
              </div>
              <div className="text-[11px] text-slate-500">
                {g.learners.length} learners
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Batches;
