import React, { useState, useEffect, useMemo } from 'react';
import {
  Globe,
  MapPin,
  Wallet,
  Briefcase,
  Search,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Utensils,
  Sparkles,
  Wrench,
  GraduationCap,
  Truck,
  Sprout,
  Recycle,
  Layers,
  Edit3,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { getCurrencies, getCountrySubdivisions } from '../services/api';

const CATEGORY_ICONS = {
  'Daily Needs & Grocery': ShoppingBag,
  'Food & Beverage': Utensils,
  'Home & Personal Services': Sparkles,
  'Repair & Local Retail': Wrench,
  'Education & Tutoring': GraduationCap,
  'Logistics & Delivery': Truck,
  'Agri & Fresh Produce': Sprout,
  'Sustainability & Recycling': Recycle,
  'Explore All Categories': Layers,
};

const STEP_LABELS = ['Country', 'Location', 'Sector', 'Keywords', 'Budget & Review'];

export default function DiscoveryForm({
  countries = [],
  categoriesData = {},
  initialKeyword = '',
  onSubmit,
  isLoading,
}) {
  // Guided 5-step wizard state
  const [step, setStep] = useState(1);

  // Step 1: Country
  const [countrySearch, setCountrySearch] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('India');

  // Step 2: Progressive Location Hierarchy (State -> District -> City -> Area)
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [customAreaMode, setCustomAreaMode] = useState(false);
  const [customAreaText, setCustomAreaText] = useState('');

  // Dynamic cascading subdivision lists from backend `/api/locations`
  const [statesList, setStatesList] = useState([]);
  const [districtsList, setDistrictsList] = useState([]);
  const [citiesList, setCitiesList] = useState([]);
  const [areasList, setAreasList] = useState([]);
  const [loadingLocations, setLoadingLocations] = useState(false);

  // Step 3: Business Domain
  const [selectedCategory, setSelectedCategory] = useState('Daily Needs & Grocery');

  // Step 4: Keywords
  const [skillsAndInterests, setSkillsAndInterests] = useState(initialKeyword || '');

  // Step 5: Budget (default country currency, optional user entry, NO currency conversion controls)
  const [currency, setCurrency] = useState('INR');
  const [currencyMeta, setCurrencyMeta] = useState(null);
  const [budget, setBudget] = useState('');

  // Optional advanced preferences (collapsed by default to keep UI minimal)
  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const [businessType, setBusinessType] = useState('Flexible (Any suitable type)');
  const [experienceLevel, setExperienceLevel] = useState('Beginner');
  const [riskPreference, setRiskPreference] = useState('Low');
  const [recommendEveryday, setRecommendEveryday] = useState(true);

  const [stepError, setStepError] = useState('');

  // Sync keyword if navigated from Dashboard search bar
  useEffect(() => {
    if (initialKeyword) {
      setSkillsAndInterests(initialKeyword);
    }
  }, [initialKeyword]);

  const filteredCountries = useMemo(() => {
    if (!countrySearch.trim()) return countries;
    const q = countrySearch.toLowerCase();
    return countries.filter(
      (c) =>
        c.country.toLowerCase().includes(q) ||
        c.iso_code.toLowerCase().includes(q)
    );
  }, [countries, countrySearch]);

  const activeCountryObj = useMemo(() => {
    return (
      countries.find((c) => c.country === selectedCountry) ||
      countries[0] || {
        country: 'India',
        iso_code: 'IN',
        currency: 'INR',
        currency_symbol: '₹',
        currency_name: 'Indian Rupee',
      }
    );
  }, [countries, selectedCountry]);

  // Load states for initial country (India)
  useEffect(() => {
    let active = true;
    async function loadInitialStates() {
      setLoadingLocations(true);
      try {
        const res = await getCountrySubdivisions(selectedCountry);
        if (active) {
          setStatesList(res.states || []);
        }
      } catch (err) {
        console.error('Failed to load states:', err);
      } finally {
        if (active) setLoadingLocations(false);
      }
    }
    loadInitialStates();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load currency presets automatically when country changes
  useEffect(() => {
    let active = true;
    async function loadCurrMeta() {
      try {
        const res = await getCurrencies(currency);
        if (active && res.currency) {
          setCurrencyMeta(res.currency);
        }
      } catch (e) {
        console.error('Failed to load currency presets:', e);
      }
    }
    loadCurrMeta();
    return () => {
      active = false;
    };
  }, [currency]);

  // Country selected -> update default currency & fetch its States/Regions, reset downstream
  const handleCountrySelect = async (newCountryName) => {
    setStepError('');
    setSelectedCountry(newCountryName);
    const found = countries.find((c) => c.country === newCountryName);
    if (found) {
      setCurrency(found.currency);
    }
    setSelectedState('');
    setSelectedDistrict('');
    setSelectedCity('');
    setSelectedArea('');
    setCustomAreaMode(false);
    setCustomAreaText('');
    setDistrictsList([]);
    setCitiesList([]);
    setAreasList([]);

    setLoadingLocations(true);
    try {
      const res = await getCountrySubdivisions(newCountryName);
      setStatesList(res.states || []);
    } catch (err) {
      console.error('Failed to load states for country:', err);
    } finally {
      setLoadingLocations(false);
    }
  };

  // Progressive Step 2 handlers: State -> District -> City -> Area
  const handleStateSelect = async (newState) => {
    setStepError('');
    setSelectedState(newState);
    setSelectedDistrict('');
    setSelectedCity('');
    setSelectedArea('');
    setCustomAreaMode(false);
    setCustomAreaText('');
    setDistrictsList([]);
    setCitiesList([]);
    setAreasList([]);

    if (!newState) return;
    setLoadingLocations(true);
    try {
      const res = await getCountrySubdivisions(selectedCountry, { state: newState });
      const nextDistricts = res.districts || [];
      setDistrictsList(nextDistricts);
      // For countries without separate district level where backend returns cities directly
      if (nextDistricts.length === 0 && (res.cities_for_district || []).length > 0) {
        setCitiesList(res.cities_for_district);
      }
    } catch (err) {
      console.error('Failed to load districts:', err);
    } finally {
      setLoadingLocations(false);
    }
  };

  const handleDistrictSelect = async (newDistrict) => {
    setStepError('');
    setSelectedDistrict(newDistrict);
    setSelectedCity('');
    setSelectedArea('');
    setCustomAreaMode(false);
    setCustomAreaText('');
    setCitiesList([]);
    setAreasList([]);

    if (!newDistrict) return;
    setLoadingLocations(true);
    try {
      const res = await getCountrySubdivisions(selectedCountry, {
        state: selectedState,
        district: newDistrict,
      });
      const nextCities = res.cities_for_district || [];
      setCitiesList(nextCities);
      // If district has a single matching city, allow selecting it cleanly or auto-populate options
      if (nextCities.length === 1) {
        const onlyCity = nextCities[0];
        setSelectedCity(onlyCity);
        const areaRes = await getCountrySubdivisions(selectedCountry, {
          state: selectedState,
          district: newDistrict,
          city: onlyCity,
        });
        const nextAreas = areaRes.areas || [];
        setAreasList(nextAreas);
        if (nextAreas.length === 0) setCustomAreaMode(true);
      }
    } catch (err) {
      console.error('Failed to load cities:', err);
    } finally {
      setLoadingLocations(false);
    }
  };

  const handleCitySelect = async (newCity) => {
    setStepError('');
    setSelectedCity(newCity);
    setSelectedArea('');
    setCustomAreaMode(false);
    setCustomAreaText('');
    setAreasList([]);

    if (!newCity) return;
    setLoadingLocations(true);
    try {
      const res = await getCountrySubdivisions(selectedCountry, {
        state: selectedState,
        district: selectedDistrict || newCity,
        city: newCity,
      });
      const nextAreas = res.areas || [];
      setAreasList(nextAreas);
      if (nextAreas.length === 0) {
        setCustomAreaMode(true);
      }
    } catch (err) {
      console.error('Failed to load areas:', err);
    } finally {
      setLoadingLocations(false);
    }
  };

  const defaultBudgetValue = useMemo(() => {
    const med =
      currencyMeta?.presets?.find((p) => p.id === 'medium') || currencyMeta?.presets?.[0];
    return med?.default || (currency === 'INR' ? 300000 : 15000);
  }, [currencyMeta, currency]);

  const effectiveBudget = Number(budget) > 0 ? Number(budget) : defaultBudgetValue;

  // Validate current step before advancing
  const validateStep = (currentStep) => {
    setStepError('');
    if (currentStep === 1 && !selectedCountry) {
      setStepError('Please select a country to continue.');
      return false;
    }
    if (currentStep === 2) {
      if (!selectedState) {
        setStepError('Please select a State / Region.');
        return false;
      }
      if (districtsList.length > 0 && !selectedDistrict) {
        setStepError('Please select a District.');
        return false;
      }
      if (!selectedCity) {
        setStepError('Please select a City / Town.');
        return false;
      }
      const chosenArea = customAreaMode ? customAreaText.trim() : selectedArea.trim();
      if (!chosenArea && areasList.length > 0) {
        setStepError('Please select a Locality / Area or enter a custom locality.');
        return false;
      }
    }
    if (currentStep === 3 && !selectedCategory) {
      setStepError('Please select a business sector.');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(5, s + 1));
    }
  };

  const handleBack = () => {
    setStepError('');
    setStep((s) => Math.max(1, s - 1));
  };

  const handleFinalSubmit = (e) => {
    e.preventDefault();
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) return;

    const finalArea =
      (customAreaMode ? customAreaText.trim() : selectedArea.trim()) ||
      selectedCity ||
      'Central Area';

    if (budget !== '' && Number(budget) <= 0) {
      setStepError('Please enter a positive budget amount, or leave it blank for default.');
      return;
    }

    onSubmit({
      country: selectedCountry,
      state: selectedState,
      district: selectedDistrict || selectedCity,
      city: selectedCity,
      area: finalArea,
      category: selectedCategory,
      budget: Number(effectiveBudget),
      currency,
      business_type: businessType,
      experience_level: experienceLevel,
      risk_preference: riskPreference,
      recommend_everyday_simple: recommendEveryday,
      skills_and_interests: skillsAndInterests.trim(),
    });
  };

  const categories = categoriesData.categories || [
    { id: 'Daily Needs & Grocery', label: 'Daily Needs & Grocery' },
    { id: 'Food & Beverage', label: 'Food & Beverage' },
    { id: 'Home & Personal Services', label: 'Home & Personal Services' },
    { id: 'Repair & Local Retail', label: 'Repair & Local Retail' },
    { id: 'Education & Tutoring', label: 'Education & Tutoring' },
    { id: 'Logistics & Delivery', label: 'Logistics & Delivery' },
    { id: 'Agri & Fresh Produce', label: 'Agri & Fresh Produce' },
    { id: 'Sustainability & Recycling', label: 'Sustainability & Recycling' },
    { id: 'Explore All Categories', label: 'Explore All Sectors' },
  ];

  const businessTypes = categoriesData.business_types || [
    'Flexible (Any suitable type)',
    'Shop / Storefront',
    'Home-based',
    'Service-based',
    'Food / Kitchen',
    'Retail / Kiosk',
    'Online / Hybrid',
  ];

  const presets = currencyMeta?.presets || [];
  const progressPct = (step / 5) * 100;
  const resolvedAreaDisplay =
    (customAreaMode ? customAreaText.trim() : selectedArea.trim()) || selectedCity;

  return (
    <div className="max-w-2xl mx-auto w-full space-y-5 animate-fadeIn">
      {/* Clean Progress Bar & Step Indicator */}
      <div className="soft-panel p-5 space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-[var(--accent-primary)]">
            Step {step} of 5 — {STEP_LABELS[step - 1]}
          </span>
          <span className="text-[var(--text-muted)] tabular-nums">{Math.round(progressPct)}%</span>
        </div>

        <div className="w-full h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
          <div
            className="h-full rounded-full progress-fill"
            style={{
              width: `${progressPct}%`,
              background: 'linear-gradient(90deg, #6D6AE8 0%, #5B9BF8 100%)',
            }}
          />
        </div>

        <div className="hidden sm:flex items-center justify-between pt-1">
          {STEP_LABELS.map((label, idx) => {
            const num = idx + 1;
            const completed = num < step;
            const current = num === step;
            return (
              <button
                key={label}
                type="button"
                disabled={num > step}
                onClick={() => {
                  if (num < step) {
                    setStepError('');
                    setStep(num);
                  }
                }}
                className={`text-xs font-semibold flex items-center gap-1.5 transition ${
                  current
                    ? 'text-[var(--accent-primary)]'
                    : completed
                    ? 'text-[var(--accent-mint)] cursor-pointer hover:underline'
                    : 'text-[var(--text-muted)] opacity-60 cursor-default'
                }`}
              >
                <span
                  className="w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-bold"
                  style={{
                    backgroundColor: current
                      ? 'var(--accent-primary)'
                      : completed
                      ? 'var(--accent-mint-soft)'
                      : 'var(--bg-subtle)',
                    color: current
                      ? '#FFFFFF'
                      : completed
                      ? 'var(--accent-mint)'
                      : 'var(--text-muted)',
                  }}
                >
                  {completed ? '✓' : num}
                </span>
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Guided Form Card — One Logical Question at a Time */}
      <form onSubmit={handleFinalSubmit} className="soft-panel p-6 sm:p-8 space-y-6">
        {stepError && (
          <div
            className="p-3.5 rounded-2xl text-xs font-medium flex items-center gap-2.5 animate-fadeIn"
            style={{
              backgroundColor: 'var(--accent-danger-soft)',
              border: '1px solid rgba(220, 90, 101, 0.3)',
              color: 'var(--accent-danger)',
            }}
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{stepError}</span>
          </div>
        )}

        {/* ==================== STEP 1: COUNTRY ==================== */}
        {step === 1 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center mb-3" style={{ backgroundColor: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}>
                <Globe className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                Where would you like to explore?
              </h2>
              <p className="text-sm text-[var(--text-muted)]">
                Choose a country to load local regions and default currency.
              </p>
            </div>

            {/* Quick Country Pills */}
            <div className="flex flex-wrap gap-2">
              {['India', 'United States', 'United Kingdom', 'United Arab Emirates', 'Canada'].map(
                (popular) => {
                  const exists = countries.some((c) => c.country === popular);
                  if (!exists && popular !== 'India') return null;
                  const active = selectedCountry === popular;
                  return (
                    <button
                      key={popular}
                      type="button"
                      onClick={() => handleCountrySelect(popular)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                        active ? 'btn-pastel-primary' : 'btn-pastel-secondary'
                      }`}
                    >
                      {popular}
                    </button>
                  );
                }
              )}
            </div>

            <div className="space-y-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="Search country..."
                  value={countrySearch}
                  onChange={(e) => setCountrySearch(e.target.value)}
                  className="soft-input w-full h-11 pl-10 pr-4 rounded-xl text-sm"
                />
              </div>

              <select
                aria-label="Country"
                value={selectedCountry}
                onChange={(e) => handleCountrySelect(e.target.value)}
                disabled={isLoading}
                className="soft-input w-full h-12 px-4 rounded-xl text-sm font-semibold"
              >
                {filteredCountries.map((c) => (
                  <option key={c.iso_code} value={c.country}>
                    {c.country} ({c.currency})
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* ==================== STEP 2: PROGRESSIVE LOCATION ==================== */}
        {step === 2 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center mb-3" style={{ backgroundColor: 'var(--accent-blue-soft)', color: 'var(--accent-blue)' }}>
                <MapPin className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                Select your location in {selectedCountry}
              </h2>
              <p className="text-sm text-[var(--text-muted)]">
                Each level appears after your previous selection.
              </p>
            </div>

            <div className="space-y-4">
              {/* 1. State / Union Territory */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  State / Union Territory
                </label>
                <select
                  aria-label="State or Union Territory"
                  value={selectedState}
                  onChange={(e) => handleStateSelect(e.target.value)}
                  disabled={loadingLocations}
                  className="soft-input w-full h-11 px-4 rounded-xl text-sm font-medium"
                >
                  <option value="">Select State / Region...</option>
                  {statesList.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              {/* 2. District (appears progressively after State is chosen) */}
              {selectedState && districtsList.length > 0 && (
                <div className="space-y-1.5 animate-fadeIn">
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    District
                  </label>
                  <select
                    aria-label="District"
                    value={selectedDistrict}
                    onChange={(e) => handleDistrictSelect(e.target.value)}
                    disabled={loadingLocations}
                    className="soft-input w-full h-11 px-4 rounded-xl text-sm font-medium"
                  >
                    <option value="">Select District...</option>
                    {districtsList.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* 3. City / Town (appears progressively after District — or State if no districts) */}
              {selectedState &&
                (selectedDistrict || districtsList.length === 0) &&
                citiesList.length > 0 && (
                  <div className="space-y-1.5 animate-fadeIn">
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      City / Town
                    </label>
                    <select
                      aria-label="City or Town"
                      value={selectedCity}
                      onChange={(e) => handleCitySelect(e.target.value)}
                      disabled={loadingLocations}
                      className="soft-input w-full h-11 px-4 rounded-xl text-sm font-medium"
                    >
                      <option value="">Select City / Town...</option>
                      {citiesList.map((ct) => (
                        <option key={ct} value={ct}>
                          {ct}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

              {/* 4. Locality / Area (appears progressively after City is chosen) */}
              {selectedCity && (
                <div className="space-y-1.5 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      Locality / Area
                    </label>
                    {areasList.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setCustomAreaMode(!customAreaMode)}
                        className="text-xs font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer"
                      >
                        {customAreaMode ? 'Choose from list' : 'Type custom locality'}
                      </button>
                    )}
                  </div>

                  {customAreaMode || areasList.length === 0 ? (
                    <input
                      type="text"
                      placeholder="Enter locality, neighbourhood, or road name..."
                      value={customAreaText}
                      onChange={(e) => setCustomAreaText(e.target.value)}
                      className="soft-input w-full h-11 px-4 rounded-xl text-sm"
                    />
                  ) : (
                    <select
                      aria-label="Area or Locality"
                      value={selectedArea}
                      onChange={(e) => setSelectedArea(e.target.value)}
                      disabled={loadingLocations}
                      className="soft-input w-full h-11 px-4 rounded-xl text-sm font-medium"
                    >
                      <option value="">Select Locality / Area...</option>
                      {areasList.map((ar) => (
                        <option key={ar} value={ar}>
                          {ar}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              )}

              {loadingLocations && (
                <div className="text-xs text-[var(--accent-primary)] font-medium">
                  Loading locations...
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== STEP 3: BUSINESS DOMAIN ==================== */}
        {step === 3 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center mb-3" style={{ backgroundColor: 'var(--accent-mint-soft)', color: 'var(--accent-mint)' }}>
                <Briefcase className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                Which business sector interests you?
              </h2>
              <p className="text-sm text-[var(--text-muted)]">
                Select one sector to tailor your opportunity recommendations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {categories.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id] || Briefcase;
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setStepError('');
                      setSelectedCategory(cat.id);
                    }}
                    className={`p-3.5 rounded-2xl border text-left flex items-center justify-between gap-3 transition cursor-pointer ${
                      isSelected
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                        : 'border-[var(--border-color)] bg-[var(--bg-input)] hover:border-[var(--border-hover)]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: isSelected
                            ? 'var(--accent-primary)'
                            : 'var(--bg-subtle)',
                          color: isSelected ? '#FFFFFF' : 'var(--accent-primary)',
                        }}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-primary)] truncate">
                        {cat.label}
                      </span>
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== STEP 4: KEYWORDS ==================== */}
        {step === 4 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center mb-3" style={{ backgroundColor: 'var(--accent-pink-soft)', color: 'var(--accent-pink)' }}>
                <Search className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                What business opportunities are you interested in?
              </h2>
              <p className="text-sm text-[var(--text-muted)]">
                Optional — enter specific keywords, ideas, or skills.
              </p>
            </div>

            <input
              type="text"
              placeholder="e.g., tiffin service, organic grocery, tutoring, laundry..."
              value={skillsAndInterests}
              onChange={(e) => setSkillsAndInterests(e.target.value)}
              className="soft-input w-full h-12 px-4 rounded-xl text-sm"
            />
          </div>
        )}

        {/* ==================== STEP 5: BUDGET & REVIEW ==================== */}
        {step === 5 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center mb-3" style={{ backgroundColor: 'var(--accent-mint-soft)', color: 'var(--accent-mint)' }}>
                <Wallet className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                Startup budget &amp; review
              </h2>
              <p className="text-sm text-[var(--text-muted)]">
                Enter your available budget in {currency} (optional), review your choices, and
                discover opportunities.
              </p>
            </div>

            {/* Budget Input (Default Country Currency Only — No Conversion Controls) */}
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                Available Budget ({currency}) — Optional
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-base font-bold text-[var(--accent-primary)]">
                  {activeCountryObj.currency_symbol}
                </span>
                <input
                  type="number"
                  min={100}
                  step="any"
                  placeholder={`Default: ${Number(defaultBudgetValue).toLocaleString()}`}
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="soft-input w-full h-12 pl-10 pr-4 rounded-xl text-base font-bold tabular-nums"
                />
              </div>

              {presets.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {presets.map((p) => {
                    const active = Number(budget) === Number(p.default);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setBudget(String(p.default))}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold tabular-nums transition cursor-pointer ${
                          active ? 'btn-pastel-primary' : 'btn-pastel-secondary'
                        }`}
                      >
                        {p.label} ({activeCountryObj.currency_symbol}
                        {Number(p.default).toLocaleString()})
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Collapsible Optional Preferences */}
            <div className="soft-subpanel overflow-hidden">
              <button
                type="button"
                onClick={() => setShowMoreOptions(!showMoreOptions)}
                className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  <span>Optional preferences ({experienceLevel} • {riskPreference} Risk)</span>
                </span>
                {showMoreOptions ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              {showMoreOptions && (
                <div className="p-4 pt-2 border-t border-[var(--border-color)] grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                      Business Format
                    </label>
                    <select
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="soft-input w-full h-9 px-2.5 rounded-lg text-xs"
                    >
                      {businessTypes.map((bt) => (
                        <option key={bt} value={bt}>
                          {bt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                      Experience
                    </label>
                    <select
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                      className="soft-input w-full h-9 px-2.5 rounded-lg text-xs"
                    >
                      {['Beginner', 'Intermediate', 'Experienced'].map((exp) => (
                        <option key={exp} value={exp}>
                          {exp}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                      Risk Level
                    </label>
                    <select
                      value={riskPreference}
                      onChange={(e) => setRiskPreference(e.target.value)}
                      className="soft-input w-full h-9 px-2.5 rounded-lg text-xs"
                    >
                      {['Low', 'Medium', 'High'].map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                  <label className="sm:col-span-3 flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={recommendEveryday}
                      onChange={(e) => setRecommendEveryday(e.target.checked)}
                      className="w-4 h-4 accent-[var(--accent-primary)]"
                    />
                    <span>Prioritize everyday-need neighbourhood businesses</span>
                  </label>
                </div>
              )}
            </div>

            {/* Compact Review Summary */}
            <div className="soft-subpanel p-4 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Review Your Selections
              </div>

              <div className="divide-y divide-[var(--border-color)] text-sm">
                <div className="py-2 flex items-center justify-between gap-2">
                  <span className="text-xs text-[var(--text-muted)]">Location</span>
                  <div className="flex items-center gap-2 text-right">
                    <span className="text-xs font-semibold text-[var(--text-primary)]">
                      {resolvedAreaDisplay}, {selectedCity}, {selectedState} ({selectedCountry})
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-[var(--accent-primary)] hover:underline text-xs font-semibold inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      <Edit3 className="w-3 h-3" />
                      Edit
                    </button>
                  </div>
                </div>

                <div className="py-2 flex items-center justify-between gap-2">
                  <span className="text-xs text-[var(--text-muted)]">Sector</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[var(--text-primary)]">
                      {selectedCategory}
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="text-[var(--accent-primary)] hover:underline text-xs font-semibold inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      <Edit3 className="w-3 h-3" />
                      Edit
                    </button>
                  </div>
                </div>

                <div className="py-2 flex items-center justify-between gap-2">
                  <span className="text-xs text-[var(--text-muted)]">Keywords</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[var(--text-primary)]">
                      {skillsAndInterests.trim() || 'Any matching opportunity'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="text-[var(--accent-primary)] hover:underline text-xs font-semibold inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      <Edit3 className="w-3 h-3" />
                      Edit
                    </button>
                  </div>
                </div>

                <div className="py-2 flex items-center justify-between gap-2">
                  <span className="text-xs text-[var(--text-muted)]">Budget</span>
                  <span className="text-xs font-bold text-[var(--accent-mint)] tabular-nums">
                    {activeCountryObj.currency_symbol}
                    {Number(effectiveBudget).toLocaleString()} {currency}
                    {budget === '' ? ' (Default)' : ''}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step Navigation Footer (Back & Next / Submit) */}
        <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              disabled={isLoading}
              className="btn-pastel-secondary h-11 px-5 rounded-xl text-sm font-semibold flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              className="btn-pastel-primary h-11 px-6 rounded-xl text-sm font-semibold flex items-center gap-2 cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isLoading}
              className="btn-pastel-primary h-11 px-7 rounded-xl text-sm font-semibold flex items-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>{isLoading ? 'Discovering...' : 'Discover Opportunities'}</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
