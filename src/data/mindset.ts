import { Target, Code2, Hourglass, Bug, ShieldCheck, Gauge, Server, Users, Rocket } from 'lucide-react';

export const MINDSET_PILLARS = [
  {
    id: 'product',
    number: '01',
    category: 'team',
    categoryLabel: 'Product & Team',
    title: 'Solve User Problems, Not Puzzles',
    subtitle: 'Product & User-First Mindset',
    accentColor: 'bg-[var(--peach)]', // Pastel Peach
    badgeColor: 'bg-[var(--peach-strong)]',
    icon: Target,
    bullets: [
      'Ask "Why?" first—validate user pain before writing any code.',
      'Measure outcomes: track user workflow completion over lines shipped.',
      'Remove complexity that does not support the user need or an established constraint.',
      'Account for maintenance costs when evaluating the value of a solution.'
    ],
    guildNote: 'Evaluate a solution by its user value, reliability, and long-term maintenance cost.',
    speakerNotes:
      'Engineers naturally love hard technical puzzles, which often leads to over-engineered abstractions nobody asked for. Grounding every ticket in user impact ensures our engineering velocity actually moves product metrics.'
  },
  {
    id: 'craftsmanship',
    number: '02',
    category: 'craft',
    categoryLabel: 'Code & Execution',
    title: 'Write Code Humans Can Read',
    subtitle: 'Craftsmanship & Code Quality',
    accentColor: 'bg-[var(--sky)]', // Pastel Sky Blue
    badgeColor: 'bg-[var(--sky-strong)]',
    icon: Code2,
    bullets: [
      'Optimize clarity and naming for future readers, not clever one-liners.',
      'Keep pull requests focused enough to review; split by responsibility, not an arbitrary line limit.',
      'Write behavior-driven tests verifying contracts over brittle mocks.',
      'Apply the Boy Scout Rule: leave every touched file cleaner than found.'
    ],
    guildNote: 'You write code once, but your teammates will read it fifty times.',
    speakerNotes:
      'Code is read far more often than it is written. Small PRs reduce cognitive load during reviews, catch bugs earlier, and keep deployment risk low without slowing down delivery.'
  },
  {
    id: 'execution',
    number: '03',
    category: 'craft',
    categoryLabel: 'Code & Execution',
    title: 'Protect Focus, Ship Iteratively',
    subtitle: 'Execution & Deep Work Mindset',
    accentColor: 'bg-[var(--lavender)]', // Pastel Lavender
    badgeColor: 'bg-[var(--lavender-strong)]',
    icon: Hourglass,
    bullets: [
      'Agree on focused work periods while preserving coverage for urgent support.',
      'Timebox investigation and ask for help when evidence or progress stalls.',
      'Deliver small, verifiable slices at a cadence suited to the product and its risks.',
      'Break ambiguous work into milestones with observable outcomes.'
    ],
    guildNote: 'Balance focused work with timely collaboration and operational responsibilities.',
    speakerNotes:
      'Context switching destroys engineering throughput. By pairing protected deep-work windows with a shared expectation for when to ask for help, engineers maintain momentum without spinning their wheels in isolation.'
  },
  {
    id: 'debugging',
    number: '04',
    category: 'craft',
    categoryLabel: 'Code & Execution',
    title: 'Fix Root Causes, Not Symptoms',
    subtitle: 'Debugging & Root-Cause Mindset',
    accentColor: 'bg-[var(--yellow)]', // Pastel Yellow
    badgeColor: 'bg-[var(--yellow-strong)]',
    icon: Bug,
    bullets: [
      'Reproduce reliably: isolate deterministic failure conditions before editing.',
      'Form clear hypotheses and bisect the system to narrow the blast radius.',
      'Prove the exact failure mechanism before writing a single line of fix.',
      'Lock every fix with a failing regression test first.'
    ],
    guildNote: 'Never patch blind—guesswork hides bugs until 2:00 AM production outages.',
    speakerNotes:
      'Randomly tweaking config or adding defensive null-checks without understanding why state became invalid only masks systemic flaws. Scientific debugging turns mysterious outages into permanent system improvements.'
  },
  {
    id: 'security',
    number: '05',
    category: 'systems',
    categoryLabel: 'Systems & Ops',
    title: 'Assume Every Input Is Hostile',
    subtitle: 'Security & Defensive Mindset',
    accentColor: 'bg-[var(--green)]', // Pastel Mint
    badgeColor: 'bg-[var(--green-strong)]',
    icon: ShieldCheck,
    bullets: [
      'Enforce Zero Trust: authenticate and authorize internal service calls.',
      'Validate strict schemas, types, and payload bounds at all entry points.',
      'Handle network timeouts, idempotency keys, and partial failures explicitly.',
      'Fail closed safely—deny access whenever validation or auth errors occur.'
    ],
    guildNote: 'Every external payload, webhook, and dependency will eventually misbehave.',
    speakerNotes:
      'Security and resilience cannot be bolted on right before release. Designing with defensive boundaries ensures malformed payloads or downstream brownouts degrade gracefully instead of cascading.'
  },
  {
    id: 'scaling',
    number: '06',
    category: 'systems',
    categoryLabel: 'Systems & Ops',
    title: 'Design Today for 10x Scale',
    subtitle: 'Scaling & Performance Mindset',
    accentColor: 'bg-[var(--sky)]', // Pastel Sky Blue
    badgeColor: 'bg-[var(--sky-strong)]',
    icon: Gauge,
    bullets: [
      'Keep compute nodes stateless so services scale horizontally on demand.',
      'Offload heavy or slow workflows to asynchronous background queues.',
      'Eliminate N+1 database queries and index hot read paths early.',
      'Profile real latency bottlenecks (P95/P99) before optimizing.'
    ],
    guildNote: 'Don’t over-engineer for 10,000x, but never paint yourself into a 1x corner.',
    speakerNotes:
      'You rarely need planet-scale infrastructure on day one, but keeping state out of application memory and decoupling slow I/O lets your architecture survive sudden 10x traffic spikes cleanly.'
  },
  {
    id: 'ownership',
    number: '07',
    category: 'systems',
    categoryLabel: 'Systems & Ops',
    title: 'Own Production End to End',
    subtitle: 'Operational & Ownership Mindset',
    accentColor: 'bg-[var(--green)]', // Pastel Mint
    badgeColor: 'bg-[var(--green-strong)]',
    icon: Server,
    bullets: [
      'Embrace "You build it, you run it"—merging to main is the starting line.',
      'Instrument structured logs, metrics, and distributed trace IDs.',
      'Alert strictly on user-facing symptoms to eliminate pager fatigue.',
      'Run blameless post-mortems that harden systems rather than blame humans.'
    ],
    guildNote: 'If you cannot observe how your feature behaves in prod, it isn’t done.',
    speakerNotes:
      'High-performing engineering teams close the feedback loop between writing code and operating it. When builders feel production pain directly, observability and reliability naturally become first-class priorities.'
  },
  {
    id: 'collaboration',
    number: '08',
    category: 'team',
    categoryLabel: 'Product & Team',
    title: "Multiply Your Team's Velocity",
    subtitle: 'Collaboration & Multiplier Mindset',
    accentColor: 'bg-[var(--lavender)]', // Pastel Lavender
    badgeColor: 'bg-[var(--lavender-strong)]',
    icon: Users,
    bullets: [
      'Give empathetic code reviews: critique tradeoffs, never the author.',
      'Commit to a fast review SLA (< 4 hours) to keep teammates unblocked.',
      'Document key architectural decisions in lightweight Git ADRs.',
      'Default to public channels so the entire team shares context.'
    ],
    guildNote: 'Senior impact is measured by how fast you make everyone around you.',
    speakerNotes:
      'Individual heroics hit a ceiling quickly. Engineers who write clear ADRs, give constructive reviews, and unblock peers create compounding velocity across the entire organization.'
  },
  {
    id: 'summary',
    number: '09',
    category: 'all',
    categoryLabel: 'Summary & Plan',
    title: 'Compound Habits Every Sprint',
    subtitle: 'Summary & Action Plan',
    accentColor: 'bg-[var(--peach)]', // Pastel Peach
    badgeColor: 'bg-[var(--peach-strong)]',
    icon: Rocket,
    bullets: [
      'Pick 2–3 high-leverage habits per sprint rather than changing everything at once.',
      'Anchor standards into automation (linters, CI checks, PR templates).',
      'Review sprint friction openly during retrospectives and adapt workflows.',
      'Great engineering is disciplined fundamentals compounded daily.'
    ],
    guildNote: 'Systems beat willpower—automate your standards into your daily workflow.',
    speakerNotes:
      'Mindset shifts only stick when translated into concrete, repeatable team rituals. Use the sprint habit tracker below to commit to three high-impact practices starting this week.'
  }
];

