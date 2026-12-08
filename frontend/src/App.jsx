import React, { useState, useEffect, useCallback, useRef } from 'react';
import { CheckCircle2, X, ArrowRight, Sun, Moon, GitCompare } from 'lucide-react';
import PastelBackground from './components/PastelBackground';
import TopNav from './components/TopNav';
import CompareModal from './components/CompareModal';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import DiscoverPage from './pages/DiscoverPage';
import HistoryPage from './pages/HistoryPage';
import ReportDetailPage from './pages/ReportDetailPage';
import MarketTrendsPage from './pages/MarketTrendsPage';
import SavedReportsPage from './pages/SavedReportsPage';
import SettingsPage from './pages/SettingsPage';
import LoginPage from './pages/LoginPage';
import {
  checkHealth,
  getCategories,
  getCountries,
  getDashboardData,
  discoverOpportunities,
  saveOpportunityReport,
  getSavedReports,
  deleteSavedReport,
  getSearchHistory,
  logoutSession,
} from './services/api';

export default function App() {
  // Light Pastel Theme by default, with Muted Dark Theme toggle
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('oppfinder_theme_v2') || 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark-mode', isDark);
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('oppfinder_theme_v2', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  // User session state (persisted in localStorage; cleared completely on Logout)
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('biof_user');
      if (saved) return JSON.parse(saved);
      if (localStorage.getItem('biof_logged_out') === 'true') return null;
      return {
        id: 1,
        full_name: 'Aishwarya G Y',
        email: 'aishwaryagujjaryogesh@gmail.com',
      };
    } catch {
      return null;
    }
  });
  const [authToken, setAuthToken] = useState(() => {
    try {
      return localStorage.getItem('biof_token') || '';
    } catch {
      return '';
    }
  });
  const [showLoginModal, setShowLoginModal] = useState(false);

  // Public 3D Landing Page is the default entry screen on a fresh visit
  const [showLanding, setShowLanding] = useState(() => {
    try {
      return sessionStorage.getItem('biof_entered_app') !== 'true';
    } catch {
      return true;
    }
  });
  const [forceAuthView, setForceAuthView] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState('login');
  const mainScrollRef = useRef(null);

  const scrollContentToTop = useCallback(() => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Navigation tab: 'dashboard' | 'discover' | 'history' | 'trends' | 'saved' | 'compare' | 'settings' | 'report_detail'
  const [activeTab, setActiveTab] = useState('dashboard');
  const [previousTab, setPreviousTab] = useState('dashboard');

  // Application state
  const [healthData, setHealthData] = useState(null);
  const [countries, setCountries] = useState([]);
  const [categoriesData, setCategoriesData] = useState({});
  const [dashboardData, setDashboardData] = useState(null);

  // Active discovery & report states
  const [initialKeyword, setInitialKeyword] = useState('');
  const [discoveryResult, setDiscoveryResult] = useState(null);
  const [isDiscovering, setIsDiscovering] = useState(false);
  const [discoverError, setDiscoverError] = useState('');
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);

  // Saved reports, history & comparison state
  const [savedReports, setSavedReports] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const [compareList, setCompareList] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  // Non-intrusive toast notification
  const [toast, setToast] = useState(null);

  const triggerToast = useCallback((message) => {
    setToast({ message, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const refreshWorkspace = useCallback(async () => {
    const email = currentUser?.email;
    if (!email) return;
    try {
      const [dash, savedRes, histRes] = await Promise.all([
        getDashboardData(email),
        getSavedReports(email),
        getSearchHistory(email),
      ]);
      setDashboardData(dash);
      setSavedReports(savedRes.reports || []);
      setSearchHistory(Array.isArray(histRes) ? histRes : histRes?.items || []);
    } catch (err) {
      console.error('Error refreshing workspace:', err);
    }
  }, [currentUser?.email]);

  useEffect(() => {
    async function initApp() {
      try {
        const [hlth, cntries, cats] = await Promise.all([
          checkHealth(),
          getCountries(),
          getCategories(),
        ]);
        setHealthData(hlth);
        setCountries(cntries.countries || []);
        setCategoriesData(cats || {});
      } catch (err) {
        console.error('Failed to load initial metadata:', err);
      }
      if (currentUser?.email) {
        await refreshWorkspace();
      }
    }
    initApp();
  }, [currentUser?.email, refreshWorkspace]);

  // Logout handler
  const handleLogout = async () => {
    const emailToLogout = currentUser?.email || '';
    try {
      if (emailToLogout) {
        await logoutSession(emailToLogout, authToken);
      }
    } catch (err) {
      console.warn('Logout endpoint warning:', err);
    }

    try {
      localStorage.removeItem('biof_user');
      localStorage.removeItem('biof_token');
      localStorage.setItem('biof_logged_out', 'true');
      sessionStorage.removeItem('biof_entered_app');
    } catch {
      // Ignore storage errors
    }

    setCurrentUser(null);
    setAuthToken('');
    setSavedReports([]);
    setSearchHistory([]);
    setDiscoveryResult(null);
    setSelectedOpportunity(null);
    setCompareList([]);
    setShowLoginModal(false);
    setForceAuthView(false);
    setAuthInitialMode('login');
    setShowLanding(false);
    setActiveTab('dashboard');
  };

  // Login success handler
  const handleLoginSuccess = (user, token = '') => {
    const normalizedUser = {
      ...user,
      full_name:
        (user.full_name || '').trim() ||
        (user.email ? user.email.split('@')[0].replace(/[._-]+/g, ' ') : 'User'),
    };
    setCurrentUser(normalizedUser);
    setAuthToken(token || '');
    try {
      localStorage.setItem('biof_user', JSON.stringify(normalizedUser));
      localStorage.setItem('biof_token', token || '');
      localStorage.removeItem('biof_logged_out');
      sessionStorage.setItem('biof_entered_app', 'true');
    } catch {
      // Ignore storage errors
    }
    setShowLoginModal(false);
    setForceAuthView(false);
    setShowLanding(false);
    setActiveTab('dashboard');
    triggerToast(`Welcome back, ${normalizedUser.full_name}`);
  };

  // Landing Page entry actions
  const handleLandingGetStarted = () => {
    if (currentUser && currentUser.email) {
      try {
        sessionStorage.setItem('biof_entered_app', 'true');
      } catch {
        // Ignore storage errors
      }
      setForceAuthView(false);
      setShowLanding(false);
      setActiveTab('dashboard');
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      setAuthInitialMode('register');
      setForceAuthView(true);
      setShowLanding(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleLandingSignIn = () => {
    setAuthInitialMode('login');
    setForceAuthView(true);
    setShowLanding(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackToLanding = () => {
    try {
      sessionStorage.removeItem('biof_entered_app');
    } catch {
      // Ignore storage errors
    }
    setForceAuthView(false);
    setShowLanding(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Dashboard main search bar -> opens guided Discover flow pre-filled with keyword
  const handleDashboardSearch = (kw) => {
    setInitialKeyword(kw || '');
    setDiscoveryResult(null);
    setDiscoverError('');
    setActiveTab('discover');
    scrollContentToTop();
  };

  // Run Opportunity Discovery search via existing FastAPI endpoint
  const handleDiscover = async (formPayload) => {
    setIsDiscovering(true);
    setDiscoverError('');
    try {
      const res = await discoverOpportunities({
        ...formPayload,
        email: currentUser?.email || 'founder@opportunity.ai',
      });
      setDiscoveryResult(res);
      await refreshWorkspace();
      triggerToast(
        `Found ${(res.opportunities || []).length} opportunities in ${res.area}, ${res.city}`
      );
    } catch (err) {
      setDiscoverError(err.message || 'Discovery failed. Please check your inputs.');
    } finally {
      setIsDiscovering(false);
    }
  };

  const handleSelectOpportunity = (opp) => {
    if (!opp) return;
    setPreviousTab(activeTab === 'report_detail' ? 'discover' : activeTab);
    setSelectedOpportunity(opp);
    setActiveTab('report_detail');
    scrollContentToTop();
  };

  const handleSaveReport = async (opp) => {
    if (!opp || !currentUser?.email) return;
    try {
      await saveOpportunityReport(currentUser.email, opp);
      await refreshWorkspace();
      triggerToast(`Saved "${opp.title}"`);
    } catch (err) {
      console.error('Failed to save report:', err);
    }
  };

  const handleDeleteSavedReport = async (reportId) => {
    if (!currentUser?.email) return;
    try {
      await deleteSavedReport(reportId, currentUser.email);
      await refreshWorkspace();
      triggerToast('Report removed from library');
    } catch (err) {
      console.error('Failed to delete report:', err);
    }
  };

  const handleToggleCompare = (opp) => {
    if (!opp) return;
    setCompareList((prev) => {
      const exists = prev.some((item) => item.id === opp.id);
      if (exists) {
        triggerToast(`Removed "${opp.title}" from comparison`);
        return prev.filter((item) => item.id !== opp.id);
      }
      triggerToast(`Added "${opp.title}" to comparison`);
      if (prev.length >= 4) {
        return [...prev.slice(1), opp];
      }
      return [...prev, opp];
    });
  };

  const handleSelectHistorySearch = (histItem) => {
    if (!histItem) return;
    setDiscoveryResult({
      country: histItem.country || 'India',
      state: histItem.state || 'Karnataka',
      district: histItem.district || histItem.city || 'Shivamogga',
      city: histItem.city,
      area: histItem.area,
      category: histItem.domain,
      currency: histItem.currency || 'INR',
      budget: histItem.budget || 300000,
      budget_formatted: `${histItem.currency || 'INR'} ${Number(
        histItem.budget || 300000
      ).toLocaleString()}`,
      data_status_label: histItem.data_status_label || 'Archived Search',
      nlp_summary: histItem.nlp_summary || null,
      opportunities: histItem.opportunities || [],
    });
    setActiveTab('discover');
    scrollContentToTop();
  };

  const isDark = theme === 'dark';

  // Entry Screen: Interactive 3D Pastel Landing Page
  if (showLanding) {
    return (
      <LandingPage
        onGetStarted={handleLandingGetStarted}
        onSignIn={handleLandingSignIn}
        isAuthenticated={Boolean(currentUser && currentUser.email)}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />
    );
  }

  // Guard: If not authenticated (or user explicitly clicked Sign In from Landing), show Login & Registration view
  if (forceAuthView || !currentUser || !currentUser.email) {
    return (
      <LoginPage
        key={authInitialMode}
        initialMode={authInitialMode}
        onLoginSuccess={handleLoginSuccess}
        onBackToHome={handleBackToLanding}
        isDark={isDark}
      />
    );
  }

  const compareIds = compareList.map((c) => c.id);
  const workspaceOpportunities =
    discoveryResult?.opportunities || dashboardData?.recent_opportunities || [];

  const handleSelectTab = (tab) => {
    setActiveTab(tab);
    scrollContentToTop();
  };

  return (
    <div className="relative min-h-screen lg:h-screen lg:overflow-hidden print:h-auto print:overflow-visible flex flex-col lg:flex-row">
      {/* Illustrated Pastel Background (Cityscape on Dashboard, Soft Ambient on Inner Pages) */}
      <PastelBackground
        variant={activeTab === 'dashboard' ? 'cityscape' : 'soft'}
        isDark={isDark}
      />

      {/* Static Fixed Left Sidebar (Desktop Fixed Full Height + Mobile Collapsible Drawer) */}
      <TopNav
        activeTab={activeTab === 'report_detail' ? previousTab : activeTab}
        onSelectTab={handleSelectTab}
        currentUser={currentUser}
        userEmail={currentUser.email}
        onLogout={handleLogout}
        compareList={compareList}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Independent Vertically Scrollable Right-Side Main Content Shell */}
      <div
        ref={mainScrollRef}
        className="relative z-10 flex-1 min-w-0 flex flex-col lg:ml-60 lg:h-screen lg:overflow-y-auto overflow-x-hidden print:ml-0 print:h-auto print:overflow-visible"
      >
        {/* Consistent Subtle Top-Right Controls Bar (Desktop) */}
        <div className="hidden lg:flex items-center justify-end gap-2.5 px-8 pt-5 pb-1 no-print">
          {compareList.length > 0 && activeTab !== 'compare' && (
            <button
              type="button"
              onClick={() => setActiveTab('compare')}
              className="px-3.5 py-2 rounded-full soft-panel text-xs font-semibold text-[var(--accent-primary)] flex items-center gap-1.5 cursor-pointer hover:border-[var(--accent-primary)]"
            >
              <GitCompare className="w-3.5 h-3.5" />
              <span>Compare ({compareList.length})</span>
            </button>
          )}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light or dark theme"
            title={isDark ? 'Switch to Pastel Light Theme' : 'Switch to Muted Dark Theme'}
            className="w-10 h-10 rounded-full soft-panel flex items-center justify-center cursor-pointer hover:border-[var(--accent-primary)]"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-[var(--accent-amber)]" />
            ) : (
              <Moon className="w-4 h-4 text-[var(--accent-primary)]" />
            )}
          </button>
        </div>

        <main className="flex-1 min-w-0 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-20">
          {activeTab === 'dashboard' && (
            <DashboardPage
              currentUser={currentUser}
              savedReports={savedReports}
              searchHistory={searchHistory}
              onNavigate={(tab) => setActiveTab(tab)}
              onDashboardSearch={handleDashboardSearch}
              onSelectHistorySearch={handleSelectHistorySearch}
            />
          )}

          {activeTab === 'discover' && (
            <DiscoverPage
              countries={countries}
              categoriesData={categoriesData}
              initialKeyword={initialKeyword}
              onDiscover={handleDiscover}
              onClearResults={() => setDiscoveryResult(null)}
              isLoading={isDiscovering}
              error={discoverError}
              discoveryResult={discoveryResult}
              onSelectOpportunity={handleSelectOpportunity}
              onSaveReport={handleSaveReport}
              onToggleCompare={handleToggleCompare}
              compareIds={compareIds}
            />
          )}

          {activeTab === 'history' && (
            <HistoryPage
              userEmail={currentUser.email}
              initialHistory={searchHistory}
              onSelectHistorySearch={handleSelectHistorySearch}
              onSelectOpportunity={handleSelectOpportunity}
              onNavigateDiscover={() => setActiveTab('discover')}
              onHistoryChanged={refreshWorkspace}
            />
          )}

          {activeTab === 'report_detail' && (
            <ReportDetailPage
              opportunity={selectedOpportunity}
              onBack={() => setActiveTab(previousTab || 'dashboard')}
              onSaveReport={handleSaveReport}
              onToggleCompare={handleToggleCompare}
              isCompared={
                selectedOpportunity ? compareIds.includes(selectedOpportunity.id) : false
              }
              isDark={isDark}
            />
          )}

          {activeTab === 'trends' && (
            <MarketTrendsPage
              dashboardData={dashboardData}
              discoveryResult={discoveryResult}
              countries={countries}
              categoriesData={categoriesData}
              isDark={isDark}
            />
          )}

          {activeTab === 'saved' && (
            <SavedReportsPage
              savedReports={savedReports}
              onSelectOpportunity={handleSelectOpportunity}
              onDeleteSavedReport={handleDeleteSavedReport}
              onToggleCompare={handleToggleCompare}
              compareIds={compareIds}
              onNavigateDiscover={() => setActiveTab('discover')}
            />
          )}

          {activeTab === 'compare' && (
            <CompareModal
              isPage={true}
              opportunities={compareList}
              allOpportunities={workspaceOpportunities}
              onRemoveFromCompare={(id) =>
                setCompareList((prev) => prev.filter((item) => item.id !== id))
              }
              onClearAll={() => setCompareList([])}
              onToggleCompare={handleToggleCompare}
              onSelectOpportunity={handleSelectOpportunity}
              onNavigateDiscover={() => setActiveTab('discover')}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsPage
              healthData={healthData}
              currentUser={currentUser}
              userEmail={currentUser.email}
              theme={theme}
              onToggleTheme={toggleTheme}
              onLogout={handleLogout}
              onOpenLoginModal={() => setShowLoginModal(true)}
            />
          )}
        </main>
      </div>

      {/* Floating Comparison Tray (when items selected) */}
      {compareList.length > 0 && activeTab !== 'compare' && (
        <div className="fixed bottom-5 right-5 z-40 max-w-sm w-[calc(100%-2.5rem)] animate-fadeIn no-print">
          <div className="soft-panel p-3.5 flex items-center justify-between gap-3 border-[var(--accent-primary)]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl btn-pastel-primary flex items-center justify-center font-bold text-xs shrink-0">
                {compareList.length}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                  Compare Selected
                </div>
                <div className="text-[11px] text-[var(--text-muted)] truncate">
                  {compareList.map((o) => o.title).join(' • ')}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('compare')}
                className="btn-pastel-primary px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span>Compare</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setCompareList([])}
                title="Clear comparison"
                className="p-1.5 rounded-lg btn-pastel-secondary cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Gentle Toast Notification */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 animate-fadeIn no-print">
          <div className="soft-panel px-4 py-3 flex items-center gap-2.5 text-xs font-semibold text-[var(--text-primary)]">
            <CheckCircle2 className="w-4 h-4 text-[var(--accent-mint)] shrink-0" />
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="ml-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Optional Compare Modal */}
      {showCompareModal && (
        <CompareModal
          opportunities={compareList}
          onClose={() => setShowCompareModal(false)}
          onRemoveFromCompare={(id) =>
            setCompareList((prev) => prev.filter((item) => item.id !== id))
          }
          onSelectOpportunity={handleSelectOpportunity}
        />
      )}

      {/* Switch Account Modal from Settings */}
      {showLoginModal && (
        <LoginPage
          onLoginSuccess={handleLoginSuccess}
          onCancel={() => setShowLoginModal(false)}
          isDark={isDark}
        />
      )}
    </div>
  );
}
