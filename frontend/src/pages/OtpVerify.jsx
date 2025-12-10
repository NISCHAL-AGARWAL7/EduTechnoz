// src/pages/OtpVerify.jsx
import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { requestPasswordResetApi, verifyResetOtpApi } from "../api/authApi";

const OTP_LENGTH = 6;
const RESEND_DELAY = 60; // seconds

const OtpVerify = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const prefilledEmail = (location.state && location.state.email) || "";

  const [email, setEmail] = useState(prefilledEmail);
  const [otpValues, setOtpValues] = useState(() => Array(OTP_LENGTH).fill(""));
  const [activeIndex, setActiveIndex] = useState(0);

  const inputsRef = useRef([]);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [countdown, setCountdown] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (prefilledEmail) startCountdown();
    inputsRef.current[0]?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let t;
    if (countdown > 0) {
      t = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(t);
  }, [countdown]);

  const startCountdown = () => setCountdown(RESEND_DELAY);

  const handleOtpChange = (val, idx) => {
    if (val.length > 1) {
      const cleaned = val.replace(/\D/g, "").slice(0, OTP_LENGTH);
      if (!cleaned) return;
      const arr = Array(OTP_LENGTH).fill("");
      for (let i = 0; i < cleaned.length; i++) arr[i] = cleaned[i];
      setOtpValues(arr);
      const next = Math.min(cleaned.length, OTP_LENGTH - 1);
      setActiveIndex(next);
      inputsRef.current[next]?.focus();
      return;
    }

    if (!/^\d?$/.test(val)) return;
    const nextOtp = [...otpValues];
    nextOtp[idx] = val;
    setOtpValues(nextOtp);

    if (val && idx < OTP_LENGTH - 1) {
      inputsRef.current[idx + 1]?.focus();
      setActiveIndex(idx + 1);
    }
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace") {
      if (otpValues[idx]) {
        const nextOtp = [...otpValues];
        nextOtp[idx] = "";
        setOtpValues(nextOtp);
        setActiveIndex(idx);
      } else if (idx > 0) {
        inputsRef.current[idx - 1]?.focus();
        const nextOtp = [...otpValues];
        nextOtp[idx - 1] = "";
        setOtpValues(nextOtp);
        setActiveIndex(idx - 1);
      }
    } else if (e.key === "ArrowLeft" && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    } else if (e.key === "ArrowRight" && idx < OTP_LENGTH - 1) {
      inputsRef.current[idx + 1]?.focus();
    }
  };

  const assembledOtp = otpValues.join("");

  const onVerify = async (e) => {
    e?.preventDefault();
    setError(null);
    setMessage(null);

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (assembledOtp.length !== OTP_LENGTH) {
      setError(`Please enter the ${OTP_LENGTH}-digit OTP.`);
      return;
    }

    try {
      setLoading(true);
      const res = await verifyResetOtpApi(email.trim(), assembledOtp);
      const token = res?.token || assembledOtp;
      setMessage("OTP verified — redirecting to set a new password...");
      setTimeout(() => {
        navigate("/reset-password", { state: { email: email.trim(), token } });
      }, 600);
    } catch (err) {
      console.error(err);
      setError(
        err?.response?.data?.message ||
          "OTP verification failed. It may be incorrect or expired."
      );
    } finally {
      setLoading(false);
    }
  };

  const onResend = async () => {
    setError(null);
    setMessage(null);
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter a valid email to resend OTP.");
      return;
    }
    try {
      setResendLoading(true);
      await requestPasswordResetApi(email.trim());
      setMessage("OTP resent — check your email (and spam).");
      startCountdown();
      setOtpValues(Array(OTP_LENGTH).fill(""));
      setActiveIndex(0);
      inputsRef.current[0]?.focus();
    } catch (err) {
      console.error(err);
      setError(
        err?.response?.data?.message ||
          "Failed to resend OTP. Try again later."
      );
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div
        className={`w-full max-w-lg bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg transition-all duration-500 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-100">Enter OTP</h1>
            <p className="text-sm text-slate-400 mt-1">
              We sent a {OTP_LENGTH}-digit code to your email. Paste it here to
              verify.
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

        <form onSubmit={onVerify} className="mt-4 space-y-4">
          <label className="block">
            <div className="text-xs text-slate-300 mb-1">Email</div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              placeholder="you@example.com"
              required
            />
          </label>

          <div>
            <div className="text-xs text-slate-300 mb-2">OTP</div>
            <div className="flex gap-2">
              {otpValues.map((v, i) => (
                <input
                  key={i}
                  ref={(el) => (inputsRef.current[i] = el)}
                  type="text"
                  inputMode="numeric"
                  pattern="\d*"
                  maxLength={1}
                  value={v}
                  onChange={(e) => handleOtpChange(e.target.value, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  onFocus={() => setActiveIndex(i)}
                  className={`w-12 h-12 md:w-14 md:h-14 bg-slate-800 border ${
                    activeIndex === i ? "border-indigo-500" : "border-slate-700"
                  } text-center text-lg md:text-xl rounded-lg text-slate-100 focus:outline-none`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 rounded-md text-white font-medium text-sm transition"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              type="button"
              onClick={onResend}
              disabled={countdown > 0 || resendLoading}
              className={`px-3 py-2 rounded-md text-xs border ${
                countdown > 0
                  ? "border-slate-700 text-slate-500 bg-slate-900/40"
                  : "border-indigo-600 text-indigo-300 bg-indigo-600/5 hover:bg-indigo-600/10"
              } disabled:opacity-60`}
            >
              {resendLoading
                ? "Resending..."
                : countdown > 0
                ? `Resend in ${countdown}s`
                : "Resend OTP"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/forgot-password")}
              className="ml-auto text-xs text-slate-400 hover:text-slate-200"
            >
              Back to request
            </button>
          </div>
        </form>

        <div className="mt-6 text-xs text-slate-500">
          Tip: If you don't receive the OTP, check spam/junk. For trouble,
          contact support.
        </div>
      </div>
    </div>
  );
};

export default OtpVerify;
