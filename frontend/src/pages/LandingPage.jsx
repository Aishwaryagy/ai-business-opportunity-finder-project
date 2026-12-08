import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  MapPin,
  TrendingUp,
  Award,
  Wallet,
  GitCompare,
  Compass,
  Sun,
  Moon,
  Menu,
  X,
  CheckCircle2,
  SlidersHorizontal,
  Layers,
} from 'lucide-react';
import PastelBackground from '../components/PastelBackground';
import Hero3DScene from '../components/Hero3DScene';

const FEATURES = [
  {
    title: 'AI-Powered Opportunity Discovery',
    description:
      'Generate relevant, domain-specific business concepts aligned with your chosen industry, keywords, and entrepreneurial goals.',
    icon: Sparkles,
    gradient: 'linear-gradient(135deg, #6D6AE8 0%, #8B88F8 100%)',
    tint: 'var(--accent-primary-soft)',
    accent: 'var(--accent-primary)',
  },
  {
    title: 'Location-Based Business Insights',
    description:
      'Evaluate demand in your target city, district, or area while seeing where similar business models are already proven.',
    icon: MapPin,
    gradient: 'linear-gradient(135deg, #E676A6 0%, #F472B6 100%)',
    tint: 'var(--accent-pink-soft)',
    accent: 'var(--accent-pink)',
  },
  {
    title: 'Market Trends and Analysis',
    description:
      'Track regional momentum, consumer demand shifts, and sentiment signals so you enter growing sectors at the right time.',
    icon: TrendingUp,
    gradient: 'linear-gradient(135deg, #5B9BF8 0%, #7CB5FB 100%)',
    tint: 'var(--accent-blue-soft)',
    accent: 'var(--accent-blue)',
  },
  {
    title: 'Opportunity Scoring',
    description:
      'Compare ideas objectively with transparent viability scores balancing local demand, competition intensity, and execution readiness.',
    icon: Award,
    gradient: 'linear-gradient(135deg, #2BA67D 0%, #52D1A6 100%)',
    tint: 'var(--accent-mint-soft)',
    accent: 'var(--accent-mint)',
  },
  {
    title: 'Financial Estimates',
    description:
      'Review estimated startup budgets, projected monthly revenue, profit margins, and break-even timelines tailored to your budget.',
    icon: Wallet,
    gradient: 'linear-gradient(135deg, #D88A29 0%, #F0B45A 100%)',
    tint: 'var(--accent-amber-soft)',
    accent: 'var(--accent-amber)',
  },
  {
    title: 'Compare Business Opportunities',
    description:
      'Place shortlisted ideas side by side to weigh scores, capital needs, and location fit before committing to your next venture.',
    icon: GitCompare,
    gradient: 'linear-gradient(135deg, #7C6DF0 0%, #5B9BF8 100%)',
    tint: 'var(--accent-primary-soft)',
    accent: 'var(--accent-primary)',
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Enter your location and business preferences',
    description:
      'Choose your country, state, district, and neighborhood along with your preferred business domain, budget, and keywords.',
    icon: SlidersHorizontal,
    gradient: 'linear-gradient(135deg, #6D6AE8 0%, #5B9BF8 100%)',
  },
  {
    number: '02',
    title: 'Discover AI-generated business opportunities',
    description:
      'Our intelligence engine synthesizes local market signals to surface distinct, actionable opportunities tailored to your inputs.',
    icon: Compass,
    gradient: 'linear-gradient(135deg, #2BA67D 0%, #52D1A6 100%)',
  },
  {
    number: '03',
    title: 'Explore insights and compare opportunities',
    description:
      'Inspect financial projections, location validation, and scores — then save reports or compare top candidates side by side.',
    icon: Layers,
    gradient: 'linear-gradient(135deg, #E676A6 0%, #F472B6 100%)',
  },
];

