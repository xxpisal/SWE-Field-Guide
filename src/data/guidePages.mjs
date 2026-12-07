export const GUIDE_PAGES = [
  { id: 'overview', title: 'Overview' },
  { id: 'pillars', title: '9 Mindset Models' },
  { id: 'daily-routine', title: 'Daily Routine' },
  { id: 'sprint-plan', title: 'Sprint Checklist' },
  { id: 'client-handling', title: 'Client Playbook' },
  { id: 'engineering-standards', title: 'Engineering Standards' },
  { id: 'engineering-practice', title: 'Practice & Templates' },
  { id: 'code-practices', title: 'Code Practices' },
  { id: 'ai-skills', title: 'AI Skills' },
].map((page, index) => ({ ...page, chapter: String(index + 1).padStart(2, '0') }));

export function pageFromHash(hash) {
  const anchor = hash.replace(/^#/, '');
  if (['worked-case', 'troubleshooting', 'work-templates'].includes(anchor)) return 6;
  const numbered = /^slide=(\d+)$/.exec(anchor);
  if (numbered) return Math.max(0, Math.min(GUIDE_PAGES.length - 1, Number(numbered[1]) - 1));
  const index = GUIDE_PAGES.findIndex(page => page.id === anchor);
  return index < 0 ? 0 : index;
}
