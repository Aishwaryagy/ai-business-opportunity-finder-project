import React from 'react';
import {
  X,
  GitCompare,
  Compass,
  Trash2,
  ArrowUpRight,
  Plus,
  MapPin,
} from 'lucide-react';

/**
 * Clean Responsive Side-by-Side Comparison Layout (Section 10)
 * Uses clean column cards instead of an overly wide congested table so it adapts
 * gracefully across desktop, laptop, tablet, and mobile screens.
 */
export default function CompareModal({
  opportunities = [],
  allOpportunities = [],
  onClose,
  onRemoveFromCompare,
  onClearAll,
  onToggleCompare,
  onSelectOpportunity,
  onNavigateDiscover,
  isPage = false,
}) {
  if (!isPage && (!opportunities || opportunities.length === 0)) return null;

  const scores = opportunities.map((o) => Number(o.score || 0));
  const maxScore = scores.length > 0 ? Math.max(...scores) : null;

  const capexVals = opportunities
    .map((o) => Number(o.startupBudget?.total_estimated_initial_investment || 0))
    .filter((v) => v > 0);
  const minCapex = capexVals.length > 0 ? Math.min(...capexVals) : null;

  const profitVals = opportunities
    .map((o) => {
      const s = o.financialProjections?.scenarios?.[1] || o.financialProjections?.scenarios?.[0];
      return Number(s?.monthly_net_operating_profit || s?.monthly_net_profit || 0);
    })
    .filter((v) => v > 0);
  const maxProfit = profitVals.length > 0 ? Math.max(...profitVals) : null;

  const selectedIds = opportunities.map((o) => o.id);
  const availableToAdd = allOpportunities.filter((o) => !selectedIds.includes(o.id));

  const gridColsClass =
    opportunities.length === 1
      ? 'grid-cols-1 max-w-md'
      : opportunities.length === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : opportunities.length === 3
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4';

  const content = (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Compare Opportunities
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">
            {opportunities.length} of 4 selected for side-by-side comparison
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {opportunities.length > 0 && onClearAll && (
            <button
              type="button"
              onClick={onClearAll}
              className="btn-pastel-secondary px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
            >
              Clear All
            </button>
          )}
          {isPage && onNavigateDiscover && (
            <button
              type="button"
              onClick={onNavigateDiscover}
              className="btn-pastel-primary px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>Discover More</span>
            </button>
          )}
          {onClose && !isPage && (
            <button
              type="button"
              onClick={onClose}
              className="btn-pastel-secondary p-2 rounded-xl cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Quick-Add Selector Strip */}
      {availableToAdd.length > 0 && opportunities.length < 4 && onToggleCompare && (
        <div className="soft-panel p-4 space-y-2.5">
          <div className="text-xs font-semibold text-[var(--text-muted)]">
            Add from your recent opportunities:
          </div>
          <div className="flex flex-wrap gap-2">
            {availableToAdd.slice(0, 5).map((opp) => (
              <button
                key={opp.id}
                type="button"
                onClick={() => onToggleCompare(opp)}
                className="btn-pastel-secondary px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                <span className="truncate max-w-[200px]">{opp.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Empty State or Responsive Comparison Columns */}
      {opportunities.length === 0 ? (
        <div className="soft-panel p-12 text-center space-y-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto"
            style={{
              backgroundColor: 'var(--accent-primary-soft)',
              color: 'var(--accent-primary)',
            }}
          >
            <GitCompare className="w-6 h-6" />
          </div>
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            No opportunities selected yet
          </h2>
          <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto">
            Click Compare on any opportunity card or add one above to compare scores, budgets, and
            returns side by side.
          </p>
        </div>
      ) : (
        <div className={`grid ${gridColsClass} gap-5`}>
          {opportunities.map((opp) => {
            const baseScen =
              opp.financialProjections?.scenarios?.[1] ||
              opp.financialProjections?.scenarios?.[0] ||
              {};
            const capVal = Number(opp.startupBudget?.total_estimated_initial_investment || 0);
            const profVal = Number(
              baseScen.monthly_net_operating_profit || baseScen.monthly_net_profit || 0
            );
            const sb = opp.scoreBreakdown || {};
            const factors = [
              { label: 'Customer Need', val: sb.customerNeed ?? 85 },
              { label: 'Market Demand', val: sb.marketDemand ?? 84 },
              { label: 'Competition Gap', val: sb.competition ?? 78 },
              { label: 'Growth Potential', val: sb.growthPotential ?? 82 },
              { label: 'Budget Fit', val: sb.feasibility ?? 84 },
            ];

            const isBestScore = opportunities.length > 1 && Number(opp.score) === maxScore;
            const isLowestCap = opportunities.length > 1 && minCapex && capVal === minCapex;
            const isTopProfit = opportunities.length > 1 && maxProfit && profVal === maxProfit;

            return (
              <div
                key={opp.id}
                className="soft-panel p-5 flex flex-col justify-between gap-5 tabular-nums"
              >
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-[var(--border-color)]">
                    <div className="min-w-0 space-y-1">
                      <span
                        className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                        style={{
                          backgroundColor: 'var(--accent-primary-soft)',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        {opp.category}
                      </span>
                      <h3 className="text-base font-bold text-[var(--text-primary)] leading-snug">
                        {opp.title}
                      </h3>
                      <div className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[var(--accent-blue)] shrink-0" />
                        <span className="truncate">
                          {opp.area}, {opp.city}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveFromCompare(opp.id)}
                      className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--accent-danger)] cursor-pointer transition shrink-0"
                      title="Remove from comparison"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Opportunity Score */}
                  <div className="soft-subpanel p-3.5 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] text-[var(--text-muted)]">Opportunity Score</div>
                      <div className="text-xl font-extrabold text-[var(--text-primary)]">
                        {opp.score}
                        <span className="text-xs font-semibold text-[var(--text-muted)]">/100</span>
                      </div>
                    </div>
                    {isBestScore && (
                      <span
                        className="px-2.5 py-1 rounded-full text-[11px] font-bold"
                        style={{
                          backgroundColor: 'var(--accent-mint-soft)',
                          color: 'var(--accent-mint)',
                        }}
                      >
                        Highest Score
                      </span>
                    )}
                  </div>

                  {/* Key Financial Rows */}
                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[var(--text-muted)]">Startup Investment</span>
                      <span className="font-bold text-[var(--text-primary)]">
                        {opp.startupBudget?.total_formatted || '—'}
                        {isLowestCap && (
                          <span className="ml-1.5 text-[10px] text-[var(--accent-blue)]">
                            (Lowest)
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[var(--text-muted)]">Est. Monthly Revenue</span>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {baseScen.monthly_revenue_formatted ||
                          opp.financialProjections?.expected_monthly_revenue_range ||
                          '—'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[var(--text-muted)]">Est. Monthly Net Profit</span>
                      <span className="font-bold text-[var(--accent-mint)]">
                        {baseScen.monthly_net_profit_formatted ||
                          opp.financialProjections?.estimated_monthly_net_operating_profit ||
                          '—'}
                        {isTopProfit && (
                          <span className="ml-1.5 text-[10px]">(Top)</span>
                        )}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[var(--text-muted)]">Payback Period</span>
                      <span className="font-semibold text-[var(--accent-primary)]">
                        {baseScen.payback_period_label ||
                          opp.financialProjections?.approximate_payback_period ||
                          '—'}
                      </span>
                    </div>
                  </div>

                  {/* 5-Factor Visual Progress Bars */}
                  <div className="pt-3 border-t border-[var(--border-color)] space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Score Breakdown
                    </div>
                    {factors.map((f) => (
                      <div key={f.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-[var(--text-secondary)]">{f.label}</span>
                          <span className="font-bold text-[var(--text-primary)]">{f.val}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                          <div
                            className="h-full rounded-full progress-fill"
                            style={{
                              width: `${Math.min(100, f.val)}%`,
                              backgroundColor:
                                f.val >= 85 ? 'var(--accent-mint)' : 'var(--accent-primary)',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Open Details Button */}
                <button
                  type="button"
                  onClick={() => {
                    if (onClose && !isPage) onClose();
                    onSelectOpportunity(opp);
                  }}
                  className="btn-pastel-primary w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  if (isPage) return content;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-6xl max-h-[90vh] overflow-y-auto soft-panel p-6">{content}</div>
    </div>
  );
}
