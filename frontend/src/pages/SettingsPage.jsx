import React, { useEffect, useState } from 'react';
import {
  User,
  Sun,
  Moon,
  ShieldCheck,
  Database,
  RefreshCw,
  Trash2,
  LogOut,
  CheckCircle2,
} from 'lucide-react';
import { getPromptCacheStats, clearPromptCache } from '../services/api';

/**
 * Simple, Organized Settings & Profile Page (Section 14)
 * Sections:
 *  - Personal Information & Account Details
 *  - Theme Preferences
 *  - Security Options
 *  - System Status & Prompt Cache Controls
 */
export default function SettingsPage({
  healthData,
  currentUser,
  userEmail,
  theme = 'light',
  onToggleTheme,
  onLogout,
  onOpenLoginModal,
}) {
  const [cacheStats, setCacheStats] = useState(null);
  const [loadingCache, setLoadingCache] = useState(false);
  const [cacheNotice, setCacheNotice] = useState('');

  const loadCacheTelemetry = async () => {
    setLoadingCache(true);
    try {
      const data = await getPromptCacheStats();
      setCacheStats(data);
    } catch {
      // Fallback to healthData.prompt_cache if available
    } finally {
      setLoadingCache(false);
    }
  };

  useEffect(() => {
    loadCacheTelemetry();
  }, []);

  const handleClearCache = async () => {
    setLoadingCache(true);
    setCacheNotice('');
    try {
      const res = await clearPromptCache();
      setCacheNotice(res.message || 'Cache cleared.');
      await loadCacheTelemetry();
    } catch (err) {
      setCacheNotice(`Failed to clear cache: ${err.message}`);
    } finally {
      setLoadingCache(false);
    }
  };

  const metrics = cacheStats?.metrics || healthData?.prompt_cache || {};
  const displayName = (currentUser?.full_name || '').trim() || 'User';
  const email = currentUser?.email || userEmail || '';

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Settings
        </h1>
        <p className="text-sm text-[var(--text-muted)] mt-0.5">
          Manage your account, appearance, and workspace preferences.
        </p>
      </div>

      {/* 1. Personal Information & Account Details */}
      <div className="soft-panel p-6 space-y-4">
        <div className="flex items-center gap-2.5 pb-3 border-b border-[var(--border-color)]">
          <User className="w-4 h-4 text-[var(--accent-primary)]" />
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Personal Information &amp; Account
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="soft-subpanel p-3.5">
            <div className="text-xs text-[var(--text-muted)]">Full Name</div>
            <div className="font-bold text-[var(--text-primary)] mt-0.5">{displayName}</div>
          </div>
          <div className="soft-subpanel p-3.5">
            <div className="text-xs text-[var(--text-muted)]">Email Address</div>
            <div className="font-bold text-[var(--text-primary)] mt-0.5 truncate">{email}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          {onOpenLoginModal && (
            <button
              type="button"
              onClick={onOpenLoginModal}
              className="btn-pastel-secondary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
            >
              Switch Account
            </button>
          )}
          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer"
              style={{ backgroundColor: 'var(--accent-danger)' }}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log out</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Theme Preferences */}
      <div className="soft-panel p-6 space-y-4">
        <div className="flex items-center gap-2.5 pb-3 border-b border-[var(--border-color)]">
          {theme === 'light' ? (
            <Sun className="w-4 h-4 text-[var(--accent-amber)]" />
          ) : (
            <Moon className="w-4 h-4 text-[var(--accent-primary)]" />
          )}
          <h2 className="text-base font-bold text-[var(--text-primary)]">Theme Preferences</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => theme !== 'light' && onToggleTheme && onToggleTheme()}
            className={`p-4 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
              theme === 'light'
                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                : 'border-[var(--border-color)] bg-[var(--bg-input)]'
            }`}
          >
            <div className="flex items-center gap-3">
              <Sun className="w-5 h-5 text-[var(--accent-amber)]" />
              <div>
                <div className="text-sm font-bold text-[var(--text-primary)]">Light Pastel</div>
                <div className="text-xs text-[var(--text-muted)]">Lavender &amp; soft blue</div>
              </div>
            </div>
            {theme === 'light' && (
              <CheckCircle2 className="w-4 h-4 text-[var(--accent-primary)]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => theme !== 'dark' && onToggleTheme && onToggleTheme()}
            className={`p-4 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
              theme === 'dark'
                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                : 'border-[var(--border-color)] bg-[var(--bg-input)]'
            }`}
          >
            <div className="flex items-center gap-3">
              <Moon className="w-5 h-5 text-[var(--accent-primary)]" />
              <div>
                <div className="text-sm font-bold text-[var(--text-primary)]">Muted Dark</div>
                <div className="text-xs text-[var(--text-muted)]">Calm slate-lavender</div>
              </div>
            </div>
            {theme === 'dark' && (
              <CheckCircle2 className="w-4 h-4 text-[var(--accent-primary)]" />
            )}
          </button>
        </div>
      </div>

      {/* 3. Security Options */}
      <div className="soft-panel p-6 space-y-3">
        <div className="flex items-center gap-2.5 pb-3 border-b border-[var(--border-color)]">
          <ShieldCheck className="w-4 h-4 text-[var(--accent-mint)]" />
          <h2 className="text-base font-bold text-[var(--text-primary)]">Security &amp; Session</h2>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[var(--text-secondary)]">
            Account session isolated per user with salted password hashing.
          </span>
          <span
            className="px-2.5 py-1 rounded-full font-semibold"
            style={{
              backgroundColor: 'var(--accent-mint-soft)',
              color: 'var(--accent-mint)',
            }}
          >
            Active Session
          </span>
        </div>
      </div>

      {/* 4. System Status & Prompt Cache */}
      <div className="soft-panel p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-2.5">
            <Database className="w-4 h-4 text-[var(--accent-blue)]" />
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Workspace Cache &amp; Storage
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadCacheTelemetry}
              disabled={loadingCache}
              className="btn-pastel-secondary px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingCache ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleClearCache}
              disabled={loadingCache}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--accent-danger-soft)',
                color: 'var(--accent-danger)',
              }}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Cache</span>
            </button>
          </div>
        </div>

        {cacheNotice && (
          <div
            className="p-3 rounded-xl text-xs font-semibold"
            style={{
              backgroundColor: 'var(--accent-mint-soft)',
              color: 'var(--accent-mint)',
            }}
          >
            {cacheNotice}
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs tabular-nums">
          <div className="soft-subpanel p-3.5">
            <div className="text-[var(--text-muted)]">Cache Hit Rate</div>
            <div className="text-base font-bold text-[var(--accent-mint)] mt-0.5">
              {metrics.hit_rate_pct ?? 0}%
            </div>
          </div>
          <div className="soft-subpanel p-3.5">
            <div className="text-[var(--text-muted)]">Cached Entries</div>
            <div className="text-base font-bold text-[var(--text-primary)] mt-0.5">
              {(metrics.l1_active_entries ?? 0) + (metrics.l2_sqlite_entries ?? 0)}
            </div>
          </div>
          <div className="soft-subpanel p-3.5">
            <div className="text-[var(--text-muted)]">Tokens Saved</div>
            <div className="text-base font-bold text-[var(--accent-primary)] mt-0.5">
              {(metrics.estimated_tokens_saved ?? 0).toLocaleString()}
            </div>
          </div>
          <div className="soft-subpanel p-3.5">
            <div className="text-[var(--text-muted)]">Storage</div>
            <div className="text-xs font-bold text-[var(--text-primary)] mt-1 truncate">
              {healthData?.database_info?.backend || 'Connected'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
