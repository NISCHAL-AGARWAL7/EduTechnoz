// src/components/LiveSessionsSection.jsx
import React, { useMemo, useState } from "react";

const LiveSessionsSection = ({
  sessions = [],
  onJoin = () => {},
  onViewRecording = () => {},
}) => {
  // ---------- FILTERS + SEARCH ----------
  const [statusFilter, setStatusFilter] = useState("UPCOMING");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSessions = useMemo(() => {
    return sessions.filter((s) => {
      const isUpcoming = s.status === "UPCOMING" || s.status === "LIVE_NOW";
      const isCompleted = s.status === "COMPLETED";

      // Match filters
      const matchesStatus =
        statusFilter === "ALL"
          ? true
          : statusFilter === "UPCOMING"
          ? isUpcoming
          : isCompleted;

      // Match search
      const matchesSearch =
        searchTerm.trim() === ""
          ? true
          : s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.courseTitle.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesStatus && matchesSearch;
    });
  }, [statusFilter, searchTerm, sessions]);

  return (
    <>
      <style>{`
        :root {
          --pink: #d96a87;
          --pink-dark: #c35774;
        }

        .ls-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .ls-title {
          font-size: 1rem;
          font-weight: 600;
          color: #111827;
        }

        .ls-subtitle {
          font-size: 0.78rem;
          color: #6b7280;
        }

        .ls-chip {
          background: #eff6ff;
          color: #1d4ed8;
          font-size: 0.72rem;
          padding: 4px 10px;
          border-radius: 999px;
        }

        /* Filters Row */
        .ls-search {
          position: relative;
          max-width: 240px;
          width: 100%;
        }

        .ls-search input {
          width: 100%;
          border-radius: 999px;
          border: 1px solid #e5e7eb;
          padding: 7px 10px 7px 26px;
          font-size: 0.75rem;
          outline: none;
        }

        .ls-search-icon {
          position: absolute;
          left: 8px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.7rem;
          color: #9ca3af;
        }

        .ls-filters {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }

        .ls-filter-btn {
          font-size: 0.74rem;
          padding: 5px 10px;
          border-radius: 999px;
          border: 1px solid #e5e7eb;
          background: #fff;
          color: #6b7280;
          cursor: pointer;
          transition: 0.18s ease;
        }

        .ls-filter-btn:hover {
          background: #f5f3ff;
          transform: translateY(-1px);
        }

        .ls-filter-btn.active {
          background: rgba(217,106,135,0.16);
          color: var(--pink-dark);
          border-color: rgba(217,106,135,0.6);
        }

        /* List + Cards */
        .ls-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 10px;
        }

        .ls-card {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 14px;
          padding: 10px 12px;
          display: grid;
          grid-template-columns: 2fr 1.3fr auto;
          gap: 10px;
          align-items: center;
          transition: 0.22s ease;
        }

        .ls-card:hover {
          background: #fff;
          border-color: rgba(217,106,135,0.4);
          box-shadow: 0 12px 28px rgba(15,23,42,0.12);
          transform: translateY(-2px);
        }

        .ls-title-main {
          font-size: 0.85rem;
          font-weight: 600;
          color: #111827;
          margin-bottom: 1px;
        }

        .ls-course {
          font-size: 0.75rem;
          color: #6b7280;
          margin-bottom: 2px;
        }

        .ls-meta {
          font-size: 0.72rem;
          color: #9ca3af;
        }
        .ls-meta span + span::before {
          content: "•";
          margin: 0 4px;
          color: #d1d5db;
        }

        .ls-time {
          font-size: 0.78rem;
          color: #374151;
        }
        .ls-time-strong {
          font-weight: 600;
        }

        .ls-time-sub {
          font-size: 0.72rem;
          color: #6b7280;
        }

        .ls-actions {
          text-align: right;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .ls-pill {
          font-size: 0.68rem;
          padding: 4px 9px;
          border-radius: 999px;
        }
        .ls-upcoming {
          background: #eff6ff;
          color: #1d4ed8;
        }
        .ls-live {
          background: #fee2e2;
          color: #b91c1c;
        }
        .ls-completed {
          background: #dcfce7;
          color: #15803d;
        }

        .ls-btn {
          padding: 5px 12px;
          border-radius: 999px;
          background: var(--pink);
          color: #fff;
          border: none;
          font-size: 0.73rem;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(217,106,135,0.4);
          transition: 0.2s ease;
        }
        .ls-btn:hover {
          background: var(--pink-dark);
          transform: translateY(-1px);
          box-shadow: 0 12px 26px rgba(217,106,135,0.55);
        }

        .ls-link {
          font-size: 0.72rem;
          color: #2563eb;
          cursor: pointer;
          text-decoration: underline;
        }

        @media (max-width: 960px) {
          .ls-card {
            grid-template-columns: 2fr 1.4fr;
          }
          .ls-actions {
            grid-column: 1 / -1;
            flex-direction: row;
            justify-content: flex-start;
            gap: 12px;
          }
        }

        @media (max-width: 640px) {
          .ls-card {
            grid-template-columns: 1fr;
          }
          .ls-actions {
            align-items: flex-start;
          }
        }
      `}</style>

      {/* HEADER */}
      <div className="ls-header">
        <div>
          <div className="ls-title">Live & upcoming sessions</div>
          <div className="ls-subtitle">Join your next classes on time.</div>
        </div>

        <div className="ls-chip">
          {filteredSessions.length} session
          {filteredSessions.length !== 1 ? "s" : ""}
        </div>
      </div>

      {/* FILTERS */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        {/* Search */}
        <div className="ls-search">
          <span className="ls-search-icon">🔍</span>
          <input
            placeholder="Search title / course"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Chips */}
        <div className="ls-filters">
          {[
            { id: "UPCOMING", label: "Upcoming" },
            { id: "ALL", label: "All" },
            { id: "COMPLETED", label: "Completed" },
          ].map((opt) => (
            <button
              key={opt.id}
              className={`ls-filter-btn ${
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
      <div className="ls-list">
        {filteredSessions.map((s) => {
          const isUpcoming = s.status === "UPCOMING";
          const isLive = s.status === "LIVE_NOW";
          const isCompleted = s.status === "COMPLETED";

          return (
            <div className="ls-card" key={s.id}>
              {/* LEFT */}
              <div>
                <div className="ls-title-main">{s.title}</div>
                <div className="ls-course">{s.courseTitle}</div>

                <div className="ls-meta">
                  <span>Mentor: {s.mentorName}</span>
                  <span>{s.meetingPlatform}</span>
                  <span>{s.durationMinutes} mins</span>
                </div>
              </div>

              {/* TIME */}
              <div>
                <div className="ls-time-strong">
                  {s.dateLabel}
                  {s.timeLabel ? ` · ${s.timeLabel}` : ""}
                </div>
                <div className="ls-time-sub">
                  {s.registeredCount} learner
                  {s.registeredCount !== 1 ? "s" : ""} registered
                </div>
              </div>

              {/* ACTIONS */}
              <div className="ls-actions">
                <span
                  className={`ls-pill ${
                    isCompleted
                      ? "ls-completed"
                      : isLive
                      ? "ls-live"
                      : "ls-upcoming"
                  }`}
                >
                  {isCompleted ? "Completed" : isLive ? "Live Now" : "Upcoming"}
                </span>

                {isCompleted ? (
                  <button
                    className="ls-btn"
                    onClick={() => onViewRecording(s.id)}
                  >
                    Watch recording
                  </button>
                ) : (
                  <>
                    <button
                      className="ls-btn"
                      onClick={() => onJoin(s.id)}
                    >
                      {isLive ? "Join Now" : "Join at time"}
                    </button>

                    <span className="ls-link">Add to calendar</span>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default LiveSessionsSection;
