// src/components/DashboardOverview.jsx
import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const DashboardOverview = ({
  studyHoursData,
  dsaTopicsData,
  courses,
  sessions,
  onContinue,
}) => {
  const coursesInProgress = courses.filter((c) => c.status === "In progress").length;
  const coursesCompleted = courses.filter((c) => c.status === "Completed").length;

  return (
    <>
      {/* ⭐ Row 1: Stats + Study Hours + Continue Learning */}
      <div className="grid gap-5 lg:grid-cols-2 mb-5">
        
        {/* LEFT CARD */}
        <div className="bg-white rounded-2xl p-4 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-1 transition">
          
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Your learning snapshot</h2>
              <p className="text-xs text-slate-500">Keep your streak alive and finish your ongoing courses.</p>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2 mt-1 mb-2">
            {/* Courses */}
            <div className="bg-slate-50 rounded-xl p-3 hover:bg-indigo-50 transition">
              <div className="text-[11px] text-slate-500 mb-1">Courses enrolled</div>
              <div className="text-lg font-semibold">{courses.length}</div>
              <div className="text-[11px] text-emerald-600">{coursesInProgress} in progress · {coursesCompleted} completed</div>
            </div>

            {/* Hours */}
            <div className="bg-slate-50 rounded-xl p-3 hover:bg-indigo-50 transition">
              <div className="text-[11px] text-slate-500 mb-1">Hours learned</div>
              <div className="text-lg font-semibold">24.5</div>
              <div className="text-[11px] text-emerald-600">+3.0 hrs this week</div>
            </div>

            {/* Certificates */}
            <div className="bg-slate-50 rounded-xl p-3 hover:bg-indigo-50 transition">
              <div className="text-[11px] text-slate-500 mb-1">Certificates</div>
              <div className="text-lg font-semibold">3</div>
              <div className="text-[11px] text-emerald-600">Add to LinkedIn</div>
            </div>
          </div>

          {/* Study hours chart header */}
          <div className="flex items-center justify-between mt-3 mb-1">
            <span className="text-[11px] font-semibold text-slate-500">Study hours (last 7 days)</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-indigo-50 text-indigo-700">Consistency</span>
          </div>

          {/* Study hours chart */}
          <div className="bg-slate-50 rounded-xl h-40 p-2 hover:shadow-md transition">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={studyHoursData} margin={{ top: 5, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="#9ca3af" />
                <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
                <Tooltip formatter={(v) => [`${v} hrs`, "Study time"]} />
                <Line type="monotone" dataKey="hours" stroke="#d96a87" strokeWidth={2.2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Continue learning */}
          <div className="flex items-center justify-between mt-4 mb-2">
            <h3 className="text-sm font-semibold">Continue learning</h3>
            <button className="text-[11px] text-blue-600 hover:underline">View all</button>
          </div>

          {/* Continue learning list */}
          <div className="flex flex-col gap-2">
            {courses.slice(0, 3).map((c) => (
              <button
                key={c.id}
                onClick={() => onContinue(c.id)}
                className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-left hover:bg-pink-50 hover:shadow-md hover:-translate-y-0.5 transition"
              >
                <div>
                  <div className="text-xs font-semibold">{c.title}</div>
                  <div className="text-[11px] text-slate-500">Track: {c.track} • Mentor: {c.mentor}</div>
                </div>

                <div className="flex flex-col items-end">
                  <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-pink-400 rounded-full" style={{ width: `${c.progressPercent}%` }}></div>
                  </div>
                  <span className="text-[11px] text-slate-600">{c.progressPercent}% done</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="bg-white rounded-2xl p-4 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-1 transition">
          <h2 className="text-sm font-semibold text-slate-900 mb-1">Daily streak</h2>
          <p className="text-xs text-slate-500">You're doing great, keep going 🔥</p>

          <div className="mt-2">
            <div className="text-3xl font-extrabold text-pink-500">5</div>
            <div className="text-xs text-slate-500">days in a row</div>
            <span className="inline-block mt-2 px-3 py-0.5 bg-emerald-50 text-[11px] rounded-full text-emerald-700">
              Goal: 7 days this week
            </span>
          </div>

          {/* DSA progress chart header */}
          <div className="flex items-center justify-between mt-4 mb-1">
            <span className="text-[11px] font-semibold text-slate-500">DSA topics progress</span>
            <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-full text-[10px]">Problems solved</span>
          </div>

          {/* DSA Chart */}
          <div className="bg-slate-50 rounded-xl h-40 p-2 hover:shadow-md transition">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dsaTopicsData} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="topic" tick={{ fontSize: 11 }} stroke="#9ca3af" />
                <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="solved" fill="#f97373" radius={[6, 6, 0, 0]} name="Problems" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Sessions */}
          <div className="mt-4 mb-2">
            <h3 className="text-sm font-semibold">Upcoming sessions</h3>
            <p className="text-xs text-slate-500">Live & mentor-led events</p>
          </div>

          <div className="space-y-2">
            {sessions.slice(0, 3).map((s) => (
              <div key={s.id} className="flex gap-2 rounded-xl px-2 py-2 hover:bg-slate-50 hover:-translate-y-0.5 transition">
                <div className="h-2 w-2 bg-pink-500 rounded-full mt-1"></div>
                <div>
                  <div className="text-xs font-semibold text-slate-900">{s.title}</div>
                  <div className="text-[11px] text-slate-500">
                    {s.dateLabel} · {s.timeLabel} · Mentor: {s.mentorName}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* ⭐ Row 2 — courses snapshot + career goals */}
      <div className="grid gap-5 lg:grid-cols-2">

        {/* LEFT: Courses grid */}
        <div className="bg-white p-4 rounded-2xl shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-1 transition">
          <h2 className="text-sm font-semibold mb-1">Your enrolled courses</h2>
          <p className="text-xs text-slate-500 mb-3">A quick view of what you’re learning right now.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {courses.map((c) => (
              <div
                key={c.id}
                className="rounded-xl bg-slate-50 px-3 py-3 hover:bg-pink-50 hover:shadow-md hover:-translate-y-0.5 transition"
              >
                <div className="text-xs font-semibold">{c.title}</div>
                <div className="text-[11px] text-slate-500 mb-1">{c.level} • {c.status}</div>

                <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mb-1">
                  <div className="h-full bg-pink-400 rounded-full" style={{ width: `${c.progressPercent}%` }} />
                </div>

                <div className="text-[11px] text-slate-600">{c.progressPercent}% complete • {c.track}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Career goals */}
        <div className="bg-white p-4 rounded-2xl shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-1 transition">
          <h2 className="text-sm font-semibold mb-1">Career & placement goals</h2>
          <p className="text-xs text-slate-500 mb-3">Stay focused on the next step in your journey.</p>

          <div className="space-y-3">

            <div className="flex gap-3 hover:bg-slate-50 transition rounded-xl px-2 py-2">
              <div className="h-2 w-2 bg-pink-500 rounded-full mt-1"></div>
              <div>
                <div className="text-xs font-semibold">Complete MERN projects</div>
                <div className="text-[11px] text-slate-500">2 / 4 projects completed</div>
              </div>
            </div>

            <div className="flex gap-3 hover:bg-slate-50 transition rounded-xl px-2 py-2">
              <div className="h-2 w-2 bg-pink-500 rounded-full mt-1"></div>
              <div>
                <div className="text-xs font-semibold">DSA at Easy–Medium level</div>
                <div className="text-[11px] text-slate-500">70 / 150 problems solved</div>
              </div>
            </div>

            <div className="flex gap-3 hover:bg-slate-50 transition rounded-xl px-2 py-2">
              <div className="h-2 w-2 bg-pink-500 rounded-full mt-1"></div>
              <div>
                <div className="text-xs font-semibold">Apply to 3 companies</div>
                <div className="text-[11px] text-slate-500">1 / 3 applications submitted</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  );
};

export default DashboardOverview;
