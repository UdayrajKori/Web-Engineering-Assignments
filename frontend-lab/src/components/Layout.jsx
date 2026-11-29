import { NavLink, Outlet } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { Button } from "./ui/Button.jsx";

export default function Layout() {
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();

  const navLinkClass = ({ isActive }) =>
    `rounded-card px-3 py-2 text-sm font-medium transition-colors
    ${
      isActive
        ? "bg-primary text-primary-contrast"
        : "text-muted hover:bg-bg hover:text-fg"
    }
    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`;

  return (
    <>
      <header className="border-b border-line bg-surface">
        <nav className="mx-auto flex max-w-6xl flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Logo */}
          <NavLink to="/" className="text-xl font-bold text-fg">
            frontend-lab
          </NavLink>

          {/* Navigation Links and Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>

            <NavLink to="/users" className={navLinkClass}>
              Users
            </NavLink>

            {user ? (
              <>
                <NavLink to="/profile" className={navLinkClass}>
                  Profile
                </NavLink>

                <Button variant="ghost" onClick={logout} className="text-sm">
                  Logout
                </Button>
              </>
            ) : (
              <NavLink to="/login" className={navLinkClass}>
                Login
              </NavLink>
            )}

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              onClick={toggle}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="text-sm cursor-pointer"
            >
              {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
            </Button>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl p-4 md:p-8">
        <Outlet />
      </main>
    </>
  );
}
