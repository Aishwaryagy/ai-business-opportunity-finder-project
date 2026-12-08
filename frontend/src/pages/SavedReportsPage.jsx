import React, { useState, useMemo } from 'react';
import {
  BookmarkCheck,
  Trash2,
  Download,
  GitCompare,
  ArrowUpRight,
  Compass,
  Search,
  FileText,
  Calendar,
  MapPin,
  X,
} from 'lucide-react';
import { downloadOpportunityPdf } from '../services/api';

function formatSavedDate(isoStr) {
  if (!isoStr) return '';
  return String(isoStr).slice(0, 10);
}

/**
 * Simple Document-Style Report Library (Section 12)
 */
export default function SavedReportsPage({
  savedReports = [],
  onSelectOpportunity,
  onDeleteSavedReport,
  onToggleCompare,
  compareIds = [],
  onNavigateDiscover,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');

  const filteredReports = useMemo(() => {
    const filtered = savedReports.filter((item) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      const hay = [item.title, item.category, item.area, item.city, item.state]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'score_desc') return Number(b.score || 0) - Number(a.score || 0);
      if (sortBy === 'title_asc') return String(a.title || '').localeCompare(String(b.title || ''));
      return Number(b.id || 0) - Number(a.id || 0);
    });
  }, [savedReports, searchQuery, sortBy]);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Saved Reports
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">
            Your personal library of saved opportunity reports ({savedReports.length}).
          </p>
        </div>

        <button
          type="button"
          onClick={onNavigateDiscover}
          className="btn-pastel-primary px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
        >
          <Compass className="w-4 h-4" />
          <span>Discover More</span>
        </button>
      </div>

      {/* Compact Search & Sort Bar */}
      {savedReports.length > 0 && (
        <div className="soft-panel p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search saved reports..."
              className="soft-input w-full h-10 pl-10 pr-9 rounded-xl text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <select
            aria-label="Sort saved reports"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="soft-input h-10 px-3.5 rounded-xl text-xs font-semibold"
          >
            <option value="recent">Sort: Recently Saved</option>
            <option value="score_desc">Sort: Highest Score</option>
            <option value="title_asc">Sort: Name (A–Z)</option>
          </select>
        </div>
      )}

      {/* Document Library Grid / Empty State */}
      {savedReports.length === 0 ? (
        <div className="soft-panel p-12 text-center space-y-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto"
            style={{
              backgroundColor: 'var(--accent-mint-soft)',
              color: 'var(--accent-mint)',
            }}
          >
            <BookmarkCheck className="w-6 h-6" />
          </div>
          <h2 className="text-base font-bold text-[var(--text-primary)]">No saved reports yet</h2>
          <p className="text-sm text-[var(--text-muted)]">
            Save any opportunity to build your report library.
          </p>
          <button
            type="button"
            onClick={onNavigateDiscover}
            className="btn-pastel-primary px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
          >
            Explore Opportunities
          </button>
        </div>
      ) : filteredReports.length === 0 ? (
        <div className="soft-panel p-10 text-center text-sm text-[var(--text-muted)]">
          No saved reports match your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredReports.map((item) => {
            const opp = item.opportunity || {};
            const isComp = compareIds.includes(opp.id);
            const savedDate = formatSavedDate(item.created_at || item.saved_at);

            return (
              <div
                key={item.id}
                className="soft-panel soft-panel-hover p-5 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: 'var(--accent-primary-soft)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <h3
                        onClick={() => onSelectOpportunity(opp)}
                        className="text-sm sm:text-base font-bold text-[var(--text-primary)] hover:text-[var(--accent-primary)] cursor-pointer truncate transition"
                      >
                        {item.title}
                      </h3>
                      <div className="text-xs text-[var(--text-muted)] flex flex-wrap items-center gap-x-3 gap-y-0.5">
                        <span>{item.category}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[var(--accent-blue)]" />
                          {item.area}, {item.city}
                        </span>
                        {savedDate && (
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Calendar className="w-3 h-3" />
                            {savedDate}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {item.score && (
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-bold shrink-0 tabular-nums"
                      style={{
                        backgroundColor: 'var(--accent-mint-soft)',
                        color: 'var(--accent-mint)',
                      }}
                    >
                      {item.score}/100
                    </span>
                  )}
                </div>

                {/* Compact Document Actions */}
                <div className="pt-3 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onToggleCompare(opp)}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer transition ${
                        isComp ? 'btn-pastel-primary' : 'btn-pastel-secondary'
                      }`}
                    >
                      <GitCompare className="w-3.5 h-3.5" />
                      <span>{isComp ? 'Selected' : 'Compare'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => downloadOpportunityPdf(opp)}
                      className="btn-pastel-secondary px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      title="Download PDF"
                    >
                      <Download className="w-3.5 h-3.5 text-[var(--accent-blue)]" />
                      <span>PDF</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteSavedReport(item.id)}
                      className="p-1.5 rounded-xl btn-pastel-secondary hover:text-[var(--accent-danger)] cursor-pointer"
                      title="Delete report"
                      aria-label="Delete report"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectOpportunity(opp)}
                    className="btn-pastel-primary px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Open Report</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
