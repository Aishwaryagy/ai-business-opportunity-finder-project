import React, { useState } from 'react';
import {
  Search,
  Compass,
  TrendingUp,
  BookmarkCheck,
  ArrowRight,
  Clock,
} from 'lucide-react';

export default function DashboardPage({
  currentUser,
  savedReports = [],
  searchHistory = [],
  onNavigate,
  onDashboardSearch,
  onSelectHistorySearch,
}) {
  const [keyword, setKeyword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onDashboardSearch) {
      onDashboardSearch(keyword.trim());
    } else {
      onNavigate('discover');
    }
  };

  const firstName =
    (currentUser?.full_name || '').trim().split(' ')[0] ||
    (currentUser?.email ? currentUser.email.split('@')[0] : '');

  const latestSearch = Array.isArray(searchHistory) && searchHistory.length > 0 ? searchHistory[0] : null;

  const shortcuts = [
    {
      id: 'discover',
      label: 'Explore Opportunities',
      icon: Compass,
      accentBg: 'var(--accent-primary-soft)',
      accentColor: 'var(--accent-primary)',
    },
    {
      id: 'trends',
      label: 'View Trends',
      icon: TrendingUp,
      accentBg: 'var(--accent-blue-soft)',
      accentColor: 'var(--accent-blue)',
    },
    {
      id: 'saved',
      label: savedReports.length > 0 ? `Saved Reports (${savedReports.length})` : 'Saved Reports',
      icon: BookmarkCheck,
      accentBg: 'var(--accent-mint-soft)',
      accentColor: 'var(--accent-mint)',
    },
  ];

  return (
    <div className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center px-2 sm:px-4 py-8 sm:py-12 animate-fadeIn">
      <div className="w-full max-w-3xl mx-auto text-center space-y-8 -mt-6">
        {/* Clean Greeting + Main Hero Heading */}
        <div className="space-y-3">
          {firstName && (
            <p className="text-sm font-semibold text-[var(--accent-primary)]">
              Welcome, {firstName}
            </p>
          )}
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.15]">
            Discover Your Next Big Opportunity
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] font-normal max-w-xl mx-auto">
            Search, explore and compare business ideas with AI.
          </p>
        </div>

        {/* Prominent Central Search Bar */}
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
          <div
            className="soft-panel p-2 sm:p-2.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-2xl sm:rounded-full"
            style={{ boxShadow: 'var(--shadow-pill)' }}
          >
            <div className="flex items-center flex-1 pl-3.5 pr-2">
              <Search className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mr-3" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Enter a business idea, sector, or keyword (e.g., tiffin, organic grocery, tutoring)..."
                aria-label="Search business opportunities"
                className="w-full h-11 bg-transparent text-sm sm:text-base text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="btn-pastel-primary h-11 px-6 rounded-xl sm:rounded-full font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <span>Discover</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Minimal Useful Shortcuts */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          {shortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="soft-panel soft-panel-hover px-4 py-2.5 rounded-full flex items-center gap-2.5 cursor-pointer"
              >
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: item.accentBg, color: item.accentColor }}
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Single Subtle Resume Shortcut if user has a previous search */}
        {latestSearch && (
          <div className="pt-2">
            <button
              type="button"
              onClick={() =>
                onSelectHistorySearch ? onSelectHistorySearch(latestSearch) : onNavigate('history')
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-panel)',
                border: '1px solid var(--border-color)',
              }}
            >
              <Clock className="w-3.5 h-3.5 text-[var(--accent-blue)]" />
              <span>
                Resume last search: <strong>{latestSearch.domain}</strong> in{' '}
                <strong>{latestSearch.city}</strong>
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
