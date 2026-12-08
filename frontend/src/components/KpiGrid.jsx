import React from 'react';
import {
  Search,
  Briefcase,
  BookmarkCheck,
  Gauge,
  Wallet,
  Layers,
} from 'lucide-react';

export default function KpiGrid({ kpis }) {
  const safeKpis = kpis || {};
  const avgScore = Number(safeKpis.average_opportunity_score ?? 84);
  const totalDiscovered = Number(safeKpis.opportunities_discovered ?? 0);
  const highPotential = Number(safeKpis.high_potential_opportunities ?? 0);
  const highFitPct =
    totalDiscovered > 0 ? Math.min(100, Math.round((highPotential / totalDiscovered) * 100)) : 75;

  const cards = [
    {
      label: 'Average Viability Score',
      value: `${avgScore} / 100`,
      badge: avgScore >= 85 ? 'High Viability' : 'Verified Index',
      badgeClass: 'bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30',
      sub: 'Weighted 5-factor market viability index',
      icon: Gauge,
      iconBadge: 'bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30',
      progress: avgScore,
      progressColor: 'bg-[#22C55E]',
    },
    {
      label: 'Opportunities Found',
      value: totalDiscovered,
      badge: `${highPotential} High-Potential (≥82)`,
      badgeClass: 'bg-[#6366F1]/15 text-[#60A5FA] border border-[#6366F1]/30',
      sub: 'Scored local & cross-region business models',
      icon: Briefcase,
      iconBadge: 'bg-[#6366F1]/15 text-[#6366F1] border border-[#6366F1]/30',
      progress: highFitPct,
      progressColor: 'bg-[#6366F1]',
    },
    {
      label: 'Startup Budget Range',
      value: safeKpis.estimated_startup_budget_range || '₹45,000 – ₹4,50,000',
      badge: 'Local Cost Index',
      badgeClass: 'bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30',
      sub: 'Calibrated to target city & locality tier',
      icon: Wallet,
      iconBadge: 'bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30',
      progress: 82,
      progressColor: 'bg-[#F59E0B]',
    },
    {
      label: 'Total Discovery Searches',
      value: safeKpis.total_searches ?? 0,
      badge: 'Archived in DB',
      badgeClass: 'bg-[#60A5FA]/15 text-[#60A5FA] border border-[#60A5FA]/30',
      sub: 'Recorded multi-level geographic analyses',
      icon: Search,
      iconBadge: 'bg-[#60A5FA]/15 text-[#60A5FA] border border-[#60A5FA]/30',
      progress: Math.min(100, Math.max(20, (safeKpis.total_searches ?? 1) * 10)),
      progressColor: 'bg-[#60A5FA]',
    },
    {
      label: 'Saved Opportunity Reports',
      value: safeKpis.saved_reports_count ?? 0,
      badge: 'PDF Ready',
      badgeClass: 'bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30',
      sub: 'Bookmarked in your personal workspace',
      icon: BookmarkCheck,
      iconBadge: 'bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30',
      progress: Math.min(100, Math.max(18, (safeKpis.saved_reports_count ?? 0) * 16)),
      progressColor: 'bg-[#22C55E]',
    },
    {
      label: 'Business Sectors Analysed',
      value: safeKpis.business_categories_analysed ?? 1,
      badge: safeKpis.last_analysis_date || 'Active Session',
      badgeClass: 'bg-[#334155]/60 text-[#CBD5E1] border border-[#334155]',
      sub: 'Distinct industry categories evaluated',
      icon: Layers,
      iconBadge: 'bg-[#6366F1]/15 text-[#60A5FA] border border-[#6366F1]/30',
      progress: Math.min(100, Math.max(25, (safeKpis.business_categories_analysed ?? 1) * 14)),
      progressColor: 'bg-[#6366F1]',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.label}
            className="glass-panel glass-panel-hover p-5 flex flex-col justify-between gap-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <span className="text-xs font-semibold text-[#94A3B8] block">
                  {c.label}
                </span>
                <div className="text-xl sm:text-2xl font-bold text-[#F8FAFC] tracking-tight tabular-nums break-words">
                  {c.value}
                </div>
              </div>
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${c.iconBadge}`}
              >
                <Icon className="w-5 h-5" strokeWidth={2} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="w-full h-1.5 rounded-full bg-[#0F172A] overflow-hidden border border-[#334155]/60">
                <div
                  className={`h-full rounded-full progress-fill ${c.progressColor}`}
                  style={{ width: `${c.progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="text-[#94A3B8] truncate" title={c.sub}>
                  {c.sub}
                </span>
                <span className={`px-2 py-0.5 rounded-md font-semibold shrink-0 ${c.badgeClass}`}>
                  {c.badge}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