export default function LandingPage({
  onGetStarted,
  onSignIn,
  isAuthenticated = false,
  isDark = false,
  onToggleTheme,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      {/* Existing Pastel Ambient Background */}
      <PastelBackground variant="soft" isDark={isDark} />

      {/* Additional Subtle Top Hero Pastel Gradient Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[540px] z-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 75% 60% at 50% 0%, rgba(139,136,248,0.16), rgba(82,209,166,0.06) 55%, transparent 100%)'
            : 'radial-gradient(ellipse 80% 62% at 50% 0%, rgba(221,214,254,0.55), rgba(224,242,254,0.38) 45%, rgba(252,231,243,0.22) 72%, transparent 100%)',
        }}
      />

      {/* Sticky Pastel Translucent Navbar */}
      <header className="sticky top-0 z-40 soft-sidebar border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 cursor-pointer group text-left"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-sm shrink-0 transition-transform group-hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #6D6AE8 0%, #5B9BF8 100%)',
              }}
            >
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
                AI Business Opportunity Finder
              </div>
            </div>
          </button>

          {/* Desktop Section Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Landing Navigation">
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('features')}
              className="text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition cursor-pointer"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition cursor-pointer"
            >
              How It Works
            </button>
          </nav>

          {/* Desktop Action Controls */}
          <div className="hidden md:flex items-center gap-2.5">
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label="Toggle light or dark theme"
                title={isDark ? 'Switch to Pastel Light Theme' : 'Switch to Muted Dark Theme'}
                className="w-9 h-9 rounded-xl btn-pastel-secondary flex items-center justify-center cursor-pointer"
              >
                {isDark ? (
                  <Sun className="w-4 h-4 text-[var(--accent-amber)]" />
                ) : (
                  <Moon className="w-4 h-4 text-[var(--accent-primary)]" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={onSignIn}
              className="px-4 py-2 rounded-xl text-sm font-semibold btn-pastel-secondary cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={onGetStarted}
              className="px-4 py-2 rounded-xl text-sm font-semibold btn-pastel-primary flex items-center gap-1.5 cursor-pointer"
            >
              <span>{isAuthenticated ? 'Open Workspace' : 'Get Started'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label="Toggle theme"
                className="p-2 rounded-xl btn-pastel-secondary cursor-pointer"
              >
                {isDark ? (
                  <Sun className="w-4 h-4 text-[var(--accent-amber)]" />
                ) : (
                  <Moon className="w-4 h-4 text-[var(--accent-primary)]" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="p-2 rounded-xl btn-pastel-secondary cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[var(--border-color)] bg-[var(--bg-panel-solid)] px-4 py-4 space-y-2 animate-fadeIn">
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('features')}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              How It Works
            </button>
            <div className="pt-2 border-t border-[var(--border-color)] flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSignIn();
                }}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold btn-pastel-secondary cursor-pointer"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onGetStarted();
                }}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold btn-pastel-primary cursor-pointer"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10 flex-1">
        {/* =================================================================
            SECTION 1: HERO SECTION WITH INTERACTIVE 3D PASTEL VISUALIZATION
            ================================================================= */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Copy & CTAs */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border"
                style={{
                  backgroundColor: 'var(--bg-panel)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--accent-primary)',
                }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI-Powered Market &amp; Location Intelligence</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.09] text-[var(--text-primary)]">
                Discover Your Next Big{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: isDark
                      ? 'linear-gradient(135deg, #A5B4FC 0%, #7CB5FB 52%, #52D1A6 100%)'
                      : 'linear-gradient(135deg, #5A56DA 0%, #4A8DF6 54%, #2BA67D 100%)',
                  }}
                >
                  Business Opportunity
                </span>
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-xl mx-auto lg:mx-0">
                Explore market trends, discover promising business ideas, and turn your ideas into
                opportunities with the power of AI.
              </p>

              {/* Hero Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl text-sm sm:text-base font-bold btn-pastel-primary flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('features')}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl text-sm sm:text-base font-bold btn-pastel-secondary flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Explore Features</span>
                </button>
              </div>

              {/* Clean Trust Highlights */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs font-semibold text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent-mint)]" />
                  Location-Validated Ideas
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent-blue)]" />
                  Financial Projections
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent-pink)]" />
                  Side-by-Side Comparison
                </span>
              </div>
            </div>

            {/* Interactive 3D Hero Illustration */}
            <div className="lg:col-span-6">
              <Hero3DScene isDark={isDark} />
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 2: ABOUT THE APPLICATION
            ================================================================= */}
        <section id="about" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="soft-panel p-8 sm:p-12 relative overflow-hidden">
            {/* Soft pastel corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-55"
              style={{
                background: isDark
                  ? 'radial-gradient(circle, rgba(139,136,248,0.22), transparent 70%)'
                  : 'radial-gradient(circle, rgba(196,181,253,0.55), transparent 70%)',
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-bold"
                  style={{
                    backgroundColor: 'var(--accent-blue-soft)',
                    color: 'var(--accent-blue)',
                  }}
                >
                  About the Application
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  Smart business discovery built around your real-world market.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  AI Business Opportunity Finder helps aspiring founders, entrepreneurs, and
                  researchers move from guesswork to clarity. By combining your target location,
                  chosen industry domain, budget range, and areas of interest, the platform uncovers
                  promising business ideas backed by regional validation, market trend analysis, and
                  clear financial estimates.
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="soft-subpanel p-4 space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                    Tailored Scope
                  </div>
                  <div className="text-sm font-bold text-[var(--text-primary)]">
                    Location + Domain Fit
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                    Every search adapts to your selected state, district, city, and business sector.
                  </p>
                </div>

                <div className="soft-subpanel p-4 space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent-mint)]">
                    Decision Ready
                  </div>
                  <div className="text-sm font-bold text-[var(--text-primary)]">
                    Actionable Reports
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                    Review scores, proven markets, and cost estimates in one clean workspace.
                  </p>
                </div>

                <div className="soft-subpanel p-4 space-y-1.5 sm:col-span-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent-pink)]">
                    Beginner Friendly
                  </div>
                  <div className="text-sm font-bold text-[var(--text-primary)]">
                    Guided Step-by-Step Discovery
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                    Simple guided inputs turn complex market research into structured, easy-to-read
                    opportunities you can save and compare anytime.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 3: KEY FEATURES (6 PASTEL CARDS WITH 3D ICON TILES)
            ================================================================= */}
        <section id="features" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-bold"
              style={{
                backgroundColor: 'var(--accent-primary-soft)',
                color: 'var(--accent-primary)',
              }}
            >
              Key Features
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Everything you need to evaluate great ideas
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Explore market intelligence, local demand validation, and financial planning in one
              cohesive platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="soft-panel soft-panel-hover p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-4">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white icon-3d-tile"
                      style={{ background: feature.gradient }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {feature.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* =================================================================
            SECTION 4: HOW IT WORKS (3 CLEAR STEPS)
            ================================================================= */}
        <section id="how-it-works" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-bold"
              style={{
                backgroundColor: 'var(--accent-mint-soft)',
                color: 'var(--accent-mint)',
              }}
            >
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              From curiosity to clarity in three simple steps
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              No complex spreadsheets required — follow a guided workflow designed to surface
              actionable opportunities quickly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="soft-panel soft-panel-hover p-7 flex flex-col gap-4 relative"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white icon-3d-tile"
                      style={{ background: step.gradient }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-3xl font-extrabold tracking-tight text-[var(--border-strong)] tabular-nums select-none">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)] leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* =================================================================
            SECTION 5: FINAL CALL-TO-ACTION SECTION
            ================================================================= */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div
            className="soft-panel p-9 sm:p-14 text-center relative overflow-hidden"
            style={{
              background: isDark
                ? 'linear-gradient(135deg, rgba(50,56,92,0.92) 0%, rgba(36,44,72,0.92) 55%, rgba(34,62,62,0.88) 100%)'
                : 'linear-gradient(135deg, rgba(238,242,255,0.95) 0%, rgba(255,255,255,0.96) 50%, rgba(236,253,245,0.95) 100%)',
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -left-16 w-56 h-56 rounded-full blur-3xl opacity-60"
              style={{
                background: isDark
                  ? 'radial-gradient(circle, rgba(139,136,248,0.28), transparent 70%)'
                  : 'radial-gradient(circle, rgba(196,181,253,0.65), transparent 70%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-16 w-56 h-56 rounded-full blur-3xl opacity-60"
              style={{
                background: isDark
                  ? 'radial-gradient(circle, rgba(82,209,166,0.24), transparent 70%)'
                  : 'radial-gradient(circle, rgba(167,243,208,0.65), transparent 70%)',
              }}
            />

            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
                Ready to Discover Your Next Opportunity?
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Start exploring tailored business ideas, local demand insights, and financial
                projections powered by AI.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl text-sm sm:text-base font-bold btn-pastel-primary inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =================================================================
          SECTION 6: CLEAN FOOTER
          ================================================================= */}
      <footer className="relative z-10 border-t border-[var(--border-color)] soft-sidebar mt-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-sm shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #6D6AE8 0%, #5B9BF8 100%)',
                }}
              >
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-extrabold tracking-tight text-[var(--text-primary)]">
                AI Business Opportunity Finder
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
              AI-powered market discovery, location validation, opportunity scoring, and financial
              estimates to help you find and compare promising business ventures.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[var(--text-secondary)]">
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="hover:text-[var(--accent-primary)] transition cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('features')}
              className="hover:text-[var(--accent-primary)] transition cursor-pointer"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="hover:text-[var(--accent-primary)] transition cursor-pointer"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={onSignIn}
              className="hover:text-[var(--accent-primary)] transition cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={onGetStarted}
              className="text-[var(--accent-primary)] hover:underline transition cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
