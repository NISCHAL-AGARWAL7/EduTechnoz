// src/LandingPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        :root {
          --pink: #d96a87;
          --pink-dark: #c35774;
          --dark: #07372f;
          --bg: #f9fafb;
          --max-width: 1200px;
        }

        * {
          box-sizing: border-box;
        }

        html, body, #root {
          margin: 0;
          padding: 0;
          height: 100%;
          width: 100%;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          background: var(--bg);
        }

        body {
          overflow-x: hidden;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        .page {
          width: 100%;
        }

        /* NAVBAR */
        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 70px;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 6px rgba(0,0,0,0.04);
          z-index: 100;
        }

        .nav-inner {
          width: 100%;
          max-width: var(--max-width);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 20px;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 700;
          cursor: pointer;
        }

        .nav-logo-icon {
          color: var(--pink);
          font-weight: 800;
        }

        .nav-links {
          display: flex;
          gap: 32px;
          font-size: 14px;
          letter-spacing: 0.08em;
        }

        .nav-links button {
          background: none;
          border: none;
          padding: 0;
          font: inherit;
          cursor: pointer;
          color: inherit;
        }

        .nav-login-btn {
          padding: 8px 26px;
          border-radius: 999px;
          border: none;
          background: var(--pink);
          color: white;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 3px 6px rgba(0,0,0,0.2);
        }

        .nav-login-btn:hover {
          background: var(--pink-dark);
        }

        /* HERO */
        .hero {
          width: 100%;
          min-height: 100vh;
          background: var(--pink);
          color: #ffffff;
          display: flex;
          justify-content: center;
          padding-top: 70px; /* nav height */
        }

        .hero-inner {
          max-width: var(--max-width);
          width: 100%;
          padding: 60px 20px 80px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          padding: 8px 18px;
          border-radius: 999px;
          background: rgba(255,255,255,0.25);
          backdrop-filter: blur(6px);
          font-size: 14px;
          margin-bottom: 18px;
        }

        .hero-title {
          font-size: clamp(2.4rem, 4vw, 3.4rem);
          line-height: 1.15;
          font-weight: 800;
          max-width: 620px;
          margin: 0 0 16px;
        }

        .hero-subtitle {
          font-size: 1.05rem;
          font-weight: 300;
          opacity: 0.95;
          max-width: 680px;
          margin-bottom: 32px;
        }

        .hero-btn {
          padding: 14px 42px;
          border-radius: 999px;
          border: none;
          background: #ffffff;
          color: #000000;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          box-shadow: 0 4px 10px rgba(0,0,0,0.25);
          margin-bottom: 40px;
        }

        .hero-btn:hover {
          background: #f4f4f4;
        }

        .hero-stats {
          display: flex;
          gap: 40px;
          margin-bottom: 40px;
          font-size: 0.95rem;
        }

        .hero-stat-label {
          opacity: 0.9;
          font-size: 0.8rem;
        }

        .hero-banner {
          width: 340px;
          height: 230px;
          border-radius: 22px;
          border: 2px dashed rgba(255,255,255,0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
          opacity: 0.9;
        }

        /* SECTION BASE */
        section {
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .section-inner {
          max-width: var(--max-width);
          width: 100%;
          padding: 70px 20px;
        }

        .section-title {
          font-size: 2rem;
          font-weight: 700;
          color: var(--dark);
          text-align: center;
          margin-bottom: 8px;
        }

        .section-subtitle {
          text-align: center;
          color: #555;
          font-size: 0.95rem;
          margin-bottom: 36px;
        }

        /* COMPANIES */
        .companies-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 18px;
          align-items: center;
        }

        .company-pill {
          border-radius: 999px;
          border: 1px solid #eee;
          padding: 10px 18px;
          text-align: center;
          font-size: 0.9rem;
          background: #ffffff;
        }

        /* MENTOR */
        .mentor-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
          gap: 40px;
          align-items: center;
        }

        .tag-pill {
          display: inline-flex;
          padding: 8px 18px;
          border-radius: 999px;
          background: #fff7ea;
          color: #f2994a;
          font-size: 0.85rem;
          margin-bottom: 16px;
        }

        .mentor-heading {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--dark);
          margin-bottom: 12px;
        }

        .mentor-text {
          font-size: 0.98rem;
          line-height: 1.7;
          color: #333;
        }

        .mentor-photo {
          width: 100%;
          min-height: 260px;
          border-radius: 26px;
          background: #f3f3f3;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #777;
          font-size: 0.95rem;
        }

        /* WHY LEARN BLOCK */
        .why-block {
          background: var(--pink);
          border-radius: 32px;
          padding: 40px 30px;
          color: #ffffff;
        }

        .why-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 26px;
        }

        .why-item-title {
          font-weight: 700;
          margin-bottom: 6px;
        }

        .why-item-text {
          font-size: 0.9rem;
          opacity: 0.95;
        }

        /* COMPARISON TABLE */
        .compare-table {
          width: 100%;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid #f7dbe1;
          border-collapse: collapse;
        }

        .compare-table th,
        .compare-table td {
          padding: 14px 16px;
          font-size: 0.9rem;
          border-bottom: 1px solid #f5e4e8;
        }

        .compare-table thead {
          background: #fde6ec;
        }

        .compare-table-row:nth-child(even) {
          background: #fff6f8;
        }

        .check {
          color: #0c8c4b;
          font-weight: 700;
        }

        .cross {
          color: #c0392b;
          font-weight: 700;
        }

        /* SOCIAL CARDS */
        .social-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 22px;
        }

        .social-card {
          background: #ffffff;
          border-radius: 24px;
          padding: 28px 20px;
          text-align: center;
          box-shadow: 0 10px 26px rgba(15,23,42,0.08);
        }

        .social-icon {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: #fff;
          margin: 0 auto 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }

        .social-number {
          font-size: 1.6rem;
          font-weight: 800;
          margin-bottom: 4px;
        }

        .social-label {
          font-size: 0.8rem;
          letter-spacing: 0.12em;
        }

        .social-btn {
          margin-top: 14px;
          border-radius: 999px;
          padding: 8px 28px;
          border: 1px solid var(--pink);
          background: transparent;
          color: var(--pink);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
        }

        /* COURSES */
        .courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 24px;
        }

        .course-card {
          background: #ffffff;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 12px 30px rgba(15,23,42,0.12);
          display: flex;
          flex-direction: column;
        }

        .course-banner {
          height: 190px;
          background: #333;
          color: #eee;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
        }

        .course-content {
          padding: 18px 18px 20px;
        }

        .course-title {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .course-subtitle {
          font-size: 0.85rem;
          color: #555;
          margin-bottom: 12px;
        }

        .course-price-row {
          display: flex;
          align-items: baseline;
          gap: 10px;
          margin-bottom: 14px;
        }

        .course-price {
          color: var(--pink);
          font-weight: 800;
        }

        .course-old-price {
          text-decoration: line-through;
          font-size: 0.85rem;
          color: #999;
        }

        .course-btn {
          border-radius: 999px;
          border: none;
          width: 100%;
          padding: 10px;
          background: var(--pink);
          color: #ffffff;
          font-weight: 600;
          cursor: pointer;
        }

        .course-btn:hover {
          background: var(--pink-dark);
        }

        /* CERTIFICATE */
        .certificate-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
          gap: 36px;
          align-items: center;
        }

        .certificate-text {
          font-size: 0.96rem;
          line-height: 1.7;
          color: #444;
        }

        .certificate-card {
          width: 100%;
          min-height: 250px;
          border-radius: 22px;
          border: 3px solid #e0d3b8;
          background: #fbf5e7;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #85724a;
          font-size: 0.95rem;
        }

        /* TESTIMONIALS */
        .testimonials {
          background: var(--pink);
          color: #ffffff;
        }

        .testimonial-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 22px;
        }

        .testimonial-card {
          background: #ffffff;
          color: #222;
          border-radius: 24px;
          padding: 20px 18px;
          font-size: 0.9rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .testimonial-footer {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 16px;
        }

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #f3f3f3;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
        }

        /* FOOTER */
        .footer {
          padding: 18px;
          text-align: center;
          font-size: 0.8rem;
          color: #777;
          background: #fafafa;
        }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }
          .hero-inner {
            padding-top: 40px;
          }
          .hero-stats {
            flex-direction: column;
            gap: 16px;
          }
          .hero-banner {
            width: 100%;
            max-width: 360px;
          }
          .mentor-grid,
          .certificate-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="page">
        {/* NAVBAR */}
        <header className="nav">
          <div className="nav-inner">
            <div className="nav-logo" onClick={() => navigate("/")}>
              <span className="nav-logo-icon">&lt;/&gt;</span>
              <span>SkillGenie</span>
            </div>
            <nav className="nav-links">
              <button onClick={() => scrollToId("about")}>ABOUT</button>
              <button onClick={() => scrollToId("courses")}>COURSES</button>
              <button onClick={() => scrollToId("tracks")}>CAREER TRACKS</button>
              <button onClick={() => scrollToId("contact")}>CONTACT</button>
            </nav>
            <button className="nav-login-btn" onClick={() => navigate("/login")}>
              Log In
            </button>
          </div>
        </header>

        {/* HERO */}
        <main>
          <section className="hero">
            <div className="hero-inner">
              <div className="badge">✨ For students & working professionals</div>
              <h1 className="hero-title">
                Learn Skills That
                <br />
                Get You Hired.
              </h1>
              <p className="hero-subtitle">
                Job-focused video programs, projects and mentorship to grow in your field —
                whether you’re in college or already working.
              </p>
              <button className="hero-btn" onClick={() => navigate("/signup")}>
                Start Learning – It’s Free To Join
              </button>

              <div className="hero-stats">
                <div>
                  <div style={{ fontSize: "1.4rem", fontWeight: 700 }}>10k+</div>
                  <div className="hero-stat-label">Learners upskilled</div>
                </div>
                <div>
                  <div style={{ fontSize: "1.4rem", fontWeight: 700 }}>4.8 / 5 ⭐</div>
                  <div className="hero-stat-label">Average course rating</div>
                </div>
              </div>

              <div className="hero-banner">Hero Illustration / Banner Image</div>
            </div>
          </section>

          {/* COMPANIES */}
          <section id="about">
            <div className="section-inner">
              <h2 className="section-title">Our learners have cracked roles at</h2>
              <p className="section-subtitle">
                From internships to full-time offers in both product and service-based companies.
              </p>
              <div className="companies-grid">
                {[
                  "TCS",
                  "Infosys",
                  "Accenture",
                  "Cognizant",
                  "Samsung",
                  "Paytm",
                  "Capgemini",
                  "HCL",
                  "Siemens",
                ].map((c) => (
                  <div key={c} className="company-pill">
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* MENTOR */}
          <section>
            <div className="section-inner">
              <div className="mentor-grid">
                <div>
                  <div className="tag-pill">✨ Meet your mentor</div>
                  <h3 className="mentor-heading">Ankit Verma – Founder, SkillGenie</h3>
                  <p className="mentor-text">
                    I’m a software engineer and mentor who loves turning confusion into clarity.
                    At SkillGenie, we design step-by-step programs that take you from basics to
                    building real projects, so you can confidently apply for SDE, data and modern
                    office roles.
                  </p>
                </div>
                <div className="mentor-photo">Mentor / Team Photo</div>
              </div>
            </div>
          </section>

          {/* WHY LEARN */}
          <section>
            <div className="section-inner">
              <h2 className="section-title">Why learn with SkillGenie?</h2>
              <p className="section-subtitle">
                One platform for both college students and working professionals to stay
                industry-ready.
              </p>
              <div className="why-block">
                <div className="why-grid">
                  <div>
                    <div className="why-item-title">Real-world curriculum</div>
                    <div className="why-item-text">
                      Learn skills you’ll actually use at work: MERN, APIs, SQL, Excel dashboards,
                      communication and more.
                    </div>
                  </div>
                  <div>
                    <div className="why-item-title">Interview & career focus</div>
                    <div className="why-item-text">
                      Get coding patterns, DSA practice, mock interviews and complete roadmaps for
                      roles like SDE or Data Analyst.
                    </div>
                  </div>
                  <div>
                    <div className="why-item-title">Mentor-led support</div>
                    <div className="why-item-text">
                      Ask doubts under lessons, get feedback on assignments and stay on track with
                      progress reminders.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* COMPARISON */}
          <section>
            <div className="section-inner">
              <h2 className="section-title">How we are different</h2>
              <table className="compare-table">
                <thead>
                  <tr>
                    <th></th>
                    <th style={{ color: "var(--pink)" }}>SkillGenie</th>
                    <th>Generic courses</th>
                    <th>Random free content</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    "Structured role-based roadmap",
                    "Hands-on projects with review",
                    "Doubt support & discussion",
                    "Practice portal and quizzes",
                    "Progress tracking & reminders",
                    "Placement & role-change guidance",
                  ].map((item, idx) => (
                    <tr key={item} className="compare-table-row">
                      <td>{item}</td>
                      <td className="check">✔</td>
                      <td className={idx <= 2 ? "check" : "cross"}>{idx <= 2 ? "✔" : "✖"}</td>
                      <td className={idx === 0 ? "check" : "cross"}>{idx === 0 ? "✔" : "✖"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* SOCIALS / CONTACT */}
          <section id="contact">
            <div className="section-inner">
              <h2 className="section-title">Learn with us beyond the classroom</h2>
              <p className="section-subtitle">
                We share free tips, mini-lessons and hiring updates across all platforms.
              </p>
              <div className="social-grid">
                {[
                  { name: "YouTube", count: "80k+", label: "LEARNING COMMUNITY", action: "Subscribe" },
                  { name: "Telegram", count: "15k+", label: "DOUBT GROUP", action: "Join" },
                  { name: "LinkedIn", count: "10k+", label: "CAREER CONTENT", action: "Follow" },
                  { name: "Instagram", count: "120k+", label: "DAILY REELS & SNIPPETS", action: "Follow" },
                ].map((s) => (
                  <div key={s.name} className="social-card">
                    <div className="social-icon">{s.name[0]}</div>
                    <div className="social-number">{s.count}</div>
                    <div className="social-label">{s.label}</div>
                    <button className="social-btn">{s.action.toUpperCase()}</button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* COURSES / TRACKS */}
          <section id="courses">
            <div className="section-inner">
              <h2 className="section-title">Flagship programs</h2>
              <p className="section-subtitle">
                Mentor-supported programs designed for real outcomes and job-ready skills.
              </p>
              <div className="courses-grid">
                {[
                  {
                    title: "MERN Full-Stack Career Program",
                    subtitle:
                      "From basics to deployment with projects, Git, system design, interviews and resume help.",
                    price: "₹5,999",
                    oldPrice: "₹14,999",
                  },
                  {
                    title: "Data Analyst Job-Ready Program",
                    subtitle:
                      "Excel, SQL, Power BI, dashboards and case studies tailored for analyst roles.",
                    price: "₹4,999",
                    oldPrice: "₹11,999",
                  },
                ].map((c) => (
                  <div key={c.title} className="course-card">
                    <div className="course-banner">Program banner image</div>
                    <div className="course-content">
                      <div className="course-title">{c.title}</div>
                      <div className="course-subtitle">{c.subtitle}</div>
                      <div className="course-price-row">
                        <span className="course-price">{c.price}</span>
                        <span className="course-old-price">{c.oldPrice}</span>
                      </div>
                      <button className="course-btn" onClick={() => navigate("/signup")}>
                        Book your seat now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* TRACKS (anchor for nav) */}
          <section id="tracks">
            <div className="section-inner">
              <h2 className="section-title">Career tracks</h2>
              <p className="section-subtitle">
                Guided paths combining multiple courses to take you from beginner to job-ready.
              </p>
              <div className="courses-grid">
                {[
                  {
                    title: "Frontend Developer Track",
                    subtitle:
                      "HTML, CSS, JavaScript, React, projects, system design basics and interview prep.",
                  },
                  {
                    title: "Data Analyst Track",
                    subtitle:
                      "Excel, SQL, Power BI, problem-solving, dashboards and storytelling with data.",
                  },
                  {
                    title: "Placement Prep Track",
                    subtitle:
                      "Aptitude, DSA patterns, interview communication and complete placement roadmap.",
                  },
                ].map((t) => (
                  <div key={t.title} className="course-card">
                    <div className="course-content">
                      <div className="course-title">{t.title}</div>
                      <div className="course-subtitle">{t.subtitle}</div>
                      <button className="course-btn" onClick={() => navigate("/signup")}>
                        Start this track
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CERTIFICATE */}
          <section>
            <div className="section-inner">
              <div className="certificate-grid">
                <div>
                  <div className="tag-pill">✨ Get certified</div>
                  <h3 className="mentor-heading">SkillGenie completion certificates</h3>
                  <p className="certificate-text">
                    Every structured course and flagship program includes a completion certificate.
                    Add it to your resume, LinkedIn or internal appraisal to prove your learning
                    hours, skills and hands-on projects to hiring managers and team leads.
                  </p>
                </div>
                <div className="certificate-card">Certificate design image</div>
              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section className="testimonials">
            <div className="section-inner">
              <h2 className="section-title" style={{ color: "#fff" }}>
                What our learners say 💖
              </h2>
              <div className="testimonial-grid">
                {[
                  {
                    name: "Riya",
                    role: "Final year CSE student",
                    text: "The MERN roadmap gave me a clear structure. I used the same projects in my college work and portfolio and cracked an SDE role.",
                  },
                  {
                    name: "Saurabh",
                    role: "Support engineer → Developer",
                    text: "I was working in support but wanted dev. After finishing the program and projects, I switched into a developer team in my company.",
                  },
                  {
                    name: "Meera",
                    role: "Operations analyst",
                    text: "The Data Analyst track made Excel, SQL and dashboards very practical. I now own reporting for my team and got a solid hike.",
                  },
                ].map((t) => (
                  <div key={t.name} className="testimonial-card">
                    <div>{t.text}</div>
                    <div className="testimonial-footer">
                      <div className="avatar">{t.name[0]}</div>
                      <div>
                        <div style={{ fontWeight: 600 }}>{t.name}</div>
                        <div style={{ fontSize: "0.75rem", color: "#666" }}>{t.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="footer">
          © {new Date().getFullYear()} SkillGenie • Learn real-world skills. Grow your career.
        </footer>
      </div>
    </>
  );
};

export default LandingPage;
