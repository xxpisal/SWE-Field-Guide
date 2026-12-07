import SectionHeading from './SectionHeading';
import { CASE_STEPS, TROUBLESHOOTING_STEPS, TEMPLATES } from './data/practice';
import { useState } from 'react';
import { ChevronDown, Copy, Check } from 'lucide-react';

function TemplateCard({ template }: { template: typeof TEMPLATES[number] }) {
  const [copyStatus, setCopyStatus] = useState('');

  async function copyTemplate() {
    try {
      await navigator.clipboard.writeText(template.text);
      setCopyStatus('Copied.');
    } catch {
      setCopyStatus('Copy is unavailable here. Select the text below and copy it manually.');
    }
  }

  return (
    <details className="client-scenario rounded-2xl border border-[var(--outline)] bg-[var(--surface)]">
      <summary className="flex min-h-11 cursor-pointer list-none items-start gap-3 rounded-xl p-4 sm:p-6">
        <span className="flex-1 min-w-0"><span className="block font-heading text-2xl">{template.title}</span><span className="block mt-2 text-sm text-[var(--secondary)] leading-relaxed">{template.purpose}</span></span>
        <ChevronDown className="scenario-chevron size-5 shrink-0 mt-1" aria-hidden="true" />
      </summary>
      <div className="px-4 pb-4 sm:px-6 sm:pb-6">
        <button type="button" onClick={copyTemplate} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--outline)] bg-[var(--yellow)] hover:bg-[var(--yellow-strong)] px-4 py-2 text-sm font-bold cursor-pointer" aria-label={`Copy ${template.title.toLowerCase()} template`}>
          {copyStatus === 'Copied.' ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          Copy template
        </button>
        <p role="status" className="min-h-6 my-2 text-sm text-[var(--secondary)]">{copyStatus}</p>
        <label htmlFor={`template-${template.id}`} className="block text-sm font-bold mb-2">{template.title} template text</label>
        <textarea id={`template-${template.id}`} readOnly value={template.text} rows={16} className="template-text w-full min-w-0 resize-y rounded-xl border border-[var(--outline)] bg-[var(--surface-soft)] p-4 font-mono-code text-base leading-relaxed text-[var(--foreground)]" spellCheck={false} />
      </div>
    </details>
  );
}

export default function EngineeringPracticeGuide() {
  return (
    <section id="engineering-practice" aria-labelledby="engineering-practice-title" className="mt-14 scroll-mt-44">
      <SectionHeading
        id="engineering-practice-title"
        eyebrow="Put the guide into practice"
        title="One problem, from report to resolution"
        description="Follow a worked example, use a repeatable troubleshooting workflow, and take the templates into your next ticket or release."
      />

      <nav aria-label="Practice guide sections" className="flex flex-wrap gap-3 mb-6">
        <a className="sketch-pill nav-link bg-[var(--surface)]" href="#worked-case">Case study</a>
        <a className="sketch-pill nav-link bg-[var(--surface)]" href="#troubleshooting">Troubleshooting</a>
        <a className="sketch-pill nav-link bg-[var(--surface)]" href="#work-templates">Templates</a>
      </nav>

      <div id="worked-case" className="scroll-mt-44">
        <h3 className="font-heading text-3xl mb-2">Case study: the invoice export fails</h3>
        <p className="text-sm leading-relaxed text-[var(--secondary)] mb-6">Illustrative scenario, not a real incident. A client’s CSV export rejects accented names just before a billing run. Adapt the investigation and release decisions to your own system.</p>
        <ol className="grid grid-cols-1 lg:grid-cols-2 gap-4 list-none">
          {CASE_STEPS.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-[var(--outline)] bg-[var(--surface)] p-4 sm:p-6">
              <p className="font-mono-code text-xs text-[var(--muted)] mb-2">STEP {String(index + 1).padStart(2, '0')}</p>
              <h4 className="font-heading text-2xl mb-4">{step.title}</h4>
              <p className="text-sm leading-relaxed text-[var(--secondary)]">{step.action}</p>
              <p className="text-sm leading-relaxed text-[var(--secondary)] mt-4"><strong className="text-[var(--ink)]">Evidence: </strong>{step.evidence}</p>
              <blockquote className="mt-4 rounded-xl border border-[var(--outline)] bg-[var(--sky)] p-4 text-sm leading-relaxed"><span className="block font-bold mb-2">Client update</span>{step.update}</blockquote>
            </li>
          ))}
        </ol>
      </div>

      <div id="troubleshooting" className="mt-10 scroll-mt-44 rounded-2xl border border-[var(--outline)] bg-[var(--surface)] p-4 sm:p-6">
        <h3 className="font-heading text-3xl mb-2">Troubleshoot with evidence</h3>
        <p className="text-sm text-[var(--secondary)] mb-6">Keep a short investigation log: observation → hypothesis → experiment → result → next step.</p>
        <ol className="flex flex-col gap-6 list-none">
          {TROUBLESHOOTING_STEPS.map(([title, description], index) => (
            <li key={title} className="flex items-start gap-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[var(--outline)] bg-[var(--yellow)] font-mono-code text-sm" aria-hidden="true">{index + 1}</span>
              <div><h4 className="font-bold text-sm mb-2">{title}</h4><p className="text-sm leading-relaxed text-[var(--secondary)]">{description}</p></div>
            </li>
          ))}
        </ol>
      </div>

      <div id="work-templates" className="mt-10 scroll-mt-44">
        <h3 className="font-heading text-3xl mb-2">Templates you can use today</h3>
        <p className="text-sm text-[var(--secondary)] mb-6">Copy a template into your team’s tool and fill in the facts. These are starting points; follow your team’s agreed process.</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-4">
          {TEMPLATES.map((template) => <TemplateCard key={template.id} template={template} />)}
        </div>
      </div>
    </section>
  );
}
