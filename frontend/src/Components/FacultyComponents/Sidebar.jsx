// src/components/Sidebar.jsx
import React from "react";

const Sidebar = ({ items = [], active, onChange, onLogout }) => {
  return (
    <aside className="hidden md:flex md:flex-col w-60 bg-slate-950 text-slate-100 px-4 py-5 shadow-xl">
      {/* Logo */}
      <div className="flex items-center gap-2 font-semibold mb-6">
        <div className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center text-xs shadow-lg shadow-pink-500/50">
          &lt;/&gt;
        </div>
        <span className="text-base">SkillGenie</span>
      </div>

      <div className="text-[11px] tracking-[0.16em] uppercase text-slate-500 mb-2 px-1">
        Main
      </div>

      {/* Menu */}
      <nav className="flex flex-col gap-1">
        {items.map((it) => {
          const isActive = active === it.key;
          return (
            <button
              key={it.key}
              onClick={() => onChange(it.key)}
              className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition
                ${isActive ? "bg-pink-500/20 text-slate-50" : "text-slate-200 hover:bg-slate-700/40 hover:-translate-y-[1px]"}`}
            >
              <span className="text-[13px] text-left">{it.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="mt-auto pt-3 border-t border-slate-800 text-[11px] text-slate-400 space-y-2">
        <div className="font-medium flex items-center gap-1">
          Reminder <span>🔔</span>
        </div>
        <p>Check unresolved doubts before starting live sessions.</p>
        <button
          onClick={onLogout}
          className="mt-2 text-slate-200 text-xs underline underline-offset-2 hover:text-pink-300 transition"
        >
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
