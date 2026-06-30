import { NavLink, useNavigate } from "react-router-dom";
import { Home, Mic2, FileText, User, LogOut, Sparkles, History } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { ThemeSwitcher } from "../ui/ThemeSwitcher";
import { Avatar } from "../ui/Card";

const NAV_ITEMS = [
  { to: "/profile",           icon: User,      label: "Профиль" },
  { to: "/feed",              icon: Home,      label: "Лента" },
  { to: "/interview",         icon: Mic2,      label: "Интервью" },
  { to: "/tasks",             icon: FileText,  label: "Задания" },
  { to: "/interview/history", icon: History,   label: "История" },
];

export function AppLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <div className="flex min-h-screen bg-[var(--color-bg)]">

      {/* ── Sidebar desktop ─────────────────── */}
      <aside className="hidden md:flex flex-col w-56 shrink-0 border-r border-[var(--color-border)] bg-[var(--color-surface)] sticky top-0 h-screen">

        {/* Logo */}
        <div className="px-5 py-4 border-b border-[var(--color-border)]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[var(--color-accent)] flex items-center justify-center shadow-sm">
              <Sparkles size={13} className="text-white" />
            </div>
            <span className="font-display font-bold text-base text-[var(--color-text)] tracking-tight">
              InterviewGym
            </span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2.5 py-3 space-y-0.5">
          {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `
                flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium
                transition-all duration-150
                ${isActive
                  ? "bg-[var(--color-accent)] text-white shadow-sm"
                  : "text-[var(--color-text-muted)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-text)]"
                }
              `}
            >
              <Icon size={16} strokeWidth={isActive => isActive ? 2.5 : 2} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-2.5 pb-4 space-y-2 border-t border-[var(--color-border)] pt-3">
          <div className="flex items-center justify-between px-2">
            <span className="text-xs text-[var(--color-text-muted)] font-medium">Тема</span>
            <ThemeSwitcher />
          </div>
          <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-[var(--color-surface-2)] transition-colors group">
            <Avatar src={user?.avatar_url} name={user?.name} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-[var(--color-text)] truncate leading-tight">{user?.full_name || user?.name}</p>
              <p className="text-[10px] text-[var(--color-text-muted)] truncate leading-tight">{user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-1 rounded-md opacity-0 group-hover:opacity-100 hover:bg-[var(--color-border)] text-[var(--color-text-muted)] hover:text-red-500 transition-all"
              title="Выйти"
            >
              <LogOut size={13} />
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main ───────────────────────────── */}
      <main className="flex-1 flex flex-col min-w-0">
        {children}
      </main>

      {/* ── Bottom nav mobile ───────────────── */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[var(--color-surface)]/95 backdrop-blur-md border-t border-[var(--color-border)] flex items-center justify-around px-1 py-1.5 z-40">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `
              flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-[10px] font-medium
              transition-colors
              ${isActive
                ? "text-[var(--color-accent)]"
                : "text-[var(--color-text-muted)]"
              }
            `}
          >
            <Icon size={19} strokeWidth={2} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
