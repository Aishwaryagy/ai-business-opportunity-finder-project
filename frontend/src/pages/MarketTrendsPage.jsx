import React, { useState, useMemo } from 'react';
import {
  TrendingUp,
  ExternalLink,
  Search,
  Calendar,
  X,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';

const PASTEL_CHART_COLORS = ['#6D6AE8', '#5B9BF8', '#2BA67D', '#E676A6', '#D88A29'];

export default function MarketTrendsPage({
  dashboardData,
  discoveryResult,
  isDark = false,
}) {
  const [selectedOppIdx, setSelectedOppIdx] = useState(0);
  const [keywordFilter, setKeywordFilter] = useState('');
  const [sentimentFilter, setSentimentFilter] = useState('all');

  const availableOpps = useMemo(() => {
    const list =
      discoveryResult?.opportunities?.length > 0
        ? discoveryResult.opportunities
        : dashboardData?.recent_opportunities || [];
    return list;
  }, [discoveryResult, dashboardData]);

  const activeOpp = availableOpps[selectedOppIdx] || availableOpps[0] || null;
  const nlp =
    (selectedOppIdx === 0 && discoveryResult?.nlp_summary) || activeOpp?.nlpInsights || {};
  const snippets = activeOpp?.evidenceSnippets || [];

  const themeChartData = (nlp.problem_themes || []).map((t) => ({
    name: t.theme.split('&')[0].trim(),
    score: t.relevance_score,
  }));

  const sentimentDistData = Object.entries(nlp.sentiment_distribution || {}).map(
    ([label, count]) => ({
      name: label,
      count,
      fill: label.toLowerCase().includes('pos')
        ? '#2BA67D'
        : label.toLowerCase().includes('neg')
        ? '#D88A29'
        : '#5B9BF8',
    })
  );

  const filteredSnippets = useMemo(() => {
    return snippets.filter((ev) => {
      if (sentimentFilter !== 'all') {
        const lbl = (ev.sentiment_label || '').toLowerCase();
        if (!lbl.includes(sentimentFilter.toLowerCase())) return false;
      }
      if (keywordFilter.trim()) {
        const q = keywordFilter.toLowerCase();
        const hay = `${ev.title || ''} ${ev.source_name || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [snippets, sentimentFilter, keywordFilter]);

  const chartTooltipStyle = {
    backgroundColor: isDark ? '#22283E' : '#FFFFFF',
    border: '1px solid var(--border-color)',
    borderRadius: '12px',
    color: isDark ? '#F1F4FB' : '#1E243B',
    fontSize: '12px',
    boxShadow: '0 8px 24px rgba(30, 36, 59, 0.12)',
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header + Opportunity/Location Selector */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Market Trends
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">
            Real-time consumer demand signals and market sentiment charts.
          </p>
        </div>

        {availableOpps.length > 0 && (
          <select
            aria-label="Select analysed market"
            value={selectedOppIdx}
            onChange={(e) => setSelectedOppIdx(Number(e.target.value))}
            className="soft-input h-10 px-3.5 rounded-xl text-xs font-semibold max-w-xs"
          >
            {availableOpps.map((o, idx) => (
              <option key={o.id || idx} value={idx}>
                {o.category} — {o.city}, {o.country}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Concise Key Indicators Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
        <div className="soft-panel p-4">
          <div className="text-xs text-[var(--text-muted)]">Overall Sentiment</div>
          <div className="text-lg font-extrabold text-[var(--accent-mint)] mt-1">
            {nlp.overall_sentiment_label || 'Balanced'} ({nlp.overall_sentiment_score ?? 0})
          </div>
        </div>
        <div className="soft-panel p-4">
          <div className="text-xs text-[var(--text-muted)]">Market Records Analysed</div>
          <div className="text-lg font-extrabold text-[var(--text-primary)] mt-1">
            {nlp.records_analysed ?? snippets.length ?? 0}
          </div>
        </div>
        <div className="soft-panel p-4">
          <div className="text-xs text-[var(--text-muted)]">Active Location</div>
          <div className="text-lg font-extrabold text-[var(--accent-primary)] mt-1 truncate">
            {activeOpp ? `${activeOpp.city}, ${activeOpp.state}` : '—'}
          </div>
        </div>
      </div>

      {/* Main Focus: Clean Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="soft-panel p-5 space-y-3">
          <h2 className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[var(--accent-primary)]" />
            Consumer Demand &amp; Problem Themes
          </h2>

          {themeChartData.length > 0 ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={themeChartData} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={isDark ? '#334155' : '#CBD5E1'}
                    strokeOpacity={0.5}
                  />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    stroke={isDark ? '#93A1C2' : '#64748B'}
                    tick={{ fontSize: 11 }}
                  />
                  <YAxis
                    dataKey="name"
                    type="category"
                    width={120}
                    stroke={isDark ? '#93A1C2' : '#64748B'}
                    tick={{ fontSize: 11 }}
                  />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Bar dataKey="score" name="Relevance (/100)" radius={[0, 8, 8, 0]}>
                    {themeChartData.map((_, i) => (
                      <Cell key={i} fill={PASTEL_CHART_COLORS[i % PASTEL_CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-xs text-[var(--text-muted)]">
              Run a search to visualize theme trends.
            </div>
          )}
        </div>

        <div className="soft-panel p-5 space-y-3">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">
            Sentiment Distribution
          </h2>

          {sentimentDistData.length > 0 ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sentimentDistData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={isDark ? '#334155' : '#CBD5E1'}
                    strokeOpacity={0.5}
                  />
                  <XAxis
                    dataKey="name"
                    stroke={isDark ? '#93A1C2' : '#64748B'}
                    tick={{ fontSize: 11 }}
                  />
                  <YAxis
                    allowDecimals={false}
                    stroke={isDark ? '#93A1C2' : '#64748B'}
                    tick={{ fontSize: 11 }}
                  />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Bar dataKey="count" name="Articles" radius={[8, 8, 0, 0]}>
                    {sentimentDistData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-xs text-[var(--text-muted)]">
              No sentiment data available yet.
            </div>
          )}
        </div>
      </div>

      {/* Compact Market Sources Section */}
      <div className="soft-panel p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">
            Market Sources ({filteredSnippets.length})
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={keywordFilter}
                onChange={(e) => setKeywordFilter(e.target.value)}
                placeholder="Filter sources..."
                className="soft-input h-9 pl-8 pr-7 rounded-xl text-xs w-48"
              />
              {keywordFilter && (
                <button
                  type="button"
                  onClick={() => setKeywordFilter('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1 p-1 rounded-xl soft-subpanel">
              {['all', 'Positive', 'Neutral', 'Negative'].map((pol) => (
                <button
                  key={pol}
                  type="button"
                  onClick={() => setSentimentFilter(pol)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition ${
                    sentimentFilter === pol
                      ? 'btn-pastel-primary'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {pol === 'all' ? 'All' : pol}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredSnippets.length === 0 ? (
          <div className="p-6 text-center text-xs text-[var(--text-muted)]">
            No matching market sources found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredSnippets.map((ev, idx) => (
              <div
                key={idx}
                className="soft-subpanel p-4 flex flex-col justify-between gap-2.5 text-xs"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[var(--accent-primary)]">
                      {ev.source_name || 'Market Source'}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)] flex items-center gap-1 tabular-nums">
                      <Calendar className="w-3 h-3" />
                      {ev.published_at || 'Recent'}
                    </span>
                  </div>
                  <div className="font-bold text-[var(--text-primary)] text-sm leading-snug line-clamp-2">
                    {ev.title}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[var(--border-color)]">
                  <span className="text-[11px] font-semibold text-[var(--accent-mint)]">
                    {ev.sentiment_label}
                  </span>
                  <a
                    href={ev.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[var(--accent-blue)] hover:underline flex items-center gap-1"
                  >
                    <span>Read</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
