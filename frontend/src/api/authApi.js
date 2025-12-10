// src/api/authApi.js
import axios from "axios";

const BASE_URL = "http://localhost:8080"; // change if needed

export const signupApi = async (payload) => {
  // payload: { name, email, password, role }
  const res = await axios.post(`${BASE_URL}/auth/signup`, payload);
  return res.data; // SignupResponseDto
};

export const loginApi = async (payload) => {
  // payload: { email, password }
  const res = await axios.post(`${BASE_URL}/auth/login`, payload);
  return res.data; // LoginResponseDto
};

// optional: OTP for signup
export const verifySignupOtpApi = async (email, otp) => {
  const res = await axios.post(`${BASE_URL}/auth/verifyOtp`, null, {
    params: { email, otp },
  });
  return res.data;
};

/* ========= Password reset (unified) ========= */

// 1) request OTP / reset token
export const requestPasswordResetApi = async (email) => {
  // maps to your /auth/send-Otp endpoint
  const res = await axios.post(`${BASE_URL}/auth/send-Otp`, null, {
    params: { email },
  });
  return res.data; // e.g. { message: "OTP sent" }
};

// 2) verify OTP
export const verifyResetOtpApi = async (email, otp) => {
  // maps to your /auth/verify-Otp endpoint
  const res = await axios.post(`${BASE_URL}/auth/verify-Otp`, null, {
    params: { email, otp },
  });
  return res.data; // may be { token: "...", message: "OK" } or simple text
};

// 3) reset password
// Supports both: resetPasswordApi(token, newPassword)
// and:          resetPasswordApi({ token, newPassword })
export const resetPasswordApi = async (arg1, arg2) => {
  let token, newPassword;

  if (typeof arg1 === "object") {
    token = arg1.token;
    newPassword = arg1.newPassword;
  } else {
    token = arg1;
    newPassword = arg2;
  }

  const res = await axios.post(`${BASE_URL}/auth/reset-password`, null, {
    params: { token, newPassword },
  });
  return res.data; // "Password reset successfully" etc
};

export const createCourse = async (courseData) => {
  const res = await API.post("/courses", courseData);
  return res.data;
};

export const getCourseDetails = async (courseId) => {
  const res = await API.get(`/courses/${courseId}`);
  return res.data; // expected { course: {...}, videos: [...] } or similar
};

// start live session for a course
export const startLiveClass = async (courseId) => {
  const res = await API.post(`/courses/${courseId}/live`);
  return res.data; // can contain liveUrl, meetingId, etc.
};
/* Backwards-compatible aliases used in ForgotPasswordPage */


export const createAssignment = async (courseId, assignmentData) => {
  const res = await API.post(`/courses/${courseId}/assignments`, assignmentData);
  return res.data; // you can return created assignment from backend
};

export const uploadVideoNotes = async (courseId, videoId, formData) => {
  // formData contains notesFile
  const res = await API.post(
    `/courses/${courseId}/videos/${videoId}/notes`,
    formData
    // axios will set the correct multipart/form-data headers
  );
  return res.data;
};

export const resetPasswordSendOtpApi = requestPasswordResetApi;
export const resetPasswordVerifyOtpApi = verifyResetOtpApi;
