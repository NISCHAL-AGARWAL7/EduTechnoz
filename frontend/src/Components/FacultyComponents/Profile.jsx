// src/components/Profile.jsx
import React, { useState, useEffect } from "react";

const Profile = ({
  mentorName = "Mentor",
  mentorDetails = {},
  transactions = [],
  onProfileUpdate, // optional callback for saving to backend later
}) => {
  const [isEditing, setIsEditing] = useState(false);

  // Full profile state
  const [profile, setProfile] = useState({
    name: mentorName,
    specialization: mentorDetails.specialization || "",
    certificates: mentorDetails.certificates || "",
    occupation: mentorDetails.occupation || "",
    institution: mentorDetails.institution || "",
  });

  // Form state while editing
  const [formData, setFormData] = useState(profile);

  // When props change (e.g. fetched from backend), sync state
  useEffect(() => {
    const initial = {
      name: mentorName,
      specialization: mentorDetails.specialization || "",
      certificates: mentorDetails.certificates || "",
      occupation: mentorDetails.occupation || "",
      institution: mentorDetails.institution || "",
    };
    setProfile(initial);
    setFormData(initial);
  }, [mentorName, mentorDetails]);

  const handleEditClick = () => {
    setFormData(profile);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    setProfile(formData);
    setIsEditing(false);

    // Notify parent / call API later
    if (onProfileUpdate) {
      onProfileUpdate(formData);
    }
  };

  const displayOrPlaceholder = (value) =>
    value && value.trim() !== "" ? (
      <span className="text-slate-800">{value}</span>
    ) : (
      <span className="text-slate-400 italic text-[11px]">
        Not added yet
      </span>
    );

  return (
    <div className="space-y-3">
      <div>
        <h2 className="text-sm font-semibold text-slate-900">
          Profile & settings
        </h2>
        <p className="text-xs text-slate-500">
          Update your mentor details and see recent transactions.
        </p>
      </div>

      {/* Profile card */}
      <div className="bg-white rounded-2xl p-4 shadow-lg shadow-slate-200">
        {/* Avatar + basic info */}
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-indigo-50 flex items-center justify-center font-bold text-indigo-700 text-lg">
            {profile.name.trim().charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">
              {profile.name}
            </div>
            <div className="text-[11px] text-slate-500">
              Lead mentor · Web & Data programs
            </div>
          </div>
        </div>

        {/* Details (view or edit) */}
        {!isEditing ? (
          <>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <div className="text-[11px] font-medium text-slate-500">
                  Specialisation
                </div>
                <div className="mt-1">
                  {displayOrPlaceholder(profile.specialization)}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-medium text-slate-500">
                  Occupation
                </div>
                <div className="mt-1">
                  {displayOrPlaceholder(profile.occupation)}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-medium text-slate-500">
                  Institution
                </div>
                <div className="mt-1">
                  {displayOrPlaceholder(profile.institution)}
                </div>
              </div>

              <div className="sm:col-span-2">
                <div className="text-[11px] font-medium text-slate-500">
                  Certificates
                </div>
                <div className="mt-1">
                  {displayOrPlaceholder(profile.certificates)}
                </div>
              </div>
            </div>

            <div className="mt-3 flex gap-2 text-xs">
              <button
                className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
                onClick={handleEditClick}
              >
                Edit profile
              </button>
              <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50">
                Manage links
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Edit mode form */}
            <div className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Display name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    placeholder="Mentor name"
                  />
                  <p className="mt-1 text-[10px] text-slate-400">
                    This is your public mentor name, not your username.
                  </p>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Occupation
                  </label>
                  <input
                    type="text"
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    placeholder="e.g. Senior Software Engineer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Specialisation
                  </label>
                  <input
                    type="text"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    placeholder="e.g. MERN stack, DSA, Machine Learning"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Institution / Organisation
                  </label>
                  <input
                    type="text"
                    name="institution"
                    value={formData.institution}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    placeholder="e.g. ABC University / XYZ Pvt Ltd"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Certificates
                </label>
                <textarea
                  name="certificates"
                  value={formData.certificates}
                  onChange={handleChange}
                  rows={3}
                  className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  placeholder="List your key certifications (comma separated or one per line)..."
                />
              </div>
            </div>

            <div className="mt-3 flex gap-2 justify-end text-xs">
              <button
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
                type="button"
                onClick={handleCancel}
              >
                Cancel
              </button>
              <button
                className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
                type="button"
                onClick={handleSave}
              >
                Save changes
              </button>
            </div>
          </>
        )}
      </div>

      {/* Transactions */}
      <div className="bg-white rounded-2xl p-4 shadow-lg shadow-slate-200">
        <h4 className="text-xs font-semibold text-slate-800 mb-2">
          Recent transactions
        </h4>
        <div className="flex flex-col gap-2">
          {transactions.length === 0 ? (
            <div className="text-[11px] text-slate-500 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2">
              No transactions recorded yet.
            </div>
          ) : (
            transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between gap-4 bg-slate-50 rounded-xl px-3 py-2 border border-slate-100 text-xs"
              >
                <div>
                  <div className="font-semibold text-slate-900">
                    {tx.id}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {tx.date} · {tx.course}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-slate-900">
                    {tx.amount}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {tx.status}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
