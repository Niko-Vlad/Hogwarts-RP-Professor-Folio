import type { FlattenedLesson } from '../types/curriculum';

export function getAllMeCommands(lesson: FlattenedLesson): string[] {
  return [
    ...lesson.opening.meCommands,
    ...lesson.core.meCommands,
    ...lesson.practice.meCommands,
    ...lesson.closing.meCommands,
  ].map((item) => item.command);
}

export function formatLessonAsMarkdown(
  lesson: FlattenedLesson,
  marginNote?: string,
  professorName?: string
): string {
  const cleanProf = (professorName || '').trim();
  const metaParts = [
    `**Subject:** ${lesson.subjectName}`,
    `**Year Band:** ${lesson.yearLabel}`,
    lesson.isCustom ? '**Type:** Custom Lesson' : `**Lesson:** ${lesson.indexInBand} of ${lesson.bandTotal}`,
    '**Duration:** 10 Minutes',
  ];
  if (cleanProf) {
    metaParts.push(`**Prepared by:** ${cleanProf}`);
  }

  const lines: string[] = [
    `# ${lesson.title}`,
    metaParts.join(' · '),
  ];
  if (lesson.canon.trim()) {
    lines.push('', `> **Canon Lore Anchor:** ${lesson.canon}`);
  }

  lines.push('', '---', '', '## Phase 1 (0:00–2:00) · Opening & Hook');
  if (lesson.opening.meCommands.length > 0) {
    lines.push('', '### `/me` Commands', ...lesson.opening.meCommands.map((m) => `- **${m.label}:** \`${m.command}\``));
  }
  if (lesson.opening.hook.trim()) lines.push('', `- **Hook:** ${lesson.opening.hook}`);
  if (lesson.opening.context.trim()) lines.push(`- **Year Framing:** ${lesson.opening.context}`);
  if (lesson.opening.warmupPrompt.question.trim() || lesson.opening.warmupPrompt.answer.trim()) {
    if (lesson.opening.warmupPrompt.question.trim()) {
      lines.push(`- **Warm-Up Prompt:** ${lesson.opening.warmupPrompt.question}`);
    }
    if (lesson.opening.warmupPrompt.answer.trim()) {
      lines.push(`  - *Expected Answer:* ${lesson.opening.warmupPrompt.answer}`);
    }
  }

  lines.push('', '---', '', '## Phase 2 (2:00–5:30) · Core Lore, Mechanics & Pitfalls');
  if (lesson.core.meCommands.length > 0) {
    lines.push('', '### `/me` Commands', ...lesson.core.meCommands.map((m) => `- **${m.label}:** \`${m.command}\``));
  }
  if (lesson.core.points.length > 0) {
    lines.push('', ...lesson.core.points.map((p) => `- **${p.heading || 'Point'}:** ${p.detail}`));
  }
  if (lesson.core.pitfall.mistake.trim() || lesson.core.pitfall.correction.trim()) {
    lines.push('');
    if (lesson.core.pitfall.mistake.trim()) {
      lines.push(`> **Common Pitfall:** ${lesson.core.pitfall.mistake}`);
    }
    if (lesson.core.pitfall.correction.trim()) {
      lines.push(`> **Correction:** ${lesson.core.pitfall.correction}`);
    }
  }

  const activityTitle = lesson.practice.activityTitle.trim() || 'Practical Activity';
  lines.push('', '---', '', `## Phase 3 (5:30–8:30) · Practical Activity: ${activityTitle}`);
  if (lesson.practice.meCommands.length > 0) {
    lines.push('', '### `/me` Commands', ...lesson.practice.meCommands.map((m) => `- **${m.label}:** \`${m.command}\``));
  }
  if (lesson.practice.setup.trim()) {
    lines.push('', `**Setup:** ${lesson.practice.setup}`);
  }
  if (lesson.practice.steps.length > 0) {
    lines.push('', ...lesson.practice.steps.map((s, idx) => `${idx + 1}. ${s}`));
  }
  if (lesson.practice.stretchChallenge.trim()) {
    lines.push('', `**Stretch Challenge:** ${lesson.practice.stretchChallenge}`);
  }

  lines.push('', '---', '', '## Phase 4 (8:30–10:00) · Review Q&A, Homework & Dismissal');
  if (lesson.closing.meCommands.length > 0) {
    lines.push('', '### `/me` Commands', ...lesson.closing.meCommands.map((m) => `- **${m.label}:** \`${m.command}\``));
  }
  if (lesson.closing.reviewQA.length > 0) {
    lines.push(
      '',
      '### Review Q&A',
      ...lesson.closing.reviewQA.flatMap((qa, idx) => {
        const items: string[] = [];
        if (qa.question.trim()) items.push(`${idx + 1}. **Q:** ${qa.question}`);
        if (qa.answer.trim()) items.push(`   - **A:** ${qa.answer}`);
        return items;
      })
    );
  }
  if (lesson.closing.homework.trim() || lesson.closing.takeaway.trim()) {
    lines.push('');
    if (lesson.closing.homework.trim()) lines.push(`- **Homework:** ${lesson.closing.homework}`);
    if (lesson.closing.takeaway.trim()) lines.push(`- **Key Takeaway:** ${lesson.closing.takeaway}`);
  }

  const cleanNote = (marginNote || '').trim();
  if (cleanNote) {
    lines.push('', '---', '', "## Professor's Margin Notes", '', cleanNote);
  }

  return lines.join('\n') + '\n';
}

export function downloadLessonMarkdown(
  lesson: FlattenedLesson,
  marginNote?: string,
  professorName?: string
) {
  const md = formatLessonAsMarkdown(lesson, marginNote, professorName);
  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${lesson.id}-${lesson.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
