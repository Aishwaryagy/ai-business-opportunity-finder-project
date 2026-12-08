import React from 'react';
import {
  MapPin,
  Wallet,
  TrendingUp,
  Bookmark,
  GitCompare,
  ArrowUpRight,
  Globe2,
  ExternalLink,
} from 'lucide-react';

/**
 * Compact Opportunity Result Card (Section 8)
 * Displays only essential scannable information:
 *  - Business idea name
 *  - Opportunity score (simple circular ring)
 *  - Estimated startup investment
 *  - Estimated monthly revenue / profit
 *  - View Details & Compare (+ quick Save) actions
 */
export default function OpportunityCard({
  opportunity,
  onSelectReport,
  onSaveReport,
  onToggleCompare,
  isCompared = false,
}) {
  if (!opportunity) return null;

  const sb = opportunity.startupBudget || {};
  const fp = opportunity.financialProjections || {};
  const cri = opportunity.crossRegionInsight || null;
  const score = Number(opportunity.score || 80);

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const clampedScore = Math.max(0, Math.min(100, score));
  const strokeDashoffset = circumference - (clampedScore / 100) * circumference;

  const ringColor =
    score >= 85
      ? 'var(--accent-mint)'
      : score >= 75
      ? 'var(--accent-primary)'
      : 'var(--accent-amber)';

  const cleanTitle = (opportunity.title || '').replace(/\s*\(Proven [^)]+Model\)\s*$/i, '');
  const baseScenario = fp.scenarios?.[1] || fp.scenarios?.[0] || {};
  const monthlyProfitText =
    baseScenario.monthly_net_profit_formatted ||
    fp.estimated_monthly_net_operating_profit ||
    baseScenario.monthly_revenue_formatted ||
    fp.expected_monthly_revenue_range ||
    'View Details';

  return (
    <div className="soft-panel soft-panel-hover p-5 flex flex-col justify-between gap-4">
      {/* Top Row: Title, Location & Simple Score Ring */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1.5">
          <span
            className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
            style={{
              backgroundColor: 'var(--accent-primary-soft)',
              color: 'var(--accent-primary)',
            }}
          >
            {opportunity.category}
          </span>

          <h3
            onClick={() => onSelectReport(opportunity)}
            className="text-base font-bold text-[var(--text-primary)] hover:text-[var(--accent-primary)] cursor-pointer leading-snug line-clamp-2 transition"
          >
            {cleanTitle}
          </h3>

          <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <MapPin className="w-3.5 h-3.5 text-[var(--accent-blue)] shrink-0" />
            <span className="truncate">
              {[opportunity.area, opportunity.city, opportunity.state].filter(Boolean).join(', ')}
            </span>
          </div>
        </div>

        {/* Clean Circular Score Indicator */}
        <div
          onClick={() => onSelectReport(opportunity)}
          className="relative w-12 h-12 shrink-0 flex items-center justify-center cursor-pointer"
          title={`Opportunity Score: ${score}/100`}
        >
          <svg className="w-12 h-12 -rotate-90" viewBox="0 0 46 46">
            <circle
              cx="23"
              cy="23"
              r={radius}
              fill="none"
              stroke="var(--border-color)"
              strokeWidth="4"
            />
            <circle
              cx="23"
              cy="23"
              r={radius}
              fill="none"
              stroke={ringColor}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="score-ring-circle"
            />
          </svg>
          <span className="absolute text-xs font-extrabold text-[var(--text-primary)] tabular-nums">
            {score}
          </span>
        </div>
      </div>

      {/* Essential Financial Metrics (Investment & Monthly Profit/Revenue) */}
      <div className="grid grid-cols-2 gap-3 p-3 rounded-xl soft-subpanel tabular-nums">
        <div>
          <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1">
            <Wallet className="w-3.5 h-3.5 text-[var(--accent-blue)]" />
            <span>Startup Investment</span>
          </div>
          <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5 truncate">
            {sb.total_formatted || '—'}
          </div>
        </div>

        <div>
          <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
            <span>Est. Monthly Profit</span>
          </div>
          <div className="text-sm font-bold text-[var(--accent-mint)] mt-0.5 truncate">
            {monthlyProfitText}
          </div>
        </div>
      </div>

      {/* Individual Business Location Validation & Market Presence */}
      {(() => {
        const validationLabel =
          cri?.validation_label ||
          cri?.evidence_status ||
          (cri?.existing_presence_states || cri?.proven_in_state
            ? 'Similar Businesses Identified'
            : 'Insufficient Data');
        const presenceStates = cri?.existing_presence_states || cri?.proven_in_state || '';
        const presenceCities = cri?.existing_presence_cities || cri?.proven_in_cities || '';
        const suitability = cri?.location_insight || cri?.adaptation_tip || '';
        const firstSource = (cri?.supporting_sources || [])[0] || null;

        const isProven = validationLabel === 'Proven / Established Market Presence';
        const isSimilar = validationLabel === 'Similar Businesses Identified';
        const isPotential = validationLabel === 'Potential Market';

        const badgeStyle = isProven
          ? { backgroundColor: 'var(--accent-mint-soft)', color: 'var(--accent-mint)' }
          : isSimilar
          ? { backgroundColor: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }
          : isPotential
          ? { backgroundColor: 'var(--accent-blue-soft)', color: 'var(--accent-blue)' }
          : { backgroundColor: 'var(--bg-panel-solid)', color: 'var(--text-muted)' };

        return (
          <div className="p-3 rounded-xl soft-subpanel space-y-1.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold"
                style={badgeStyle}
              >
                <Globe2 className="w-3 h-3 shrink-0" />
                <span>{validationLabel}</span>
              </span>
              {firstSource?.source_url && (
                <a
                  href={firstSource.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--accent-blue)] hover:underline"
                  title={firstSource.source_name}
                >
                  <span className="truncate max-w-[90px]">{firstSource.source_name}</span>
                  <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                </a>
              )}
            </div>

            {presenceStates ? (
              <div className="text-xs font-semibold text-[var(--text-primary)] leading-snug">
                {presenceStates}
                {presenceCities && (
                  <span className="font-normal text-[var(--text-muted)]"> ({presenceCities})</span>
                )}
              </div>
            ) : (
              <div className="text-[11px] text-[var(--text-muted)]">
                No verified peer-state data available for this model.
              </div>
            )}

            {suitability && (
              <p className="text-[11px] text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                <strong className="text-[var(--text-secondary)]">Target ({opportunity.city}):</strong>{' '}
                {suitability}
              </p>
            )}
          </div>
        );
      })()}

      {/* Clean Action Footer */}
      <div className="pt-3 border-t border-[var(--border-color)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(opportunity)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
                isCompared ? 'btn-pastel-primary' : 'btn-pastel-secondary'
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              <span>{isCompared ? 'Selected' : 'Compare'}</span>
            </button>
          )}

          {onSaveReport && (
            <button
              type="button"
              onClick={() => onSaveReport(opportunity)}
              title="Save Report"
              aria-label="Save Report"
              className="p-2 rounded-xl btn-pastel-secondary cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelectReport(opportunity)}
          className="btn-pastel-primary px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
        >
          <span>View Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
