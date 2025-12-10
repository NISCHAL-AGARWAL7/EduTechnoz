// src/Components/FacultyComponents/CourseDetails.jsx
import React, { useMemo, useState } from "react";
import { createAssignment } from "../../api/authApi"; // adjust if your path is different

const CourseDetails = ({ course, onClose, onOpenVideo }) => {
  const [liveLoading, setLiveLoading] = useState(false);
  const [liveMessage, setLiveMessage] = useState("");

  const fullCourse = useMemo(() => {
    if (!course) return null;
    return {
      description:
        course.description ||
        "This course will cover core concepts, hands-on projects, and live sessions to help learners master the topic.",
      category: course.category || "Web Development",
      level: course.level || "Beginner",
      startDate: course.startDate || "2025-01-15",
      endDate: course.endDate || "2025-03-30",
      classDays: course.classDays || ["Monday", "Wednesday", "Friday"],
      startTime: course.startTime || "18:00",
      endTime: course.endTime || "20:00",
      rating: course.rating || "-",
      batch: course.batch || "Default batch",
      updated: course.updated || "Recently updated",
      ...course,
    };
  }, [course]);

  const sampleVideos = useMemo(() => {
    if (fullCourse?.videos && fullCourse.videos.length > 0) {
      return fullCourse.videos;
    }
    return [
      {
        id: "v1",
        title: `${fullCourse?.title || "Course"} - Introduction`,
        duration: "12:03",
        createdAt: "2025-01-10",
        url: "",
      },
      {
        id: "v2",
        title: `${fullCourse?.title || "Course"} - Core Concepts`,
        duration: "28:47",
        createdAt: "2025-01-12",
        url: "",
      },
      {
        id: "v3",
        title: `${fullCourse?.title || "Course"} - Project Walkthrough`,
        duration: "35:19",
        createdAt: "2025-01-20",
        url: "",
      },
    ];
  }, [fullCourse]);

  const initialAssignments = useMemo(() => {
    if (fullCourse?.assignments && fullCourse.assignments.length > 0) {
      return fullCourse.assignments;
    }
    return [
      {
        id: "a1",
        title: "Build a responsive landing page",
        description:
          "Create a responsive landing page for a startup using React and Tailwind CSS.",
        difficulty: "Easy",
        dueDate: "2025-01-25",
        maxScore: 100,
      },
      {
        id: "a2",
        title: "REST API for Todo App",
        description:
          "Design and implement a RESTful API for a todo application using Node.js and Express.",
        difficulty: "Medium",
        dueDate: "2025-02-02",
        maxScore: 150,
      },
      {
        id: "a3",
        title: "MERN stack mini project",
        description:
          "Build a small MERN stack application with authentication and CRUD operations.",
        difficulty: "Hard",
        dueDate: "2025-02-10",
        maxScore: 200,
      },
    ];
  }, [fullCourse]);

  const [assignments, setAssignments] = useState(initialAssignments);
  const [showAssignmentForm, setShowAssignmentForm] = useState(false);
  const [assignmentForm, setAssignmentForm] = useState({
    title: "",
    description: "",
    difficulty: "Easy",
    dueDate: "",
    maxScore: "",
  });
  const [assignmentFile, setAssignmentFile] = useState(null);
  const [assignmentSaving, setAssignmentSaving] = useState(false);
  const [assignmentError, setAssignmentError] = useState("");

  const handleAssignmentChange = (e) => {
    const { name, value } = e.target;
    setAssignmentForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAssignmentFileChange = (e) => {
    const file = e.target.files?.[0];
    setAssignmentFile(file || null);
  };

  const handleAssignmentSubmit = async (e) => {
    e.preventDefault();
    setAssignmentError("");
    setAssignmentSaving(true);

    try {
      const courseId = fullCourse.id || fullCourse._id;

      const formData = new FormData();
      formData.append("title", assignmentForm.title);
      formData.append("description", assignmentForm.description);
      formData.append("difficulty", assignmentForm.difficulty);
      if (assignmentForm.dueDate) formData.append("dueDate", assignmentForm.dueDate);
      if (assignmentForm.maxScore)
        formData.append("maxScore", String(assignmentForm.maxScore));
      if (assignmentFile) formData.append("file", assignmentFile);

      const created = await createAssignment(courseId, formData);

      const assignmentToAdd = created.assignment || created || {
        id: `a-${Date.now()}`,
        ...assignmentForm,
        hasFile: !!assignmentFile,
      };

      setAssignments((prev) => [assignmentToAdd, ...prev]);

      setAssignmentForm({
        title: "",
        description: "",
        difficulty: "Easy",
        dueDate: "",
        maxScore: "",
      });
      setAssignmentFile(null);
      setShowAssignmentForm(false);
    } catch (err) {
      console.error(err);
      setAssignmentError(
        err?.response?.data?.message ||
          "Failed to save assignment. Please try again."
      );
    } finally {
      setAssignmentSaving(false);
    }
  };

  const handleGoLive = () => {
    setLiveLoading(true);
    setLiveMessage("");

    setTimeout(() => {
      setLiveLoading(false);
      setLiveMessage(
        "Live session started (sample). Later this will redirect to your live class room."
      );
    }, 800);
  };

  if (!fullCourse) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40">
      <div className="h-full w-full max-w-3xl bg-white shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {fullCourse.title || "Course details"}
            </h2>
            {fullCourse.batch && (
              <p className="text-xs text-slate-500">
                Batch: {fullCourse.batch} · Rating {fullCourse.rating}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {/* Go Live */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-indigo-900">
                Live class
              </h3>
              <p className="text-xs text-indigo-800/80">
                Start a live session for this course and interact with your
                learners.
              </p>
              {liveMessage && (
                <p className="mt-1 text-[11px] text-slate-600">
                  {liveMessage}
                </p>
              )}
            </div>
            <button
              onClick={handleGoLive}
              disabled={liveLoading}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700 disabled:opacity-60"
            >
              {liveLoading ? "Starting..." : "Go Live"}
            </button>
          </div>

          {/* Basic info */}
          <div className="bg-slate-50 rounded-xl p-4 space-y-2 text-sm">
            <div className="flex flex-wrap gap-4">
              {fullCourse.category && (
                <div>
                  <span className="text-[11px] text-slate-500">Category</span>
                  <div className="font-medium text-slate-800">
                    {fullCourse.category}
                  </div>
                </div>
              )}

              {fullCourse.level && (
                <div>
                  <span className="text-[11px] text-slate-500">Level</span>
                  <div className="font-medium text-slate-800">
                    {fullCourse.level}
                  </div>
                </div>
              )}

              {fullCourse.startDate && (
                <div>
                  <span className="text-[11px] text-slate-500">
                    Start Date
                  </span>
                  <div className="font-medium text-slate-800">
                    {new Date(fullCourse.startDate).toLocaleDateString()}
                  </div>
                </div>
              )}

              {fullCourse.endDate && (
                <div>
                  <span className="text-[11px] text-slate-500">End Date</span>
                  <div className="font-medium text-slate-800">
                    {new Date(fullCourse.endDate).toLocaleDateString()}
                  </div>
                </div>
              )}
            </div>

            {(fullCourse.classDays?.length ||
              fullCourse.startTime ||
              fullCourse.endTime) && (
              <div className="mt-3">
                <span className="text-[11px] text-slate-500">
                  Class Schedule
                </span>
                <div className="mt-1 text-xs text-slate-800 space-y-1">
                  {fullCourse.classDays?.length > 0 && (
                    <div>
                      <span className="font-medium">Days: </span>
                      {fullCourse.classDays.join(", ")}
                    </div>
                  )}
                  {(fullCourse.startTime || fullCourse.endTime) && (
                    <div>
                      <span className="font-medium">Time: </span>
                      {fullCourse.startTime} - {fullCourse.endTime}
                    </div>
                  )}
                </div>
              </div>
            )}

            {fullCourse.description && (
              <div className="mt-3">
                <span className="text-[11px] text-slate-500">
                  Description
                </span>
                <p className="mt-1 text-xs text-slate-700 leading-relaxed">
                  {fullCourse.description}
                </p>
              </div>
            )}
          </div>

          {/* Videos */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-slate-900">
                Uploaded videos
              </h3>
              <span className="text-[11px] text-slate-500">
                {sampleVideos.length} video
                {sampleVideos.length !== 1 ? "s" : ""}
              </span>
            </div>

            {sampleVideos.length === 0 ? (
              <div className="text-xs text-slate-500 bg-slate-50 border border-slate-100 rounded-xl p-3">
                No videos uploaded yet for this course.
              </div>
            ) : (
              <div className="space-y-2">
                {sampleVideos.map((v) => (
                  <div
                    key={v.id || v._id}
                    className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-xl px-3 py-2"
                  >
                    <div>
                      <div className="text-xs font-medium text-slate-900">
                        {v.title}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {v.duration && <span>{v.duration} · </span>}
                        {v.createdAt && (
                          <span>
                            Uploaded{" "}
                            {new Date(v.createdAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      className="text-[11px] px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-100"
                      onClick={() =>
                        onOpenVideo && onOpenVideo(v, fullCourse)
                      }
                    >
                      Watch
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Assignments */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-slate-900">
                Assignments
              </h3>
              <span className="text-[11px] text-slate-500">
                {assignments.length} assignment
                {assignments.length !== 1 ? "s" : ""}
              </span>
            </div>

            {assignments.length === 0 ? (
              <div className="text-xs text-slate-500 bg-slate-50 border border-slate-100 rounded-xl p-3 mb-2">
                No assignments created yet. Add one so students can practice.
              </div>
            ) : (
              <div className="space-y-2 mb-3">
                {assignments.map((a) => (
                  <div
                    key={a.id || a._id}
                    className="bg-slate-50 border border-slate-100 rounded-xl px-3 py-2"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-semibold text-slate-900">
                          {a.title}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {a.difficulty && (
                            <span className="mr-2">
                              Difficulty:{" "}
                              <span className="font-medium">
                                {a.difficulty}
                              </span>
                            </span>
                          )}
                          {a.dueDate && (
                            <span className="mr-2">
                              Due:{" "}
                              {new Date(a.dueDate).toLocaleDateString()}
                            </span>
                          )}
                          {a.maxScore && (
                            <span>Max Score: {a.maxScore}</span>
                          )}
                        </div>
                      </div>
                      <button
                        className="text-[11px] px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-100"
                        onClick={() => {
                          // later: open assignment detail
                        }}
                      >
                        View
                      </button>
                    </div>
                    {a.description && (
                      <p className="mt-1 text-[11px] text-slate-600 line-clamp-2">
                        {a.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Add new assignment */}
            {!showAssignmentForm ? (
              <button
                type="button"
                onClick={() => setShowAssignmentForm(true)}
                className="w-full flex items-center justify-center gap-2 border border-dashed border-indigo-300 rounded-xl px-3 py-3 bg-indigo-50/40 hover:bg-indigo-100 hover:border-indigo-400 transition text-indigo-700 text-xs font-medium"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-indigo-300 text-sm">
                  +
                </span>
                <span>Add new assignment</span>
              </button>
            ) : (
              <form
                onSubmit={handleAssignmentSubmit}
                className="bg-white border border-indigo-100 rounded-xl p-3 space-y-2 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-slate-900">
                    New assignment
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAssignmentForm(false);
                      setAssignmentError("");
                      setAssignmentFile(null);
                    }}
                    className="text-[11px] text-slate-400 hover:text-slate-600"
                  >
                    Cancel
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-700 mb-1">
                    Title
                  </label>
                  <input
                    name="title"
                    value={assignmentForm.title}
                    onChange={handleAssignmentChange}
                    required
                    className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    placeholder="e.g. Implement a stack using arrays"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-700 mb-1">
                    Problem description
                  </label>
                  <textarea
                    name="description"
                    value={assignmentForm.description}
                    onChange={handleAssignmentChange}
                    rows={3}
                    className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    placeholder="Describe the problem students need to solve..."
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-700 mb-1">
                      Difficulty
                    </label>
                    <select
                      name="difficulty"
                      value={assignmentForm.difficulty}
                      onChange={handleAssignmentChange}
                      className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    >
                      <option>Easy</option>
                      <option>Medium</option>
                      <option>Hard</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-700 mb-1">
                      Due date
                    </label>
                    <input
                      type="date"
                      name="dueDate"
                      value={assignmentForm.dueDate}
                      onChange={handleAssignmentChange}
                      className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-700 mb-1">
                      Max score
                    </label>
                    <input
                      type="number"
                      min="0"
                      name="maxScore"
                      value={assignmentForm.maxScore}
                      onChange={handleAssignmentChange}
                      className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      placeholder="e.g. 100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-700 mb-1">
                    Upload assignment file
                  </label>
                  <input
                    type="file"
                    onChange={handleAssignmentFileChange}
                    className="block w-full text-[11px] text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-medium file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                  />
                  {assignmentFile && (
                    <p className="mt-1 text-[11px] text-slate-500">
                      Selected: {assignmentFile.name}
                    </p>
                  )}
                </div>

                {assignmentError && (
                  <p className="text-[11px] text-red-600">
                    {assignmentError}
                  </p>
                )}

                <div className="flex justify-end pt-1 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAssignmentForm(false);
                      setAssignmentError("");
                      setAssignmentFile(null);
                    }}
                    className="px-3 py-1.5 text-[11px] rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={assignmentSaving}
                    className="px-3 py-1.5 text-[11px] rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60"
                  >
                    {assignmentSaving ? "Saving..." : "Save assignment"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
