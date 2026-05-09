import { NavLink, Outlet } from "react-router-dom";
import { footerLinks, navLinks } from "../data/siteData";

function linkClass({ isActive }) {
  return `nav-link${isActive ? " nav-link-active" : ""}`;
}

export function Layout() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <NavLink className="brand" to="/">
          Simple Vibe
        </NavLink>
        <nav className="topnav">
          {navLinks.map((link) => (
            <NavLink key={link.to} className={linkClass} to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="topbar-actions">
          <NavLink className="ghost-button" to="/login">
            Login
          </NavLink>
          <NavLink className="primary-button" to="/signup">
            Get Started
          </NavLink>
        </div>
      </header>

      <main className="page-shell">
        <Outlet />
      </main>

      <footer className="footer">
        <div>
          <p className="eyebrow">Simple Vibe</p>
          <h3>Build faster with the right mentors, systems, and visibility.</h3>
        </div>
        <div className="footer-links">
          {footerLinks.map((link) => (
            <NavLink key={link.to} className="footer-link" to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </div>
      </footer>
    </div>
  );
}
