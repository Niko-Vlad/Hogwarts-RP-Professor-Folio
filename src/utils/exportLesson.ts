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
    '',
    `> **Canon Lore Anchor:** ${lesson.canon}`,
    '',
    '---',
    '',
    '## Phase 1 (0:00–2:00) · Opening & Hook',
    '',
    '### `/me` Commands',
    ...lesson.opening.meCommands.map((m) => `- **${m.label}:** \`${m.command}\``),
    '',
    `- **Hook:** ${lesson.opening.hook}`,
    `- **Year Framing:** ${lesson.opening.context}`,
    `- **Warm-Up Prompt:** ${lesson.opening.warmupPrompt.question}`,
    `  - *Expected Answer:* ${lesson.opening.warmupPrompt.answer}`,
    '',
    '---',
    '',
    '## Phase 2 (2:00–5:30) · Core Lore, Mechanics & Pitfalls',
    '',
    '### `/me` Commands',
    ...lesson.core.meCommands.map((m) => `- **${m.label}:** \`${m.command}\``),
    '',
    ...lesson.core.points.map((p) => `- **${p.heading}:** ${p.detail}`),
    '',
    `> **Common Pitfall:** ${lesson.core.pitfall.mistake}`,
    `> **Correction:** ${lesson.core.pitfall.correction}`,
    '',
    '---',
    '',
    `## Phase 3 (5:30–8:30) · Practical Activity: ${lesson.practice.activityTitle}`,
    '',
    '### `/me` Commands',
    ...lesson.practice.meCommands.map((m) => `- **${m.label}:** \`${m.command}\``),
    '',
    `**Setup:** ${lesson.practice.setup}`,
    '',
    ...lesson.practice.steps.map((s, idx) => `${idx + 1}. ${s}`),
    '',
    `**Stretch Challenge:** ${lesson.practice.stretchChallenge}`,
    '',
    '---',
    '',
    '## Phase 4 (8:30–10:00) · Review Q&A, Homework & Dismissal',
    '',
    '### `/me` Commands',
    ...lesson.closing.meCommands.map((m) => `- **${m.label}:** \`${m.command}\``),
    '',
    '### Review Q&A',
    ...lesson.closing.reviewQA.flatMap((qa, idx) => [
      `${idx + 1}. **Q:** ${qa.question}`,
      `   - **A:** ${qa.answer}`,
    ]),
    '',
    `- **Homework:** ${lesson.closing.homework}`,
    `- **Key Takeaway:** ${lesson.closing.takeaway}`,
  ];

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
