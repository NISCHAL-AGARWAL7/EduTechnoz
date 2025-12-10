// src/pages/StudentDashboard.jsx
import React, { useState } from "react";

// IMPORT CHILD COMPONENTS
import DashboardOverview from "../components/StudentComponents/DashboardOverview";
import MyCoursesSection from "../components/StudentComponents/MyCoursesSection";
import LiveSessionsSection from "../components/StudentComponents/LiveSessionsSection";
import AssignmentsSection from "../components/StudentComponents/AssignmentsSection";
import ProfileSection from "../components/StudentComponents/ProfileSection";

const StudentDashboard = () => {
  const userName = localStorage.getItem("userName") || "Learner";

  // ───────────────────────────────────────────────
  // SAMPLE DATA — Replace with API later
  // ───────────────────────────────────────────────

  const studyHoursData = [
    { day: "Mon", hours: 2.0 },
    { day: "Tue", hours: 1.5 },
    { day: "Wed", hours: 3.0 },
    { day: "Thu", hours: 2.2 },
    { day: "Fri", hours: 1.8 },
    { day: "Sat", hours: 3.5 },
    { day: "Sun", hours: 2.5 },
  ];

  const dsaTopicsData = [
    { topic: "Arrays", solved: 28 },
    { topic: "Strings", solved: 18 },
    { topic: "DP", solved: 9 },
    { topic: "Graphs", solved: 6 },
    { topic: "Trees", solved: 9 },
  ];

  const courses = [
    {
      id: "js-fundamentals",
      title: "JavaScript Fundamentals",
      level: "Beginner",
      status: "Completed",
      progressPercent: 100,
      track: "Frontend",
      mentor: "Ankit Verma",
    },
    {
      id: "react-projects",
      title: "React & Frontend Projects",
      level: "Intermediate",
      status: "In progress",
      progressPercent: 60,
      track: "Frontend",
      mentor: "Ankit Verma",
    },
    {
      id: "sql-basics",
      title: "SQL & Database Basics",
      level: "Beginner",
      status: "In progress",
      progressPercent: 40,
      track: "Data / Backend",
      mentor: "Neha Gupta",
    },
    {
      id: "excel-analytics",
      title: "Excel for Office & Analytics",
      level: "All levels",
      status: "Not started",
      progressPercent: 0,
      track: "Analytics",
      mentor: "Rohan Mehta",
    },
  ];

  const sessions = [
    {
      id: "sess-1",
      title: "DSA Live Class – Binary Search",
      courseTitle: "MERN Full-Stack Career Program",
      dateLabel: "Today",
      timeLabel: "7:30 PM",
      mentorName: "Ayush",
      status: "UPCOMING",
      durationMinutes: 90,
      registeredCount: 120,
      meetingPlatform: "Zoom",
    },
    {
      id: "sess-2",
      title: "SQL Joins Workshop",
      courseTitle: "Data Analyst Program",
      dateLabel: "Tomorrow",
      timeLabel: "6:00 PM",
      mentorName: "Neha",
      status: "UPCOMING",
      durationMinutes: 75,
      registeredCount: 85,
      meetingPlatform: "Google Meet",
    },
    {
      id: "sess-3",
      title: "Mock Interview – SDE-1",
      courseTitle: "Placement Prep Track",
      dateLabel: "Sat",
      timeLabel: "5:00 PM",
      mentorName: "Rohit",
      status: "UPCOMING",
      durationMinutes: 45,
      registeredCount: 1,
      meetingPlatform: "Zoom",
    },
    {
      id: "sess-4",
      title: "Resume Review Session",
      courseTitle: "Interview Booster",
      dateLabel: "Yesterday",
      timeLabel: "8:00 PM",
      mentorName: "Shreya",
      status: "COMPLETED",
      durationMinutes: 60,
      registeredCount: 60,
      meetingPlatform: "Zoom",
    },
  ];

  const assignments = [
    {
      id: "assg-1",
      title: "Build a REST API with Express",
      courseTitle: "MERN Full-Stack Career Program",
      dueLabel: "Due: Today · 11:59 PM",
      status: "PENDING",
      score: null,
      totalScore: 100,
      submittedAtLabel: null,
      estimatedTimeMins: 90,
    },
    {
      id: "assg-2",
      title: "SQL Joins Practice Set",
      courseTitle: "Data Analyst Program",
      dueLabel: "Due: In 2 days",
      status: "SUBMITTED",
      score: null,
      totalScore: 50,
      submittedAtLabel: "Submitted: 1 hr ago",
      estimatedTimeMins: 45,
    },
    {
      id: "assg-3",
      title: "Behavioral Interview Answers (STAR)",
      courseTitle: "Communication Booster",
      dueLabel: "Due: Tomorrow",
      status: "GRADED",
      score: 42,
      totalScore: 50,
      submittedAtLabel: "Graded: Yesterday",
      estimatedTimeMins: 30,
    },
    {
      id: "assg-4",
      title: "Array & String Problems – LeetCode",
      courseTitle: "DSA Practice Track",
      dueLabel: "Was due: 2 days ago",
      status: "OVERDUE",
      score: null,
      totalScore: 20,
      submittedAtLabel: null,
      estimatedTimeMins: 60,
    },
  ];

  const initialProfile = {
    name: userName,
    email: "student@example.com",
    avatarInitials: userName.trim().charAt(0).toUpperCase(),
    college: "ABC Institute of Technology",
    branch: "CSE",
    year: "4th Year",
    cohort: "MERN Career Track",
    phone: "+91-9876543210",
    city: "New Delhi",
    about:
      "Final-year engineering student focusing on MERN stack, DSA, and product-based company prep.",
    skills: ["JavaScript", "React", "Node.js", "MongoDB", "DSA", "Git"],
    socials: {
      linkedin: "https://linkedin.com/in/your-link",
      github: "https://github.com/your-username",
      leetcode: "https://leetcode.com/your-handle",
    },
    stats: {
      coursesEnrolled: courses.length,
      assignmentsCompleted: 18,
      totalHours: 76,
      streakDays: 5,
    },
    preferences: {
      emailNotifications: true,
      smsNotifications: false,
      darkMode: false,
    },
  };

  const [profile, setProfile] = useState(initialProfile);

  // ───────────────────────────────────────────────
  // ACTION HANDLERS — will connect with API later
  // ───────────────────────────────────────────────

  const handleContinueCourse = (id) => console.log("Continue:", id);
  const handleViewCertificate = (id) => console.log("Certificate:", id);
  const handleJoinSession = (id) => console.log("Join session:", id);
  const handleViewRecording = (id) => console.log("Recording:", id);
  const handleOpenAssignment = (id) => console.log("Open assignment:", id);
  const handleViewFeedback = (id) => console.log("Feedback:", id);
  const handleLogout = () => {
    console.log("Logout clicked");
    // later: clear tokens + navigate to /login
  };

  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard | courses | assignments | sessions | profile

  const navItemClasses = (isActive) =>
    `flex items-center justify-between rounded-xl px-2.5 py-2 text-[13px] transition
     ${
       isActive
         ? "bg-pink-500/20 text-slate-50"
         : "text-slate-200 hover:bg-slate-800 hover:text-slate-50"
     }`;

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      {/* ───────────── SIDEBAR ───────────── */}
      <aside className="w-60 bg-slate-950 text-slate-100 flex flex-col p-4">
        {/* Logo */}
        <div className="flex items-center gap-2 font-bold mb-6">
          <div className="w-7 h-7 rounded-full bg-pink-500 flex items-center justify-center text-xs shadow-lg shadow-pink-500/60">
            &lt;/&gt;
          </div>
          <span>SkillGenie</span>
        </div>

        {/* OVERVIEW SECTION */}
        <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500 px-1 mb-1">
          Overview
        </div>
        <nav className="flex flex-col gap-1 mb-4">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={navItemClasses(activeTab === "dashboard")}
          >
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab("courses")}
            className={navItemClasses(activeTab === "courses")}
          >
            <span>My Courses</span>
          </button>

          <button
            onClick={() => setActiveTab("assignments")}
            className={navItemClasses(activeTab === "assignments")}
          >
            <span>Assignments</span>
          </button>

          <button
            onClick={() => setActiveTab("sessions")}
            className={navItemClasses(activeTab === "sessions")}
          >
            <span>Live Sessions</span>
          </button>

          {/* Placeholder – can wire to a new tab later */}
          <button
            type="button"
            className="flex items-center justify-between rounded-xl px-2.5 py-2 text-[13px] text-slate-200 hover:bg-slate-800 hover:text-slate-50 transition"
          >
            <span>Practice &amp; DSA</span>
          </button>
        </nav>

        {/* CAREER SECTION */}
        <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500 px-1 mb-1">
          Career
        </div>
        <nav className="flex flex-col gap-1 mb-4">
          <button className="flex items-center justify-between rounded-xl px-2.5 py-2 text-[13px] text-slate-200 hover:bg-slate-800 hover:text-slate-50 transition">
            <span>Roadmaps</span>
          </button>
          <button className="flex items-center justify-between rounded-xl px-2.5 py-2 text-[13px] text-slate-200 hover:bg-slate-800 hover:text-slate-50 transition">
            <span>Mock Interviews</span>
            <span className="text-[10px] rounded-full bg-slate-800 px-2 py-0.5">
              NEW
            </span>
          </button>
          <button className="flex items-center justify-between rounded-xl px-2.5 py-2 text-[13px] text-slate-200 hover:bg-slate-800 hover:text-slate-50 transition">
            <span>Placement Board</span>
          </button>
        </nav>

        {/* ACCOUNT SECTION */}
        <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500 px-1 mb-1">
          Account
        </div>
        <nav className="flex flex-col gap-1 mb-4">
          <button
            onClick={() => setActiveTab("profile")}
            className={navItemClasses(activeTab === "profile")}
          >
            <span>Profile &amp; Settings</span>
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center justify-between rounded-xl px-2.5 py-2 text-[13px] text-rose-300 hover:bg-rose-800/30 hover:text-rose-100 transition"
          >
            <span>Logout</span>
          </button>
        </nav>

        {/* Footer / tip */}
        <div className="mt-auto border-t border-slate-800 pt-3 text-[11px] text-slate-400">
          <div className="mb-1">Today’s tip 💡</div>
          <p>Try solving 1–2 DSA questions daily instead of cramming on weekends.</p>
        </div>
      </aside>

      {/* ───────────── MAIN AREA ───────────── */}
      <div className="flex-1 flex flex-col">
        {/* TOP BAR */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-5">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500">Student dashboard</span>
            <span className="text-sm font-semibold text-slate-900">
              Hi, {userName.split(" ")[0]} 👋
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600">
            <span>
              Streak: <strong>5 days</strong>
            </span>
            <div className="w-8 h-8 rounded-full bg-pink-200 text-pink-800 flex items-center justify-center font-semibold shadow-md shadow-pink-300">
              {userName.trim().charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* TAB CONTENT */}
        <main className="flex-1 p-5 space-y-4 overflow-y-auto">
          {activeTab === "dashboard" && (
            <DashboardOverview
              studyHoursData={studyHoursData}
              dsaTopicsData={dsaTopicsData}
              courses={courses}
              sessions={sessions}
              onContinue={handleContinueCourse}
            />
          )}

          {activeTab === "courses" && (
            <MyCoursesSection
              courses={courses}
              onContinue={handleContinueCourse}
              onViewCertificate={handleViewCertificate}
            />
          )}

          {activeTab === "sessions" && (
            <LiveSessionsSection
              sessions={sessions}
              onJoin={handleJoinSession}
              onViewRecording={handleViewRecording}
            />
          )}

          {activeTab === "assignments" && (
            <AssignmentsSection
              assignments={assignments}
              onOpen={handleOpenAssignment}
              onFeedback={handleViewFeedback}
            />
          )}

          {activeTab === "profile" && (
            <ProfileSection
              profile={profile}
              onUpdateProfile={(updated) => {
                console.log("Save profile to API:", updated);
                setProfile(updated);
              }}
              onChangePassword={() =>
                console.log("Open change-password flow")
              }
              onLogout={handleLogout}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;
