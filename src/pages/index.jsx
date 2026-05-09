import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PersonCard, StartupCard, InfoCard } from "../components/Cards";
import { Section } from "../components/Section";
import {
  adminHighlights,
  founderTasks,
  mentorRequests,
  mentors,
  metrics,
  services,
  startups,
} from "../data/siteData";

const roleDestinations = {
  User: "/dashboard/user",
  Founder: "/dashboard/founder",
  Mentor: "/dashboard/mentor",
  Admin: "/dashboard/admin",
};

const authRoles = ["User", "Founder", "Mentor", "Admin"];

function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Startup support ecosystem</p>
        <h1>Empowering founders to launch, grow, and scale with confidence.</h1>
        <p className="lead">
          Simple Vibe combines mentoring, technical delivery, launch support, and
          startup visibility in one connected platform.
        </p>
        <div className="button-row">
          <Link className="primary-button" to="/signup">
            Start Your Journey
          </Link>
          <Link className="secondary-button" to="/startups">
            Explore Startups
          </Link>
        </div>
      </div>
      <div className="hero-panel">
        <div className="metric-grid">
          {metrics.map((metric) => (
            <div key={metric.label} className="metric-card">
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AuthPage({ mode }) {
  const navigate = useNavigate();
  const [role, setRole] = useState(mode === "login" ? "Mentor" : "Founder");
  const availableRoles = mode === "signup" ? ["Founder", "Mentor"] : authRoles;

  const heading = mode === "login" ? "Sign in to Simple Vibe" : "Create your Simple Vibe account";
  const eyebrow = mode === "login" ? "Access" : "Join";
  const description =
    mode === "login"
      ? "Join the community of founders, mentors, and operators building smarter companies."
      : "Set up your account and enter the same polished ecosystem used across the platform.";
  const ctaLabel = mode === "login" ? "Sign In" : "Create Account";
  const footerText = mode === "login" ? "Don't have an account?" : "Already have an account?";
  const footerLink = mode === "login" ? "/signup" : "/login";
  const footerLabel = mode === "login" ? "Get Started" : "Sign In";

  function completeAuth() {
    navigate(roleDestinations[role]);
  }

  return (
    <section className="login-page">
      <div className="login-visual">
        <div className="login-visual-copy">
          <p className="eyebrow">Simple Vibe</p>
          <h1>
            {mode === "login"
              ? "Welcome back to your founder ecosystem."
              : "Build your account and step into the platform."}
          </h1>
          <p className="lead">
            Mentorship, startup operations, and platform access in one polished workspace.
          </p>
        </div>
        <img
          className="login-visual-image"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyq-MjDIxRNdblMR_o6tQEzGKl4ZL2J1qSGBp2Eaa-49ts3wNYq2HwcYrS0IVAA0YDt5HVVKIvw0R71MyoAs5g0XsREOZbOFHseylrsnnVM9CFel4AfjUtfR4Q5_WFlD7cC32HWCtwlv-hpTjJuoUxS8eEDCKJWJpHCQ1Qsq78tb6japYuM6pALueweBYe6jyz2mKwMDo6cighs1NXjz22iz2kbL-trtWudq0AUH_RWuyCPIpSfvChN21UtDTeGSO5WykOhAWIq4HJ"
          alt="Startup collaboration"
        />
      </div>

      <div className="login-form-shell">
        <div className="login-form-head">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{heading}</h2>
          <p className="section-description">{description}</p>
        </div>

        <div className={`login-role-grid${mode === "signup" ? " login-role-grid-signup" : ""}`}>
          {availableRoles.map((item) => (
            <button
              key={item}
              className={`login-role${role === item ? " login-role-active" : ""}`}
              type="button"
              onClick={() => setRole(item)}
            >
              <span className="login-role-icon">{item[0]}</span>
              <span>{item}</span>
            </button>
          ))}
        </div>

        <form
          className="card form-card login-form-card"
          onSubmit={(event) => {
            event.preventDefault();
            completeAuth();
          }}
        >
          {mode === "signup" ? (
            <label>
              Full Name
              <input className="input" type="text" placeholder="Alex Rivera" />
            </label>
          ) : null}
          <label>
            Email Address
            <input className="input" type="email" placeholder="name@company.com" />
          </label>
          <label>
            Password
            <div className="login-inline-row">
              <span />
              {mode === "login" ? (
                <Link className="login-inline-link" to="/recover">
                  Forgot Password?
                </Link>
              ) : (
                <span className="login-helper-text">Use 8+ characters</span>
              )}
            </div>
            <input className="input" type="password" placeholder="********" />
          </label>
          {mode === "signup" ? (
            <label>
              Company or Organization
              <input className="input" type="text" placeholder="Simple Vibe Labs" />
            </label>
          ) : null}

          <button className="primary-button wide" type="submit">
            {ctaLabel}
          </button>

          <div className="login-divider">
            <span>Or continue with</span>
          </div>

          <div className="login-social-grid">
            <button className="secondary-button wide" type="button" onClick={completeAuth}>
              Google
            </button>
            <button className="secondary-button wide" type="button" onClick={completeAuth}>
              LinkedIn
            </button>
          </div>
        </form>

        <p className="login-footnote">
          {footerText}{" "}
          <Link className="login-inline-link" to={footerLink}>
            {footerLabel}
          </Link>
        </p>
      </div>
    </section>
  );
}

function ActionHubPage({ eyebrow, title, description, actions, insights, cta }) {
  return (
    <Section eyebrow={eyebrow} title={title} description={description}>
      <div className="grid two">
        <article className="card">
          <h3>Actions</h3>
          <div className="bullet-list">
            {actions.map((action) =>
              action.to ? (
                <Link key={action.label} to={action.to}>
                  {action.label}
                </Link>
              ) : (
                <span key={action.label}>{action.label}</span>
              ),
            )}
          </div>
        </article>
        <article className="card">
          <h3>Highlights</h3>
          <div className="bullet-list">
            {insights.map((insight) => (
              <span key={insight}>{insight}</span>
            ))}
          </div>
          {cta ? (
            <Link className="primary-button wide" to={cta.to}>
              {cta.label}
            </Link>
          ) : null}
        </article>
      </div>
    </Section>
  );
}

function MentorDashboardShell({ title, description, active, children }) {
  const navItems = [
    { label: "Overview", to: "/dashboard/mentor" },
    { label: "Profile", to: "/dashboard/mentor/profile" },
    { label: "Requests", to: "/dashboard/mentor/requests" },
    { label: "Analytics", to: "/dashboard/mentor/analytics" },
    { label: "Create Service", to: "/dashboard/mentor/services/new" },
    { label: "Settings", to: "/dashboard/mentor/availability" },
  ];

  return (
    <>
      <DashboardTopNav />
      <section className="dashboard-page">
        <aside className="dashboard-sidebar">
        <div className="dashboard-branding">
          <h2>Simple Vibe</h2>
          <p>Mentor Dashboard</p>
        </div>
        <nav className="dashboard-nav">
          {navItems.map((item) => (
            <Link
              key={item.to}
              className={`dashboard-nav-item${active === item.label ? " dashboard-nav-item-active" : ""}`}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="dashboard-sidebar-footer">
          <Link className="dashboard-nav-item" to="/login">
            Logout
          </Link>
          <Link className="primary-button wide" to="/contact">
            Support
          </Link>
        </div>
      </aside>

      <div className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">Mentor Dashboard</p>
            <h1>{title}</h1>
            <p className="section-description">{description}</p>
          </div>
          <img
            className="dashboard-avatar"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFhNI0uPn731o3qo0bsML3GqQTL5WwL5EJ81nRHlkJVqEMFV18X-VyI24kpuTmu_gRx6aDjUIr9ap4uafn17ZIXML1IS-5mFwOTfg9sKubtmwUcHYs_MauuLbMMCRSTp-GnMMaqm1XQdVeJ1rT9wx9eZ32N21suBzuhapR1z_lVbj2Vm6Mq-z7mamWrqgs7STCIlPYJGJFTlkCysGgfYERfGGLpoe6lCdefJpFVu8mowu-ZiDvrUKohu1sq5QmiKke6j5ebyrp9Yns"
            alt="Dr. Aris"
          />
        </header>
        {children}
        </div>
      </section>
    </>
  );
}

function DashboardTopNav() {
  const links = [
    { label: "Home", to: "/" },
    { label: "Startups", to: "/startups" },
    { label: "Mentors", to: "/mentors" },
    { label: "Services", to: "/services" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <header className="dashboard-topbar">
      <Link className="brand" to="/">
        Simple Vibe
      </Link>
      <nav className="dashboard-topnav">
        {links.map((link) => (
          <Link key={link.to} className="nav-link" to={link.to}>
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="topbar-actions">
        <Link className="ghost-button" to="/login">
          Login
        </Link>
        <Link className="primary-button" to="/signup">
          Get Started
        </Link>
      </div>
    </header>
  );
}

function FounderDashboardShell({ title, description, active, children }) {
  const navItems = [
    { label: "Overview", to: "/dashboard/founder" },
    { label: "Profile", to: "/dashboard/founder/profile" },
    { label: "Requests", to: "/dashboard/founder/requests" },
    { label: "Analytics", to: "/dashboard/founder/analytics" },
    { label: "Upload", to: "/dashboard/founder/upload" },
    { label: "Settings", to: "/dashboard/founder/profile" },
  ];

  return (
    <>
      <DashboardTopNav />
      <section className="dashboard-page">
        <aside className="dashboard-sidebar">
          <div className="dashboard-branding">
            <h2>Simple Vibe</h2>
            <p>Founder Dashboard</p>
          </div>
          <nav className="dashboard-nav">
            {navItems.map((item) => (
              <Link
                key={item.to}
                className={`dashboard-nav-item${active === item.label ? " dashboard-nav-item-active" : ""}`}
                to={item.to}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="dashboard-sidebar-footer">
            <Link className="dashboard-nav-item" to="/login">
              Logout
            </Link>
            <Link className="primary-button wide" to="/contact">
              Support
            </Link>
          </div>
        </aside>
        <div className="dashboard-main">
          <header className="dashboard-header">
            <div>
              <p className="eyebrow">Founder Dashboard</p>
              <h1>{title}</h1>
              <p className="section-description">{description}</p>
            </div>
            <img
              className="dashboard-avatar"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfPWEuFX5XW18sG8WJM5Hksv0jYu9bmHqwp5In9LYAo_F-gPxf7-rDMpJ6V66jCl-gphCGdOzddur28RJYdVIbxQhHcaWAY-uInTJlF32dWIRg88Qjd8E4inDRSevXnKoyL9XD18k0RcvU3C2C5ttOZlDiKfDkIoX251QPYcdo7iVangJwZf7z8QTXUS8Jz4K0Cz3Przy9YlM_Stwr3fF-F1_GuNuC6NucvtzCUm9hy2bkYrY1FWnz5Qs6lsyHa_uHNoopVDLCHkWM"
              alt="Alex Rivera"
            />
          </header>
          {children}
        </div>
      </section>
    </>
  );
}

function AdminDashboardShell({ title, description, active, children }) {
  const navItems = [
    { label: "Overview", to: "/dashboard/admin" },
    { label: "Users", to: "/dashboard/admin/users" },
    { label: "Startups", to: "/dashboard/admin/startups" },
    { label: "Mentors", to: "/dashboard/admin/mentors" },
    { label: "Services", to: "/dashboard/admin/services" },
    { label: "Reports", to: "/dashboard/admin/reports" },
    { label: "Settings", to: "/dashboard/admin/settings" },
  ];

  return (
    <>
      <DashboardTopNav />
      <section className="dashboard-page">
        <aside className="dashboard-sidebar">
          <div className="dashboard-branding">
            <h2>Simple Vibe</h2>
            <p>Admin Dashboard</p>
          </div>
          <nav className="dashboard-nav">
            {navItems.map((item) => (
              <Link
                key={item.to}
                className={`dashboard-nav-item${active === item.label ? " dashboard-nav-item-active" : ""}`}
                to={item.to}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="dashboard-sidebar-footer">
            <Link className="dashboard-nav-item" to="/contact">
              Support
            </Link>
            <Link className="dashboard-nav-item dashboard-nav-item-danger" to="/login">
              Logout
            </Link>
          </div>
        </aside>
        <div className="dashboard-main">
          <header className="dashboard-header">
            <div>
              <p className="eyebrow">Admin Dashboard</p>
              <h1>{title}</h1>
              <p className="section-description">{description}</p>
            </div>
            <div className="button-row">
              <Link className="secondary-button" to="/dashboard/admin/reports">
                Download Reports
              </Link>
              <Link className="primary-button" to="/dashboard/admin/settings">
                Platform Settings
              </Link>
            </div>
          </header>
          {children}
        </div>
      </section>
    </>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />
      <Section
        eyebrow="Services"
        title="Everything you need to scale"
        description="These sections were originally spread across separate HTML screens. Now they live in one connected React experience."
      >
        <div className="grid three">
          {services.map((service) => (
            <InfoCard key={service.title} {...service} />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Featured"
        title="Startups building with Simple Vibe"
        description="A unified showcase for the most active companies on the platform."
      >
        <div className="grid three">
          {startups.map((startup) => (
            <StartupCard key={startup.name} startup={startup} actionTo="/startups/verdant-ai" />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Mentorship"
        title="Mentors founders actually want to call"
        description="Experienced operators, investors, and builders who can unblock growth, product, fundraising, and leadership."
      >
        <div className="grid three">
          {mentors.map((mentor, index) => (
            <PersonCard
              key={mentor.name}
              person={mentor}
              ctaTo={index === 0 ? "/mentors/dr-aris-thorne" : "/booking"}
              ctaLabel="Book Session"
            />
          ))}
        </div>
      </Section>
    </>
  );
}

export function StartupShowcasePage() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const visibleStartups =
    startups.filter((startup) => {
      const matchesFilter =
        filter === "All" ||
        startup.tags.includes(filter) ||
        startup.category.toLowerCase().includes(filter.toLowerCase());
      const text = `${startup.name} ${startup.category} ${startup.summary} ${startup.tags.join(" ")}`.toLowerCase();
      const matchesQuery = text.includes(query.toLowerCase());
      return matchesFilter && matchesQuery;
    });

  return (
    <Section
      eyebrow="Showcase"
      title="Explore the next frontier"
      description="Search-ready startup discovery space rebuilt in React so every card can link into a real profile and booking flow."
    >
      <div className="toolbar">
        <input
          className="input"
          placeholder="Search startups, sectors, or founders..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="chip-row">
          {["All", "AI", "Fintech", "Healthtech"].map((item) => (
            <button
              key={item}
              className={`chip-button${filter === item ? " chip-button-active" : ""}`}
              type="button"
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="grid three">
        {visibleStartups.map((startup) => (
          <StartupCard key={startup.name} startup={startup} actionTo="/startups/verdant-ai" />
        ))}
      </div>
    </Section>
  );
}

export function MentorsPage() {
  const [filter, setFilter] = useState("All Mentors");
  const [query, setQuery] = useState("");
  const visibleMentors =
    mentors.filter((mentor) => {
      const matchesFilter = filter === "All Mentors" || mentor.tags.includes(filter);
      const text = `${mentor.name} ${mentor.role} ${mentor.bio} ${mentor.tags.join(" ")}`.toLowerCase();
      const matchesQuery = text.includes(query.toLowerCase());
      return matchesFilter && matchesQuery;
    });

  return (
    <Section
      eyebrow="Mentors"
      title="Find your guide"
      description="Browse category-based mentors, then jump directly into profile review and booking."
    >
      <div className="toolbar">
        <input
          className="input"
          placeholder="Search by name, expertise, or company..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="chip-row">
          {["All Mentors", "Marketing", "Tech", "Finance", "Product"].map((item) => (
            <button
              key={item}
              className={`chip-button${filter === item ? " chip-button-active" : ""}`}
              type="button"
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="grid three">
        {visibleMentors.map((mentor, index) => (
          <PersonCard
            key={mentor.name}
            person={mentor}
            ctaTo={index === 0 ? "/mentors/dr-aris-thorne" : "/booking"}
            ctaLabel="Book Session"
          />
        ))}
      </div>
    </Section>
  );
}

export function MentorProfilePage() {
  const [selectedSlot, setSelectedSlot] = useState("11:30 AM");
  const slots = ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM"];

  return (
    <Section
      eyebrow="Mentor Profile"
      title="Dr. Aris Thorne"
      description="A mentorship profile page connected to the booking flow and the rest of the platform."
    >
      <div className="profile-grid">
        <article className="card profile-card">
          <img className="profile-image" src={mentors[0].image} alt={mentors[0].name} />
          <div className="chip-row">
            {mentors[0].tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>
          <p>{mentors[0].bio}</p>
          <div className="bullet-list">
            <span>50+ startups guided from seed to Series C</span>
            <span>Focus on infrastructure, hiring, and scale readiness</span>
            <span>Balances technical rigor with product empathy</span>
          </div>
        </article>
        <article className="card booking-card">
          <h3>Book a session</h3>
          <p>Select one of the most requested time slots and continue to confirmation.</p>
          <div className="slot-grid">
            {slots.map((slot) => (
              <button
                key={slot}
                className={`slot${selectedSlot === slot ? " slot-active" : ""}`}
                type="button"
                onClick={() => setSelectedSlot(slot)}
              >
                {slot}
              </button>
            ))}
          </div>
          <Link className="primary-button wide" to="/booking">
            Confirm {selectedSlot}
          </Link>
        </article>
      </div>
    </Section>
  );
}

export function StartupProfilePage() {
  return (
    <Section
      eyebrow="Startup Profile"
      title="Verdant AI"
      description="Full startup detail screen connected from the showcase listing."
    >
      <div className="profile-grid">
        <article className="card profile-card">
          <img className="profile-image" src={startups[0].image} alt={startups[0].name} />
          <div className="person-row startup-header">
            <img className="logo-mark" src={startups[0].logo} alt={`${startups[0].name} logo`} />
            <div>
              <h3>{startups[0].category}</h3>
              <p className="muted">{startups[0].stage}</p>
            </div>
          </div>
          <p>{startups[0].summary}</p>
          <div className="bullet-list">
            <span>Optimizes fleet routing with lower emissions</span>
            <span>Creates predictive insights for delayed operations</span>
            <span>Built for enterprise logistics and climate teams</span>
          </div>
        </article>
        <article className="card">
          <h3>Founding Team</h3>
          <div className="bullet-list">
            <span>Maya Cole, CEO and climate systems strategist</span>
            <span>Andre Liu, CTO and applied AI lead</span>
            <span>Rina Patel, COO and enterprise delivery specialist</span>
          </div>
          <Link className="primary-button wide" to="/contact">
            Contact Founder
          </Link>
        </article>
      </div>
    </Section>
  );
}

export function BookingPage() {
  return (
    <Section
      eyebrow="Booking"
      title="Review your booking"
      description="This page replaces the old confirmation HTML screen and keeps the flow inside the React app."
    >
      <div className="profile-grid">
        <article className="card">
          <h3>Session details</h3>
          <div className="bullet-list">
            <span>Mentor: Sarah Chen</span>
            <span>Date: Wednesday, 14 May</span>
            <span>Time: 11:30 AM</span>
            <span>Format: 45-minute video call</span>
          </div>
        </article>
        <article className="card success-card">
          <p className="eyebrow">Confirmed</p>
          <h3>Booking Confirmed!</h3>
          <p>Your session has been added to your founder dashboard and shared with your mentor.</p>
          <Link className="primary-button wide" to="/dashboard/founder">
            Open Founder Dashboard
          </Link>
        </article>
      </div>
    </Section>
  );
}

export function LoginPage() {
  return <AuthPage mode="login" />;
}

export function SignUpPage() {
  return <AuthPage mode="signup" />;
}

export function FounderDashboardPage() {
  return (
    <>
      <DashboardTopNav />
      <section className="dashboard-page">
        <aside className="dashboard-sidebar">
        <div className="dashboard-branding">
          <h2>Simple Vibe</h2>
          <p>Founder Dashboard</p>
        </div>
        <nav className="dashboard-nav">
          <Link className="dashboard-nav-item dashboard-nav-item-active" to="/dashboard/founder">
            Overview
          </Link>
          <Link className="dashboard-nav-item" to="/dashboard/founder/profile">
            Profile
          </Link>
          <Link className="dashboard-nav-item" to="/dashboard/founder/requests">
            Requests
          </Link>
          <Link className="dashboard-nav-item" to="/dashboard/founder/analytics">
            Analytics
          </Link>
        </nav>
        <div className="dashboard-sidebar-footer">
          <Link className="dashboard-nav-item" to="/dashboard/founder/profile">
            Settings
          </Link>
          <Link className="dashboard-nav-item" to="/login">
            Logout
          </Link>
          <Link className="primary-button wide" to="/contact">
            Support
          </Link>
        </div>
      </aside>

      <div className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">Founder Dashboard</p>
            <h1>Hello, Alex Rivera!</h1>
            <p className="section-description">
              Welcome back. Here&apos;s what&apos;s happening with Simple Vibe today.
            </p>
          </div>
          <img
            className="dashboard-avatar"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfPWEuFX5XW18sG8WJM5Hksv0jYu9bmHqwp5In9LYAo_F-gPxf7-rDMpJ6V66jCl-gphCGdOzddur28RJYdVIbxQhHcaWAY-uInTJlF32dWIRg88Qjd8E4inDRSevXnKoyL9XD18k0RcvU3C2C5ttOZlDiKfDkIoX251QPYcdo7iVangJwZf7z8QTXUS8Jz4K0Cz3Przy9YlM_Stwr3fF-F1_GuNuC6NucvtzCUm9hy2bkYrY1FWnz5Qs6lsyHa_uHNoopVDLCHkWM"
            alt="Alex Rivera"
          />
        </header>

        <div className="dashboard-stats">
          <article className="card dashboard-stat-card">
            <span className="dashboard-stat-kicker">+12% vs last week</span>
            <h3>Total Visits</h3>
            <strong>12,482</strong>
          </article>
          <article className="card dashboard-stat-card">
            <span className="dashboard-stat-kicker">Active now</span>
            <h3>Service Requests</h3>
            <strong>86</strong>
          </article>
          <article className="card dashboard-stat-card">
            <span className="dashboard-stat-kicker">8 pending</span>
            <h3>Active Bookings</h3>
            <strong>42</strong>
          </article>
        </div>

        <div className="dashboard-content-grid">
          <article className="card dashboard-table-card">
            <div className="dashboard-card-head">
              <h3>Recent Activity</h3>
              <Link className="dashboard-link-button" to="/dashboard/founder/requests">
                View All
              </Link>
            </div>
            <div className="dashboard-table">
              <div className="dashboard-table-row dashboard-table-head">
                <span>Service / Client</span>
                <span>Status</span>
                <span>Date</span>
                <span>Action</span>
              </div>
              <div className="dashboard-table-row">
                <span>Startup Branding Package / Sarah Jenkins</span>
                <span className="status-pill">In Progress</span>
                <span>Oct 24, 2024</span>
                <Link className="dashboard-link-button" to="/services/request">
                  Open
                </Link>
              </div>
              <div className="dashboard-table-row">
                <span>MVP Development / Nova Tech Solutions</span>
                <span className="status-pill status-pill-muted">Pending</span>
                <span>Oct 23, 2024</span>
                <Link className="dashboard-link-button" to="/dashboard/founder/requests">
                  Open
                </Link>
              </div>
              <div className="dashboard-table-row">
                <span>Growth Marketing Session / Marcus Wu</span>
                <span className="status-pill">Completed</span>
                <span>Oct 22, 2024</span>
                <Link className="dashboard-link-button" to="/dashboard/founder/analytics">
                  Open
                </Link>
              </div>
            </div>
          </article>

          <div className="dashboard-sidecards">
            <article className="card">
              <h3>Quick Actions</h3>
              <div className="bullet-list">
                <Link to="/contact">Edit Profile</Link>
                <Link to="/startups/verdant-ai">Upload Product</Link>
                <Link to="/services">Request Service</Link>
              </div>
            </article>
            <article className="dashboard-session-card">
              <p className="eyebrow">Upcoming Session</p>
              <h3>Mentor Strategy Call</h3>
              <p>Today at 4:30 PM with Dr. Aris Thorne</p>
              <Link className="secondary-button wide" to="/booking">
                Join Meeting
              </Link>
            </article>
            <article className="card">
              <h3>Priority tasks</h3>
              <div className="bullet-list">
                {founderTasks.map((task) => (
                  <span key={task}>{task}</span>
                ))}
              </div>
            </article>
          </div>
        </div>
        </div>
      </section>
    </>
  );
}

export function UserDashboardPage() {
  return (
    <>
      <DashboardTopNav />
      <Section
        eyebrow="User Dashboard"
        title="Welcome to your workspace"
        description="A general member dashboard for users who are browsing mentors, startups, and platform activity."
      >
        <div className="grid two">
          <article className="card">
            <h3>Recommended next steps</h3>
            <div className="bullet-list">
              <Link to="/mentors">Explore mentors</Link>
              <Link to="/startups">Browse featured startups</Link>
              <Link to="/services">See available services</Link>
            </div>
          </article>
          <article className="card">
            <h3>Quick access</h3>
            <div className="bullet-list">
              <span>Saved mentors: 3</span>
              <span>Upcoming sessions: 1</span>
              <span>Unread updates: 4</span>
              <span>Profile status: Complete</span>
            </div>
          </article>
        </div>
      </Section>
    </>
  );
}

export function MentorDashboardPage() {
  const [requests, setRequests] = useState([
    {
      id: "elena",
      name: "Elena Rodriguez",
      text: "Looking for advice on scaling our SaaS infrastructure for the next quarter.",
      meta: "45 mins • Oct 28, 2024",
      status: "pending",
    },
    {
      id: "jordan",
      name: "Jordan Smith",
      text: "Preparing for our next funding round and need a pitch deck review.",
      meta: "60 mins • Oct 30, 2024",
      status: "pending",
    },
  ]);
  const [availability, setAvailability] = useState([
    { day: "Mondays", hours: "09:00 AM - 12:00 PM", enabled: true },
    { day: "Tuesdays", hours: "02:00 PM - 05:00 PM", enabled: true },
    { day: "Wednesdays", hours: "Unavailable", enabled: false },
    { day: "Thursdays", hours: "10:00 AM - 04:00 PM", enabled: true },
    { day: "Fridays", hours: "09:00 AM - 11:00 AM", enabled: true },
  ]);

  function updateRequestStatus(id, status) {
    setRequests((current) => current.map((item) => (item.id === id ? { ...item, status } : item)));
  }

  function toggleAvailability(day) {
    setAvailability((current) =>
      current.map((item) =>
        item.day === day
          ? {
              ...item,
              enabled: !item.enabled,
              hours: !item.enabled && item.hours === "Unavailable" ? "01:00 PM - 04:00 PM" : item.hours,
            }
          : item,
      ),
    );
  }

  return (
    <MentorDashboardShell
      title="Welcome back, Dr. Aris"
      description="Manage your sessions, booking requests, and weekly availability from one place."
      active="Overview"
    >
      <div className="dashboard-stats">
          <article className="card dashboard-stat-card">
            <span className="dashboard-stat-kicker">+12% from last month</span>
            <h3>Total Sessions</h3>
            <strong>124</strong>
          </article>
          <article className="card dashboard-stat-card">
            <span className="dashboard-stat-kicker">Needs attention</span>
            <h3>Pending Requests</h3>
            <strong>8</strong>
          </article>
          <article className="card dashboard-stat-card">
            <span className="dashboard-stat-kicker">Based on 86 reviews</span>
            <h3>Avg. Rating</h3>
            <strong>4.9</strong>
          </article>
      </div>

      <div className="dashboard-content-grid">
          <div className="dashboard-sidecards">
            <article className="card">
              <div className="dashboard-card-head">
                <h3>Upcoming Sessions</h3>
                <Link className="dashboard-link-button" to="/dashboard/mentor/calendar">
                  View Calendar
                </Link>
              </div>
              <div className="dashboard-stack">
                <div className="dashboard-list-card">
                  <div>
                    <h4>Startup Growth Strategy</h4>
                    <p>with Sarah Jenkins • 10:00 AM</p>
                  </div>
                  <span className="status-pill">Confirmed</span>
                </div>
                <div className="dashboard-list-card">
                  <div>
                    <h4>MVP Technical Audit</h4>
                    <p>with Alex Rivera • 02:30 PM</p>
                  </div>
                  <span className="status-pill">Confirmed</span>
                </div>
              </div>
            </article>

            <article className="card">
              <h3>Booking Requests</h3>
              <div className="dashboard-stack">
                {requests.map((request) => (
                  <div key={request.id} className="request-card">
                    <div>
                      <h4>{request.name}</h4>
                      <p>{request.text}</p>
                      <small>{request.meta}</small>
                    </div>
                    <div className="button-row">
                      {request.status === "pending" ? (
                        <>
                          <button
                            className="secondary-button"
                            type="button"
                            onClick={() => updateRequestStatus(request.id, "declined")}
                          >
                            Decline
                          </button>
                          <button
                            className="primary-button"
                            type="button"
                            onClick={() => updateRequestStatus(request.id, "accepted")}
                          >
                            Accept
                          </button>
                        </>
                      ) : (
                        <span className={`status-pill${request.status === "declined" ? " status-pill-muted" : ""}`}>
                          {request.status === "accepted" ? "Accepted" : "Declined"}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <Link className="primary-button wide" to="/dashboard/mentor/services/new">
                Create New Service
              </Link>
            </article>
          </div>

          <article className="card">
            <div className="dashboard-card-head">
              <h3>Availability</h3>
              <Link className="dashboard-link-button" to="/dashboard/mentor/availability">
                Edit
              </Link>
            </div>
            <div className="dashboard-stack">
              {availability.map((item) => (
                <div
                  key={item.day}
                  className={`availability-row${item.enabled ? "" : " availability-row-muted"}`}
                >
                  <div>
                    <h4>{item.day}</h4>
                    <p>{item.enabled ? item.hours : "Unavailable"}</p>
                  </div>
                  <button
                    className={`toggle-pill${item.enabled ? " toggle-pill-active" : ""}`}
                    type="button"
                    aria-label={`Toggle ${item.day} availability`}
                    onClick={() => toggleAvailability(item.day)}
                  />
                </div>
              ))}
            </div>
            <div className="dashboard-note">
              <h4>Pro Tip</h4>
              <p>
                Mentors who offer at least 10 hours of weekly availability see a 40% higher
                booking rate from top-tier founders.
              </p>
            </div>
            <Link className="secondary-button wide" to="/dashboard/mentor/calendar">
              Sync External Calendar
            </Link>
            <Link className="primary-button wide" to="/dashboard/mentor/services/new">
              Open Service Builder
            </Link>
          </article>
      </div>
    </MentorDashboardShell>
  );
}

export function AdminDashboardPage() {
  return (
    <>
      <DashboardTopNav />
      <section className="dashboard-page">
      <aside className="dashboard-sidebar">
        <div className="dashboard-branding">
          <h2>Simple Vibe</h2>
          <p>Admin Dashboard</p>
        </div>
        <nav className="dashboard-nav">
          <Link className="dashboard-nav-item dashboard-nav-item-active" to="/dashboard/admin">
            Overview
          </Link>
          <Link className="dashboard-nav-item" to="/dashboard/admin/users">
            Users
          </Link>
          <Link className="dashboard-nav-item" to="/dashboard/admin/startups">
            Startups
          </Link>
          <Link className="dashboard-nav-item" to="/dashboard/admin/mentors">
            Mentors
          </Link>
          <Link className="dashboard-nav-item" to="/dashboard/admin/services">
            Services
          </Link>
        </nav>
        <div className="dashboard-sidebar-footer">
          <Link className="dashboard-nav-item" to="/dashboard/admin/settings">
            Settings
          </Link>
          <Link className="dashboard-nav-item" to="/contact">
            Support
          </Link>
          <Link className="dashboard-nav-item dashboard-nav-item-danger" to="/login">
            Logout
          </Link>
        </div>
      </aside>

      <div className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">Admin Dashboard</p>
            <h1>Overview Dashboard</h1>
            <p className="section-description">
              Welcome back, Administrator. Here&apos;s what&apos;s happening today.
            </p>
          </div>
          <div className="button-row">
            <Link className="secondary-button" to="/dashboard/admin/reports">
              Download Reports
            </Link>
            <Link className="primary-button" to="/dashboard/admin/settings">
              Platform Settings
            </Link>
          </div>
        </header>

        <div className="dashboard-stats">
          <article className="card dashboard-stat-card">
            <span className="dashboard-stat-kicker">+12%</span>
            <h3>Total Active Users</h3>
            <strong>8,432</strong>
            <p>2.4k Mentors | 6.0k Founders</p>
          </article>
          <article className="card dashboard-stat-card">
            <span className="dashboard-stat-kicker">+5%</span>
            <h3>Weekly Bookings</h3>
            <strong>429</strong>
            <p>84 sessions currently live</p>
          </article>
          <article className="card dashboard-stat-card">
            <span className="dashboard-stat-kicker">+18%</span>
            <h3>Gross Revenue</h3>
            <strong>$124,500</strong>
            <p>Target: $150k for Q3</p>
          </article>
          <article className="dashboard-session-card">
            <p className="eyebrow">Startup Velocity</p>
            <h3>A+ Rating</h3>
            <p>94% Retention</p>
          </article>
        </div>

        <div className="dashboard-content-grid">
          <article className="card dashboard-table-card">
            <div className="dashboard-card-head">
              <h3>Pending Approvals</h3>
              <Link className="dashboard-link-button" to="/dashboard/admin/users">
                View All
              </Link>
            </div>
            <div className="dashboard-table">
              <div className="dashboard-table-row dashboard-table-head">
                <span>Name / Entity</span>
                <span>Type</span>
                <span>Submitted</span>
                <span>Status</span>
              </div>
              <div className="dashboard-table-row">
                <span>Nova Mindset / Sarah & Tom</span>
                <span className="status-pill">Startup</span>
                <span>Oct 12, 2023</span>
                <span>Verifying</span>
              </div>
              <div className="dashboard-table-row">
                <span>David Brooks / Fintech Ops</span>
                <span className="status-pill">Mentor</span>
                <span>Oct 14, 2023</span>
                <span>Under Review</span>
              </div>
              <div className="dashboard-table-row">
                <span>AquaFlow AI / Sustainability SaaS</span>
                <span className="status-pill">Startup</span>
                <span>Oct 15, 2023</span>
                <span>Docs Pending</span>
              </div>
            </div>
          </article>

          <article className="card">
            <div className="dashboard-card-head">
              <h3>Platform Activity</h3>
            </div>
            <div className="dashboard-stack">
              <div className="dashboard-note">
                <h4>New Founder Signup</h4>
                <p>Elena Moore joined AgriTech Growth</p>
                <small>2 minutes ago</small>
              </div>
              <div className="dashboard-note">
                <h4>Session Completed</h4>
                <p>Financier Workshop with Marcus Aurelius</p>
                <small>45 minutes ago</small>
              </div>
              <div className="dashboard-note">
                <h4>Mentor Verified</h4>
                <p>Dr. Linda Watson passed certification</p>
                <small>1 hour ago</small>
              </div>
              <div className="dashboard-note">
                <h4>Service Updated</h4>
                <p>Admin modified Equity Consultation rates</p>
                <small>3 hours ago</small>
              </div>
            </div>
            <Link className="secondary-button wide" to="/dashboard/admin/reports">
              View System Logs
            </Link>
          </article>
        </div>
        </div>
      </section>
    </>
  );
}

export function AccountRecoveryPage() {
  const [sent, setSent] = useState(false);

  return (
    <Section
      eyebrow="Recovery"
      title="Reset your access"
      description="Tell us where to send the recovery link and we will guide you back into your workspace."
      className="narrow"
    >
      <form className="card form-card">
        <label>
          Email Address
          <input className="input" type="email" placeholder="name@company.com" />
        </label>
        <button className="primary-button wide" type="button" onClick={() => setSent(true)}>
          Send Recovery Link
        </button>
        {sent ? <p className="success-text">Recovery instructions were prepared successfully.</p> : null}
        <Link className="secondary-button wide" to="/login">
          Back to Login
        </Link>
      </form>
    </Section>
  );
}

export function ServiceRequestPage() {
  return (
    <Section
      eyebrow="Service Request"
      title="Request platform support"
      description="Choose the kind of help you need and move the request into the team workflow."
    >
      <div className="grid two">
        <article className="card form-card">
          <label>
            Service Type
            <select className="input">
              <option>Branding and launch</option>
              <option>Technical delivery</option>
              <option>Mentorship matching</option>
              <option>Pitch preparation</option>
            </select>
          </label>
          <label>
            Goal
            <textarea className="input textarea" placeholder="Describe what you need to achieve." />
          </label>
          <Link className="primary-button wide" to="/dashboard/founder/requests">
            Submit Request
          </Link>
        </article>
        <article className="card">
          <h3>What happens next</h3>
          <div className="bullet-list">
            <span>Your request enters the founder queue instantly.</span>
            <span>A specialist reviews scope and assigns the best resource.</span>
            <span>You receive updates inside the founder dashboard.</span>
          </div>
        </article>
      </div>
    </Section>
  );
}

export function FounderProfilePage() {
  return (
    <FounderDashboardShell
      title="Manage your founder profile"
      description="Keep your startup profile, goals, and contact information ready for mentors and platform specialists."
      active="Profile"
    >
      <div className="grid two">
        <article className="card form-card">
          <label>
            Founder Name
            <input className="input" defaultValue="Alex Rivera" />
          </label>
          <label>
            Startup Name
            <input className="input" defaultValue="Verdant AI" />
          </label>
          <label>
            Founder Bio
            <textarea
              className="input textarea"
              defaultValue="Founder focused on climate intelligence, logistics optimization, and startup scale systems."
            />
          </label>
          <Link className="primary-button wide" to="/dashboard/founder">
            Save Profile
          </Link>
        </article>
        <article className="card">
          <h3>Profile actions</h3>
          <div className="bullet-list">
            <Link to="/startups/verdant-ai">Update startup profile</Link>
            <Link to="/dashboard/founder/upload">Upload product assets</Link>
            <Link to="/dashboard/founder/analytics">Review traction analytics</Link>
          </div>
        </article>
      </div>
    </FounderDashboardShell>
  );
}

export function FounderRequestsPage() {
  return (
    <FounderDashboardShell
      title="Track open founder requests"
      description="Monitor active service asks, session bookings, and follow-ups from the support team."
      active="Requests"
    >
      <div className="grid two">
        <article className="card">
          <h3>Open requests</h3>
          <div className="bullet-list">
            <span>Branding package review - in progress</span>
            <span>Growth strategy call - booked for tomorrow</span>
            <span>Technical roadmap feedback - waiting for assets</span>
          </div>
        </article>
        <article className="card">
          <h3>Quick actions</h3>
          <div className="bullet-list">
            <Link to="/services/request">Submit new request</Link>
            <Link to="/mentors/dr-aris-thorne">Book another mentor session</Link>
            <Link to="/contact">Contact support</Link>
          </div>
        </article>
      </div>
    </FounderDashboardShell>
  );
}

export function FounderAnalyticsPage() {
  return (
    <FounderDashboardShell
      title="See what is moving your startup forward"
      description="A focused view of demand, profile traffic, and mentor engagement across your current cycle."
      active="Analytics"
    >
      <div className="dashboard-stats">
        <article className="card dashboard-stat-card">
          <span className="dashboard-stat-kicker">Weekly traffic</span>
          <h3>Profile Views</h3>
          <strong>1.2k</strong>
        </article>
        <article className="card dashboard-stat-card">
          <span className="dashboard-stat-kicker">Mentor demand</span>
          <h3>Bookings</h3>
          <strong>14</strong>
        </article>
        <article className="card dashboard-stat-card">
          <span className="dashboard-stat-kicker">Support velocity</span>
          <h3>Open Items</h3>
          <strong>3</strong>
        </article>
      </div>
    </FounderDashboardShell>
  );
}

export function FounderUploadPage() {
  return (
    <FounderDashboardShell
      title="Prepare your next product update"
      description="Use this workspace to gather launch material, screenshots, and release notes before publishing."
      active="Upload"
    >
      <div className="grid two">
        <article className="card form-card">
          <label>
            Release Title
            <input className="input" placeholder="Q3 Product Release" />
          </label>
          <label>
            Release Notes
            <textarea className="input textarea" placeholder="Summarize what changed in this release." />
          </label>
          <Link className="primary-button wide" to="/startups/verdant-ai">
            Save Draft
          </Link>
        </article>
        <article className="card">
          <h3>Upload actions</h3>
          <div className="bullet-list">
            <Link to="/startups/verdant-ai">Review startup profile</Link>
            <Link to="/startups">Open showcase directory</Link>
            <Link to="/services/request">Request launch support</Link>
          </div>
        </article>
      </div>
    </FounderDashboardShell>
  );
}

export function MentorProfileSettingsPage() {
  return (
    <MentorDashboardShell
      title="Profile settings"
      description="Shape how founders see your expertise, credibility, and service focus."
      active="Profile"
    >
      <div className="grid two">
        <article className="card form-card">
          <label>
            Display Name
            <input className="input" defaultValue="Dr. Aris Thorne" />
          </label>
          <label>
            Core Specialty
            <input className="input" defaultValue="Scaling Engineering and Leadership" />
          </label>
          <label>
            Mentor Bio
            <textarea
              className="input textarea"
              defaultValue="Helping founders navigate infrastructure, hiring, and operational growth with clarity."
            />
          </label>
          <Link className="primary-button wide" to="/dashboard/mentor">
            Save Profile
          </Link>
        </article>
        <article className="card">
          <h3>Profile actions</h3>
          <div className="bullet-list">
            <Link to="/mentors/dr-aris-thorne">Review public mentor page</Link>
            <Link to="/dashboard/mentor/services/new">Create service offering</Link>
            <Link to="/dashboard/mentor/analytics">Open analytics</Link>
          </div>
        </article>
      </div>
    </MentorDashboardShell>
  );
}

export function MentorRequestsPage() {
  return (
    <MentorDashboardShell
      title="Founder requests"
      description="Review new demand and decide which founders move into your schedule."
      active="Requests"
    >
      <div className="grid two">
        <article className="card">
          <h3>Open queue</h3>
          <div className="bullet-list">
            <span>Elena Rodriguez - SaaS infrastructure review</span>
            <span>Jordan Smith - pitch deck review</span>
            <span>Marcus Lane - leadership coaching follow-up</span>
          </div>
        </article>
        <article className="card">
          <h3>Next steps</h3>
          <div className="bullet-list">
            <Link to="/dashboard/mentor/calendar">Open calendar</Link>
            <Link to="/dashboard/mentor/availability">Update availability</Link>
            <Link to="/dashboard/mentor/services/new">Create new service</Link>
          </div>
        </article>
      </div>
    </MentorDashboardShell>
  );
}

export function MentorAnalyticsPage() {
  return (
    <MentorDashboardShell
      title="Mentor analytics"
      description="Track performance, response quality, and repeat founder demand."
      active="Analytics"
    >
      <div className="dashboard-stats">
        <article className="card dashboard-stat-card">
          <span className="dashboard-stat-kicker">Live rating</span>
          <h3>Average Rating</h3>
          <strong>4.9</strong>
        </article>
        <article className="card dashboard-stat-card">
          <span className="dashboard-stat-kicker">Response speed</span>
          <h3>Median Reply</h3>
          <strong>6h</strong>
        </article>
        <article className="card dashboard-stat-card">
          <span className="dashboard-stat-kicker">Top category</span>
          <h3>Highest Demand</h3>
          <strong>Growth</strong>
        </article>
      </div>
    </MentorDashboardShell>
  );
}

export function MentorCalendarPage() {
  return (
    <MentorDashboardShell
      title="Calendar"
      description="Keep your confirmed calls and free slots aligned with demand."
      active="Requests"
    >
      <div className="grid two">
        <article className="card">
          <h3>Upcoming calls</h3>
          <div className="bullet-list">
            <span>10:00 AM - Startup Growth Strategy</span>
            <span>02:30 PM - MVP Technical Audit</span>
            <span>04:00 PM - Founder follow-up</span>
          </div>
        </article>
        <article className="card">
          <h3>Calendar tools</h3>
          <div className="bullet-list">
            <Link to="/dashboard/mentor/availability">Adjust availability</Link>
            <Link to="/dashboard/mentor/requests">Review requests</Link>
            <Link to="/dashboard/mentor/services/new">Create service slot</Link>
          </div>
        </article>
      </div>
    </MentorDashboardShell>
  );
}

export function MentorAvailabilityPage() {
  const [availability, setAvailability] = useState([
    { day: "Mondays", hours: "09:00 AM - 12:00 PM", enabled: true },
    { day: "Tuesdays", hours: "02:00 PM - 05:00 PM", enabled: true },
    { day: "Wednesdays", hours: "Unavailable", enabled: false },
    { day: "Thursdays", hours: "10:00 AM - 04:00 PM", enabled: true },
    { day: "Fridays", hours: "09:00 AM - 11:00 AM", enabled: true },
  ]);

  function toggleAvailability(day) {
    setAvailability((current) =>
      current.map((item) =>
        item.day === day
          ? {
              ...item,
              enabled: !item.enabled,
              hours: !item.enabled && item.hours === "Unavailable" ? "01:00 PM - 04:00 PM" : item.hours,
            }
          : item,
      ),
    );
  }

  return (
    <MentorDashboardShell
      title="Availability settings"
      description="Control the schedule windows that appear to founders and keep your best slots visible."
      active="Settings"
    >
      <div className="grid two">
        <article className="card">
          <h3>Weekly schedule</h3>
          <div className="dashboard-stack">
            {availability.map((item) => (
              <div
                key={item.day}
                className={`availability-row${item.enabled ? "" : " availability-row-muted"}`}
              >
                <div>
                  <h4>{item.day}</h4>
                  <p>{item.enabled ? item.hours : "Unavailable"}</p>
                </div>
                <button
                  className={`toggle-pill${item.enabled ? " toggle-pill-active" : ""}`}
                  type="button"
                  aria-label={`Toggle ${item.day} availability`}
                  onClick={() => toggleAvailability(item.day)}
                />
              </div>
            ))}
          </div>
        </article>
        <article className="card">
          <h3>Mentor controls</h3>
          <div className="bullet-list">
            <Link to="/dashboard/mentor/calendar">Review calendar</Link>
            <Link to="/dashboard/mentor/requests">Open requests</Link>
            <Link to="/dashboard/mentor/services/new">Create service offering</Link>
          </div>
          <p className="section-description">
            Ten available hours per week usually improves your booking quality and repeat founders.
          </p>
          <Link className="primary-button wide" to="/dashboard/mentor/analytics">
            Review Analytics
          </Link>
        </article>
      </div>
    </MentorDashboardShell>
  );
}

export function MentorServiceCreatePage() {
  const [created, setCreated] = useState(false);

  return (
    <MentorDashboardShell
      title="Create a mentor service"
      description="Build the service offer that founders will see on your mentor profile and in booking flows."
      active="Create Service"
    >
      <div className="grid two">
        <form
          className="card form-card"
          onSubmit={(event) => {
            event.preventDefault();
            setCreated(true);
          }}
        >
          <label>
            Service Title
            <input className="input" placeholder="Growth Strategy Session" />
          </label>
          <label>
            Category
            <select className="input">
              <option>Growth</option>
              <option>Product</option>
              <option>Fundraising</option>
              <option>Leadership</option>
              <option>Technical Mentoring</option>
            </select>
          </label>
          <label>
            Session Length
            <select className="input">
              <option>30 minutes</option>
              <option>45 minutes</option>
              <option>60 minutes</option>
              <option>90 minutes</option>
            </select>
          </label>
          <label>
            Price
            <input className="input" placeholder="$120" />
          </label>
          <label>
            Description
            <textarea className="input textarea" placeholder="Explain what founders will get from this service." />
          </label>
          <button className="primary-button wide" type="submit">
            Publish Service
          </button>
          {created ? <p className="success-text">Service draft created successfully.</p> : null}
        </form>
        <article className="card">
          <h3>Service checklist</h3>
          <div className="bullet-list">
            <span>Use a clear session outcome in the title.</span>
            <span>Keep the description founder-focused and practical.</span>
            <span>Choose a duration that matches your best coaching format.</span>
            <span>Publish only services you can support consistently.</span>
          </div>
          <Link className="secondary-button wide" to="/dashboard/mentor">
            Back to Mentor Dashboard
          </Link>
        </article>
      </div>
    </MentorDashboardShell>
  );
}

export function MentorDirectoryPage() {
  return (
    <MentorDashboardShell
      title="Mentor directory context"
      description="Compare your profile with the broader network and open the public listing."
      active="Profile"
    >
      <div className="grid two">
        <article className="card">
          <h3>Directory actions</h3>
          <div className="bullet-list">
            <Link to="/mentors">Open public mentors page</Link>
            <Link to="/dashboard/mentor/profile">Review your own profile</Link>
            <Link to="/dashboard/mentor">Return to dashboard</Link>
          </div>
        </article>
        <article className="card">
          <h3>Insights</h3>
          <div className="bullet-list">
            <span>Top booked categories: Tech, Growth, Finance</span>
            <span>Founders often shortlist 2 to 3 mentors before booking</span>
            <span>Your profile ranking is strongest in scaling and leadership</span>
          </div>
        </article>
      </div>
    </MentorDashboardShell>
  );
}

export function AdminUsersPage() {
  return (
    <AdminDashboardShell
      title="Manage users across the platform"
      description="Review user health, access patterns, and pending account actions for founders and mentors."
      active="Users"
    >
      <div className="grid two">
        <article className="card">
          <h3>User operations</h3>
          <div className="bullet-list">
            <span>8,432 active accounts are currently visible</span>
            <span>Mentor verifications are the main queue today</span>
            <span>Support load is highest after midday signups</span>
          </div>
        </article>
        <article className="card">
          <h3>Admin actions</h3>
          <div className="bullet-list">
            <Link to="/dashboard/admin/reports">Open reports</Link>
            <Link to="/dashboard/admin/settings">Platform settings</Link>
            <Link to="/dashboard/admin">Review pending approvals</Link>
          </div>
        </article>
      </div>
    </AdminDashboardShell>
  );
}

export function AdminStartupsPage() {
  return (
    <AdminDashboardShell
      title="Oversee startup quality and publishing"
      description="Track showcase status, approvals, and activity across the startup catalog."
      active="Startups"
    >
      <div className="grid two">
        <article className="card">
          <h3>Startup oversight</h3>
          <div className="bullet-list">
            <span>Three startups are waiting on documentation</span>
            <span>Showcase updates are up this week</span>
            <span>High-activity startups generate the most mentor requests</span>
          </div>
        </article>
        <article className="card">
          <h3>Admin actions</h3>
          <div className="bullet-list">
            <Link to="/startups">Open public startup directory</Link>
            <Link to="/dashboard/admin/users">Review users queue</Link>
            <Link to="/dashboard/admin">Back to admin overview</Link>
          </div>
        </article>
      </div>
    </AdminDashboardShell>
  );
}

export function AdminMentorsPage() {
  return (
    <AdminDashboardShell
      title="Monitor the mentor network"
      description="Keep approvals, ratings, and demand balanced across the platform's expert community."
      active="Mentors"
    >
      <div className="grid two">
        <article className="card">
          <h3>Mentor health</h3>
          <div className="bullet-list">
            <span>Mentor verification remains healthy this week</span>
            <span>Rating quality is strongest among leadership mentors</span>
            <span>Finance and GTM remain the most requested verticals</span>
          </div>
        </article>
        <article className="card">
          <h3>Admin actions</h3>
          <div className="bullet-list">
            <Link to="/mentors">Open mentors directory</Link>
            <Link to="/dashboard/admin/reports">View reports</Link>
            <Link to="/dashboard/admin">Back to overview</Link>
          </div>
        </article>
      </div>
    </AdminDashboardShell>
  );
}

export function AdminServicesPage() {
  return (
    <AdminDashboardShell
      title="Control the service catalog"
      description="Review offerings, adjust positioning, and keep the support funnel aligned with demand."
      active="Services"
    >
      <div className="grid two">
        <article className="card">
          <h3>Service health</h3>
          <div className="bullet-list">
            <span>Technical delivery requests lead current demand</span>
            <span>Branding support converts best from founder dashboard flows</span>
            <span>Service copy should be refreshed monthly for better clarity</span>
          </div>
        </article>
        <article className="card">
          <h3>Admin actions</h3>
          <div className="bullet-list">
            <Link to="/services">Open public services page</Link>
            <Link to="/services/request">Review founder requests</Link>
            <Link to="/dashboard/admin">Back to overview</Link>
          </div>
        </article>
      </div>
    </AdminDashboardShell>
  );
}

export function AdminReportsPage() {
  return (
    <AdminDashboardShell
      title="Download and review operational reports"
      description="Access the reporting surface for revenue, platform activity, and engagement trends."
      active="Reports"
    >
      <div className="grid two">
        <article className="card">
          <h3>Report signals</h3>
          <div className="bullet-list">
            <span>Revenue is pacing toward the quarterly target</span>
            <span>Retention remains strong at 94%</span>
            <span>Approval backlog is the key system pressure today</span>
          </div>
        </article>
        <article className="card">
          <h3>Admin actions</h3>
          <div className="bullet-list">
            <Link to="/dashboard/admin/settings">Open system logs</Link>
            <Link to="/dashboard/admin/users">Review user operations</Link>
            <Link to="/dashboard/admin">Back to overview</Link>
          </div>
        </article>
      </div>
    </AdminDashboardShell>
  );
}

export function AdminSettingsPage() {
  return (
    <AdminDashboardShell
      title="Configure the platform"
      description="Adjust operating rules, support surfaces, and administrative controls for the entire system."
      active="Settings"
    >
      <div className="grid two">
        <article className="card form-card">
          <label>
            Platform Support Email
            <input className="input" defaultValue="hello@simplevibe.co" />
          </label>
          <label>
            Default Response Window
            <select className="input">
              <option>24 hours</option>
              <option>12 hours</option>
              <option>48 hours</option>
            </select>
          </label>
          <label>
            Admin Notes
            <textarea
              className="input textarea"
              defaultValue="Role-based entry flows are active and policy links are live."
            />
          </label>
          <Link className="primary-button wide" to="/dashboard/admin">
            Save Settings
          </Link>
        </article>
        <article className="card">
          <h3>System notes</h3>
          <div className="bullet-list">
            <span>Support settings are stable</span>
            <span>Role-based entry flows are now active across the app</span>
            <span>Footer policy links are available globally</span>
          </div>
        </article>
      </div>
    </AdminDashboardShell>
  );
}

export function AboutPage() {
  return (
    <Section
      eyebrow="About"
      title="Empowering the next generation of founders"
      description="Simple Vibe exists to close the gap between ambitious ideas and the support required to ship them well."
    >
      <div className="grid two">
        <InfoCard
          icon="A"
          title="Why we built it"
          text="Founders waste too much time stitching together advisors, technical support, and launch visibility from disconnected places."
        />
        <InfoCard
          icon="B"
          title="What makes it different"
          text="Mentoring, delivery, visibility, and dashboards are designed to work together as one product experience."
        />
      </div>
    </Section>
  );
}

export function ContactPage() {
  const [isSent, setIsSent] = useState(false);

  return (
    <Section
      eyebrow="Contact"
      title="Let's connect"
      description="Use the contact page to ask about mentoring, partnerships, startup support, or technical delivery."
    >
      <div className="profile-grid">
        <form
          className="card form-card"
          onSubmit={(event) => {
            event.preventDefault();
            setIsSent(true);
          }}
        >
          <label>
            Name
            <input className="input" placeholder="Alex Founder" />
          </label>
          <label>
            Email
            <input className="input" type="email" placeholder="alex@startup.io" />
          </label>
          <label>
            Topic
            <select className="input">
              <option>Mentorship</option>
              <option>Startup showcase</option>
              <option>Technical support</option>
              <option>General inquiry</option>
            </select>
          </label>
          <label>
            Message
            <textarea className="input textarea" placeholder="Tell us how we can help..." />
          </label>
          <button className="primary-button wide" type="submit">
            Send Message
          </button>
          {isSent ? <p className="success-text">Your message was prepared successfully.</p> : null}
        </form>
        <article className="card">
          <h3>Reach the team</h3>
          <div className="bullet-list">
            <span>Email: hello@simplevibe.co</span>
            <span>Location: San Francisco, CA</span>
            <span>Response time: within 1 business day</span>
            <span>Best for: mentors, founders, and partners</span>
          </div>
        </article>
      </div>
    </Section>
  );
}

export function ServicesPage() {
  return (
    <Section
      eyebrow="Services"
      title="A complete startup support stack"
      description="This page was missing from the original folders, so it has been added to make the website complete."
    >
      <div className="grid three">
        {services.map((service) => (
          <InfoCard key={service.title} {...service} />
        ))}
      </div>
    </Section>
  );
}

export function PrivacyPage() {
  return (
    <Section eyebrow="Policy" title="Privacy Policy" description="Core privacy commitments for platform members.">
      <article className="card prose-card">
        <div className="bullet-list">
          <span>We collect only the account, booking, and support information needed to run the platform.</span>
          <span>Mentor-founder discussions are treated as confidential platform interactions.</span>
          <span>We do not sell personal data to third parties.</span>
          <span>Users can request account export or deletion through the contact page.</span>
        </div>
      </article>
    </Section>
  );
}

export function TermsPage() {
  return (
    <Section eyebrow="Policy" title="Terms of Service" description="Basic operating terms for founders, mentors, and admins.">
      <article className="card prose-card">
        <div className="bullet-list">
          <span>Bookings, mentorship, and startup listings must use accurate information.</span>
          <span>Platform misuse, impersonation, or abusive behavior may lead to removal.</span>
          <span>Simple Vibe may update services, features, or policies as the platform evolves.</span>
          <span>Continued use of the site means acceptance of the current published terms.</span>
        </div>
      </article>
    </Section>
  );
}

export function NotFoundPage() {
  return (
    <Section eyebrow="404" title="Page not found" description="The route you requested does not exist in the new React app.">
      <Link className="primary-button" to="/">
        Return Home
      </Link>
    </Section>
  );
}
