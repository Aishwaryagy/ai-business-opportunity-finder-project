import React, { useState } from 'react';
import {
  ArrowLeft,
  Download,
  Printer,
  Bookmark,
  GitCompare,
  MapPin,
  Wallet,
  TrendingUp,
  ShieldAlert,
  Award,
  CheckSquare,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Sparkles,
  BarChart3,
} from 'lucide-react';
import {
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
} from 'recharts';
import ReportAssistantPanel from '../components/ReportAssistantPanel';
import { downloadOpportunityPdf } from '../services/api';

function ExpandablePanel({ title, subtitle, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="soft-panel overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[var(--bg-subtle)] transition"
      >
        <div>
          <div className="text-sm font-bold text-[var(--text-primary)]">{title}</div>
          {subtitle && <div className="text-xs text-[var(--text-muted)] mt-0.5">{subtitle}</div>}
        </div>
        {open ? (
          <ChevronUp className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-5 pb-5 pt-3 border-t border-[var(--border-color)] animate-fadeIn">
          {children}
        </div>
      )}
    </div>
  );
}

export default function ReportDetailPage({
  opportunity,
  onBack,
  onSaveReport,
  onToggleCompare,
  isCompared = false,
  isDark = false,
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  if (!opportunity) return null;

  const sb = opportunity.startupBudget || {};
  const fp = opportunity.financialProjections || {};
  const sc = opportunity.scoreBreakdown || {};
  const nlp = opportunity.nlpInsights || {};
  const ap = opportunity.actionPlan || {};
  const scenarios = fp.scenarios || [];
  const sixMonthData = fp.six_month_projection || [];
  const evidenceList = opportunity.evidenceSnippets || [];

  const score = Number(opportunity.score || 84);
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (Math.max(0, Math.min(100, score)) / 100) * circumference;

  const chartTooltipStyle = {
    backgroundColor: isDark ? '#22283E' : '#FFFFFF',
    border: '1px solid var(--border-color)',
    borderRadius: '12px',
    color: isDark ? '#F1F4FB' : '#1E243B',
    fontSize: '12px',
    boxShadow: '0 8px 24px rgba(30, 36, 59, 0.12)',
  };

  const handleDownloadPdf = async () => {
    setIsExportingPdf(true);
    try {
      await downloadOpportunityPdf(opportunity);
    } catch (e) {
      alert('PDF export failed: ' + e.message);
    } finally {
      setIsExportingPdf(false);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview & Score', icon: Sparkles },
    { id: 'market', label: 'Market & Competition', icon: BarChart3 },
    { id: 'financials', label: 'Financial Estimates', icon: Wallet },
    { id: 'recommendations', label: 'Recommendations & Risks', icon: CheckSquare },
  ];

  const baseScenario = scenarios[1] || scenarios[0] || {};

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <button
          type="button"
          onClick={onBack}
          className="btn-pastel-secondary px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[var(--accent-primary)]" />
          <span>Back</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSaveReport && onSaveReport(opportunity)}
            className="btn-pastel-secondary px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Bookmark className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            <span>Save</span>
          </button>

          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(opportunity)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
                isCompared ? 'btn-pastel-primary' : 'btn-pastel-secondary'
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              <span>{isCompared ? 'In Comparison' : 'Compare'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className="btn-pastel-secondary px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            <span>Print</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isExportingPdf}
            className="btn-pastel-primary px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExportingPdf ? 'Exporting...' : 'Download PDF'}</span>
          </button>
        </div>
      </div>

      {/* Header Summary Card */}
      <div className="soft-panel p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--accent-primary-soft)',
                  color: 'var(--accent-primary)',
                }}
              >
                {opportunity.category}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--accent-mint-soft)',
                  color: 'var(--accent-mint)',
                }}
              >
                {opportunity.business_type}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
              {opportunity.title}
            </h1>

            <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <MapPin className="w-3.5 h-3.5 text-[var(--accent-blue)] shrink-0" />
              <span>
                {[opportunity.area, opportunity.city, opportunity.state, opportunity.country]
                  .filter(Boolean)
                  .join(', ')}
              </span>
            </div>
          </div>

          {/* Score Ring */}
          <div className="soft-subpanel px-4 py-3 flex items-center gap-3 shrink-0 self-start md:self-center">
            <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
                <circle
                  cx="28"
                  cy="28"
                  r={radius}
                  fill="none"
                  stroke="var(--border-color)"
                  strokeWidth="5"
                />
                <circle
                  cx="28"
                  cy="28"
                  r={radius}
                  fill="none"
                  stroke={score >= 85 ? 'var(--accent-mint)' : 'var(--accent-primary)'}
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="score-ring-circle"
                />
              </svg>
              <span className="absolute text-sm font-extrabold text-[var(--text-primary)] tabular-nums">
                {score}
              </span>
            </div>
            <div>
              <div className="text-xs font-bold text-[var(--text-primary)]">Opportunity Score</div>
              <div className="text-xs text-[var(--accent-mint)] font-semibold">
                {opportunity.confidenceLevel || 'Verified Fit'}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Essential Snapshot Numbers */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1 tabular-nums">
          <div className="soft-subpanel p-3.5">
            <div className="text-[11px] text-[var(--text-muted)]">Startup Investment</div>
            <div className="text-sm sm:text-base font-bold text-[var(--text-primary)] mt-0.5">
              {sb.total_formatted || '—'}
            </div>
          </div>
          <div className="soft-subpanel p-3.5">
            <div className="text-[11px] text-[var(--text-muted)]">Est. Monthly Revenue</div>
            <div className="text-sm sm:text-base font-bold text-[var(--accent-blue)] mt-0.5">
              {baseScenario.monthly_revenue_formatted || fp.expected_monthly_revenue_range || '—'}
            </div>
          </div>
          <div className="soft-subpanel p-3.5">
            <div className="text-[11px] text-[var(--text-muted)]">Est. Monthly Profit</div>
            <div className="text-sm sm:text-base font-bold text-[var(--accent-mint)] mt-0.5">
              {baseScenario.monthly_net_profit_formatted ||
                fp.estimated_monthly_net_operating_profit ||
                '—'}
            </div>
          </div>
          <div className="soft-subpanel p-3.5">
            <div className="text-[11px] text-[var(--text-muted)]">Payback Period</div>
            <div className="text-sm sm:text-base font-bold text-[var(--text-primary)] mt-0.5">
              {baseScenario.payback_period_label || fp.approximate_payback_period || '—'}
            </div>
          </div>
        </div>

        {/* Clean Tab Bar */}
        <div className="flex flex-wrap gap-2 pt-3 border-t border-[var(--border-color)] no-print">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
                  active ? 'btn-pastel-primary' : 'btn-pastel-secondary'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content + Assistant Rail */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 space-y-4">
          {/* ==================== TAB 1: OVERVIEW & SCORE ==================== */}
          {activeTab === 'overview' && (
            <div className="space-y-4 animate-fadeIn">
              {/* Business Overview */}
              <div className="soft-panel p-6 space-y-4">
                <h2 className="text-base font-bold text-[var(--text-primary)]">Business Overview</h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {opportunity.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="soft-subpanel p-3.5 space-y-1">
                    <div className="text-xs font-bold text-[var(--accent-primary)]">
                      Why Recommended
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {opportunity.whyThisOpportunity}
                    </p>
                  </div>
                  <div className="soft-subpanel p-3.5 space-y-1">
                    <div className="text-xs font-bold text-[var(--accent-mint)]">
                      Target Customers
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {opportunity.targetCustomers}
                    </p>
                  </div>
                  <div className="soft-subpanel p-3.5 space-y-1">
                    <div className="text-xs font-bold text-[var(--accent-amber)]">
                      Customer Need
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {opportunity.customerProblem}
                    </p>
                  </div>
                </div>
              </div>

              {/* Location-Based Market Presence & Validation */}
              {(() => {
                const cri = opportunity.crossRegionInsight || {};
                const validationLabel =
                  cri.validation_label ||
                  cri.evidence_status ||
                  (cri.existing_presence_states || cri.proven_in_state
                    ? 'Similar Businesses Identified'
                    : 'Insufficient Data');
                const presenceStates = cri.existing_presence_states || cri.proven_in_state || '';
                const presenceCities = cri.existing_presence_cities || cri.proven_in_cities || '';
                const isProven = validationLabel === 'Proven / Established Market Presence';
                const isSimilar = validationLabel === 'Similar Businesses Identified';
                const isPotential = validationLabel === 'Potential Market';
                const badgeStyle = isProven
                  ? { backgroundColor: 'var(--accent-mint-soft)', color: 'var(--accent-mint)' }
                  : isSimilar
                  ? { backgroundColor: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }
                  : isPotential
                  ? { backgroundColor: 'var(--accent-blue-soft)', color: 'var(--accent-blue)' }
                  : { backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' };

                return (
                  <ExpandablePanel
                    title="Location-Based Market Validation & Existing Presence"
                    subtitle={
                      presenceStates
                        ? `${validationLabel} — ${presenceStates}${presenceCities ? ` (${presenceCities})` : ''}`
                        : validationLabel
                    }
                    defaultOpen={true}
                  >
                    <div className="space-y-3 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="px-3 py-1 rounded-full font-bold text-[11px]"
                          style={badgeStyle}
                        >
                          {validationLabel}
                        </span>
                        {cri.data_status_label && (
                          <span className="text-[11px] text-[var(--text-muted)]">
                            {cri.data_status_label}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="soft-subpanel p-3.5 space-y-1">
                          <div className="font-bold text-[var(--accent-primary)]">
                            {isProven
                              ? 'Proven / Established Market Presence'
                              : 'Existing Market Presence'}
                          </div>
                          {presenceStates ? (
                            <>
                              <div className="text-[var(--text-primary)] font-semibold">
                                {presenceStates}
                              </div>
                              {presenceCities && (
                                <div className="text-[var(--text-muted)]">
                                  Cities: {presenceCities}
                                </div>
                              )}
                            </>
                          ) : (
                            <div className="text-[var(--text-muted)]">
                              Insufficient location-specific data for external peer regions.
                            </div>
                          )}
                        </div>

                        <div className="soft-subpanel p-3.5 space-y-1">
                          <div className="font-bold text-[var(--accent-mint)]">
                            Target Location
                          </div>
                          <div className="text-[var(--text-primary)] font-semibold">
                            {opportunity.area}, {opportunity.city}, {opportunity.state}
                          </div>
                          <div className="text-[var(--text-muted)]">{opportunity.country}</div>
                        </div>
                      </div>

                      {cri.why_works_in_origin && (
                        <div className="soft-subpanel p-3.5 space-y-1">
                          <div className="font-bold text-[var(--text-primary)]">
                            Market Presence Observation
                          </div>
                          <p className="text-[var(--text-secondary)] leading-relaxed">
                            {cri.why_works_in_origin}
                          </p>
                        </div>
                      )}

                      {(cri.location_insight || cri.adaptation_tip) && (
                        <div className="soft-subpanel p-3.5 space-y-1">
                          <div className="font-bold text-[var(--accent-blue)]">
                            Location Suitability for {opportunity.city}, {opportunity.state}
                          </div>
                          <p className="text-[var(--text-secondary)] leading-relaxed">
                            {cri.location_insight || cri.adaptation_tip}
                          </p>
                        </div>
                      )}

                      {(cri.supporting_sources || []).length > 0 ? (
                        <div className="space-y-1.5 pt-1">
                          <div className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider">
                            Supporting Market Sources
                          </div>
                          {cri.supporting_sources.map((src, idx) => (
                            <div
                              key={idx}
                              className="soft-subpanel px-3 py-2 flex items-center justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <div className="font-semibold text-[var(--text-primary)] truncate">
                                  {src.title || src.source_name}
                                </div>
                                <div className="text-[11px] text-[var(--text-muted)]">
                                  {src.source_name}
                                  {src.published_at ? ` • ${src.published_at}` : ''}
                                </div>
                              </div>
                              {src.source_url && (
                                <a
                                  href={src.source_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[var(--accent-blue)] hover:underline font-semibold shrink-0 flex items-center gap-1"
                                >
                                  <span>Source</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-[11px] text-[var(--text-muted)]">
                          Note: No live external article directly verified this specific locality;
                          verify street-level competitors in {opportunity.area}, {opportunity.city}{' '}
                          before investing.
                        </div>
                      )}
                    </div>
                  </ExpandablePanel>
                );
              })()}

              {/* Opportunity Score Breakdown */}
              <ExpandablePanel
                title="Opportunity Score Breakdown"
                subtitle={`Weighted 5-factor score: ${score}/100`}
                defaultOpen={true}
              >
                <div className="space-y-3">
                  {(sc.factors || []).map((f) => (
                    <div key={f.key} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-[var(--text-primary)]">
                          {f.name} ({f.weight_pct}%)
                        </span>
                        <span className="text-[var(--accent-primary)] tabular-nums">
                          {f.score}/100
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                        <div
                          className="h-full rounded-full progress-fill"
                          style={{
                            width: `${f.score}%`,
                            backgroundColor:
                              f.score >= 85 ? 'var(--accent-mint)' : 'var(--accent-primary)',
                          }}
                        />
                      </div>
                      <p className="text-xs text-[var(--text-muted)]">{f.explanation}</p>
                    </div>
                  ))}
                </div>
              </ExpandablePanel>

              {/* Growth Potential & Budget Feasibility */}
              <ExpandablePanel
                title="Growth Potential & Budget Feasibility"
                subtitle={sb.within_budget ? 'Fits within your target budget' : 'Modular investment fit'}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="soft-subpanel p-3.5 space-y-1">
                    <div className="font-bold text-[var(--text-primary)]">Budget Feasibility</div>
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {sb.budget_comparison_note}
                    </p>
                  </div>
                  <div className="soft-subpanel p-3.5 space-y-1">
                    <div className="font-bold text-[var(--text-primary)]">Growth &amp; Revenue Model</div>
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {opportunity.businessModel}
                    </p>
                  </div>
                </div>
              </ExpandablePanel>
            </div>
          )}

          {/* ==================== TAB 2: MARKET & COMPETITION ==================== */}
          {activeTab === 'market' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="soft-panel p-6 space-y-4">
                <h2 className="text-base font-bold text-[var(--text-primary)]">
                  Market Demand &amp; Competition Gap
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="soft-subpanel p-4 space-y-1.5">
                    <div className="font-bold text-[var(--accent-blue)]">Market Demand</div>
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {opportunity.estimatedDemand}
                    </p>
                  </div>
                  <div className="soft-subpanel p-4 space-y-1.5">
                    <div className="font-bold text-[var(--accent-mint)]">Competition &amp; Market Gap</div>
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {opportunity.marketGap}
                    </p>
                  </div>
                </div>

                {opportunity.competitorContext && (
                  <div className="soft-subpanel p-4 text-xs text-[var(--text-secondary)] leading-relaxed">
                    <strong className="text-[var(--text-primary)]">Competition Context: </strong>
                    {opportunity.competitorContext}
                  </div>
                )}
              </div>

              <ExpandablePanel
                title="Consumer Insights & Problem Themes"
                subtitle={`${nlp.records_analysed || 0} market records analysed • Sentiment: ${nlp.overall_sentiment_label || 'Balanced'}`}
                defaultOpen={true}
              >
                <div className="space-y-3 text-xs">
                  {nlp.observed_evidence_summary && (
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {nlp.observed_evidence_summary}
                    </p>
                  )}
                  {(nlp.problem_themes || []).length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                      {nlp.problem_themes.slice(0, 3).map((th) => (
                        <div key={th.theme} className="soft-subpanel p-3 space-y-1">
                          <div className="font-bold text-[var(--text-primary)]">{th.theme}</div>
                          <div className="text-[var(--accent-primary)] font-semibold tabular-nums">
                            Relevance: {th.relevance_score}/100
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </ExpandablePanel>

              {evidenceList.length > 0 && (
                <ExpandablePanel
                  title={`Market Evidence Sources (${evidenceList.length})`}
                  subtitle="View supporting articles and publication sources"
                >
                  <div className="space-y-2.5">
                    {evidenceList.slice(0, 5).map((ev, idx) => (
                      <div
                        key={idx}
                        className="soft-subpanel p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="font-semibold text-[var(--text-primary)]">{ev.title}</div>
                          <div className="text-[11px] text-[var(--text-muted)]">
                            {ev.source_name} &bull; {ev.published_at}
                          </div>
                        </div>
                        <a
                          href={ev.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-pastel-secondary px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 shrink-0 self-start sm:self-center"
                        >
                          <span>Source</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    ))}
                  </div>
                </ExpandablePanel>
              )}
            </div>
          )}

          {/* ==================== TAB 3: FINANCIAL ESTIMATES ==================== */}
          {activeTab === 'financials' && (
            <div className="space-y-4 animate-fadeIn">
              {/* Scenarios & 6-Month Ramp Chart */}
              <div className="soft-panel p-6 space-y-5">
                <h2 className="text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[var(--accent-mint)]" />
                  Financial Estimates (Low / Base / High)
                </h2>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs tabular-nums">
                    <thead>
                      <tr className="border-b border-[var(--border-color)] text-[var(--text-muted)]">
                        <th className="py-2.5 px-3 font-semibold">Scenario</th>
                        <th className="py-2.5 px-3 font-semibold">Monthly Revenue</th>
                        <th className="py-2.5 px-3 font-semibold">Operating Costs</th>
                        <th className="py-2.5 px-3 font-semibold">Net Profit</th>
                        <th className="py-2.5 px-3 font-semibold">Payback</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-primary)]">
                      {scenarios.map((s) => (
                        <tr key={s.scenario_name}>
                          <td className="py-2.5 px-3 font-semibold">{s.scenario_name}</td>
                          <td className="py-2.5 px-3">{s.monthly_revenue_formatted}</td>
                          <td className="py-2.5 px-3">{s.monthly_operating_expenses_formatted}</td>
                          <td className="py-2.5 px-3 font-bold text-[var(--accent-mint)]">
                            {s.monthly_net_profit_formatted}
                          </td>
                          <td className="py-2.5 px-3 text-[var(--accent-primary)] font-semibold">
                            {s.payback_period_label}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {sixMonthData.length > 0 && (
                  <div className="h-60 w-full pt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={sixMonthData}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke={isDark ? '#334155' : '#CBD5E1'}
                          strokeOpacity={0.5}
                        />
                        <XAxis dataKey="month" stroke={isDark ? '#93A1C2' : '#64748B'} tick={{ fontSize: 11 }} />
                        <YAxis stroke={isDark ? '#93A1C2' : '#64748B'} tick={{ fontSize: 11 }} />
                        <Tooltip contentStyle={chartTooltipStyle} />
                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                        <Area
                          type="monotone"
                          dataKey="revenue"
                          name="Monthly Revenue"
                          stroke="#5B9BF8"
                          fill="#5B9BF8"
                          fillOpacity={0.18}
                          strokeWidth={2}
                        />
                        <Area
                          type="monotone"
                          dataKey="net_profit"
                          name="Net Profit"
                          stroke="#2BA67D"
                          fill="#2BA67D"
                          fillOpacity={0.24}
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>

              {/* Itemized Startup Budget */}
              <ExpandablePanel
                title={`Itemized Startup Budget (${sb.total_formatted || sb.currency})`}
                subtitle={`${(sb.items || []).length} cost components • ${sb.budget_utilization_pct || 0}% of target budget`}
                defaultOpen={true}
              >
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs tabular-nums">
                    <thead>
                      <tr className="border-b border-[var(--border-color)] text-[var(--text-muted)]">
                        <th className="py-2 px-3 font-semibold">Category</th>
                        <th className="py-2 px-3 font-semibold">Cost</th>
                        <th className="py-2 px-3 font-semibold">Share</th>
                        <th className="py-2 px-3 font-semibold">Priority</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-primary)]">
                      {(sb.items || []).map((item, i) => (
                        <tr key={i}>
                          <td className="py-2.5 px-3 font-semibold">{item.category}</td>
                          <td className="py-2.5 px-3 font-bold text-[var(--accent-primary)]">
                            {item.formatted}
                          </td>
                          <td className="py-2.5 px-3">{item.share_pct}%</td>
                          <td className="py-2.5 px-3 text-[var(--text-muted)]">
                            {item.is_optional ? 'Optional' : 'Essential'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </ExpandablePanel>

              {fp.disclaimer && (
                <ExpandablePanel title="Assumptions & Financial Notes">
                  <div className="space-y-2 text-xs text-[var(--text-secondary)]">
                    {(fp.assumptions || []).map((a, i) => (
                      <div key={i}>&bull; {a}</div>
                    ))}
                    <p className="pt-2 text-[11px] text-[var(--accent-amber)]">{fp.disclaimer}</p>
                  </div>
                </ExpandablePanel>
              )}
            </div>
          )}

          {/* ==================== TAB 4: RECOMMENDATIONS & RISKS ==================== */}
          {activeTab === 'recommendations' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="soft-panel p-6 space-y-4">
                <h2 className="text-base font-bold text-[var(--text-primary)]">
                  First 30-Day Launch Recommendations
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {(ap.first_30_day_plan || []).map((w, i) => (
                    <div key={i} className="soft-subpanel p-3.5 space-y-1">
                      <div className="font-bold text-[var(--accent-primary)]">{w.week}</div>
                      <p className="text-[var(--text-secondary)] leading-relaxed">{w.focus}</p>
                    </div>
                  ))}
                </div>
              </div>

              <ExpandablePanel
                title="Differentiation, Equipment & Licences"
                subtitle="Key setup resources and competitive levers"
                defaultOpen={true}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="soft-subpanel p-3.5 space-y-1.5">
                    <div className="font-bold text-[var(--accent-blue)]">Core Equipment</div>
                    {(ap.basic_equipment_and_resources || []).map((eq, i) => (
                      <div key={i} className="text-[var(--text-secondary)]">&bull; {eq}</div>
                    ))}
                  </div>
                  <div className="soft-subpanel p-3.5 space-y-1.5">
                    <div className="font-bold text-[var(--accent-mint)]">Suppliers &amp; Licences</div>
                    {(ap.potential_suppliers_or_sourcing || []).map((sp, i) => (
                      <div key={i} className="text-[var(--text-secondary)]">&bull; {sp}</div>
                    ))}
                    {(ap.licences_to_investigate || []).map((lc, i) => (
                      <div key={i} className="text-[var(--accent-amber)]">&bull; {lc}</div>
                    ))}
                  </div>
                </div>
              </ExpandablePanel>

              <ExpandablePanel
                title="Risk Assessment & Mitigation"
                subtitle={`${(opportunity.riskAssessment || []).length} key operational risks identified`}
              >
                <div className="space-y-2.5">
                  {(opportunity.riskAssessment || []).map((r, idx) => (
                    <div key={idx} className="soft-subpanel p-3.5 text-xs space-y-1">
                      <div className="flex items-center justify-between font-bold text-[var(--text-primary)]">
                        <span className="flex items-center gap-1.5">
                          <ShieldAlert className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
                          {r.category}
                        </span>
                        <span className="text-[11px] text-[var(--accent-amber)]">
                          {r.severity} Risk
                        </span>
                      </div>
                      <p className="text-[var(--text-muted)]">{r.description}</p>
                      <p className="text-[var(--accent-mint)]">
                        <strong>Mitigation:</strong> {r.mitigation}
                      </p>
                    </div>
                  ))}
                </div>
              </ExpandablePanel>
            </div>
          )}
        </div>

        {/* Right Column: Interactive Report Assistant */}
        <div className="xl:col-span-4 space-y-4">
          <ReportAssistantPanel opportunity={opportunity} />
        </div>
      </div>
    </div>
  );
}
