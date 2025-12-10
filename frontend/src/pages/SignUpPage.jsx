// src/SignupPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { signupApi } from "../api/authApi";

const SignUpPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "STUDENT",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const data = await signupApi(form); // {id,name,email}
      setSuccess(
        `Account created for ${data.name}. Please check your email for OTP verification.`
      );
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data ||
        err?.message ||
        "Signup failed. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-rose-400 via-rose-200 to-white flex items-center justify-center px-4">
      <div
        className={`w-full max-w-md bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 px-6 py-7 transition-all duration-500 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <div className="mb-4">
          <div className="text-[11px] uppercase tracking-[0.25em] text-slate-400 mb-2">
            SkillGenie
          </div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Create your account
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Start learning real-world skills for jobs, internships and growth.
          </p>
        </div>

        {error && (
          <div className="mb-2 text-[11px] rounded-xl border border-rose-200 bg-rose-50 text-rose-700 px-3 py-2">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-2 text-[11px] rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 px-3 py-2">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] text-slate-600 mb-1">
                Full name
              </label>
              <input
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-600 mb-1">
                Email address
              </label>
              <input
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-600 mb-1">
                Password
              </label>
              <input
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                placeholder="Create a strong password"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-600 mb-1">
                I am a
              </label>
              <select
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition"
                name="role"
                value={form.role}
                onChange={handleChange}
              >
                <option value="STUDENT">Student</option>
                <option value="WORKING_PROFESSIONAL">
                  Working Professional
                </option>
                <option value="MENTOR">Mentor</option>
              </select>
            </div>
          </div>

          <button
            className="mt-1 w-full rounded-full bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold py-2.5 shadow-md shadow-rose-300/70 disabled:opacity-70 disabled:cursor-default transition"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <div className="mt-3 text-[11px] text-center text-slate-600">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-rose-500 font-semibold hover:text-rose-600"
          >
            Log in
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