export const INITIAL_HABITS = [
  // Group 1: Daily Execution & Focus Habits
  {
    id: 'habit-deep-work',
    group: 'daily',
    title: 'Schedule Focused Work',
    description:
      'Agree on a focus period that fits the team schedule and support responsibilities. Reserve it for work that benefits from sustained attention.',
    tag: 'Execution',
    completed: false
  },
  {
    id: 'habit-30min-rule',
    group: 'daily',
    title: 'Ask for Help with Evidence',
    description:
      'Agree on an investigation timebox. When progress stalls, share what you tried, what you observed, and the question you need help answering.',
    tag: 'Deep Work',
    completed: false
  },
  {
    id: 'habit-boy-scout',
    group: 'daily',
    title: 'Leave Every File Cleaner (Boy Scout Rule)',
    description:
      'Whenever touching a module, fix one small papercut—rename an unclear variable or extract a nested conditional—in a clean commit.',
    tag: 'Craftsmanship',
    completed: false
  },
  {
    id: 'habit-atomic-prs',
    group: 'daily',
    title: 'Ship Atomic PRs (< 300 Lines)',
    description:
      'Break large features behind feature flags or vertical slices so every pull request can be reviewed thoroughly in under 15 minutes.',
    tag: 'Velocity',
    completed: false
  },

  // Group 2: Code Quality, Security & Testing Habits
  {
    id: 'habit-failure-test',
    group: 'quality',
    title: 'Write the Failure-Path Test First',
    description:
      'Before merging any endpoint or DB query, add an automated test covering invalid input, unauthorized access, or empty/null states.',
    tag: 'Testing',
    completed: false
  },
  {
    id: 'habit-boundary-validation',
    group: 'quality',
    title: 'Validate at Every System Boundary',
    description:
      'Treat all external payloads, query params, and webhooks as untrusted; enforce strict schema validation (Zod/Pydantic) at the API edge.',
    tag: 'Security',
    completed: false
  },
  {
    id: 'habit-explain-analyze',
    group: 'quality',
    title: 'Check Query Plans Before Merging Schema Changes',
    description:
      'Run EXPLAIN (ANALYZE, BUFFERS) on modified queries against realistic data volumes to catch sequential scans or missing indexes early.',
    tag: 'Performance',
    completed: false
  },

  // Group 3: Operational & Team Multiplier Habits
  {
    id: 'habit-observability',
    group: 'ops',
    title: 'Verify Observability Before Closing a Ticket',
    description:
      'Ensure errors, latency, and key business events emit structured logs and metrics visible in your dashboard with actionable alerts.',
    tag: 'Ownership',
    completed: false
  },
  {
    id: 'habit-review-clarity',
    group: 'ops',
    title: 'Review Code for Clarity, Not Ego',
    description:
      'Frame PR comments as questions or concrete suggestions ("What happens if this array is empty?") and approve promptly once unblocked.',
    tag: 'Collaboration',
    completed: false
  },
  {
    id: 'habit-one-page-adr',
    group: 'ops',
    title: 'Log 1-Page ADRs for Non-Obvious Decisions',
    description:
      'Drop a concise 10-line Architecture Decision Record in docs/adr/ capturing context, decision, and trade-offs for major choices.',
    tag: 'Architecture',
    completed: false
  },
  {
    id: 'habit-blameless-review',
    group: 'ops',
    title: 'Run Blameless 15-Minute Incident Reviews',
    description:
      'After any staging or prod hiccup, document timeline, root cause, and one preventive guardrail within 24 hours—focusing on systems.',
    tag: 'Reliability',
    completed: false
  }
];

