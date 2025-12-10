// src/components/Doubts.jsx
import React from "react";

const Doubts = ({ list = [] }) => (
  <div className="space-y-3">
    <div>
      <h2 className="text-sm font-semibold text-slate-900">Doubts & Q/A</h2>
      <p className="text-xs text-slate-500">
        Answer learner questions and close threads.
      </p>
    </div>

    <div className="bg-white rounded-2xl p-4 shadow-lg shadow-slate-200">
      <div className="flex flex-col gap-3">
        {list.map((d) => (
          <div
            key={d.id}
            className="bg-slate-50 rounded-xl px-3 py-3 border border-slate-100"
          >
            <div className="text-sm font-semibold text-slate-900">
              {d.q}
            </div>
            <div className="mt-1 text-[11px] text-slate-500">
              {d.course} · {d.time} ·{" "}
              <span
                className={
                  d.status === "Pending"
                    ? "text-emerald-600 font-medium"
                    : "text-slate-600"
                }
              >
                {d.status}
              </span>
            </div>
            <div className="mt-2">
              <button className="px-3 py-1 rounded-lg border border-slate-200 text-[11px] hover:bg-slate-50">
                Reply
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Doubts;
