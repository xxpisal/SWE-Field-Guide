import SectionHeading from './SectionHeading';
import AISkillsGuide from './AISkillsGuide';
import { GUIDE_PAGES, pageFromHash } from './data/guidePages.mjs';
import { MINDSET_PILLARS, INITIAL_HABITS, HABIT_GROUPS, SPRINT_CADENCE, STORAGE_KEY, DAILY_STORAGE_KEY, DAILY_ROUTINE_PHASES } from './data/mindset';
import CodePracticesGuide from './CodePracticesGuide';
import EngineeringPracticeGuide from './EngineeringPracticeGuide';
import EngineeringStandardsGuide from './EngineeringStandardsGuide';
import ClientHandlingGuide from './ClientHandlingGuide';
import React, { useState, useEffect, useRef } from 'react';
import { Compass, CheckSquare, Square, Lightbulb, ChevronDown, ChevronUp, Sparkles, RotateCcw, Terminal, Layers, CalendarClock, Clock, CheckCircle2, ArrowRight, ArrowLeft, Sun, Sunrise, Moon } from 'lucide-react';

/**
 * Data representing all 9 core Software Engineering Mindset pillars & summary
 * Derived from the 10-slide presentation structure.
 */
export default function App() {
  const [page, setPage] = useState(() => pageFromHash(window.location.hash));
  const pageContent = useRef<HTMLElement>(null);

  function goToPage(next: number) {
    const bounded = Math.max(0, Math.min(GUIDE_PAGES.length - 1, next));
    window.location.hash = GUIDE_PAGES[bounded].id;
    setPage(bounded);
  }

  useEffect(() => {
    const handleHash = () => setPage(pageFromHash(window.location.hash));
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  useEffect(() => {
    pageContent.current?.scrollTo(0, 0);
    pageContent.current?.focus({ preventScroll: true });
    const activeLink = document.querySelector('.guide-navigation a[aria-current="page"]');
    if (activeLink instanceof HTMLElement) {
      activeLink.parentElement?.scrollTo({ left: Math.max(0, activeLink.offsetLeft - 16), behavior: 'instant' });
    }
  }, [page]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.altKey || event.ctrlKey || event.metaKey || target.closest('input, textarea, select, button, a, summary, pre, [contenteditable="true"]')) return;
      let next: number | undefined;
      if (event.key === 'ArrowRight' || event.key === 'PageDown') next = page + 1;
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') next = page - 1;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = GUIDE_PAGES.length - 1;
      if (next !== undefined) {
        event.preventDefault();
        goToPage(next);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [page]);

  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem('swe-mindset-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Use the system preference when storage is unavailable.
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('swe-mindset-theme', theme);
    } catch {
      // Theme switching still works when storage is unavailable.
    }
  }, [theme]);

  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedNotes, setExpandedNotes] = useState({});
  const [activeCadenceId, setActiveCadenceId] = useState('cadence-planning');
  const [dailyChecked, setDailyChecked] = useState(() => {
    try {
      const saved = window.localStorage.getItem(DAILY_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [habits, setHabits] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsedMap = JSON.parse(saved);
        return INITIAL_HABITS.map((habit) => ({
          ...habit,
          completed: Boolean(parsedMap[habit.id])
        }));
      }
    } catch {
      // Ignore storage read errors in restricted environments
    }
    return INITIAL_HABITS;
  });

  // Persist habit completion state to localStorage whenever it changes
  useEffect(() => {
    try {
      const stateMap = habits.reduce((acc, item) => {
        acc[item.id] = item.completed;
        return acc;
      }, {});
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stateMap));
    } catch {
      // Ignore storage write errors
    }
  }, [habits]);

  // Persist daily routine checklist state to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(dailyChecked));
    } catch {
      // Ignore storage write errors
    }
  }, [dailyChecked]);

  // Load the rounded display, body, and code fonts.
  useEffect(() => {
    const linkId = 'field-guide-google-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Nunito:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  const toggleNote = (id) => {
    setExpandedNotes((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const expandAllNotes = () => {
    const allOpen = MINDSET_PILLARS.every((p) => expandedNotes[p.id]);
    if (allOpen) {
      setExpandedNotes({});
    } else {
      const next = {};
      MINDSET_PILLARS.forEach((p) => {
        next[p.id] = true;
      });
      setExpandedNotes(next);
    }
  };

  const toggleHabit = (id) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h))
    );
  };

  const resetHabits = () => {
    setHabits(INITIAL_HABITS.map((h) => ({ ...h, completed: false })));
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleDailyItem = (id) => {
    setDailyChecked((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const resetDailyRoutine = () => {
    setDailyChecked({});
    try {
      window.localStorage.removeItem(DAILY_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const filteredPillars = MINDSET_PILLARS.filter((pillar) => {
    if (activeFilter === 'all') return true;
    return pillar.category === activeFilter || pillar.category === 'all';
  });

  const completedCount = habits.filter((h) => h.completed).length;
  const progressPercent = Math.round((completedCount / habits.length) * 100);
  const areAllNotesExpanded = MINDSET_PILLARS.every((p) => expandedNotes[p.id]);
  const totalDailyItems = DAILY_ROUTINE_PHASES.reduce(
    (sum, phase) => sum + phase.items.length,
    0
  );
  const completedDailyCount = Object.values(dailyChecked).filter(Boolean).length;

  return (
    <div
      className="guide-presentation text-[var(--ink)] selection:bg-[var(--yellow-strong)] selection:text-[var(--ink)]"
      style={{
        backgroundColor: 'var(--background)',
        fontFamily: "'Nunito', ui-rounded, sans-serif"
      }}
    >
      <a className="skip-link" href="#top">Skip to content</a>

      {/* Sticky Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[var(--background)]/95 backdrop-blur-sm border-b border-[var(--outline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[var(--ink)] group"
          >
            <div className="size-8 bg-[var(--yellow)] border border-[var(--outline)] rounded-xl flex items-center justify-center  ">
              <Compass className="w-5 h-5 text-[var(--ink)]" strokeWidth={2.4} />
            </div>
            <span className="font-heading text-xl sm:text-2xl tracking-tight">
              SWE Field Guide
            </span>
          </a>

          <nav aria-label="Main sections" className="guide-navigation flex w-full items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
              className="theme-toggle inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-[var(--outline)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
            </button>
            {GUIDE_PAGES.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={page === index ? 'page' : undefined}
                className={`sketch-pill nav-link text-[var(--ink)] ${[
                  'bg-[var(--surface)] hover:bg-[var(--surface-muted)]',
                  'bg-[var(--surface)] hover:bg-[var(--yellow)]',
                  'bg-[var(--yellow)] hover:bg-[var(--yellow-strong)]',
                  'bg-[var(--green)] hover:bg-[var(--green-strong)]',
                  'bg-[var(--sky)] hover:bg-[var(--sky-strong)]',
                  'bg-[var(--lavender)] hover:bg-[var(--lavender-strong)]',
                  'bg-[var(--peach)] hover:bg-[var(--peach-strong)]',
                  'bg-[var(--surface)] hover:bg-[var(--surface-muted)]',
                  'bg-[var(--lavender)] hover:bg-[var(--lavender-strong)]'
                ][index]}`}
              >
                <span className="font-mono-code text-xs opacity-75">{item.chapter}</span>
                <span>
                  {item.title}
                  {item.id === 'daily-routine' && ` (${completedDailyCount}/${totalDailyItems})`}
                  {item.id === 'sprint-plan' && ` (${completedCount}/${habits.length})`}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main ref={pageContent} id="top" tabIndex={-1} aria-label={`Chapter ${GUIDE_PAGES[page].chapter}: ${GUIDE_PAGES[page].title}`} className="guide-page-content max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="guide-page-meta">
          <span>Chapter {GUIDE_PAGES[page].chapter} <span className="guide-meta-divider">/</span> {GUIDE_PAGES[page].title}</span>
          <span>{String(page + 1).padStart(2, '0')} / {String(GUIDE_PAGES.length).padStart(2, '0')}</span>
        </div>
        {/* Light Editorial Hero Banner with Interactive 3D Isometric Stack */}
        <section id="overview" hidden={page !== 0} className="guide-page guide-hero text-[var(--ink)] border border-[var(--outline)] rounded-[24px] p-6 sm:p-10 lg:p-12 mb-12 relative overflow-hidden">
          {/* Subtle animated geometric compass rings (editorial field-guide motif) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 360"
            fill="none"
            className="pointer-events-none absolute -right-24 -top-24 size-72 sm:size-96 opacity-25 text-[var(--accent)]"
          >
            <circle
              cx="180"
              cy="180"
              r="156"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="6 10"
              className="overview-orbit-slow"
            />
            <circle
              cx="180"
              cy="180"
              r="112"
              stroke="var(--tests-accent)"
              strokeWidth="1"
              strokeDasharray="3 9"
              className="overview-orbit-reverse"
            />
            <circle
              cx="180"
              cy="180"
              r="68"
              stroke="var(--success)"
              strokeWidth="1"
              strokeDasharray="2 6"
              className="overview-orbit-slow"
            />
            <line x1="180" y1="16" x2="180" y2="344" stroke="currentColor" strokeWidth="0.75" opacity="0.35" />
            <line x1="16" y1="180" x2="344" y2="180" stroke="currentColor" strokeWidth="0.75" opacity="0.35" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] gap-8 lg:gap-10 items-center">
            <div className="min-w-0">
              {/* Eyebrow + Hand-Drawn SVG Emblem */}
              <div className="overview-reveal overview-delay-1 flex flex-wrap items-center gap-3 mb-4">
                <span className="font-mono-code text-xs sm:text-sm font-bold uppercase tracking-widest text-[var(--accent)]">
                  ENGINEERING PRACTICE / FIELD GUIDE
                </span>
                <span className="inline-flex items-center gap-1.5 bg-[var(--surface)] border border-[var(--yellow-strong)] text-[var(--ink)] px-3 py-0.5 rounded-full font-heading text-base">
                  {/* Hand-drawn SVG Compass/Spark Emblem */}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="overview-spark-icon text-[var(--accent)]"
                  >
                    <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
                  </svg>
                  Principles into practice
                </span>
              </div>

              {/* Main Title */}
              <h1 className="overview-reveal overview-delay-2 font-heading text-4xl sm:text-6xl lg:text-7xl leading-[1.04] text-[var(--ink)] mb-4">
                Software engineering, from judgment to delivery.
              </h1>

              <p className="overview-reveal overview-delay-3 text-base sm:text-xl text-[var(--secondary)] leading-relaxed max-w-3xl mb-7">
                A working reference for developers and technical leads: understand the customer, make sound implementation decisions, and deliver changes with evidence.
              </p>

              {/* Quick Status & Chapter Jump Pills (3D extruded buttons) */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => goToPage(1)}
                  className="overview-reveal overview-delay-4 overview-pill cursor-pointer min-h-11 font-mono-code text-xs sm:text-sm bg-[var(--green)] hover:bg-[var(--green-strong)] border border-[var(--green-strong)] text-[var(--ink)] px-3.5 py-2 rounded-xl flex items-center gap-2 font-medium"
                >
                  <Terminal className="w-4 h-4 shrink-0 text-[var(--success)]" aria-hidden="true" />
                  <span>9 Core Thinking Models</span>
                  <ArrowRight className="overview-pill-arrow w-3.5 h-3.5 shrink-0 text-[var(--success)]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const allExpanded = MINDSET_PILLARS.reduce((acc, p) => ({ ...acc, [p.id]: true }), {});
                    setExpandedNotes(allExpanded);
                    goToPage(1);
                  }}
                  className="overview-reveal overview-delay-5 overview-pill cursor-pointer min-h-11 font-mono-code text-xs sm:text-sm bg-[var(--sky)] hover:bg-[var(--sky-strong)] border border-[var(--sky-strong)] text-[var(--ink)] px-3.5 py-2 rounded-xl flex items-center gap-2 font-medium"
                >
                  <Lightbulb className="w-4 h-4 shrink-0 text-[var(--tests-accent)]" aria-hidden="true" />
                  <span>Expandable Speaker Notes</span>
                  <ArrowRight className="overview-pill-arrow w-3.5 h-3.5 shrink-0 text-[var(--tests-accent)]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goToPage(3)}
                  className="overview-reveal overview-delay-6 overview-pill cursor-pointer min-h-11 font-mono-code text-xs sm:text-sm bg-[var(--lavender)] hover:bg-[var(--lavender-strong)] border border-[var(--lavender-strong)] text-[var(--ink)] px-3.5 py-2 rounded-xl flex items-center gap-2 font-medium"
                >
                  <Layers className="w-4 h-4 shrink-0 text-[var(--syntax-keyword)]" aria-hidden="true" />
                  <span>Actionable Sprint Tracker</span>
                  <ArrowRight className="overview-pill-arrow w-3.5 h-3.5 shrink-0 text-[var(--syntax-keyword)]" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Interactive 3D Isometric Engineering Stack */}
            <div className="overview-reveal overview-delay-4 overview-3d-scene py-4" aria-label="Three layers of engineering practice">
              <div className="overview-3d-float">
                <div className="overview-3d-stack">
                  <button
                    type="button"
                    onClick={() => goToPage(1)}
                    className="overview-3d-layer overview-3d-layer--1 bg-[var(--yellow)] border-[var(--yellow-strong)] text-[var(--ink)]"
                  >
                    <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                      01 · Foundation
                    </span>
                    <div>
                      <span className="block font-heading text-xl text-[var(--ink)]">Mindset Models</span>
                      <span className="block text-xs text-[var(--secondary)] mt-0.5">Judgment &amp; ownership</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => goToPage(7)}
                    className="overview-3d-layer overview-3d-layer--2 bg-[var(--sky)] border-[var(--sky-strong)] text-[var(--ink)]"
                  >
                    <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--tests-accent)]">
                      02 · Execution
                    </span>
                    <div>
                      <span className="block font-heading text-xl text-[var(--ink)]">Code &amp; Craft</span>
                      <span className="block text-xs text-[var(--secondary)] mt-0.5">Explicit contracts &amp; tests</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => goToPage(3)}
                    className="overview-3d-layer overview-3d-layer--3 bg-[var(--green)] border-[var(--green-strong)] text-[var(--ink)]"
                  >
                    <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--success)]">
                      03 · Delivery
                    </span>
                    <div>
                      <span className="block font-heading text-xl text-[var(--ink)]">Ship with Evidence</span>
                      <span className="block text-xs text-[var(--secondary)] mt-0.5">Reliable sprint cadence</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Controls & Speaker Notes Toggle */}
        <section id="pillars" hidden={page !== 1} className="guide-page mb-14" aria-labelledby="mindset-title">
          <SectionHeading
            id="mindset-title"
            eyebrow="Principles for everyday decisions"
            title="The engineering mindset"
            description="Nine core models connect product judgment, implementation, and operating software. Use the filters to focus your discussion and the notes to explore each idea."
          />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-heading text-2xl text-[var(--ink)] mr-1">
                Explore:
              </span>
              {[
                { id: 'all', label: 'All 9 Models' },
                { id: 'craft', label: 'Code & Execution' },
                { id: 'systems', label: 'Systems & Ops' },
                { id: 'team', label: 'Product & Team' }
              ].map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`sketch-pill px-4 py-1.5 text-sm font-bold cursor-pointer ${
                      isActive
                        ? 'bg-[var(--selected)] text-[var(--on-selected)] '
                        : 'bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--yellow)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Expand/Collapse All Speaker Notes */}
            <button
              onClick={expandAllNotes}
              className="sketch-pill bg-[var(--yellow)] hover:bg-[var(--yellow-strong)] px-4 py-2 text-sm font-bold text-[var(--ink)] flex items-center gap-2 self-start md:self-auto cursor-pointer"
            >
              <Lightbulb className="w-4 h-4" />
              <span>
                {areAllNotesExpanded
                  ? 'Collapse speaker notes'
                  : 'Expand speaker notes'}
              </span>
            </button>
          </div>

          {/* 9 Mindset Pillar Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPillars.map((pillar) => {
              const IconComponent = pillar.icon;
              const isNoteOpen = Boolean(expandedNotes[pillar.id]);

              return (
                <article
                  key={pillar.id}
                  className="sketch-box bg-[var(--surface)] p-6 flex flex-col justify-between"
                >
                  <div>
                    {/* Card Header Badge & Icon */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`font-mono-code text-xs font-bold px-2.5 py-1 border border-[var(--outline)] rounded-lg ${pillar.badgeColor}`}
                      >
                        {pillar.number} • {pillar.categoryLabel.toUpperCase()}
                      </span>
                      <div
                        className={`w-9 h-9 ${pillar.accentColor} border border-[var(--outline)] rounded-xl flex items-center justify-center`}
                      >
                        <IconComponent
                          className="w-5 h-5 text-[var(--ink)]"
                          strokeWidth={2.2}
                        />
                      </div>
                    </div>

                    {/* Subtitle & Punchy Sketch Title */}
                    <p className="font-mono-code text-xs font-semibold text-[var(--muted)] mb-1">
                      {pillar.subtitle}
                    </p>
                    <h2 className="font-heading text-3xl text-[var(--ink)] leading-tight mb-4">
                      {pillar.title}
                    </h2>

                    {/* Actionable Bullet Points */}
                    <ul className="space-y-2.5 mb-5">
                      {pillar.bullets.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-[var(--foreground)] leading-snug"
                        >
                          <span className="font-bold text-[var(--ink)] mt-0.5">
                            →
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Practice Note & Expandable Speaker Notes */}
                  <div className="space-y-3 pt-2">
                    <div
                      className={`${pillar.accentColor} border border-dashed border-[var(--outline)] rounded-xl p-3 text-xs sm:text-sm text-[var(--ink)]`}
                    >
                      <span className="font-bold">Practice note:</span>{' '}
                      {pillar.guildNote}
                    </div>

                    <button
                      onClick={() => toggleNote(pillar.id)}
                      className="w-full flex items-center justify-between px-3 py-2 bg-[var(--surface-soft)] hover:bg-[var(--surface-muted)] border border-[var(--outline)] rounded-xl text-xs font-bold text-[var(--ink)] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5 text-[var(--accent)]" />
                        <span>The Practical Why (Speaker Notes)</span>
                      </span>
                      {isNoteOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>

                    {isNoteOpen && (
                      <div className="bg-[var(--yellow)]/70 border border-[var(--outline)] rounded-xl p-3.5 text-xs sm:text-sm text-[var(--foreground)] leading-relaxed">
                        {pillar.speakerNotes}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Daily Engineer Routine Section */}
        <section
          id="daily-routine"
          hidden={page !== 2}
          className="guide-page bg-[var(--surface)] border border-[var(--outline)] rounded-[24px] p-6 sm:p-9  mb-14"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-7">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold uppercase tracking-wider bg-[var(--yellow)] border border-[var(--outline)] px-3 py-1 rounded-lg mb-2">
                <Sunrise className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>Daily execution</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-5xl text-[var(--ink)] leading-none">
                A deliberate working day
              </h2>
              <p className="text-sm sm:text-base text-[var(--secondary)] mt-2 max-w-2xl">
                A zero-bureaucracy rhythm from morning kickoff to end-of-day shutdown so high standards happen automatically every day.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start lg:self-auto shrink-0">
              <div className="bg-[var(--surface-soft)] border border-[var(--outline)] rounded-xl px-4 py-2.5 ">
                <div className="font-mono-code text-[11px] font-bold text-[var(--muted)] uppercase">
                  Today&apos;s Check-In
                </div>
                <div className="font-heading text-2xl sm:text-3xl text-[var(--ink)] leading-tight flex items-center gap-2">
                  <span>
                    {completedDailyCount} / {totalDailyItems} Completed
                  </span>
                  {completedDailyCount === totalDailyItems && (
                    <Moon className="w-5 h-5 text-[var(--success)]" />
                  )}
                </div>
              </div>

              {completedDailyCount > 0 && (
                <button
                  onClick={resetDailyRoutine}
                  title="Reset today's checklist"
                  className="sketch-pill bg-[var(--surface)] hover:bg-[var(--peach)] px-3.5 py-3 text-xs font-bold text-[var(--ink)] flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span className="hidden sm:inline">New Day</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DAILY_ROUTINE_PHASES.map((phase) => (
              <div
                key={phase.id}
                className={`${phase.accentBg} border border-[var(--outline)] rounded-2xl p-5  flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`font-mono-code text-xs font-bold px-2.5 py-1 border border-[var(--outline)] rounded-lg ${phase.badgeBg}`}
                    >
                      {phase.timeWindow}
                    </span>
                  </div>
                  <h3 className="font-heading text-3xl text-[var(--ink)] mb-4">
                    {phase.title}
                  </h3>

                  <div className="space-y-3">
                    {phase.items.map((item) => {
                      const isDone = Boolean(dailyChecked[item.id]);
                      return (
                        <div
                          key={item.id}
                          onClick={() => toggleDailyItem(item.id)}
                          role="checkbox"
                          aria-checked={isDone}
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              toggleDailyItem(item.id);
                            }
                          }}
                          className={`border border-[var(--outline)] rounded-xl p-3.5 flex items-start gap-3 cursor-pointer transition-all select-none ${
                            isDone
                              ? 'bg-[var(--green-soft)]  translate-x-[1px] translate-y-[1px]'
                              : 'bg-[var(--surface)] hover:bg-[var(--surface-soft)] '
                          }`}
                        >
                          <div className="mt-0.5 shrink-0">
                            {isDone ? (
                              <CheckSquare
                                className="w-5 h-5 text-[var(--success)]"
                                strokeWidth={2.5}
                              />
                            ) : (
                              <Square
                                className="w-5 h-5 text-[var(--ink)]"
                                strokeWidth={2.2}
                              />
                            )}
                          </div>
                          <div>
                            <h4
                              className={`font-heading text-xl leading-tight mb-1 ${
                                isDone
                                  ? 'line-through text-[var(--muted)]'
                                  : 'text-[var(--ink)]'
                              }`}
                            >
                              {item.title}
                            </h4>
                            <p
                              className={`text-xs sm:text-sm leading-snug ${
                                isDone ? 'text-[var(--subtle)]' : 'text-[var(--secondary)]'
                              }`}
                            >
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Next-Sprint Habit Checklist & Rollout Cadence Playbook */}
        <section
          id="sprint-plan"
          hidden={page !== 3}
          className="guide-page bg-[var(--green)] border border-[var(--outline)] rounded-[24px] p-6 sm:p-9 "
        >
          {/* Playbook Header + Live Progress Tracker */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold uppercase tracking-wider bg-[var(--surface)] border border-[var(--outline)] px-3 py-1 rounded-lg mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[var(--success)]" />
                <span>2-Week Sprint Execution Playbook</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-5xl text-[var(--ink)] leading-none">
                Practice These Habits in Your Next Sprint
              </h2>
              <p className="text-sm sm:text-base text-[var(--foreground)] mt-2 max-w-2xl">
                Turn mindset pillars into concrete, repeatable rituals without extra process overhead. Check off habits as your team adopts them—saved automatically in your browser.
              </p>
            </div>

            {/* Live Progress Counter & Reset */}
            <div className="flex items-center gap-3 self-start lg:self-auto shrink-0">
              <div className="bg-[var(--surface)] border border-[var(--outline)] rounded-xl px-4 py-2.5 ">
                <div className="font-mono-code text-[11px] font-bold text-[var(--muted)] uppercase">
                  Sprint Adoption
                </div>
                <div className="font-heading text-2xl sm:text-3xl text-[var(--ink)] leading-tight">
                  {completedCount} / {habits.length} Habits ({progressPercent}%)
                </div>
              </div>

              {completedCount > 0 && (
                <button
                  onClick={resetHabits}
                  title="Reset all sprint habits"
                  className="sketch-pill bg-[var(--surface)] hover:bg-[var(--peach)] px-3.5 py-3 text-xs font-bold text-[var(--ink)] flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Hand-Drawn Progress Bar */}
          <div className="w-full h-6 bg-[var(--surface)] border border-[var(--outline)] rounded-xl p-1 mb-8 overflow-hidden">
            <div
              className="h-full bg-[var(--green-accent)] border-r border-[var(--outline)] rounded-lg transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* 3 Categorized Habit Groups */}
          <div className="space-y-7 mb-10">
            {HABIT_GROUPS.map((group) => {
              const groupHabits = habits.filter((h) => h.group === group.id);
              const groupCompleted = groupHabits.filter((h) => h.completed).length;

              return (
                <div
                  key={group.id}
                  className="bg-[var(--surface)]/95 border border-[var(--outline)] rounded-2xl p-5 sm:p-6 "
                >
                  {/* Group Subheader */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-dashed border-[var(--border)]">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`font-mono-code text-xs font-bold px-2.5 py-0.5 border border-[var(--outline)] rounded-md ${group.badgeBg}`}
                        >
                          GROUP {group.number}
                        </span>
                        <h3 className="font-heading text-2xl sm:text-3xl text-[var(--ink)] leading-none">
                          {group.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
                        {group.subtitle}
                      </p>
                    </div>

                    <div className="font-mono-code text-xs font-bold bg-[var(--surface-soft)] border border-[var(--outline)] px-3 py-1 rounded-lg self-start sm:self-auto">
                      {groupCompleted} / {groupHabits.length} Done
                    </div>
                  </div>

                  {/* Group Checklist Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {groupHabits.map((habit) => (
                      <div
                        key={habit.id}
                        onClick={() => toggleHabit(habit.id)}
                        role="checkbox"
                        aria-checked={habit.completed}
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleHabit(habit.id);
                          }
                        }}
                        className={`border border-[var(--outline)] rounded-xl p-4 flex items-start gap-3 cursor-pointer transition-all select-none ${
                          habit.completed
                            ? 'bg-[var(--green-soft)]  translate-x-[2px] translate-y-[2px]'
                            : `${group.accentBg} hover:bg-[var(--surface)]  hover:-translate-x-0.5 hover:-translate-y-0.5`
                        }`}
                      >
                        <div className="mt-0.5 text-[var(--ink)] shrink-0">
                          {habit.completed ? (
                            <CheckSquare
                              className="w-5 h-5 text-[var(--success)]"
                              strokeWidth={2.5}
                            />
                          ) : (
                            <Square
                              className="w-5 h-5 text-[var(--ink)]"
                              strokeWidth={2.2}
                            />
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                            <h4
                              className={`font-heading text-xl sm:text-2xl leading-tight ${
                                habit.completed
                                  ? 'line-through text-[var(--muted)]'
                                  : 'text-[var(--ink)]'
                              }`}
                            >
                              {habit.title}
                            </h4>
                            <span
                              className={`font-mono-code text-[11px] font-bold px-2 py-0.5 border border-[var(--outline)] rounded-md ${group.badgeBg}`}
                            >
                              {habit.tag}
                            </span>
                          </div>
                          <p
                            className={`text-xs sm:text-sm leading-relaxed ${
                              habit.completed ? 'text-[var(--subtle)]' : 'text-[var(--secondary)]'
                            }`}
                          >
                            {habit.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4-Step Interactive Sprint Rollout Cadence Timeline */}
          <div className="bg-[var(--surface)] border border-[var(--outline)] rounded-2xl p-5 sm:p-7 ">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--ink)] bg-[var(--yellow)] border border-[var(--outline)] px-2.5 py-0.5 rounded-md mb-1.5">
                  <CalendarClock className="w-3.5 h-3.5" />
                  <span>Sprint Rollout Cadence</span>
                </div>
                <h3 className="font-heading text-3xl text-[var(--ink)] leading-none">
                  When to Apply Each Ritual Across a 2-Week Sprint
                </h3>
              </div>
              <span className="font-mono-code text-xs text-[var(--muted)]">
                Click any phase to highlight
              </span>
            </div>

            {/* Horizontal 4-Card Timeline Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SPRINT_CADENCE.map((item, idx) => {
                const isSelected = activeCadenceId === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveCadenceId(item.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveCadenceId(item.id);
                      }
                    }}
                    className={`border border-[var(--outline)] rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all ${
                      isSelected
                        ? `${item.bg}  -translate-y-0.5`
                        : 'bg-[var(--surface-soft)] hover:bg-[var(--surface)] '
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono-code text-[11px] font-bold px-2 py-0.5 bg-[var(--surface)] border border-[var(--outline)] rounded-md">
                          {item.step}
                        </span>
                        {idx < SPRINT_CADENCE.length - 1 && (
                          <ArrowRight className="w-4 h-4 text-[var(--muted)] hidden lg:block" />
                        )}
                      </div>

                      <h4 className="font-heading text-2xl text-[var(--ink)] mb-2">
                        {item.moment}
                      </h4>

                      <p className="text-xs sm:text-[13.5px] text-[var(--foreground)] leading-snug mb-4 flex items-start gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[var(--success)] shrink-0 mt-0.5" />
                        <span>{item.check}</span>
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-dashed border-[var(--border)] flex items-center gap-1.5 font-mono-code text-[11px] font-bold text-[var(--secondary)]">
                      <Clock className="w-3.5 h-3.5 text-[var(--ink)] shrink-0" />
                      <span>{item.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <div className="guide-page" hidden={page !== 4}><ClientHandlingGuide /></div>
        <div className="guide-page" hidden={page !== 5}><EngineeringStandardsGuide /></div>
        <div className="guide-page" hidden={page !== 6}><EngineeringPracticeGuide /></div>
        <div className="guide-page" hidden={page !== 7}><CodePracticesGuide /></div>

        <div className="guide-page" hidden={page !== 8}><AISkillsGuide /></div>

        {/* Footer */}
        <footer className="guide-content-footer mt-10 pt-4 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[var(--muted)]">
          <p className="text-sm text-[var(--muted)]">
            Great engineering is disciplined habits compounded daily.
          </p>
          <p className="font-mono-code text-xs">
            SWE FIELD GUIDE / PRACTICAL ENGINEERING
          </p>
        </footer>
      </main>
      <nav className="guide-pagination" aria-label="Page navigation">
        <button type="button" className="sketch-pill nav-link" onClick={() => goToPage(page - 1)} aria-label="Previous page" disabled={page === 0}>
          <ArrowLeft className="size-4" aria-hidden="true" /><span>Previous</span>
        </button>
        <div className="guide-page-picker">
          <label htmlFor="guide-page-select" className="sr-only">Go to page</label>
          <select id="guide-page-select" value={page} onChange={event => goToPage(Number(event.target.value))}>
            {GUIDE_PAGES.map((item, index) => <option key={item.id} value={index}>{item.chapter}. {item.title}</option>)}
          </select>
          <span className="font-mono-code text-xs text-[var(--muted)]" aria-live="polite" aria-atomic="true">Page {page + 1} of {GUIDE_PAGES.length}</span>
        </div>
        <button type="button" className="sketch-pill nav-link" onClick={() => goToPage(page + 1)} aria-label="Next page" disabled={page === GUIDE_PAGES.length - 1}>
          <span>Next</span><ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
}