export const HABIT_GROUPS = [
  {
    id: 'daily',
    number: '01',
    title: 'Daily Execution & Focus Habits',
    subtitle: 'Protect deep concentration and keep pull requests small and fast',
    accentBg: 'bg-[var(--yellow)]', // Pastel Yellow
    badgeBg: 'bg-[var(--yellow-strong)]'
  },
  {
    id: 'quality',
    number: '02',
    title: 'Code Quality, Security & Testing Habits',
    subtitle: 'Catch regressions, hostile payloads, and slow queries pre-merge',
    accentBg: 'bg-[var(--sky)]', // Pastel Sky Blue
    badgeBg: 'bg-[var(--sky-strong)]'
  },
  {
    id: 'ops',
    number: '03',
    title: 'Operational & Team Multiplier Habits',
    subtitle: 'Own production telemetry and compound team-wide engineering velocity',
    accentBg: 'bg-[var(--lavender)]', // Pastel Lavender
    badgeBg: 'bg-[var(--lavender-strong)]'
  }
];

export const SPRINT_CADENCE = [
  {
    id: 'cadence-planning',
    step: 'PHASE 01',
    moment: 'Sprint Planning',
    check:
      'Slice tickets so every task takes ≤ 2 days and defines clear acceptance criteria + edge cases.',
    time: '10 mins during planning',
    bg: 'bg-[var(--peach)]' // Pastel Peach
  },
  {
    id: 'cadence-standup',
    step: 'PHASE 02',
    moment: 'Daily Standup',
    check:
      'Flag any blocker older than 30 minutes and pair up right after standup to clear it together.',
    time: '2 mins per person',
    bg: 'bg-[var(--yellow)]' // Pastel Yellow
  },
  {
    id: 'cadence-midsprint',
    step: 'PHASE 03',
    moment: 'Mid-Sprint (Day 5)',
    check:
      'Audit open PRs; split or pair-review anything sitting open > 24 hours to prevent merge bottlenecks.',
    time: '15 mins async',
    bg: 'bg-[var(--sky)]' // Pastel Sky Blue
  },
  {
    id: 'cadence-retro',
    step: 'PHASE 04',
    moment: 'Sprint Retro',
    check:
      'Pick ONE habit from the playbook that slipped and adjust team guardrails for the next sprint.',
    time: '10 mins during retro',
    bg: 'bg-[var(--lavender)]' // Pastel Lavender
  }
];

