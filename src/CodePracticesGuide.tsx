import SectionHeading from './SectionHeading';
import { CODE_EXAMPLES } from './data/codeExamples.mjs';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  FlaskConical,
  Scale,
  Terminal,
} from 'lucide-react';

type CodeVariant = 'before' | 'after' | 'tests';

type SyntaxToken = {
  type: 'plain' | 'comment' | 'string' | 'keyword' | 'type' | 'number' | 'fn';
  value: string;
};

const TS_KEYWORDS = new Set([
  'as',
  'async',
  'await',
  'catch',
  'const',
  'else',
  'export',
  'from',
  'function',
  'if',
  'import',
  'in',
  'let',
  'new',
  'return',
  'throw',
  'try',
  'type',
  'typeof',
]);

const TS_TYPES = new Set([
  'Array',
  'Error',
  'JSON',
  'Number',
  'Promise',
  'RangeError',
  'TypeError',
  'boolean',
  'null',
  'number',
  'string',
  'unknown',
]);

const TS_LITERALS = new Set(['true', 'false']);

const TOKEN_PATTERN =
  /(\/\/[^\n]*|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

function tokenizeTypeScript(code: string): SyntaxToken[] {
  const tokens: SyntaxToken[] = [];
  let lastIndex = 0;

  for (const match of code.matchAll(TOKEN_PATTERN)) {
    const start = match.index ?? 0;
    const text = match[0];

    if (start > lastIndex) {
      tokens.push({ type: 'plain', value: code.slice(lastIndex, start) });
    }

    let type: SyntaxToken['type'] = 'plain';
    if (text.startsWith('//')) {
      type = 'comment';
    } else if (text.startsWith("'") || text.startsWith('"')) {
      type = 'string';
    } else if (/^\d/.test(text) || TS_LITERALS.has(text)) {
      type = 'number';
    } else if (TS_KEYWORDS.has(text)) {
      type = 'keyword';
    } else if (TS_TYPES.has(text) || /^[A-Z][A-Za-z0-9_]*$/.test(text)) {
      type = 'type';
    } else if (code[start + text.length] === '(') {
      type = 'fn';
    }

    tokens.push({ type, value: text });
    lastIndex = start + text.length;
  }

  if (lastIndex < code.length) {
    tokens.push({ type: 'plain', value: code.slice(lastIndex) });
  }

  return tokens;
}

const CATEGORY_BADGE_CLASSES = [
  'bg-[var(--yellow)] border-[var(--yellow-strong)]',
  'bg-[var(--sky)] border-[var(--sky-strong)]',
  'bg-[var(--lavender)] border-[var(--lavender-strong)]',
  'bg-[var(--peach)] border-[var(--peach-strong)]',
] as const;

const VARIANT_META: Record<
  CodeVariant,
  {
    panelClass: string;
    iconClass: string;
    badgeClass: string;
    Icon: typeof AlertCircle;
  }
> = {
  before: {
    panelClass: 'code-panel--before',
    iconClass: 'text-[var(--before-accent)]',
    badgeClass: 'bg-[var(--surface)] border-[var(--peach-strong)]',
    Icon: AlertCircle,
  },
  after: {
    panelClass: 'code-panel--after',
    iconClass: 'text-[var(--success)]',
    badgeClass: 'bg-[var(--surface)] border-[var(--green-strong)]',
    Icon: CheckCircle2,
  },
  tests: {
    panelClass: 'code-panel--tests',
    iconClass: 'text-[var(--tests-accent)]',
    badgeClass: 'bg-[var(--surface)] border-[var(--sky-strong)]',
    Icon: FlaskConical,
  },
};

function CodeBlock({
  title,
  code,
  variant,
}: {
  title: string;
  code: string;
  variant: CodeVariant;
}) {
  const { panelClass, iconClass, badgeClass, Icon } = VARIANT_META[variant];
  const tokens = tokenizeTypeScript(code);

  return (
    <figure className={`code-panel ${panelClass} min-w-0`}>
      <figcaption className="code-caption items-center">
        <span className="inline-flex items-center gap-2 font-semibold text-[var(--ink)]">
          <Icon className={`size-4 shrink-0 ${iconClass}`} aria-hidden="true" />
          {title}
        </span>
        <span
          className={`rounded-md border px-2 py-0.5 font-mono-code text-[11px] font-medium text-[var(--secondary)] ${badgeClass}`}
        >
          TypeScript
        </span>
      </figcaption>
      <pre tabIndex={0} aria-label={title}>
        <code>
          {tokens.map((token, i) =>
            token.type === 'plain' ? (
              token.value
            ) : (
              <span key={i} className={`syntax-${token.type}`}>
                {token.value}
              </span>
            ),
          )}
        </code>
      </pre>
    </figure>
  );
}

export default function CodePracticesGuide() {
  return (
    <section
      id="code-practices"
      aria-labelledby="code-practices-title"
      className="mt-14 scroll-mt-44"
    >
      <SectionHeading
        id="code-practices-title"
        eyebrow="Implementation notes"
        title="Code that explains its intent"
        description="Four focused examples connect engineering principles to code you can review and test. The improved functions are complete teaching examples, not complete application endpoints."
      />

      <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[var(--sky-strong)] bg-[var(--sky)] p-4 text-sm leading-relaxed text-[var(--foreground)]">
        <Terminal
          className="mt-0.5 size-4 shrink-0 text-[var(--tests-accent)]"
          aria-hidden="true"
        />
        <p>
          Each test block uses Node’s built-in assertion module:{' '}
          <code className="inline-code">
            import assert from 'node:assert/strict'
          </code>
          . Run it with its corresponding function in a TypeScript-capable
          runner; the asynchronous checks need top-level await.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {CODE_EXAMPLES.map((example, index) => {
          const badgeClasses =
            CATEGORY_BADGE_CLASSES[index % CATEGORY_BADGE_CLASSES.length];

          return (
            <article
              key={example.id}
              aria-labelledby={`code-${example.id}`}
              className="min-w-0 rounded-2xl border border-[var(--outline)] bg-[var(--surface)] p-5 sm:p-7"
            >
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1 font-mono-code text-xs font-medium text-[var(--ink)] ${badgeClasses}`}
                >
                  <span className="font-bold">0{index + 1}</span>
                  <span className="text-[var(--subtle)]" aria-hidden="true">
                    /
                  </span>
                  <span>{example.category}</span>
                </span>
              </div>

              <h3
                id={`code-${example.id}`}
                className="font-heading mb-3 text-2xl text-[var(--ink)] sm:text-3xl"
              >
                {example.title}
              </h3>
              <p className="mb-6 max-w-3xl text-sm leading-relaxed text-[var(--secondary)]">
                {example.problem}
              </p>

              <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
                <CodeBlock
                  title="Before · the problem"
                  code={example.before}
                  variant="before"
                />
                <CodeBlock
                  title="After · explicit behavior"
                  code={example.after}
                  variant="after"
                />
              </div>

              <div className="my-6 grid grid-cols-1 gap-4 text-sm leading-relaxed md:grid-cols-2">
                <div className="rounded-xl border border-[var(--green-strong)] bg-[var(--green-soft)] p-4">
                  <h4 className="mb-2 flex items-center gap-2 font-bold text-[var(--ink)]">
                    <CheckCircle2
                      className="size-4 shrink-0 text-[var(--success)]"
                      aria-hidden="true"
                    />
                    Why it helps
                  </h4>
                  <p className="text-[var(--secondary)]">{example.why}</p>
                </div>
                <div className="rounded-xl border border-[var(--yellow-strong)] bg-[var(--yellow)] p-4">
                  <h4 className="mb-2 flex items-center gap-2 font-bold text-[var(--ink)]">
                    <Scale
                      className="size-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    Where judgment is still needed
                  </h4>
                  <p className="text-[var(--secondary)]">{example.limit}</p>
                </div>
              </div>

              <details className="code-tests client-scenario">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-bold text-[var(--ink)]">
                  <span className="inline-flex items-center gap-2">
                    <FlaskConical
                      className="size-4 shrink-0 text-[var(--tests-accent)]"
                      aria-hidden="true"
                    />
                    Show behavior tests
                  </span>
                  <ChevronDown
                    className="scenario-chevron size-4 shrink-0 text-[var(--muted)]"
                    aria-hidden="true"
                  />
                </summary>
                <div className="p-4">
                  <CodeBlock
                    title="Tests · observable results"
                    code={example.tests}
                    variant="tests"
                  />
                </div>
              </details>
            </article>
          );
        })}
      </div>

      <aside className="mt-8 flex items-start gap-3 rounded-2xl border border-[var(--lavender-strong)] bg-[var(--lavender)] p-4 text-sm leading-relaxed text-[var(--foreground)] sm:p-5">
        <BookOpen
          className="mt-0.5 size-4 shrink-0 text-[var(--syntax-keyword)]"
          aria-hidden="true"
        />
        <p>
          Further reading:{' '}
          <a
            className="font-medium text-[var(--ink)] underline underline-offset-4"
            href="https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
          >
            TypeScript narrowing
          </a>{' '}
          and{' '}
          <a
            className="font-medium text-[var(--ink)] underline underline-offset-4"
            href="https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
          >
            OWASP authorization guidance
          </a>
          . Favor clear contracts, explicit failures, and tests of behavior over
          cleverness or arbitrary line-count rules.
        </p>
      </aside>
    </section>
  );
}
