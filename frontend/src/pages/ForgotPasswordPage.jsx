// src/ForgotPasswordPage.jsx
import React, { useState, useEffect } from "react";
import {
  resetPasswordSendOtpApi,
  resetPasswordVerifyOtpApi,
  resetPasswordApi,
} from "../api/authApi";
import { useNavigate } from "react-router-dom";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1: email, 2: otp, 3: new password
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");
    setLoading(true);
    try {
      const res = await resetPasswordSendOtpApi(email);
      setMsg(res?.message || "OTP sent to your email.");
      setStep(2);
    } catch (err) {
      const m =
        err?.response?.data?.message ||
        err?.response?.data ||
        err?.message ||
        "Failed to send OTP.";
      setError(m);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");
    setLoading(true);
    try {
      const res = await resetPasswordVerifyOtpApi(email, otp);
      const maybeToken = res?.token || res; // support both token or plain msg
      setToken(maybeToken);
      setMsg("OTP verified. Please set your new password.");
      setStep(3);
    } catch (err) {
      const m =
        err?.response?.data?.message ||
        err?.response?.data ||
        err?.message ||
        "Invalid OTP. Please try again.";
      setError(m);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");
    setLoading(true);
    try {
      const res = await resetPasswordApi(token, newPassword);
      setMsg(
        res?.message || res || "Password reset successfully. Redirecting…"
      );
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      const m =
        err?.response?.data?.message ||
        err?.response?.data ||
        err?.message ||
        "Failed to reset password.";
      setError(m);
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
          <h1 className="text-xl font-semibold text-slate-900">
            Reset your password
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            We’ll help you reset your password using OTP sent to your email.
          </p>
        </div>

        {error && (
          <div className="mb-2 text-[11px] rounded-xl border border-rose-200 bg-rose-50 text-rose-700 px-3 py-2">
            {error}
          </div>
        )}
        {msg && (
          <div className="mb-2 text-[11px] rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 px-3 py-2">
            {msg}
          </div>
        )}

        {step === 1 && (
          <form onSubmit={handleSendOtp} className="space-y-3">
            <div className="text-[11px] text-slate-500 mb-1">
              Step 1 of 3 — Enter your registered email.
            </div>
            <div>
              <label className="block text-[11px] text-slate-600 mb-1">
                Email address
              </label>
              <input
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
              />
            </div>
            <button
              className="mt-1 w-full rounded-full bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold py-2.5 shadow-md shadow-rose-300/70 disabled:opacity-70 disabled:cursor-default transition"
              type="submit"
              disabled={loading}
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyOtp} className="space-y-3">
            <div className="text-[11px] text-slate-500 mb-1">
              Step 2 of 3 — Enter the OTP sent to {email}.
            </div>
            <div>
              <label className="block text-[11px] text-slate-600 mb-1">
                OTP
              </label>
              <input
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                placeholder="Enter the OTP"
              />
            </div>
            <button
              className="mt-1 w-full rounded-full bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold py-2.5 shadow-md shadow-rose-300/70 disabled:opacity-70 disabled:cursor-default transition"
              type="submit"
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleResetPassword} className="space-y-3">
            <div className="text-[11px] text-slate-500 mb-1">
              Step 3 of 3 — Set your new password.
            </div>
            <div>
              <label className="block text-[11px] text-slate-600 mb-1">
                New password
              </label>
              <input
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                placeholder="Enter your new password"
              />
            </div>
            <button
              className="mt-1 w-full rounded-full bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold py-2.5 shadow-md shadow-rose-300/70 disabled:opacity-70 disabled:cursor-default transition"
              type="submit"
              disabled={loading}
            >
              {loading ? "Updating..." : "Reset password"}
            </button>
          </form>
        )}

        <div className="mt-3 text-[11px] text-center text-slate-600">
          Remembered it?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-rose-500 font-semibold hover:text-rose-600"
          >
            Go back to login
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
