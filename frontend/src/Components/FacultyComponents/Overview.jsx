// src/components/Overview.jsx
import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Legend,
} from "recharts";

const Overview = ({
  learnersActivityData = [],
  batchHealthData = [],
  courses = [],
  liveSessions = [],
  doubts = [],
  tasks = [],
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // simple fade / slide in when component mounts
    setMounted(true);
  }, []);

  const totalLearners =
    courses.reduce(
      (s, c) =>
        s +
        (c.batch.includes("•")
          ? parseInt(c.batch.split("•")[1]) || 0
          : 0),
      0
    ) || 620;

  const avgRating = (
    courses.reduce((s, c) => s + (c.rating || 0), 0) /
    (courses.filter((c) => c.rating).length || 1)
  ).toFixed(1);

  const appearBase =
    "transition-all duration-500 ease-out";
  const appearHidden = "opacity-0 translate-y-3";
  const appearVisible = "opacity-100 translate-y-0";

  return (
    <div
      className={`${appearBase} ${
        mounted ? appearVisible : appearHidden
      } space-y-5`}
    >
      {/* TOP ROW: Teaching overview + Live sessions / doubts */}
      <div className="grid grid-cols-1 xl:grid-cols-[2fr,1.1fr] gap-5">
        {/* Teaching overview card (left) */}
        <section className="bg-white rounded-[26px] px-6 py-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)] border border-slate-100">
          {/* header */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Teaching overview
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                A quick snapshot of your courses and learners.
              </p>
            </div>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] bg-emerald-50 text-emerald-700 font-medium">
              This week
            </span>
          </div>

          {/* stats row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-slate-50 rounded-2xl px-4 py-3 hover:bg-slate-100 hover:-translate-y-[1px] transition">
              <div className="text-[11px] text-slate-500">
                Active courses
              </div>
              <div className="mt-1 text-2xl font-semibold text-slate-900">
                {courses.length}
              </div>
              <div className="mt-1 text-[11px] text-slate-500">
                1 new draft in review
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl px-4 py-3 hover:bg-slate-100 hover:-translate-y-[1px] transition">
              <div className="text-[11px] text-slate-500">
                Total learners
              </div>
              <div className="mt-1 text-2xl font-semibold text-slate-900">
                {totalLearners}
              </div>
              <div className="mt-1 text-[11px] text-slate-500">
                +35 new this week
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl px-4 py-3 hover:bg-slate-100 hover:-translate-y-[1px] transition">
              <div className="text-[11px] text-slate-500">
                Avg course rating
              </div>
              <div className="mt-1 text-2xl font-semibold text-slate-900">
                {avgRating}
              </div>
              <div className="mt-1 text-[11px] text-slate-500">
                from 1.2k+ reviews
              </div>
            </div>
          </div>

          {/* chart header */}
          <div className="mt-5 mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-700">
              Learner activity (last 7 days)
            </span>
            <span className="px-3 py-0.5 rounded-full bg-slate-100 text-sky-700 text-[11px]">
              Active learners
            </span>
          </div>

          {/* line chart card */}
          <div className="bg-slate-50 rounded-[26px] px-4 py-3 h-44">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={learnersActivityData}
                margin={{ top: 6, right: 8, left: -18, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="day"
                  stroke="#9ca3af"
                  tick={{ fontSize: 11 }}
                />
                <YAxis
                  stroke="#9ca3af"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{ fontSize: 11 }}
                  formatter={(value) => [`${value} active`, "Learners"]}
                />
                <Line
                  type="monotone"
                  dataKey="active"
                  stroke="#f97373" // pink line like your old UI
                  strokeWidth={2.6}
                  dot={{ r: 3, strokeWidth: 1, stroke: "#fff" }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* your courses */}
          <div className="mt-6 mb-2 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">
              Your courses
            </h3>
            <button className="text-xs text-sky-600 hover:text-sky-500">
              Manage all
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {courses.map((c) => (
              <div
                key={c.id}
                className="grid grid-cols-[1.8fr,1fr,0.7fr] gap-3 items-center text-xs bg-slate-50 rounded-2xl px-4 py-3 hover:bg-slate-100 hover:-translate-y-[2px] hover:shadow-md transition cursor-pointer"
              >
                <div>
                  <div className="font-semibold text-slate-900 text-[13px]">
                    {c.title}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {c.batch}
                  </div>
                </div>
                <div className="text-[11px] text-slate-500">
                  {c.status === "LIVE"
                    ? "Session today"
                    : c.status === "PUBLISHED"
                    ? "Content updated"
                    : "Outline ready"}
                </div>
                <div className="flex justify-end">
                  <span
                    className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-[11px] font-medium
                    ${
                      c.status === "LIVE"
                        ? "bg-rose-100 text-rose-700"
                        : c.status === "DRAFT"
                        ? "bg-slate-200 text-slate-700"
                        : "bg-emerald-100 text-emerald-700"
                    }`}
                  >
                    {c.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Right panel: live sessions + doubts */}
        <section className="bg-white rounded-[26px] px-6 py-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)] border border-slate-100 flex flex-col">
          {/* live header */}
          <div className="mb-3">
            <h2 className="text-sm font-semibold text-slate-900">
              Today’s live sessions
            </h2>
            <p className="text-xs text-slate-500">
              Join links and timings in one place.
            </p>
          </div>

          {/* live sessions list */}
          <div className="flex flex-col gap-3 mb-5">
            {liveSessions.map((s) => (
              <div
                key={s.id}
                className="flex gap-3 text-xs hover:bg-slate-50 px-2 py-1.5 rounded-xl transition"
              >
                <span className="mt-1 w-2 h-2 rounded-full bg-rose-500" />
                <div className="flex-1">
                  <div className="text-[13px] font-semibold text-slate-900">
                    {s.title}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {s.time} · {s.batch} · {s.registered} registered
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* doubts */}
          <div className="mt-auto">
            <h3 className="text-sm font-semibold text-slate-900">
              Latest doubts
            </h3>
            <p className="text-xs text-slate-500 mb-2">
              Answering them keeps learners on track.
            </p>

            <div className="flex flex-col gap-2">
              {doubts.map((d) => (
                <div
                  key={d.id}
                  className="bg-slate-50 rounded-2xl px-4 py-3 text-xs hover:bg-slate-100 hover:-translate-y-[1px] hover:shadow-sm transition cursor-pointer"
                >
                  <div className="text-[13px] text-slate-900">{d.q}</div>
                  <div className="mt-1 text-[11px] text-slate-500">
                    {d.course} · {d.time} ·{" "}
                    <span className="text-emerald-600 font-medium">
                      Pending reply
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* BOTTOM ROW: Batch health + Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Batch health */}
        <section className="bg-white rounded-[26px] px-6 py-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)] border border-slate-100">
          <div className="mb-2">
            <h2 className="text-sm font-semibold text-slate-900">
              Batch health
            </h2>
            <p className="text-xs text-slate-500">
              Attendance and completion snapshot.
            </p>
          </div>

          <div className="bg-slate-50 rounded-[26px] px-4 py-3 h-52 mb-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={batchHealthData}
                margin={{ top: 6, right: 8, left: -18, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="batch"
                  tick={{ fontSize: 11 }}
                  stroke="#9ca3af"
                />
                <YAxis
                  tick={{ fontSize: 11 }}
                  stroke="#9ca3af"
                  domain={[0, 100]}
                />
                <Tooltip contentStyle={{ fontSize: 11 }} />
                <Legend
                  wrapperStyle={{ fontSize: 11 }}
                  verticalAlign="bottom"
                  height={24}
                />
                <Bar
                  dataKey="progress"
                  name="Progress %"
                  radius={[8, 8, 0, 0]}
                  fill="#f97373"
                />
                <Bar
                  dataKey="attendance"
                  name="Attendance %"
                  radius={[8, 8, 0, 0]}
                  fill="#fb7185"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1 text-xs">
            <div className="flex justify-between border-b border-slate-100 py-1">
              <span className="text-slate-700">MERN Batch 7</span>
              <span className="text-slate-500">
                78% avg progress · 82% attendance
              </span>
            </div>
            <div className="flex justify-between border-b border-slate-100 py-1">
              <span className="text-slate-700">Data Analyst Batch 3</span>
              <span className="text-slate-500">
                64% avg progress · 75% attendance
              </span>
            </div>
            <div className="flex justify-between border-b border-slate-100 py-1">
              <span className="text-slate-700">
                Interview Booster (self-paced)
              </span>
              <span className="text-slate-500">310 active learners</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-700">
                System Design Basics (draft)
              </span>
              <span className="text-slate-500">
                Pre-launch interest: 42
              </span>
            </div>
          </div>
        </section>

        {/* Tasks */}
        <section className="bg-white rounded-[26px] px-6 py-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)] border border-slate-100">
          <div className="mb-2">
            <h2 className="text-sm font-semibold text-slate-900">
              Your tasks
            </h2>
            <p className="text-xs text-slate-500">
              A lightweight todo list for your teaching work.
            </p>
          </div>

          {tasks && tasks.length ? (
            <div className="space-y-1.5 text-xs">
              {tasks.map((t, idx) => (
                <div
                  key={idx}
                  className="flex justify-between border-b border-slate-100 py-1"
                >
                  <span className="text-slate-700">{t.label}</span>
                  <span className="text-slate-500">
                    Due: <span className="font-medium">{t.due}</span>
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-2 text-xs text-slate-500">
              No tasks for now. 🎉
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Overview;
