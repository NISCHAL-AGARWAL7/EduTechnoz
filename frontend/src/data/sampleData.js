// src/data/sampleData.js
const SAMPLE = {
  mentorName: localStorage.getItem("userName") || "Mentor",

  learnersActivityData: [
    { day: "Mon", active: 210 },
    { day: "Tue", active: 260 },
    { day: "Wed", active: 245 },
    { day: "Thu", active: 280 },
    { day: "Fri", active: 320 },
    { day: "Sat", active: 290 },
    { day: "Sun", active: 310 },
  ],

  batchHealthData: [
    { batch: "MERN B7", progress: 78, attendance: 82 },
    { batch: "DA B3", progress: 64, attendance: 75 },
    { batch: "Interview", progress: 68, attendance: 0 },
    { batch: "SysDesign", progress: 25, attendance: 0 },
  ],

  courses: [
    { id: "c1", title: "MERN Full-Stack Career Program", batch: "Batch 7 • 180 learners", status: "LIVE", rating: 4.8, updated: "2 days ago" },
    { id: "c2", title: "Data Analyst Job-Ready Program", batch: "Batch 3 • 120 learners", status: "PUBLISHED", rating: 4.7, updated: "5 days ago" },
    { id: "c3", title: "Interview Communication Booster", batch: "Self-paced • 220 learners", status: "PUBLISHED", rating: 4.6, updated: "1 week ago" },
    { id: "c4", title: "System Design Basics for SDE-1", batch: "Draft • launching soon", status: "DRAFT", rating: 0, updated: "Draft" },
  ],

  liveSessions: [
    { id: "s1", title: "MERN – API & Auth Deep Dive", time: "5:30 PM", batch: "Batch 7", registered: 145, joinUrl: "#" },
    { id: "s2", title: "Data Analyst – SQL Joins workshop", time: "7:00 PM", batch: "Batch 3", registered: 98, joinUrl: "#" },
    { id: "s3", title: "Mock interview slots", time: "8:30 PM", batch: "Multiple", registered: 3, joinUrl: "#" },
  ],

  assignments: [
    { id: "a1", title: "SQL Assignment 2", course: "Data Analyst Job-Ready Program", dueDate: "2025-12-15", submissions: 112, status: "Reviewing" },
    { id: "a2", title: "Auth assignment", course: "MERN Full-Stack Career Program", dueDate: "2025-12-20", submissions: 90, status: "Accepted" },
  ],

  batches: [
    { id: "b1", name: "Batch 7", course: "MERN Program", learners: 180, active: 145 },
    { id: "b2", name: "Batch 3", course: "Data Analyst", learners: 120, active: 98 },
    { id: "b3", name: "Self-paced", course: "Interview Booster", learners: 220, active: 120 },
  ],

  doubts: [
    { id: "d1", q: "Getting 401 on protected route even after login token.", course: "MERN Program", time: "12 min ago", status: "Pending" },
    { id: "d2", q: "Confused between LEFT JOIN and INNER JOIN output.", course: "Data Analyst Program", time: "35 min ago", status: "Pending" },
    { id: "d3", q: "How to structure STAR stories for HR interviews?", course: "Interview Communication Booster", time: "1 hr ago", status: "Pending" },
  ],

  leaderboard: [
    { name: "Riya", points: 1240, course: "MERN" },
    { name: "Saurabh", points: 1100, course: "Data Analyst" },
    { name: "Meera", points: 980, course: "Interview Booster" },
  ],

  studentsByCourse: [
    {
      course: "MERN Full-Stack Career Program",
      batch: "Batch 7",
      learners: [
        { name: "Riya Sharma", email: "riya.mern@example.com", progress: "76%", lastSeen: "2 hours ago" },
        { name: "Aditya Verma", email: "adi.dev@example.com", progress: "64%", lastSeen: "30 mins ago" },
      ],
    },
    {
      course: "Data Analyst Job-Ready Program",
      batch: "Batch 3",
      learners: [
        { name: "Saurabh Singh", email: "saurabh.da@example.com", progress: "81%", lastSeen: "Just now" },
      ],
    },
  ],

  transactions: [
    { id: "#TXN-1023", date: "08 Dec 2025", course: "MERN Full-Stack", amount: "₹18,750", status: "Settled" },
    { id: "#TXN-1022", date: "07 Dec 2025", course: "Data Analyst", amount: "₹9,999", status: "Settled" },
  ],
};

export default SAMPLE;
