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
    <div className="min-h-screen bg-[#F2F0EB] dark:bg-[#080808] text-neutral-900 dark:text-[#F2F0EB] flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-neutral-200 dark:border-[#414141] bg-white dark:bg-[#242424] transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-neutral-200 dark:border-[#414141] px-5">
          <Link to="/">
            <Logo size="sm" />
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-[#A6A6A6] lg:hidden hover:bg-[#303030]"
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
                  `flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'bg-[#E52B0A] text-white shadow-glow'
                      : 'text-neutral-600 dark:text-[#A6A6A6] hover:bg-neutral-100 dark:hover:bg-[#303030] hover:text-neutral-900 dark:hover:text-[#F2F0EB]'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-neutral-200 dark:border-[#414141] p-4">
          <div className="mb-3 rounded-xl border border-neutral-200 dark:border-[#414141] bg-neutral-50 dark:bg-[#080808] p-3">
            <p className="truncate text-sm font-semibold text-neutral-900 dark:text-[#F2F0EB]">{user?.fullName}</p>
            <p className="truncate text-xs text-[#A6A6A6]">{user?.email}</p>
            <span className="mt-2 inline-flex rounded-full border border-[#E52B0A]/50 bg-[#E52B0A]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF785A]">
              {formatLabel(user?.role || 'user')}
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-neutral-300 dark:border-[#414141] px-3 py-2 text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:text-[#F2F0EB] hover:border-[#E52B0A] hover:bg-[#E52B0A]/15 transition"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-neutral-200 dark:border-[#414141] bg-white/90 dark:bg-[#080808]/90 px-4 sm:px-6 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-neutral-600 dark:text-[#F2F0EB] lg:hidden hover:bg-[#242424]"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-neutral-900 dark:text-[#F2F0EB] truncate">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              title="Toggle theme"
              className="rounded-lg border border-neutral-200 dark:border-[#414141] bg-transparent p-2 text-neutral-700 dark:text-[#F2F0EB] hover:border-[#E52B0A] transition"
            >
              {dark ? <Sun className="h-4 w-4" strokeWidth={1.75} /> : <Moon className="h-4 w-4" strokeWidth={1.75} />}
            </button>

            <div className="relative">
              <button
                onClick={() => setNotifOpen((o) => !o)}
                className="relative rounded-lg border border-neutral-200 dark:border-[#414141] bg-transparent p-2 text-neutral-700 dark:text-[#F2F0EB] hover:border-[#E52B0A] transition"
              >
                <Bell className="h-4 w-4" strokeWidth={1.75} />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E52B0A] px-1 text-[10px] font-bold text-white">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-[#414141] bg-[#242424] shadow-2xl z-50 overflow-hidden">
                  <div className="flex items-center justify-between border-b border-[#414141] px-4 py-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#F2F0EB]">
                      Notifications ({unreadCount})
                    </span>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllRead}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#E52B0A] hover:underline"
                      >
                        <CheckCheck className="h-3.5 w-3.5" /> Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-[#414141]">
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
                          className={`w-full px-4 py-3 text-left transition hover:bg-[#303030] ${
                            !n.isRead ? 'bg-[#E52B0A]/10' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-semibold text-[#F2F0EB]">{n.title}</p>
                            {!n.isRead && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#E52B0A]" />}
                          </div>
                          <p className="mt-0.5 text-xs text-[#A6A6A6] line-clamp-2">{n.message}</p>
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
