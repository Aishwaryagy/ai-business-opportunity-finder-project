import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Clock,
  Search,
  MapPin,
  Trash2,
  ArrowUpRight,
  Compass,
  Calendar,
  AlertTriangle,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import { getSearchHistory, deleteSearchHistory } from '../services/api';

const PAGE_SIZE = 10;

function formatShortDate(isoStr) {
  if (!isoStr) return '—';
  return String(isoStr).replace('T', ' ').slice(0, 16);
}

export default function HistoryPage({
  userEmail,
  initialHistory = [],
  onSelectHistorySearch,
  onNavigateDiscover,
  onHistoryChanged,
}) {
  const [records, setRecords] = useState(initialHistory);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Minimal search & optional filters
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Delete confirmation modal
  const [recordToDelete, setRecordToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchUserHistory = useCallback(async () => {
    if (!userEmail) {
      setRecords([]);
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      const data = await getSearchHistory({ email: userEmail, limit: 200, offset: 0 });
      setRecords(Array.isArray(data) ? data : data?.items || []);
    } catch (err) {
      setError(err.message || 'Unable to load search history.');
    } finally {
      setIsLoading(false);
    }
  }, [userEmail]);

  useEffect(() => {
    fetchUserHistory();
  }, [fetchUserHistory]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchQuery, selectedCategory, selectedCountry, dateFrom]);

  const filterOptions = useMemo(() => {
    const categories = new Set();
    const countries = new Set();
    records.forEach((r) => {
      if (r.domain) categories.add(r.domain);
      if (r.country) countries.add(r.country);
    });
    return {
      categories: Array.from(categories).sort(),
      countries: Array.from(countries).sort(),
    };
  }, [records]);

  const filteredRecords = useMemo(() => {
    return records.filter((r) => {
      if (selectedCategory !== 'all' && r.domain !== selectedCategory) return false;
      if (selectedCountry !== 'all' && r.country !== selectedCountry) return false;
      const recordDate = String(r.created_at || '').slice(0, 10);
      if (dateFrom && recordDate && recordDate < dateFrom) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay = [r.user_query, r.domain, r.area, r.city, r.state, r.country]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [records, selectedCategory, selectedCountry, dateFrom, searchQuery]);

  const displayedRecords = filteredRecords.slice(0, visibleCount);
  const hasMore = visibleCount < filteredRecords.length;
  const hasFilters =
    Boolean(searchQuery.trim()) ||
    selectedCategory !== 'all' ||
    selectedCountry !== 'all' ||
    Boolean(dateFrom);

  const handleConfirmDelete = async () => {
    if (!recordToDelete || !userEmail) return;
    setIsDeleting(true);
    setError('');
    try {
      await deleteSearchHistory(recordToDelete.id, userEmail);
      setRecords((prev) => prev.filter((item) => item.id !== recordToDelete.id));
      setRecordToDelete(null);
      if (onHistoryChanged) await onHistoryChanged();
    } catch (err) {
      setError(err.message || 'Failed to delete search record.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Search History
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">
            Revisit or manage your previous searches.
          </p>
        </div>

        <button
          type="button"
          onClick={onNavigateDiscover}
          className="btn-pastel-primary px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
        >
          <Compass className="w-4 h-4" />
          <span>New Search</span>
        </button>
      </div>

      {/* Minimal Search & Collapsible Filter Bar */}
      <div className="soft-panel p-4 space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword, sector, or city..."
              className="soft-input w-full h-10 pl-10 pr-9 rounded-xl text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className="btn-pastel-secondary h-10 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            <span>Filters</span>
          </button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[var(--border-color)] animate-fadeIn">
            <select
              aria-label="Filter by sector"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="soft-input h-10 px-3 rounded-xl text-xs font-medium"
            >
              <option value="all">All Sectors</option>
              {filterOptions.categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by country"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="soft-input h-10 px-3 rounded-xl text-xs font-medium"
            >
              <option value="all">All Countries</option>
              {filterOptions.countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <input
              type="date"
              aria-label="From date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="soft-input h-10 px-3 rounded-xl text-xs font-medium"
            />
          </div>
        )}
      </div>

      {error && (
        <div
          className="soft-panel p-4 text-xs font-medium flex items-center gap-2.5"
          style={{
            backgroundColor: 'var(--accent-danger-soft)',
            color: 'var(--accent-danger)',
          }}
        >
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Clean Minimal List Layout */}
      {isLoading ? (
        <div className="soft-panel p-10 text-center text-sm text-[var(--text-muted)]">
          Loading search history...
        </div>
      ) : filteredRecords.length === 0 ? (
        <div className="soft-panel p-12 text-center space-y-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto"
            style={{
              backgroundColor: 'var(--accent-primary-soft)',
              color: 'var(--accent-primary)',
            }}
          >
            <Clock className="w-6 h-6" />
          </div>
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            {records.length === 0 ? 'No searches yet' : 'No matching searches'}
          </h2>
          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedCountry('all');
                setDateFrom('');
              }}
              className="btn-pastel-secondary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
            >
              Clear Filters
            </button>
          ) : (
            <button
              type="button"
              onClick={onNavigateDiscover}
              className="btn-pastel-primary px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
            >
              Start Your First Search
            </button>
          )}
        </div>
      ) : (
        <div className="soft-panel overflow-hidden divide-y divide-[var(--border-color)]">
          {displayedRecords.map((sh) => {
            const locationText = [sh.area, sh.city, sh.state, sh.country]
              .filter(Boolean)
              .join(', ');
            const displayHeading =
              sh.user_query && sh.user_query.trim()
                ? `"${sh.user_query.trim()}" — ${sh.domain || 'Business Search'}`
                : sh.domain || 'Business Opportunity Search';

            return (
              <div
                key={sh.id}
                className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[var(--bg-subtle)] transition"
              >
                <div
                  onClick={() => onSelectHistorySearch && onSelectHistorySearch(sh)}
                  className="min-w-0 flex-1 space-y-1 cursor-pointer"
                >
                  <div className="text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent-primary)] truncate transition">
                    {displayHeading}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-muted)]">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[var(--accent-blue)] shrink-0" />
                      <span>{locationText || '—'}</span>
                    </span>
                    <span className="flex items-center gap-1 tabular-nums">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>{formatShortDate(sh.created_at)}</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectHistorySearch && onSelectHistorySearch(sh)}
                    className="btn-pastel-primary px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Open Results</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setRecordToDelete(sh)}
                    aria-label="Delete search record"
                    title="Delete"
                    className="p-2 rounded-xl btn-pastel-secondary hover:text-[var(--accent-danger)] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {hasMore && (
        <div className="text-center pt-1">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="btn-pastel-secondary px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
          >
            Load More ({filteredRecords.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {recordToDelete && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isDeleting) setRecordToDelete(null);
          }}
        >
          <div className="soft-panel w-full max-w-md p-6 space-y-4 bg-[var(--bg-panel-solid)]">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Delete search record?
              </h3>
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setRecordToDelete(null)}
                className="p-1.5 rounded-lg btn-pastel-secondary cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="soft-subpanel p-3.5 text-xs space-y-1">
              <div className="font-bold text-[var(--text-primary)]">
                {recordToDelete.domain || 'Opportunity Search'}
              </div>
              <div className="text-[var(--text-muted)]">
                {[recordToDelete.area, recordToDelete.city, recordToDelete.state]
                  .filter(Boolean)
                  .join(', ')}{' '}
                &bull; {formatShortDate(recordToDelete.created_at)}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setRecordToDelete(null)}
                className="btn-pastel-secondary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer"
                style={{ backgroundColor: 'var(--accent-danger)' }}
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
