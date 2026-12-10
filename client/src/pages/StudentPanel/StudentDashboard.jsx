import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
  Activity, Trophy, CalendarDays, LogOut, UserRound,
  Menu, X, Home, Medal, ArrowUpRight, Dumbbell,
  Target, Volleyball, Award, Sparkles
} from "lucide-react";
import StudentParticipation from "./StudentParticipation";
import StudentAchievements from "./StudentAchievements";
import "../../styles/StudentPanel/StudentDashboard.css";

function StudentDashboard() {
  const navigate = useNavigate();
  const student = JSON.parse(localStorage.getItem("student") || "null");

  const [activePage, setActivePage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  const firstName = student?.name?.trim().split(" ")[0] || "Champion";
  const welcomeKey = `gymkhana-welcome-${student?.uid || student?.email || "student"}`;

  useEffect(() => {
    if (!student) return;

    if (!sessionStorage.getItem(welcomeKey)) {
      setShowWelcome(true);
      sessionStorage.setItem(welcomeKey, "shown");

      const timer = setTimeout(() => setShowWelcome(false), 8000);
      return () => clearTimeout(timer);
    }
  }, [welcomeKey]);

  if (!student) return <Navigate to="/student/login" replace />;

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning" :
    hour < 17 ? "Good Afternoon" : "Good Evening";

  const quotes = [
    "Great things happen when passion meets persistence.",
    "Your only competition is the person you were yesterday.",
    "Train with purpose. Play with passion. Grow with every step.",
    "Every champion was once a beginner who refused to give up.",
    "Small efforts every day lead to extraordinary achievements."
  ];

  const dailyQuote = quotes[new Date().getDate() % quotes.length];

  const menuItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "participation", label: "Participation", icon: Activity },
    { id: "achievements", label: "Achievements", icon: Trophy },
    { id: "events", label: "Event Registration", icon: CalendarDays }
  ];

  const handlePageChange = (page) => {
    setActivePage(page);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("student");
    sessionStorage.removeItem(welcomeKey);
    navigate("/student/login", { replace: true });
  };

  return (
    <div className="student-dashboard">
      {showWelcome && (
        <div className="champion-welcome">
          <div className="welcome-glow welcome-glow-one" />
          <div className="welcome-glow welcome-glow-two" />
          <div className="welcome-ring welcome-ring-one" />
          <div className="welcome-ring welcome-ring-two" />

          <div className="welcome-confetti">
            {Array.from({ length: 24 }, (_, i) => (
              <span key={i} style={{ "--i": i }} />
            ))}
          </div>

          <div className="welcome-content">
            <div className="welcome-college">SATHAYE COLLEGE GYMKHANA</div>

            <div className="welcome-trophy">
              <Trophy size={48} strokeWidth={1.5} />
            </div>

            <p className="welcome-small">YOUR JOURNEY CONTINUES</p>
            <h1>Welcome Back, <span>{firstName}!</span></h1>

            <p className="welcome-description">
              Get ready to participate, achieve and make every sporting moment count.
            </p>

            <div className="welcome-sports">
              <span><Activity size={17} /> PLAY</span>
              <i />
              <span><Target size={17} /> PERFORM</span>
              <i />
              <span><Medal size={17} /> ACHIEVE</span>
            </div>

            <div className="welcome-loading"><span /></div>
            <p className="welcome-footer">LET YOUR SPORTS STORY SHINE</p>
          </div>

          <div className="welcome-floating welcome-float-one"><Volleyball size={27} /></div>
          <div className="welcome-floating welcome-float-two"><Medal size={29} /></div>
          <div className="welcome-floating welcome-float-three"><Dumbbell size={27} /></div>
          <div className="welcome-floating welcome-float-four"><Award size={25} /></div>
        </div>
      )}

      <aside className={`student-sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon"><Trophy size={25} /></div>
          <div>
            <h2>GYMKHANA</h2>
            <span>SPORTS MANAGEMENT</span>
          </div>
        </div>

        <div className="sidebar-profile">
          <div className="profile-avatar">
            <UserRound size={25} />
          </div>
          <div className="profile-info">
            <strong>{student.name}</strong>
            <span>Student Account</span>
          </div>
          <span className="profile-status" />
        </div>

        <p className="sidebar-label">MENU</p>

        <nav className="sidebar-nav">
          {menuItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`sidebar-link ${activePage === id ? "active" : ""}`}
              onClick={() => handlePageChange(id)}
            >
              <Icon size={19} />
              <span>{label}</span>
              {activePage === id && <ArrowUpRight size={17} className="active-arrow" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-motivation">
            <Sparkles size={19} />
            <p>Keep moving. Keep improving.</p>
          </div>

          <button className="sidebar-logout" onClick={handleLogout}>
            <LogOut size={19} />
            <span>Logout</span>
          </button>

          <p className="sidebar-version">SATHAYE COLLEGE · GYMKHANA</p>
        </div>
      </aside>

      {menuOpen && (
        <div className="sidebar-overlay" onClick={() => setMenuOpen(false)} />
      )}

      <main className="student-main">
        <header className="student-topbar">
          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <div className="topbar-heading">
            <span>STUDENT PORTAL</span>
            <h2>{menuItems.find(item => item.id === activePage)?.label}</h2>
          </div>

          <div className="topbar-user">
            <div className="topbar-user-icon"><UserRound size={19} /></div>
            <div>
              <strong>{firstName}</strong>
              <span>Student</span>
            </div>
          </div>
        </header>

        <div className="student-content">
          {activePage === "home" && (
            <>
              <section className="student-hero">
                <div className="hero-decoration hero-decoration-one" />
                <div className="hero-decoration hero-decoration-two" />

                <div className="hero-text">
                  <span className="hero-eyebrow">
                    <Sparkles size={15} /> YOUR SPORTS JOURNEY
                  </span>

                  <h1>{greeting}, <span>{firstName}!</span></h1>

                  <p>
                    Every practice, every match and every achievement
                    brings you one step closer to your best.
                  </p>

                  <button
                    className="hero-button"
                    onClick={() => handlePageChange("participation")}
                  >
                    Explore Your Journey <ArrowUpRight size={18} />
                  </button>
                </div>

                <div className="hero-art">
                  <div className="hero-art-circle">
                    <Volleyball size={104} strokeWidth={1.2} />
                  </div>
                  <div className="hero-art-star"><Sparkles size={25} /></div>
                  <div className="hero-art-medal"><Medal size={30} /></div>
                  <div className="hero-art-dot" />
                </div>

                <div className="hero-bottom-line">
                  <span>PLAY WITH PASSION</span>
                  <span>GROW WITH EVERY GAME</span>
                </div>
              </section>

              <section className="dashboard-section">
                <div className="section-heading">
                  <div>
                    <span className="section-kicker">YOUR SPACE</span>
                    <h2>Explore Your Dashboard</h2>
                  </div>
                  <p>Everything you need, all in one place.</p>
                </div>

                <div className="student-feature-grid">
                  <button
                    className="student-feature-card participation-card"
                    onClick={() => handlePageChange("participation")}
                  >
                    <div className="feature-icon"><Activity size={25} /></div>
                    <span className="feature-tag">YOUR SPORTS RECORD</span>
                    <h3>Participation</h3>
                    <p>View and manage your sports participation details.</p>
                    <span className="feature-action">Explore <ArrowUpRight size={17} /></span>
                    <div className="feature-decoration"><Activity size={82} /></div>
                  </button>

                  <button
                    className="student-feature-card achievements-card"
                    onClick={() => handlePageChange("achievements")}
                  >
                    <div className="feature-icon"><Trophy size={25} /></div>
                    <span className="feature-tag">CELEBRATE YOUR WINS</span>
                    <h3>Achievements</h3>
                    <p>Submit your accomplishments and showcase your success.</p>
                    <span className="feature-action">Explore <ArrowUpRight size={17} /></span>
                    <div className="feature-decoration"><Award size={82} /></div>
                  </button>

                  <button
                    className="student-feature-card events-card"
                    onClick={() => handlePageChange("events")}
                  >
                    <div className="feature-icon"><CalendarDays size={25} /></div>
                    <span className="feature-tag">GET IN THE GAME</span>
                    <h3>Event Registration</h3>
                    <p>Stay ready for upcoming sports events and registrations.</p>
                    <span className="feature-action">Explore <ArrowUpRight size={17} /></span>
                    <div className="feature-decoration"><Target size={82} /></div>
                  </button>
                </div>
              </section>

              <section className="daily-quote">
                <div className="quote-icon"><Dumbbell size={25} /></div>
                <div>
                  <span>DAILY MOTIVATION</span>
                  <h3>“{dailyQuote}”</h3>
                </div>
                <Sparkles className="quote-sparkle" size={25} />
              </section>

              <footer className="student-footer">
                <span>SATHAYE COLLEGE GYMKHANA</span>
                <span>PLAY · PERFORM · ACHIEVE</span>
              </footer>
            </>
          )}

          {activePage === "participation" && (
            <section className="inner-page">
              <StudentParticipation />
            </section>
          )}

          {activePage === "achievements" && (
            <section className="inner-page">
              <StudentAchievements />
            </section>
          )}

          {activePage === "events" && (
            <section className="events-coming-soon">
              <div className="coming-icon"><CalendarDays size={38} /></div>
              <span>COMING SOON</span>
              <h2>Something Exciting Is Coming!</h2>
              <p>
                Event registration will be available here. Stay tuned for
                upcoming sports events at Sathaye College.
              </p>
              <button onClick={() => handlePageChange("home")}>
                Back to Home <ArrowUpRight size={17} />
              </button>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

export default StudentDashboard;