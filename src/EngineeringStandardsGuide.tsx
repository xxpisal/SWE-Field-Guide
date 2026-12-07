import SectionHeading from './SectionHeading';
import { STANDARD_GROUPS, RELEASE_STEPS } from './data/standards';
import { ChevronDown } from 'lucide-react';

export default function EngineeringStandardsGuide() {
  return (
    <section id="engineering-standards" aria-labelledby="engineering-standards-title" className="mt-14 scroll-mt-44">
      <SectionHeading
        id="engineering-standards-title"
        eyebrow="From requirements to reliable releases"
        title="Engineering standards field guide"
        description="Know what to test, where to test it, and what evidence you need before saying “ready.” Select checks based on risk; every change does not need every test."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {[
          ['Verification', 'Did we build it according to the agreed requirements?', 'The invoice total matches the specified rounding rule.'],
          ['Validation', 'Does it solve the actual user problem?', 'Finance can use the invoice to complete its billing workflow.']
        ].map(([title, question, example]) => (
          <div key={title} className="rounded-2xl border border-[var(--outline)] bg-[var(--sky)] p-4 sm:p-6">
            <h3 className="font-heading text-2xl mb-2">{title}</h3>
            <p className="font-bold text-sm mb-2">{question}</p>
            <p className="text-sm text-[var(--secondary)]">{example}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        {STANDARD_GROUPS.map((group, index) => (
          <details key={group.id} className="client-scenario rounded-2xl border border-[var(--outline)] bg-[var(--surface)]" open={index === 0}>
            <summary className="flex min-h-11 cursor-pointer list-none items-start gap-3 rounded-xl p-4 sm:p-6">
              <span className="font-mono-code text-xs text-[var(--muted)] pt-1">{String(index + 1).padStart(2, '0')}</span>
              <span className="flex-1 min-w-0 font-heading text-2xl sm:text-3xl">{group.title}</span>
              <ChevronDown className="scenario-chevron size-5 shrink-0 mt-1" aria-hidden="true" />
            </summary>
            <div className="px-4 pb-4 sm:px-6 sm:pb-6">
              <p className="text-sm leading-relaxed text-[var(--secondary)] mb-6 max-w-4xl">{group.description}</p>
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {group.entries.map(([name, explanation]) => (
                  <div key={name} className="border-t border-[var(--border)] pt-4">
                    <dt className="font-bold text-sm mb-2">{name}</dt>
                    <dd className="text-sm leading-relaxed text-[var(--secondary)]">{explanation}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </details>
        ))}
      </div>

      <div className="rounded-2xl border border-[var(--outline)] bg-[var(--green)] p-4 sm:p-6 mt-6">
        <h3 className="font-heading text-2xl sm:text-3xl mb-2">A practical path from ticket to production</h3>
        <p className="text-sm text-[var(--secondary)] mb-6">Adapt this sequence to your team. Record skipped checks, why they were skipped, and who owns the remaining risk.</p>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 list-none">
          {RELEASE_STEPS.map(([title, description], index) => (
            <li key={title}><h4 className="font-bold text-sm mb-2">{index + 1}. {title}</h4><p className="text-sm leading-relaxed text-[var(--secondary)]">{description}</p></li>
          ))}
        </ol>
      </div>

      <aside className="mt-6 text-sm text-[var(--muted)] leading-relaxed" aria-label="Further reading">
        <p>Terminology and further reading: <a className="underline underline-offset-4" href="https://astqb.org/2-2-test-levels-and-test-types/">ISTQB test levels and types</a>, <a className="underline underline-offset-4" href="https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html">OWASP input validation</a>, and <a className="underline underline-offset-4" href="https://sre.google/workbook/canarying-releases/">Google SRE canary releases</a>. This guide combines established terminology with practical team conventions; it is not a certification or compliance claim.</p>
      </aside>
    </section>
  );
}
