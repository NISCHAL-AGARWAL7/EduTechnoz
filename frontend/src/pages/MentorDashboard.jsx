// src/pages/MentorDashboard.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import SAMPLE from "../data/sampleData";

import Sidebar from "../components/FacultyComponents/Sidebar";
import Topbar from "../components/FacultyComponents/Topbar";

import Overview from "../components/FacultyComponents/Overview";
import MyCourses from "../components/FacultyComponents/MyCourses";
import LiveClasses from "../components/FacultyComponents/LiveClasses";
import Assignments from "../components/FacultyComponents/Assignments";
import Batches from "../components/FacultyComponents/Batches";
import Doubts from "../components/FacultyComponents/Doubts";
import Leaderboard from "../components/FacultyComponents/Leaderboard";
import Profile from "../components/FacultyComponents/Profile";

const SIDEBAR_ITEMS = [
  { key: "overview", label: "Overview" },
  { key: "courses", label: "My Courses" },
  { key: "live", label: "Live Classes" },
  { key: "assignments", label: "Assignments" },
  { key: "batches", label: "Batches" },
  { key: "doubts", label: "Doubts & Q/A" },
  { key: "leaderboard", label: "Leaderboard" },
  { key: "profile", label: "Profile & Settings" },
];

const MentorDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    navigate("/login");
  };

  return (
    <div className="min-h-screen w-full bg-slate-100 flex text-slate-900">
      {/* Sidebar */}
      <Sidebar
        items={SIDEBAR_ITEMS}
        active={activeTab}
        onChange={setActiveTab}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        <Topbar
          mentorName={SAMPLE.mentorName}
          liveCount={SAMPLE.liveSessions.length}
        />

        <main className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {/* Overview */}
          {activeTab === "overview" && (
            <Overview
              learnersActivityData={SAMPLE.learnersActivityData}
              batchHealthData={SAMPLE.batchHealthData}
              courses={SAMPLE.courses}
              liveSessions={SAMPLE.liveSessions}
              doubts={SAMPLE.doubts}
              tasks={SAMPLE.tasks}
            />
          )}

          {/* Courses */}
          {activeTab === "courses" && (
            <MyCourses courses={SAMPLE.courses} />
          )}

          {/* Live Classes */}
          {activeTab === "live" && (
            <LiveClasses sessions={SAMPLE.liveSessions} />
          )}

          {/* Assignments */}
          {activeTab === "assignments" && (
            <Assignments list={SAMPLE.assignments} />
          )}

          {/* Batches */}
          {activeTab === "batches" && (
            <Batches
              list={SAMPLE.batches}
              studentsByCourse={SAMPLE.studentsByCourse}
            />
          )}

          {/* Doubts */}
          {activeTab === "doubts" && (
            <Doubts list={SAMPLE.doubts} />
          )}

          {/* Leaderboard */}
          {activeTab === "leaderboard" && (
            <Leaderboard list={SAMPLE.leaderboard} />
          )}

          {/* Profile + Settings (UPDATED) */}
          {activeTab === "profile" && (
            <Profile
              mentorName={SAMPLE.mentorName}
              mentorDetails={SAMPLE.mentorDetails} // 👈 ADDED
              transactions={SAMPLE.transactions}
              onProfileUpdate={(updatedData) => {
                // Later: call a PATCH API endpoint to update mentor profile  
                // updateMentorProfile(updatedData);
                console.log("🔥 Updated Mentor Profile:", updatedData);
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default MentorDashboard;
