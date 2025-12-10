// src/Components/FacultyComponents/MyCourses.jsx
import React, { useState } from "react";
import NewCourseModal from "./NewCourseModal";
import CourseDetails from "./CourseDetails";
import VideoLessonView from "./VideoLessonView";

const MyCourses = ({ courses = [], onCourseCreated }) => {
  const [isNewCourseOpen, setIsNewCourseOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const handleOpenCourse = (course) => {
    setSelectedCourse(course);
    setSelectedVideo(null);
  };

  const handleCloseCourseDetails = () => {
    setSelectedCourse(null);
    setSelectedVideo(null);
  };

  const handleOpenVideo = (video, course) => {
    setSelectedCourse(course);
    setSelectedVideo(video);
  };

  const handleCloseVideo = () => {
    setSelectedVideo(null);
  };

  return (
    <div className="space-y-3">
      <div>
        <h2 className="text-sm font-semibold text-slate-900">My courses</h2>
        <p className="text-xs text-slate-500">
          Manage course status, batches and key metrics.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-lg shadow-slate-200">
        <div className="flex flex-col gap-3">
          {courses.map((c) => (
            <div
              key={c.id || c._id}
              onClick={() => handleOpenCourse(c)}
              className="flex items-center justify-between gap-4 bg-slate-50 rounded-xl px-3 py-3 border border-slate-100 hover:bg-indigo-50 hover:shadow-md transition cursor-pointer"
            >
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  {c.title}
                </div>
                <div className="text-[11px] text-slate-500">
                  {c.updated} · Rating {c.rating || "-"}
                </div>
              </div>
              <div className="text-right text-xs">
                <div className="mb-1 text-slate-500">{c.batch}</div>
                <div className="space-x-2">
                  <button
                    className="px-3 py-1 rounded-lg border border-indigo-100 text-[11px] text-slate-700 hover:bg-indigo-50"
                    onClick={(e) => {
                      e.stopPropagation();
                      // TODO: open edit flow
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="px-3 py-1 rounded-lg border border-indigo-100 text-[11px] text-slate-700 hover:bg-indigo-50"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenCourse(c);
                    }}
                  >
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Add new course card */}
          <button
            type="button"
            onClick={() => setIsNewCourseOpen(true)}
            className="flex items-center justify-center gap-2 border border-dashed border-indigo-300 rounded-xl px-3 py-4 bg-indigo-50/40 hover:bg-indigo-100 hover:border-indigo-400 transition text-indigo-700 text-sm font-medium"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-indigo-300 text-base">
              +
            </span>
            <span>Add new course</span>
          </button>
        </div>
      </div>

      {/* Modal for creating new course */}
      <NewCourseModal
        isOpen={isNewCourseOpen}
        onClose={() => setIsNewCourseOpen(false)}
        onCourseCreated={onCourseCreated}
      />

      {/* Course details slide-over */}
      {selectedCourse && !selectedVideo && (
        <CourseDetails
          course={selectedCourse}
          onClose={handleCloseCourseDetails}
          onOpenVideo={handleOpenVideo}
        />
      )}

      {/* Video lesson slide-over */}
      {selectedCourse && selectedVideo && (
        <VideoLessonView
          course={selectedCourse}
          video={selectedVideo}
          onBack={handleCloseVideo}
          onClose={handleCloseCourseDetails}
        />
      )}
    </div>
  );
};

export default MyCourses;
