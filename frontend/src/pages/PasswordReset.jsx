// src/pages/PasswordReset.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { requestPasswordResetApi, resetPasswordApi } from "../api/authApi";

const PasswordReset = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state || {};

  const [mode, setMode] = useState(locationState.token ? "confirm" : "request");
  const [email, setEmail] = useState(locationState.email || "");
  const [token, setToken] = useState(locationState.token || "");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const passwordStrength = (p) => {
    if (!p) return 0;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score; // 0..4
  };

  const onRequestReset = async (e) => {
    e?.preventDefault();
    setError(null);
    setMessage(null);

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      const res = await requestPasswordResetApi(email.trim());
      setMessage(
        res?.message ||
          "If that email is registered, we sent a reset token or OTP. Check your inbox (and spam)."
      );
      setMode("confirm");
    } catch (err) {
      console.error(err);
      setError(
        err?.response?.data?.message ||
          "Something went wrong while sending reset instructions. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const onSubmitNewPassword = async (e) => {
    e?.preventDefault();
    setError(null);
    setMessage(null);

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!token) {
      setError("Please enter the token/OTP you received via email.");
      return;
    }
    if (newPassword.length < 8) {
      setError("New password should be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Password and confirm password do not match.");
      return;
    }

    try {
      setLoading(true);
      const res = await resetPasswordApi({ token: token.trim(), newPassword });
      setMessage(
        res?.message || "Password reset successful. Please log in."
      );
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      console.error(err);
      setError(
        err?.response?.data?.message ||
          "Failed to reset password. Token may be invalid/expired."
      );
    } finally {
      setLoading(false);
    }
  };

  const strength = passwordStrength(newPassword);
  const strengthLabels = ["Very weak", "Weak", "Okay", "Good", "Strong"];
  const strengthColors = [
    "bg-rose-600",
    "bg-amber-500",
    "bg-amber-400",
    "bg-emerald-400",
    "bg-emerald-500",
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div
        className={`w-full max-w-xl bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg transition-all duration-500 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-100">
              {mode === "request" ? "Reset your password" : "Set a new password"}
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              {mode === "request"
                ? "Enter the email that's linked to your account. We'll send a reset token or link."
                : "Paste the token/OTP you received via email, then choose a new password."}
            </p>
          </div>
          <div className="text-xs text-slate-500">SkillGenie</div>
        </div>

        {message && (
          <div className="mt-4 p-3 rounded-md bg-emerald-900/40 border border-emerald-700 text-emerald-300 text-xs">
            {message}
          </div>
        )}
        {error && (
          <div className="mt-4 p-3 rounded-md bg-rose-900/40 border border-rose-700 text-rose-300 text-xs">
            {error}
          </div>
        )}

        {mode === "request" && (
          <form onSubmit={onRequestReset} className="mt-4 space-y-4">
            <label className="block">
              <div className="text-xs text-slate-300 mb-1">Email</div>
              <input
                type="email"
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>

            <div className="flex items-center gap-2">
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 rounded-md text-white font-medium text-sm transition"
              >
                {loading ? "Sending..." : "Send reset instructions"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode("confirm");
                  setMessage(null);
                  setError(null);
                }}
                className="px-3 py-2 border border-slate-700 text-slate-300 rounded-md hover:bg-slate-800 text-xs"
              >
                I already have a token
              </button>
            </div>
          </form>
        )}

        {mode === "confirm" && (
          <form onSubmit={onSubmitNewPassword} className="mt-4 space-y-4">
            <label className="block">
              <div className="text-xs text-slate-300 mb-1">
                Email (used for reset)
              </div>
              <input
                type="email"
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>

            <label className="block">
              <div className="text-xs text-slate-300 mb-1">Token / OTP</div>
              <input
                type="text"
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Paste the token or OTP from your email"
                required
              />
            </label>

            <label className="block">
              <div className="flex items-baseline justify-between">
                <div className="text-xs text-slate-300 mb-1">
                  New password
                </div>
                <div className="text-xs text-slate-400 mb-1">
                  {newPassword ? (
                    <>
                      <span className="mr-2">
                        {strengthLabels[strength]}
                      </span>
                      <span
                        className={`inline-block w-20 h-1 rounded-full ${
                          strengthColors[
                            Math.max(0, Math.min(4, strength))
                          ]
                        }`}
                      />
                    </>
                  ) : (
                    "min 8 chars"
                  )}
                </div>
              </div>
              <input
                type="password"
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                required
                minLength={8}
                autoComplete="new-password"
              />
            </label>

            <label className="block">
              <div className="text-xs text-slate-300 mb-1">
                Confirm new password
              </div>
              <input
                type="password"
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                required
                minLength={8}
                autoComplete="new-password"
              />
            </label>

            <div className="flex items-center gap-2">
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 rounded-md text-white font-medium text-sm transition"
              >
                {loading ? "Resetting..." : "Reset password"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode("request");
                  setMessage(null);
                  setError(null);
                }}
                className="px-3 py-2 border border-slate-700 text-slate-300 rounded-md hover:bg-slate-800 text-xs"
              >
                Back to request
              </button>
            </div>
          </form>
        )}

        <div className="mt-6 text-xs text-slate-500">
          Tip: If you requested a reset and don't see an email, check spam or
          wait a few minutes. If the token expires, request another one.
        </div>
      </div>
    </div>
  );
};

export default PasswordReset;
