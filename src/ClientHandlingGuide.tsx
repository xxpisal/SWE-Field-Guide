import SectionHeading from './SectionHeading';
import { CLIENT_SCENARIOS } from './data/clients';
import { ChevronDown } from 'lucide-react';

export default function ClientHandlingGuide() {
  return (
    <section id="client-handling" aria-labelledby="client-handling-title" className="mt-14 scroll-mt-44">
      <SectionHeading
        id="client-handling-title"
        eyebrow="The client side of engineering"
        title="Handle the problem. Take care of the person."
        description="Your client needs a working outcome and a clear next step. Listen before diagnosing, make tradeoffs visible, and keep commitments you can support with evidence."
      />

      <div className="rounded-2xl border border-[var(--outline)] bg-[var(--yellow)] p-4 sm:p-6 mb-6">
        <h3 className="font-heading text-2xl mb-2">A reliable conversation flow</h3>
        <p className="text-sm leading-relaxed text-[var(--foreground)]">Listen → clarify impact → investigate → agree on options → update → confirm the outcome.</p>
        <p className="mt-2 text-sm text-[var(--secondary)]">An update time is a promise to communicate, not a promise that the fix will be ready.</p>
      </div>

      <p className="text-sm text-[var(--muted)] mb-4">Open a scenario for actions and example wording. Adapt the examples to verified facts and commitments your team can make.</p>
      <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-4">
        {CLIENT_SCENARIOS.map((scenario, index) => (
          <details key={scenario.id} className="client-scenario rounded-2xl border border-[var(--outline)] bg-[var(--surface)]">
            <summary className="flex min-h-11 cursor-pointer list-none items-start gap-3 p-4 sm:p-6 rounded-xl">
              <span className="font-mono-code text-xs text-[var(--muted)] pt-1 shrink-0">{String(index + 1).padStart(2, '0')}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-2xl leading-tight text-[var(--ink)]">{scenario.title}</span>
                <span className="block mt-2 text-sm leading-relaxed text-[var(--muted)]">{scenario.situation}</span>
              </span>
              <ChevronDown className="scenario-chevron size-5 shrink-0 mt-1" aria-hidden="true" />
            </summary>
            <div className="px-4 pb-4 sm:px-6 sm:pb-6 flex flex-col gap-4 text-sm leading-relaxed">
              <div><h4 className="font-bold mb-1">What to do</h4><p className="text-[var(--secondary)]">{scenario.actions}</p></div>
              <div className="rounded-xl border border-[var(--outline)] bg-[var(--sky)] p-4">
                <h4 className="font-bold mb-2">What you could say</h4>
                <blockquote className="text-[var(--foreground)]">{scenario.say}</blockquote>
              </div>
              <div><h4 className="font-bold mb-1">Close with a next step</h4><p className="text-[var(--secondary)]">{scenario.next}</p></div>
              <p className="border-t border-dashed border-[var(--border)] pt-4 text-[var(--muted)]"><span className="font-bold text-[var(--ink)]">Avoid: </span>{scenario.avoid}</p>
            </div>
          </details>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-[var(--outline)] bg-[var(--surface)] p-4 sm:p-6">
        <h3 className="font-heading text-2xl mb-2">Use this structure for your next client update</h3>
        <p className="text-sm text-[var(--secondary)] mb-4">Keep it short enough to act on. Include a date and time zone for the next update.</p>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          {[
            ['Impact', 'What is blocked, and who is affected?'],
            ['Confirmed facts', 'What do we know? What is still being investigated?'],
            ['Action & owner', 'What happens next, and who is responsible?'],
            ['Workaround', 'Is there a verified way to continue working?'],
            ['Decision needed', 'Does the client need to choose scope, timing, or an alternative?'],
            ['Next update', 'When will they hear from you again, even if nothing has changed?']
          ].map(([label, description]) => (
            <div key={label}><dt className="font-bold mb-1">{label}</dt><dd className="text-[var(--secondary)]">{description}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
