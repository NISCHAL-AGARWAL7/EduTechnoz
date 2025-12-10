// src/components/ProfileSection.jsx
import React, { useState } from "react";

const ProfileSection = ({
  // main profile data (you can replace with API later)
  profile = {
    name: "Kushagra Sharma",
    email: "kushagra@example.com",
    avatarInitials: "KS",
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
      coursesEnrolled: 5,
      assignmentsCompleted: 18,
      totalHours: 76,
      streakDays: 7,
    },
    preferences: {
      emailNotifications: true,
      smsNotifications: false,
      darkMode: false,
    },
  },

  // optional callbacks (wire with API/navigation later)
  onUpdateProfile = () => {},
  onChangePassword = () => {},
  onLogout = () => {},
}) => {
  // local UI state for switches (start from profile.preferences)
  const [prefs, setPrefs] = useState(profile.preferences || {});

  const togglePref = (key) => {
    const updated = { ...prefs, [key]: !prefs[key] };
    setPrefs(updated);
    // later: call API to persist
    console.log("Updated preferences:", updated);
  };

  const handleSaveProfile = () => {
    // later: send profile & prefs to backend
    onUpdateProfile({ ...profile, preferences: prefs });
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:-translate-y-0.5 transition">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-pink-500 text-white flex items-center justify-center text-lg font-semibold shadow-lg shadow-pink-500/50">
            {profile.avatarInitials}
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">
              {profile.name}
            </div>
            <div className="text-xs text-slate-500">{profile.email}</div>
            <div className="mt-1 inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] text-slate-600">
              {profile.cohort}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <button
            onClick={onChangePassword}
            className="rounded-full border border-slate-200 px-3 py-1.5 text-slate-700 hover:bg-slate-50 hover:-translate-y-0.5 transition"
          >
            Change password
          </button>
          <button
            onClick={handleSaveProfile}
            className="rounded-full bg-pink-500 px-3 py-1.5 font-semibold text-white shadow-md hover:bg-pink-600 hover:shadow-lg hover:-translate-y-0.5 transition"
          >
            Save changes
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Left column: Basic info */}
        <div className="lg:col-span-2 space-y-4">
          {/* About */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                About
              </h2>
              <span className="text-[11px] text-slate-400">
                Profile summary
              </span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              {profile.about}
            </p>
          </div>

          {/* Academic & contact info */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">
              Academic & contact details
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <div className="space-y-1">
                <div className="text-[11px] text-slate-500">College</div>
                <div className="text-slate-800 font-medium">
                  {profile.college}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[11px] text-slate-500">Branch</div>
                <div className="text-slate-800 font-medium">
                  {profile.branch}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[11px] text-slate-500">Year</div>
                <div className="text-slate-800 font-medium">
                  {profile.year}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[11px] text-slate-500">City</div>
                <div className="text-slate-800 font-medium">
                  {profile.city}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[11px] text-slate-500">Phone</div>
                <div className="text-slate-800 font-medium">
                  {profile.phone}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[11px] text-slate-500">Cohort / track</div>
                <div className="text-slate-800 font-medium">
                  {profile.cohort}
                </div>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Skills
              </h2>
              <span className="text-[11px] text-slate-400">
                Tech + soft skills
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {profile.skills?.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-pink-50 px-3 py-1 text-[11px] text-pink-700 border border-pink-100 hover:bg-pink-100 hover:-translate-y-0.5 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Stats, Preferences, Socials */}
        <div className="space-y-4">
          {/* Stats card */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">
              Learning stats
            </h2>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white px-3 py-2 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition">
                <div className="text-[11px] text-slate-500">
                  Courses enrolled
                </div>
                <div className="mt-1 text-lg font-semibold text-slate-900">
                  {profile.stats?.coursesEnrolled ?? 0}
                </div>
              </div>
              <div className="rounded-xl bg-white px-3 py-2 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition">
                <div className="text-[11px] text-slate-500">
                  Assignments done
                </div>
                <div className="mt-1 text-lg font-semibold text-slate-900">
                  {profile.stats?.assignmentsCompleted ?? 0}
                </div>
              </div>
              <div className="rounded-xl bg-white px-3 py-2 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition">
                <div className="text-[11px] text-slate-500">
                  Total learning hrs
                </div>
                <div className="mt-1 text-lg font-semibold text-slate-900">
                  {profile.stats?.totalHours ?? 0}
                </div>
              </div>
              <div className="rounded-xl bg-white px-3 py-2 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition">
                <div className="text-[11px] text-slate-500">
                  Current streak
                </div>
                <div className="mt-1 text-lg font-semibold text-pink-500">
                  {profile.stats?.streakDays ?? 0} d
                </div>
              </div>
            </div>
          </div>

          {/* Preferences: toggles */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">
              Notification preferences
            </h2>
            <div className="space-y-3 text-xs">
              {/* Email notifications */}
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="font-medium text-slate-800">
                    Email notifications
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Important updates, assignments, and reminders.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => togglePref("emailNotifications")}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition 
                    ${
                      prefs.emailNotifications
                        ? "bg-pink-500"
                        : "bg-slate-300"
                    }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition
                      ${
                        prefs.emailNotifications
                          ? "translate-x-4"
                          : "translate-x-1"
                      }`}
                  />
                </button>
              </div>

              {/* SMS notifications */}
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="font-medium text-slate-800">
                    SMS notifications
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Short alerts for live sessions & deadlines.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => togglePref("smsNotifications")}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition 
                    ${prefs.smsNotifications ? "bg-pink-500" : "bg-slate-300"}`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition
                      ${
                        prefs.smsNotifications
                          ? "translate-x-4"
                          : "translate-x-1"
                      }`}
                  />
                </button>
              </div>

              {/* Dark mode (just UI for now) */}
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="font-medium text-slate-800">Dark mode</div>
                  <div className="text-[11px] text-slate-500">
                    Coming soon: sync with system theme.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => togglePref("darkMode")}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition 
                    ${prefs.darkMode ? "bg-pink-500" : "bg-slate-300"}`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition
                      ${prefs.darkMode ? "translate-x-4" : "translate-x-1"}`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Social links + danger */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">
              Links & account
            </h2>
            <div className="space-y-2 text-xs mb-3">
              {profile.socials?.linkedin && (
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-blue-600 hover:underline hover:text-blue-700"
                >
                  🔗 LinkedIn
                </a>
              )}
              {profile.socials?.github && (
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-blue-600 hover:underline hover:text-blue-700"
                >
                  🐙 GitHub
                </a>
              )}
              {profile.socials?.leetcode && (
                <a
                  href={profile.socials.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-blue-600 hover:underline hover:text-blue-700"
                >
                  💡 LeetCode
                </a>
              )}
            </div>

            <div className="mt-3 border-t border-slate-200 pt-3 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">
                You can log out safely after your session.
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 hover:underline"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSection;
