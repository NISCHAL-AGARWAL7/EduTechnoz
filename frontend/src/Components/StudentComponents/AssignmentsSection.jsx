// src/components/AssignmentsSection.jsx
import React, { useMemo, useState } from "react";

const AssignmentsSection = ({
  assignments = [],
  onOpen = () => {},
  onViewSubmission = () => {},
  onViewFeedback = () => {},
}) => {
  // ---------- FILTERS + SEARCH ----------
  const [statusFilter, setStatusFilter] = useState("ACTIVE"); // ACTIVE | ALL | COMPLETED
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAssignments = useMemo(() => {
    return assignments.filter((a) => {
      const isCompleted = a.status === "GRADED" || a.status === "SUBMITTED";
      const isActive = !isCompleted;

      const matchesStatus =
        statusFilter === "ALL"
          ? true
          : statusFilter === "ACTIVE"
          ? isActive
          : isCompleted;

      const matchesSearch =
        searchTerm.trim() === ""
          ? true
          : a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            a.courseTitle.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesStatus && matchesSearch;
    });
  }, [statusFilter, searchTerm, assignments]);

  return (
    <>
      <style>{`
        :root {
          --pink: #d96a87;
          --pink-dark: #c35774;
        }

        .asg-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 12px;
        }

        .asg-title-main {
          font-size: 0.95rem;
          font-weight: 600;
          color: #111827;
        }

        .asg-subtitle-main {
          font-size: 0.78rem;
          color: #6b7280;
        }

        .asg-chip-small {
          font-size: 0.7rem;
          padding: 3px 9px;
          border-radius: 999px;
          background: #fef3c7;
          color: #92400e;
        }

        .asg-filters-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 8px;
        }

        .asg-search {
          position: relative;
          max-width: 220px;
          width: 100%;
        }

        .asg-search input {
          width: 100%;
          padding: 7px 9px 7px 24px;
          border-radius: 999px;
          border: 1px solid #e5e7eb;
          font-size: 0.78rem;
          outline: none;
        }

        .asg-search-icon {
          position: absolute;
          left: 8px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.7rem;
          color: #9ca3af;
        }

        .asg-status-chips {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }

        .asg-status-chip {
          font-size: 0.72rem;
          padding: 5px 9px;
          border-radius: 999px;
          border: 1px solid #e5e7eb;
          background: #ffffff;
          color: #6b7280;
          cursor: pointer;
          transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease, transform 0.18s ease;
        }

        .asg-status-chip:hover {
          background: #fef3c7;
          transform: translateY(-1px);
        }

        .asg-status-chip.active {
          background: rgba(217,106,135,0.14);
          color: var(--pink-dark);
          border-color: rgba(217,106,135,0.6);
        }

        .asg-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 6px;
        }

        .asg-card {
          background: #f9fafb;
          border-radius: 14px;
          padding: 9px 10px;
          display: grid;
          grid-template-columns: minmax(0, 2.4fr) minmax(0, 1.4fr) auto;
          column-gap: 10px;
          align-items: center;
          border: 1px solid #e5e7eb;
          transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
          cursor: pointer;
        }

        .asg-card:hover {
          background: #ffffff;
          border-color: rgba(217,106,135,0.4);
          box-shadow: 0 10px 26px rgba(15,23,42,0.12);
          transform: translateY(-2px);
        }

        .asg-title {
          font-size: 0.85rem;
          font-weight: 600;
          color: #111827;
          margin-bottom: 2px;
        }

        .asg-course {
          font-size: 0.75rem;
          color: #6b7280;
          margin-bottom: 2px;
        }

        .asg-meta-line {
          font-size: 0.72rem;
          color: #9ca3af;
        }

        .asg-meta-line span + span::before {
          content: "•";
          margin: 0 4px;
          color: #d1d5db;
        }

        .asg-due-block {
          font-size: 0.78rem;
          color: #374151;
        }

        .asg-due-label {
          font-weight: 600;
        }

        .asg-due-sub {
          font-size: 0.72rem;
          color: #6b7280;
        }

        .asg-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 3px;
          text-align: right;
        }

        .asg-status-pill {
          font-size: 0.7rem;
          padding: 3px 9px;
          border-radius: 999px;
        }

        .asg-status-pending {
          background: #fee2e2;
          color: #b91c1c;
        }

        .asg-status-overdue {
          background: #fecaca;
          color: #7f1d1d;
        }

        .asg-status-submitted {
          background: #eff6ff;
          color: #1d4ed8;
        }

        .asg-status-graded {
          background: #dcfce7;
          color: #15803d;
        }

        .asg-score-line {
          font-size: 0.72rem;
          color: #374151;
        }

        .asg-primary-btn {
          margin-top: 2px;
          padding: 5px 11px;
          border-radius: 999px;
          border: none;
          background: var(--pink);
          color: #ffffff;
          font-size: 0.74rem;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 8px 18px rgba(217,106,135,0.4);
          transition: background 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;
        }

        .asg-primary-btn:hover {
          background: var(--pink-dark);
          transform: translateY(-1px);
          box-shadow: 0 12px 26px rgba(217,106,135,0.6);
        }

        .asg-link-small {
          font-size: 0.72rem;
          color: #2563eb;
          text-decoration: underline;
          cursor: pointer;
        }

        .asg-empty {
          font-size: 0.8rem;
          color: #6b7280;
          margin-top: 12px;
          text-align: center;
        }

        @media (max-width: 960px) {
          .asg-card {
            grid-template-columns: minmax(0, 2.4fr) minmax(0, 1.8fr);
          }
          .asg-actions {
            grid-column: 1 / -1;
            flex-direction: row;
            justify-content: flex-start;
          }
        }

        @media (max-width: 640px) {
          .asg-card {
            grid-template-columns: 1fr;
          }
          .asg-actions {
            align-items: flex-start;
          }
        }
      `}</style>

      {/* HEADER */}
      <div className="asg-header-row">
        <div>
          <div className="asg-title-main">Assignments</div>
          <div className="asg-subtitle-main">
            Stay on top of your pending work and submissions.
          </div>
        </div>
        <div className="asg-chip-small">
          {filteredAssignments.length} item
          {filteredAssignments.length !== 1 ? "s" : ""} visible
        </div>
      </div>

      {/* FILTERS */}
      <div className="asg-filters-row">
        {/* Search */}
        <div className="asg-search">
          <span className="asg-search-icon">🔍</span>
          <input
            placeholder="Search by title or course"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Status chips */}
        <div className="asg-status-chips">
          {[
            { id: "ACTIVE", label: "Active" },
            { id: "ALL", label: "All" },
            { id: "COMPLETED", label: "Completed / graded" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`asg-status-chip ${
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
      {filteredAssignments.length === 0 ? (
        <div className="asg-empty">
          No assignments found for this filter.
        </div>
      ) : (
        <div className="asg-list">
          {filteredAssignments.map((a) => {
            const isPending = a.status === "PENDING";
            const isOverdue = a.status === "OVERDUE";
            const isSubmitted = a.status === "SUBMITTED";
            const isGraded = a.status === "GRADED";

            return (
              <div key={a.id} className="asg-card">
                {/* LEFT: title + course + meta */}
                <div>
                  <div className="asg-title">{a.title}</div>
                  <div className="asg-course">{a.courseTitle}</div>
                  <div className="asg-meta-line">
                    <span>{a.estimatedTimeMins} mins</span>
                    <span>Max score: {a.totalScore}</span>
                  </div>
                </div>

                {/* MIDDLE: due info */}
                <div className="asg-due-block">
                  <div className="asg-due-label">{a.dueLabel}</div>
                  {a.submittedAtLabel && (
                    <div className="asg-due-sub">{a.submittedAtLabel}</div>
                  )}
                </div>

                {/* RIGHT: status + actions */}
                <div className="asg-actions">
                  <div
                    className={`asg-status-pill ${
                      isGraded
                        ? "asg-status-graded"
                        : isSubmitted
                        ? "asg-status-submitted"
                        : isOverdue
                        ? "asg-status-overdue"
                        : "asg-status-pending"
                    }`}
                  >
                    {isGraded
                      ? "Graded"
                      : isSubmitted
                      ? "Submitted"
                      : isOverdue
                      ? "Overdue"
                      : "Pending"}
                  </div>

                  {isGraded && (
                    <div className="asg-score-line">
                      Score: {a.score}/{a.totalScore}
                    </div>
                  )}

                  {isPending || isOverdue ? (
                    <button
                      className="asg-primary-btn"
                      type="button"
                      onClick={() => onOpen(a.id)}
                    >
                      {isOverdue ? "Submit anyway" : "Open assignment"}
                    </button>
                  ) : (
                    <button
                      className="asg-primary-btn"
                      type="button"
                      onClick={() =>
                        isSubmitted
                          ? onViewSubmission(a.id)
                          : onViewFeedback(a.id)
                      }
                    >
                      {isSubmitted ? "View submission" : "View feedback"}
                    </button>
                  )}

                  {isSubmitted && (
                    <span
                      className="asg-link-small"
                      onClick={() => onViewSubmission(a.id)}
                    >
                      Edit / resubmit
                    </span>
                  )}
                  {isGraded && (
                    <span
                      className="asg-link-small"
                      onClick={() => onViewFeedback(a.id)}
                    >
                      See detailed feedback
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

export default AssignmentsSection;
