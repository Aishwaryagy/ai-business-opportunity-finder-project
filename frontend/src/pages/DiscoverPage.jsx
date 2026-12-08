import React from 'react';
import {
  AlertTriangle,
  Compass,
  RotateCcw,
  MapPin,
  Wallet,
} from 'lucide-react';
import DiscoveryForm from '../components/DiscoveryForm';
import OpportunityCard from '../components/OpportunityCard';

export default function DiscoverPage({
  countries,
  categoriesData,
  initialKeyword = '',
  onDiscover,
  onClearResults,
  isLoading,
  error,
  discoveryResult,
  onSelectOpportunity,
  onSaveReport,
  onToggleCompare,
  compareIds = [],
}) {
  const opportunities = discoveryResult?.opportunities || [];

  const locationSummary = discoveryResult
    ? [
        discoveryResult.area,
        discoveryResult.city,
        discoveryResult.district && discoveryResult.district !== discoveryResult.city
          ? `${discoveryResult.district} Dist.`
          : null,
        discoveryResult.state,
        discoveryResult.country,
      ]
        .filter(Boolean)
        .join(', ')
    : '';

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Compact Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
            {discoveryResult && !isLoading ? 'Opportunity Results' : 'Discover Opportunities'}
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">
            {discoveryResult && !isLoading
              ? `${opportunities.length} tailored opportunities found`
              : 'Answer a few quick questions to find local business opportunities.'}
          </p>
        </div>

        {discoveryResult && !isLoading && onClearResults && (
          <button
            type="button"
            onClick={onClearResults}
            className="btn-pastel-secondary px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            <span>New Search</span>
          </button>
        )}
      </div>

      {error && (
        <div
          className="soft-panel p-4 text-sm flex items-center gap-3"
          style={{
            backgroundColor: 'var(--accent-danger-soft)',
            borderColor: 'rgba(220, 90, 101, 0.3)',
            color: 'var(--accent-danger)',
          }}
        >
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Clean Loading State */}
      {isLoading && (
        <div className="soft-panel p-12 max-w-xl mx-auto text-center space-y-4 animate-fadeIn">
          <div className="w-11 h-11 border-4 border-[var(--accent-primary-soft)] border-t-[var(--accent-primary)] rounded-full animate-spin mx-auto" />
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Finding opportunities...
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Analyzing local demand, competition gaps, and startup budgets.
            </p>
          </div>
        </div>
      )}

      {/* Guided 5-Step Form (Shown when no active results or user clicked New Search) */}
      {!isLoading && !discoveryResult && (
        <DiscoveryForm
          countries={countries}
          categoriesData={categoriesData}
          initialKeyword={initialKeyword}
          onSubmit={onDiscover}
          isLoading={isLoading}
        />
      )}

      {/* Compact Results View */}
      {!isLoading && discoveryResult && (
        <div className="space-y-5 animate-fadeIn">
          {/* Concise Context Bar */}
          <div className="soft-panel p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <span className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                <MapPin className="w-4 h-4 text-[var(--accent-primary)]" />
                {locationSummary}
              </span>
              {discoveryResult.category && (
                <span
                  className="px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--accent-primary-soft)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  {discoveryResult.category}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] tabular-nums">
              <Wallet className="w-4 h-4 text-[var(--accent-mint)]" />
              <span>Budget: {discoveryResult.budget_formatted}</span>
            </div>
          </div>

          {opportunities.length === 0 ? (
            <div className="soft-panel p-12 text-center space-y-3">
              <Compass className="w-8 h-8 text-[var(--accent-primary)] mx-auto" />
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                No opportunities matched this search
              </h3>
              {onClearResults && (
                <button
                  type="button"
                  onClick={onClearResults}
                  className="btn-pastel-primary px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Try Another Search
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {opportunities.map((opp) => (
                <OpportunityCard
                  key={opp.id}
                  opportunity={opp}
                  onSelectReport={onSelectOpportunity}
                  onSaveReport={onSaveReport}
                  onToggleCompare={onToggleCompare}
                  isCompared={compareIds.includes(opp.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