export const STORAGE_KEY = 'swe_mindset_sprint_habits_v1';
export const DAILY_STORAGE_KEY = 'swe_mindset_daily_routine_v1';

export const DAILY_ROUTINE_PHASES = [
  {
    id: 'daily-morning',
    timeWindow: 'FIRST 15 MINS',
    title: '1. Morning Kickoff',
    accentBg: 'bg-[var(--peach)]', // Pastel Peach
    badgeBg: 'bg-[var(--peach-strong)]',
    items: [
      {
        id: 'day-top-outcome',
        title: 'Pick Your #1 Outcome Before Opening Chat',
        detail:
          'Write down the single most important PR, bug fix, or design task that moves the sprint forward today before checking Slack or Telegram.'
      },
      {
        id: 'day-unblock-first',
        title: 'Unblock Teammates First',
        detail:
          'Spend 10 minutes reviewing open PRs or answering teammate questions from yesterday so nobody starts their morning waiting on you.'
      }
    ]
  },
  {
    id: 'daily-focus',
    timeWindow: '9:00 AM – 11:00 AM',
    title: '2. Deep Work Block',
    accentBg: 'bg-[var(--lavender)]', // Pastel Lavender
    badgeBg: 'bg-[var(--lavender-strong)]',
    items: [
      {
        id: 'day-focus-guard',
        title: 'Protect an Agreed Focus Period',
        detail:
          'Snooze notifications and close unrelated tabs to focus on high-leverage architecture, core features, or root-cause debugging.'
      },
      {
        id: 'day-30m-rule',
        title: 'Timebox Investigation',
        detail:
          'Use an agreed timebox for blockers. Escalate sooner for incidents; share evidence and attempted solutions when asking for help.'
      }
    ]
  },
  {
    id: 'daily-coding',
    timeWindow: 'EVERY COMMIT & PR',
    title: '3. Coding & Review Habits',
    accentBg: 'bg-[var(--sky)]', // Pastel Sky Blue
    badgeBg: 'bg-[var(--sky-strong)]',
    items: [
      {
        id: 'day-atomic-diffs',
        title: 'Keep Changes Focused and Reviewable',
        detail:
          'Split work into coherent changes with clear behavior and verification. Let complexity and risk guide review size.'
      },
      {
        id: 'day-failure-test',
        title: 'Test Failure Paths & Practice Boy Scout Rule',
        detail:
          'Add at least one test for invalid input or null states before pushing, and leave touched files slightly cleaner in a separate commit.'
      }
    ]
  },
  {
    id: 'daily-shutdown',
    timeWindow: 'LAST 10 MINS',
    title: '4. End-of-Day Shutdown',
    accentBg: 'bg-[var(--yellow)]', // Pastel Yellow
    badgeBg: 'bg-[var(--yellow-strong)]',
    items: [
      {
        id: 'day-verify-logs',
        title: 'Verify Observability on Anything Shipped',
        detail:
          'Check logs, metrics, and error rates on any staging or production deploy you merged today before logging off.'
      },
      {
        id: 'day-breadcrumb',
        title: 'Leave a "Breadcrumb" Note for Tomorrow',
        detail:
          'Push your WIP branch or jot down a 2-line note on your exact next step so tomorrow starts with zero warm-up friction.'
      }
    ]
  }
];

