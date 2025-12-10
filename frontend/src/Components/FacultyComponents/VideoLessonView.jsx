// src/Components/FacultyComponents/VideoLessonView.jsx
import React, { useState } from "react";
import { uploadVideoNotes } from "../../api/authApi"; // adjust path if needed

const VideoLessonView = ({ course, video, onBack, onClose }) => {
  const [videoComments, setVideoComments] = useState([
    {
      id: "c1",
      author: "Student 1",
      text: "Great explanation, cleared my doubt!",
      createdAt: "2025-01-11",
    },
    {
      id: "c2",
      author: "Student 2",
      text: "Can we get more examples on this topic?",
      createdAt: "2025-01-12",
    },
  ]);
  const [newComment, setNewComment] = useState("");

  // Notes file upload state
  const [notesFile, setNotesFile] = useState(null);
  const [notesUploading, setNotesUploading] = useState(false);
  const [notesUploadError, setNotesUploadError] = useState("");
  const [notesUploadMessage, setNotesUploadMessage] = useState("");

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newEntry = {
      id: `c-${Date.now()}`,
      author: "You",
      text: newComment.trim(),
      createdAt: new Date().toISOString(),
    };

    setVideoComments((prev) => [...prev, newEntry]);
    setNewComment("");
  };

  const handleNotesFileChange = (e) => {
    const file = e.target.files?.[0];
    setNotesFile(file || null);
    setNotesUploadError("");
    setNotesUploadMessage("");
  };

  const handleNotesUpload = async () => {
    if (!notesFile) {
      setNotesUploadError("Please select a notes file to upload.");
      return;
    }

    try {
      setNotesUploading(true);
      setNotesUploadError("");
      setNotesUploadMessage("");

      const courseId = course?.id || course?._id;
      const videoId = video?.id || video?._id;

      const formData = new FormData();
      formData.append("notesFile", notesFile);

      await uploadVideoNotes(courseId, videoId, formData);

      setNotesUploadMessage("Notes file uploaded successfully.");
      setNotesFile(null);
    } catch (err) {
      console.error(err);
      setNotesUploadError(
        err?.response?.data?.message ||
          "Failed to upload notes file. Please try again."
      );
    } finally {
      setNotesUploading(false);
    }
  };

  const videoUrl = video.url || video.videoUrl || "";

  // Existing notes file info coming from backend (optional for now)
  const existingNotesUrl =
    video.notesUrl || video.notesFileUrl || video.notesDownloadUrl || "";
  const existingNotesName =
    video.notesFileName || video.notesName || "Download notes";

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40">
      <div className="h-full w-full max-w-3xl bg-white shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              ← Back to course
            </button>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                {video.title}
              </h2>
              <p className="text-[11px] text-slate-500">
                {course?.title} · {video.duration || "Video"}{" "}
                {video.createdAt &&
                  ` · Uploaded ${new Date(
                    video.createdAt
                  ).toLocaleDateString()}`}
              </p>
            </div>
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
          {/* Video player */}
          <div className="bg-black rounded-2xl overflow-hidden shadow-md aspect-video">
            {videoUrl ? (
              <video src={videoUrl} controls className="w-full h-full" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-200 text-xs">
                Video URL not set yet (sample). Connect backend to play video.
              </div>
            )}
          </div>

          {/* Notes + Comments */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Notes (file upload) */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex flex-col">
              <h3 className="text-sm font-semibold text-slate-900 mb-1">
                Notes for this lecture
              </h3>
              <p className="text-[11px] text-slate-500 mb-2">
                Upload a PDF, PPT, or any document that students can download
                and study from.
              </p>

              {/* Existing notes file (from backend) */}
              {existingNotesUrl ? (
                <a
                  href={existingNotesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[11px] text-indigo-700 hover:underline mb-3"
                >
                  <span className="inline-block h-5 w-5 rounded-full border border-indigo-200 text-[10px] flex items-center justify-center">
                    ⬇
                  </span>
                  <span>{existingNotesName}</span>
                </a>
              ) : (
                <div className="text-[11px] text-slate-500 mb-3">
                  No notes uploaded yet for this lecture.
                </div>
              )}

              {/* Upload new notes file */}
              <div className="space-y-2">
                <div>
                  <label className="block text-[11px] font-medium text-slate-700 mb-1">
                    Select notes file
                  </label>
                  <input
                    type="file"
                    onChange={handleNotesFileChange}
                    className="block w-full text-[11px] text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-medium file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                  />
                  {notesFile && (
                    <p className="mt-1 text-[11px] text-slate-500">
                      Selected: {notesFile.name}
                    </p>
                  )}
                </div>

                {notesUploadError && (
                  <p className="text-[11px] text-red-600">
                    {notesUploadError}
                  </p>
                )}
                {notesUploadMessage && (
                  <p className="text-[11px] text-emerald-600">
                    {notesUploadMessage}
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={notesUploading}
                    onClick={handleNotesUpload}
                    className="px-3 py-1.5 text-[11px] rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60"
                  >
                    {notesUploading ? "Uploading..." : "Upload notes"}
                  </button>
                </div>
              </div>
            </div>

            {/* Comments */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex flex-col">
              <h3 className="text-sm font-semibold text-slate-900 mb-1">
                Comments
              </h3>
              <p className="text-[11px] text-slate-500 mb-2">
                Ask questions or discuss this lecture with learners.
              </p>

              <div className="flex-1 space-y-2 mb-2 overflow-y-auto max-h-64 pr-1">
                {videoComments.length === 0 ? (
                  <div className="text-[11px] text-slate-500 bg-white rounded-lg border border-slate-100 px-3 py-2">
                    No comments yet. Be the first to start the discussion.
                  </div>
                ) : (
                  videoComments.map((c) => (
                    <div
                      key={c.id}
                      className="bg-white border border-slate-100 rounded-lg px-3 py-2"
                    >
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-[11px] font-semibold text-slate-900">
                          {c.author}
                        </span>
                        {c.createdAt && (
                          <span className="text-[10px] text-slate-400">
                            {new Date(c.createdAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-700">{c.text}</p>
                    </div>
                  ))
                )}
              </div>

              <form
                onSubmit={handleAddComment}
                className="mt-auto pt-2 border-t border-slate-100"
              >
                <textarea
                  rows={2}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 mb-1"
                  placeholder="Add a comment or question..."
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-3 py-1.5 text-[11px] rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60"
                    disabled={!newComment.trim()}
                  >
                    Post comment
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoLessonView;
