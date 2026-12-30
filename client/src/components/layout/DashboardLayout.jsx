import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  Menu,
  Moon,
  Sun,
  X,
  LogOut,
  CheckCheck,
} from 'lucide-react';
import { Logo } from '../ui/Logo';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/SocketContext';
import { formatDateTime, formatLabel } from '../../lib/constants';

export function DashboardLayout({ navItems, title, children }) {
  const { dark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { notifications, unreadCount, markRead, markAllRead } = useNotifications();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] dark:bg-[#0B0B0D] text-neutral-900 dark:text-white flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-neutral-200 dark:border-[#3A3A3A] bg-white dark:bg-[#202124] transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-neutral-200 dark:border-[#3A3A3A] px-5">
          <Link to="/">
            <Logo size="sm" />
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-[#A6A6A6] lg:hidden hover:bg-[#292929]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-xs font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-[#0B0B0D]'
                      : 'text-neutral-600 dark:text-[#A6A6A6] hover:bg-neutral-100 dark:hover:bg-[#292929] hover:text-neutral-900 dark:hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-neutral-200 dark:border-[#3A3A3A] p-4">
          <div className="mb-3 rounded-xl border border-neutral-200 dark:border-[#3A3A3A] bg-neutral-50 dark:bg-[#292929] p-3">
            <p className="truncate text-sm font-semibold text-neutral-900 dark:text-white">{user?.fullName}</p>
            <p className="truncate text-xs text-[#A6A6A6]">{user?.email}</p>
            <span className="mt-2 inline-flex rounded-full border border-[#3A3A3A] bg-[#0B0B0D] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D9D9D9]">
              {formatLabel(user?.role || 'user')}
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-neutral-300 dark:border-[#3A3A3A] px-3 py-2 text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:text-[#D9D9D9] hover:border-[#707070] hover:bg-neutral-100 dark:hover:bg-[#292929] transition"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-neutral-200 dark:border-[#3A3A3A] bg-white/90 dark:bg-[#0B0B0D]/90 px-4 sm:px-6 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-neutral-600 dark:text-[#D9D9D9] lg:hidden hover:bg-[#202124]"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-sm font-semibold uppercase tracking-[0.16em] text-neutral-900 dark:text-white truncate">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              title="Toggle theme"
              className="rounded-lg border border-neutral-200 dark:border-[#3A3A3A] bg-transparent p-2 text-neutral-700 dark:text-[#D9D9D9] hover:border-[#707070] hover:bg-neutral-100 dark:hover:bg-[#202124] transition"
            >
              {dark ? <Sun className="h-4 w-4" strokeWidth={1.6} /> : <Moon className="h-4 w-4" strokeWidth={1.6} />}
            </button>

            <div className="relative">
              <button
                onClick={() => setNotifOpen((o) => !o)}
                className="relative rounded-lg border border-neutral-200 dark:border-[#3A3A3A] bg-transparent p-2 text-neutral-700 dark:text-[#D9D9D9] hover:border-[#707070] hover:bg-neutral-100 dark:hover:bg-[#202124] transition"
              >
                <Bell className="h-4 w-4" strokeWidth={1.6} />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-[#0B0B0D]">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-[#3A3A3A] bg-[#202124] shadow-2xl z-50 overflow-hidden">
                  <div className="flex items-center justify-between border-b border-[#3A3A3A] px-4 py-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-white">
                      Notifications ({unreadCount})
                    </span>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllRead}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#D9D9D9] hover:text-white"
                      >
                        <CheckCheck className="h-3.5 w-3.5" /> Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-[#3A3A3A]">
                    {notifications.length === 0 ? (
                      <p className="p-6 text-center text-xs text-[#707070]">No notifications yet.</p>
                    ) : (
                      notifications.slice(0, 10).map((n) => (
                        <button
                          key={n._id}
                          onClick={() => {
                            if (!n.isRead) markRead(n._id);
                            setNotifOpen(false);
                            if (n.link) navigate(n.link);
                          }}
                          className={`w-full px-4 py-3 text-left transition hover:bg-[#292929] ${
                            !n.isRead ? 'bg-[#292929]/70' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-semibold text-white">{n.title}</p>
                            {!n.isRead && <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />}
                          </div>
                          <p className="mt-0.5 text-xs text-[#D9D9D9] line-clamp-2">{n.message}</p>
                          <p className="mt-1 text-[10px] text-[#707070]">{formatDateTime(n.createdAt)}</p>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
