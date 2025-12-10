// src/components/MyCoursesSection.jsx
import React, { useMemo, useState } from "react";

const MyCoursesSection = ({
  courses = [],
  onContinue = () => {},
  onViewCertificate = () => {},
  onGoToTrack = () => {},
}) => {
  // ---------- FILTER + SEARCH ----------
  const [statusFilter, setStatusFilter] = useState("ALL"); // ALL | IN_PROGRESS | COMPLETED | NOT_STARTED
  const [searchTerm, setSearchTerm] = useState("");

  // map backend values to UI filter keywords
  const normalizeStatus = (status) =>
    status === "In progress"
      ? "IN_PROGRESS"
      : status === "Completed"
      ? "COMPLETED"
      : status === "Not started"
      ? "NOT_STARTED"
      : "ALL";

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const courseStatus = normalizeStatus(course.status);

      const matchesStatus =
        statusFilter === "ALL" ? true : courseStatus === statusFilter;

      const matchesSearch =
        searchTerm.trim() === ""
          ? true
          : course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.track.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesStatus && matchesSearch;
    });
  }, [statusFilter, searchTerm, courses]);

  return (
    <>
      <style>{`
        :root {
          --pink: #d96a87;
          --pink-dark: #c35774;
          --bg-soft: #f9fafb;
          --border-subtle: #e5e7eb;
        }

        .mc-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 14px;
        }

        .mc-title {
          font-size: 1.05rem;
          font-weight: 600;
          color: #111827;
        }

        .mc-subtitle {
          font-size: 0.8rem;
          color: #6b7280;
        }

        .mc-chip {
          background: #ecfdf3;
          padding: 3px 9px;
          border-radius: 999px;
          color: #15803d;
          font-size: 0.75rem;
        }

        .mc-search {
          position: relative;
          max-width: 260px;
          width: 100%;
        }
        .mc-search input {
          width: 100%;
          padding: 7px 10px 7px 26px;
          border-radius: 999px;
          border: 1px solid var(--border-subtle);
          outline: none;
          font-size: 0.8rem;
        }
        .mc-search-icon {
          position: absolute;
          left: 9px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.72rem;
          color: #9ca3af;
        }

        .mc-chips {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }
        .mc-chip-btn {
          padding: 5px 10px;
          font-size: 0.75rem;
          border-radius: 999px;
          border: 1px solid var(--border-subtle);
          background: #fff;
          color: #6b7280;
          cursor: pointer;
          transition: 0.18s ease;
        }
        .mc-chip-btn:hover {
          background: #f5f3ff;
          transform: translateY(-1px);
        }
        .mc-chip-btn.active {
          background: rgba(217,106,135,0.14);
          border-color: rgba(217,106,135,0.6);
          color: var(--pink-dark);
        }

        .mc-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 10px;
        }

        .mc-card {
          background: var(--bg-soft);
          border-radius: 16px;
          padding: 12px;
          display: grid;
          grid-template-columns: 2.2fr 1.4fr auto;
          gap: 10px;
          border: 1px solid var(--border-subtle);
          transition: 0.25s ease;
        }
        .mc-card:hover {
          background: #fff;
          border-color: rgba(217,106,135,0.4);
          box-shadow: 0 12px 30px rgba(15,23,42,0.12);
          transform: translateY(-2px);
        }

        .mc-course-title {
          font-size: 0.9rem;
          font-weight: 600;
          color: #111827;
        }
        .mc-course-meta {
          font-size: 0.75rem;
          color: #6b7280;
        }
        .mc-course-meta span + span::before {
          content: "•";
          margin: 0 4px;
        }

        .mc-progress-outer {
          background: #e5e7eb;
          height: 6px;
          border-radius: 999px;
          overflow: hidden;
          margin-bottom: 4px;
        }
        .mc-progress-inner {
          height: 6px;
          background: var(--pink);
          border-radius: 999px;
          transition: width 0.25s ease;
        }

        .mc-actions {
          display: flex;
          flex-direction: column;
          gap: 6px;
          text-align: right;
          align-items: flex-end;
        }

        .mc-status-pill {
          font-size: 0.7rem;
          padding: 4px 10px;
          border-radius: 999px;
        }
        .mc-status-ip {
          background: #eff6ff;
          color: #1d4ed8;
        }
        .mc-status-completed {
          background: #dcfce7;
          color: #15803d;
        }
        .mc-status-not {
          background: #fee2e2;
          color: #b91c1c;
        }

        .mc-btn-primary {
          padding: 6px 12px;
          border-radius: 999px;
          background: var(--pink);
          color: #fff;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 8px 18px rgba(217,106,135,0.4);
          transition: 0.2s ease;
        }
        .mc-btn-primary:hover {
          background: var(--pink-dark);
          transform: translateY(-1px);
          box-shadow: 0 12px 22px rgba(217,106,135,0.55);
        }

        .mc-link {
          font-size: 0.72rem;
          text-decoration: underline;
          color: #2563eb;
          cursor: pointer;
        }

        @media (max-width: 960px) {
          .mc-card {
            grid-template-columns: 2fr 1.5fr;
          }
          .mc-actions {
            grid-column: 1 / -1;
            align-items: flex-start;
          }
        }

        @media (max-width: 640px) {
          .mc-card {
            grid-template-columns: 1fr;
          }
          .mc-actions {
            align-items: flex-start;
          }
        }
      `}</style>

      {/* HEADER */}
      <div className="mc-header-row">
        <div>
          <div className="mc-title">My courses</div>
          <div className="mc-subtitle">
            All your enrolled programs, progress and next actions.
          </div>
        </div>

        <div className="mc-chip">
          {filteredCourses.length} course
          {filteredCourses.length !== 1 ? "s" : ""}
        </div>
      </div>

      {/* FILTERS */}
      <div className="flex flex-wrap gap-3 mb-3">
        {/* Search */}
        <div className="mc-search">
          <span className="mc-search-icon">🔍</span>
          <input
            placeholder="Search by course or track"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Status filters */}
        <div className="mc-chips">
          {[
            { id: "ALL", label: "All" },
            { id: "IN_PROGRESS", label: "In progress" },
            { id: "COMPLETED", label: "Completed" },
            { id: "NOT_STARTED", label: "Not started" },
          ].map((opt) => (
            <button
              key={opt.id}
              className={`mc-chip-btn ${
                statusFilter === opt.id ? "active" : ""
              }`}
              onClick={() => setStatusFilter(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* LIST */}
      <div className="mc-list">
        {filteredCourses.map((course) => {
          const status = normalizeStatus(course.status);

          return (
            <div className="mc-card" key={course.id}>
              {/* LEFT */}
              <div>
                <div className="mc-course-title">{course.title}</div>

                <div className="mc-course-meta">
                  <span>{course.track}</span>
                  <span>{course.level}</span>
                  <span>{course.progressPercent}%</span>
                </div>

                <div className="text-[11px] text-slate-500 mt-1">
                  Mentor: {course.mentor}
                </div>
              </div>

              {/* MIDDLE: progress */}
              <div>
                <div className="text-[11px] text-slate-500 mb-1">
                  Overall progress
                </div>
                <div className="mc-progress-outer">
                  <div
                    className="mc-progress-inner"
                    style={{ width: `${course.progressPercent}%` }}
                  />
                </div>
                <div className="text-[11px] text-slate-600">
                  {course.progressPercent}% complete
                </div>
              </div>

              {/* RIGHT: actions */}
              <div className="mc-actions">
                {/* Status */}
                <span
                  className={`mc-status-pill ${
                    status === "COMPLETED"
                      ? "mc-status-completed"
                      : status === "NOT_STARTED"
                      ? "mc-status-not"
                      : "mc-status-ip"
                  }`}
                >
                  {course.status}
                </span>

                <button
                  className="mc-btn-primary"
                  onClick={() => onContinue(course.id)}
                >
                  {status === "NOT_STARTED"
                    ? "Start course"
                    : status === "COMPLETED"
                    ? "Revise lessons"
                    : "Continue learning"}
                </button>

                {status === "COMPLETED" && (
                  <span
                    className="mc-link"
                    onClick={() => onViewCertificate(course.id)}
                  >
                    View certificate
                  </span>
                )}

                <span
                  className="mc-link"
                  onClick={() => onGoToTrack(course.track)}
                >
                  Go to {course.track} track →
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default MyCoursesSection;
