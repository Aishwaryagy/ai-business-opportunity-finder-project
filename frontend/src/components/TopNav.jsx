import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  Compass,
  Clock,
  TrendingUp,
  BookmarkCheck,
  GitCompare,
  Settings,
  Sparkles,
  LogOut,
  Sun,
  Moon,
  Menu,
  X,
  ChevronUp,
} from 'lucide-react';

function getDynamicUserInitial(fullName, email) {
  const cleanName = (fullName || '').trim();
  if (cleanName.length > 0) return cleanName.charAt(0).toUpperCase();
  const cleanEmail = (email || '').trim();
  if (cleanEmail.length > 0) return cleanEmail.charAt(0).toUpperCase();
  return 'U';
}

function getDynamicDisplayName(fullName, email) {
  const cleanName = (fullName || '').trim();
  if (cleanName.length > 0) return cleanName;
  const cleanEmail = (email || '').trim();
  if (cleanEmail.includes('@')) {
    return cleanEmail
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (l) => l.toUpperCase());
  }
  return cleanEmail || 'User';
}

export default function TopNav({
  activeTab,
  onSelectTab,
  currentUser,
  userEmail,
  onLogout,
  compareList = [],
  theme = 'light',
  onToggleTheme,
}) {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const profilePopupRef = useRef(null);

  useEffect(() => {
    if (!profileMenuOpen) return undefined;
    const handleOutsideClick = (event) => {
      if (profilePopupRef.current && !profilePopupRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setProfileMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [profileMenuOpen]);

  const effectiveEmail = currentUser?.email || userEmail || '';
  const effectiveFullName = getDynamicDisplayName(currentUser?.full_name, effectiveEmail);
  const userInitial = getDynamicUserInitial(currentUser?.full_name, effectiveEmail);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'discover', label: 'Discover Opportunities', icon: Compass },
    { id: 'history', label: 'Search History', icon: Clock },
    { id: 'saved', label: 'Saved Reports', icon: BookmarkCheck },
    { id: 'trends', label: 'Market Trends', icon: TrendingUp },
    {
      id: 'compare',
      label: 'Compare Opportunities',
      icon: GitCompare,
      badge: compareList.length > 0 ? compareList.length : null,
    },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleNavClick = (tabId) => {
    onSelectTab(tabId);
    setMobileNavOpen(false);
  };

  const handleLogoutClick = () => {
    setProfileMenuOpen(false);
    setMobileNavOpen(false);
    if (onLogout) onLogout();
  };

  return (
    <>
      {/* Mobile Compact Header */}
      <div className="lg:hidden sticky top-0 z-40 soft-sidebar border-b px-4 py-3 flex items-center justify-between no-print">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="p-2 rounded-xl btn-pastel-secondary cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div
            onClick={() => handleNavClick('dashboard')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-sm"
              style={{
                background: 'linear-gradient(135deg, #6D6AE8 0%, #5B9BF8 100%)',
              }}
            >
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
              Opportunity Finder
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 rounded-xl btn-pastel-secondary cursor-pointer"
              aria-label="Toggle theme"
              title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4 text-[var(--accent-primary)]" />
              ) : (
                <Sun className="w-4 h-4 text-[var(--accent-amber)]" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="w-8 h-8 rounded-full font-bold text-xs text-white flex items-center justify-center shadow-sm cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #6D6AE8 0%, #5B9BF8 100%)' }}
            title={effectiveFullName}
          >
            {userInitial}
          </button>
        </div>
      </div>

      {/* Compact Left Sidebar (Desktop Fixed Static + Mobile Collapsible Drawer) */}
      <aside
        className={`soft-sidebar fixed inset-y-0 left-0 z-40 w-60 h-screen shrink-0 border-r flex flex-col justify-between transition-transform duration-200 no-print ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top: Compact Logo + Clean Navigation Links */}
        <div className="p-4 space-y-6 overflow-y-auto">
          <div
            onClick={() => handleNavClick('dashboard')}
            className="flex items-center gap-2.5 px-2 py-1 cursor-pointer group"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-sm shrink-0 transition-transform group-hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #6D6AE8 0%, #5B9BF8 100%)',
              }}
            >
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold tracking-tight text-[var(--text-primary)] truncate">
                Opportunity Finder
              </div>
            </div>
          </div>

          <nav className="space-y-1" aria-label="Main Navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full px-3 py-2.5 rounded-xl text-[13px] font-semibold flex items-center justify-between transition cursor-pointer ${
                    isActive
                      ? 'btn-pastel-primary'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-primary-soft)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-white' : 'text-[var(--text-muted)]'
                      }`}
                      strokeWidth={2}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                        isActive
                          ? 'bg-white/25 text-white'
                          : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom: User Profile Trigger & Upward Account Popup with Logout */}
        <div className="p-3.5 border-t border-[var(--border-color)] relative" ref={profilePopupRef}>
          {profileMenuOpen && (
            <div
              data-testid="user-account-popup"
              className="absolute bottom-full left-3.5 right-3.5 mb-2 z-50 rounded-2xl bg-[var(--bg-panel-solid)] border border-[var(--border-strong)] shadow-xl p-4 space-y-3 animate-fadeIn"
            >
              <div className="flex flex-col items-center text-center space-y-1 pb-3 border-b border-[var(--border-color)]">
                <div
                  className="w-11 h-11 rounded-full text-white font-bold text-base flex items-center justify-center shadow-sm"
                  style={{
                    background: 'linear-gradient(135deg, #6D6AE8 0%, #5B9BF8 100%)',
                  }}
                >
                  {userInitial}
                </div>
                <div className="text-sm font-bold text-[var(--text-primary)] truncate w-full">
                  {effectiveFullName}
                </div>
                <div className="text-xs text-[var(--text-muted)] truncate w-full">
                  {effectiveEmail}
                </div>
              </div>

              <button
                type="button"
                data-testid="account-logout-btn"
                onClick={handleLogoutClick}
                className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-white flex items-center justify-center gap-2 cursor-pointer transition hover:opacity-95"
                style={{ backgroundColor: 'var(--accent-danger)' }}
              >
                <LogOut className="w-3.5 h-3.5 text-white" />
                <span>Log out</span>
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setProfileMenuOpen((prev) => !prev)}
            aria-expanded={profileMenuOpen}
            aria-haspopup="true"
            className="w-full p-2 rounded-xl hover:bg-[var(--bg-subtle)] border border-transparent hover:border-[var(--border-color)] flex items-center justify-between gap-2.5 transition cursor-pointer text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                data-testid="user-profile-avatar"
                className="w-9 h-9 rounded-full text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-sm"
                style={{
                  background: 'linear-gradient(135deg, #6D6AE8 0%, #5B9BF8 100%)',
                }}
              >
                {userInitial}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                  {effectiveFullName}
                </div>
                <div className="text-[11px] text-[var(--text-muted)] truncate">
                  {effectiveEmail}
                </div>
              </div>
            </div>
            <ChevronUp
              className={`w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform ${
                profileMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      </aside>

      {/* Mobile Backdrop */}
      {mobileNavOpen && (
        <div
          onClick={() => setMobileNavOpen(false)}
          className="lg:hidden fixed inset-0 z-30 bg-slate-900/35 backdrop-blur-xs no-print"
        />
      )}
    </>
  );
}
