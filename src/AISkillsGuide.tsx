import SectionHeading from './SectionHeading';
import { ArrowUpRight } from 'lucide-react';

const AI_RESOURCES = [
  {
    name: 'safe-anything',
    category: 'Security review',
    description: 'Reviews code and AI-agent workflows for security issues, with integrations for agent tools and CI.',
    use: 'When reviewing security-sensitive changes or investigating weaknesses before release.',
    url: 'https://github.com/erkamyaman/safe-anything',
    source: 'erkamyaman / GitHub'
  },
  {
    name: 'shrink-anything',
    category: 'Codebase cleanup',
    description: 'Finds opportunities to remove unused code, files, dependencies, and assets, keeping changes that pass the project’s tests.',
    use: 'When reducing maintenance overhead or cleaning up a growing repository.',
    url: 'https://github.com/EL4CTEO/shrink-anything',
    source: 'EL4CTEO / GitHub'
  },
  {
    name: 'unslop-anything',
    category: 'UI & UX refinement',
    description: 'An agent skill for identifying and improving generic, AI-looking interfaces across websites, web apps, and mobile apps.',
    use: 'When a generated interface needs more intentional visual design and interaction decisions.',
    url: 'https://github.com/erkamyaman/unslop-anything',
    source: 'erkamyaman / GitHub'
  },
  {
    name: 'fast-anything',
    category: 'Performance',
    description: 'Profiles applications, targets slow functions for porting, and checks that the optimized implementation preserves behavior.',
    use: 'When measurements show a bottleneck and you want to improve the hot path rather than rewrite the application.',
    url: 'https://github.com/EL4CTEO/fast-anything',
    source: 'EL4CTEO / GitHub'
  },
  {
    name: 'craft-anything',
    category: 'Software understanding',
    description: 'Helps you understand how existing software works and use that understanding to build your own implementation.',
    use: 'When exploring an unfamiliar product or system before planning an implementation.',
    url: 'https://github.com/storytold/craft-anything',
    source: 'storytold / GitHub'
  },
  {
    name: 'Impeccable',
    category: 'Design guidance',
    description: 'Provides design vocabulary and workflows for AI agents, from early interface decisions through refinement and review.',
    use: 'When building or polishing an interface and defining a consistent design direction.',
    url: 'https://impeccable.style/',
    source: 'Official website'
  },
  {
    name: 'pstack for Grok Bot',
    category: 'Agent workflows',
    description: 'A plugin focused on rigorous agent workflows, deeper preparation, and parallel work toward higher-quality code.',
    use: 'When exploring structured workflows for Grok Bot. See the listing for its setup and supported environment.',
    url: 'https://x.ai/bot/plugin/9717366',
    source: 'x.ai / Plugin listing'
  }
];

export default function AISkillsGuide() {
  return (
    <section id="ai-skills" aria-labelledby="ai-skills-title">
      <SectionHeading
        id="ai-skills-title"
        eyebrow="Tools for AI-assisted engineering"
        title="AI skills & plugins"
        description="Seven resources for security, cleanup, performance, design, and agent workflows. Choose the resource that fits the problem you are solving."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {AI_RESOURCES.map((resource, index) => (
          <article key={resource.url} className="sketch-box bg-[var(--surface)] p-6 flex flex-col gap-4 min-w-0">
            <div className="flex items-center justify-between gap-3 text-xs font-mono-code text-[var(--muted)]">
              <span>{resource.category}</span><span>{String(index + 1).padStart(2, '0')}</span>
            </div>
            <h3 className="font-heading text-2xl text-[var(--ink)] break-words">{resource.name}</h3>
            <p className="text-sm leading-relaxed text-[var(--secondary)]">{resource.description}</p>
            <p className="text-sm leading-relaxed text-[var(--secondary)]"><strong className="text-[var(--ink)]">Use it: </strong>{resource.use}</p>
            <a href={resource.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${resource.name} source (new tab)`} className="mt-auto flex min-h-11 items-center justify-between gap-3 border-t border-[var(--border)] pt-3 text-sm font-semibold text-[var(--ink)] hover:underline underline-offset-4">
              <span>{resource.source}</span><ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm leading-relaxed text-[var(--muted)]">Each link opens the project’s own documentation or listing in a new tab. Descriptions summarize those sources; use their current instructions for compatibility and setup.</p>
    </section>
  );
}
