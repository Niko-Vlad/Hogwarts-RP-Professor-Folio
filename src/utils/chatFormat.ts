import type { ChatFormatStyle } from '../types/curriculum';

export interface ChatFormatPreset {
  id: ChatFormatStyle;
  label: string;
  example: string;
  description: string;
}

export const CHAT_FORMAT_PRESETS: ChatFormatPreset[] = [
  {
    id: 'me',
    label: '/me',
    example: '/me raises a wand',
    description: "Garry's Mod, Minecraft, FiveM & classic RP",
  },
  {
    id: 'asterisk',
    label: '*italics*',
    example: '*raises a wand*',
    description: 'Discord & narrative text RP',
  },
  {
    id: 'e',
    label: '/e',
    example: '/e raises a wand',
    description: 'Emote command servers',
  },
  {
    id: 'do',
    label: '/do',
    example: '/do raises a wand',
    description: 'Third-person scene narration',
  },
  {
    id: 'plain',
    label: 'Plain',
    example: 'raises a wand',
    description: 'Action text without command prefix',
  },
  {
    id: 'custom',
    label: 'Custom',
    example: '/act raises a wand',
    description: 'Any custom server command prefix',
  },
];

export function stripEmotePrefix(raw: string): string {
  return raw.trim().replace(/^\/me\s+/i, '').trim();
}

export function formatEmoteForChat(
  rawCommand: string,
  format: ChatFormatStyle,
  customPrefix?: string,
  studentName?: string | null
): string {
  const substituted = studentName
    ? rawCommand.replace(/\{student\}/gi, studentName)
    : rawCommand;
  const body = stripEmotePrefix(substituted);
  if (!body) return '';

  switch (format) {
    case 'asterisk':
      return `*${body}*`;
    case 'e':
      return `/e ${body}`;
    case 'do':
      return `/do ${body}`;
    case 'plain':
      return body;
    case 'custom': {
      const prefix = (customPrefix ?? '').trim() || '/me';
      return `${prefix} ${body}`;
    }
    case 'me':
    default:
      return `/me ${body}`;
  }
}

export function formatChatPreview(
  rawCommand: string,
  professorName: string,
  _format: ChatFormatStyle,
  _customPrefix?: string,
  studentName?: string | null
): string {
  const prof = professorName.trim() || 'Prof. Thorne';
  const substituted = studentName
    ? rawCommand.replace(/\{student\}/gi, studentName)
    : rawCommand;
  const body = stripEmotePrefix(substituted);
  return `${prof} ${body}`;
}
