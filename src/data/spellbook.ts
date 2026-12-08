export type SpellId =
  | 'lumos'
  | 'nox'
  | 'marauder'
  | 'mischief-managed'
  | 'patronus'
  | 'leviosa'
  | 'finite'
  | 'incendio'
  | 'aguamenti'
  | 'sonorus'
  | 'quietus'
  | 'alohomora'
  | 'obliviate'
  | 'riddikulus'
  | 'time-turner'
  | 'peeves';

export interface SpellDefinition {
  id: SpellId;
  incantation: string;
  subtitle: string;
  category: 'Illumination' | 'Charms' | 'Marauder & Castle' | 'Secret';
  aliases: string[];
  secret?: boolean;
}

export const SPELLBOOK: SpellDefinition[] = [
  {
    id: 'lumos',
    incantation: 'Lumos Maxima',
    subtitle: 'Illuminate the folio into Warm Parchment daylight',
    category: 'Illumination',
    aliases: ['lumos', 'lumos maxima', 'light', 'parchment'],
  },
  {
    id: 'nox',
    incantation: 'Nox',
    subtitle: 'Extinguish wandlight back into Dark Desk study mode',
    category: 'Illumination',
    aliases: ['nox', 'dark', 'extinguish'],
  },
  {
    id: 'patronus',
    incantation: 'Expecto Patronum',
    subtitle: 'Summon your silver House Patronus guardian across the hall',
    category: 'Charms',
    aliases: ['expecto patronum', 'patronus', 'guardian'],
    secret: true,
  },
  {
    id: 'marauder',
    incantation: 'I solemnly swear that I am up to no good',
    subtitle: 'Reveal enchanted Marauder footprints & roaming castle names',
    category: 'Marauder & Castle',
    aliases: [
      'i solemnly swear that i am up to no good',
      'i solemnly swear',
      'marauder',
      'marauders map',
      'moony',
      'padfoot',
    ],
    secret: true,
  },
  {
    id: 'mischief-managed',
    incantation: 'Mischief Managed',
    subtitle: 'Fold away the Marauder’s Map footprints cleanly',
    category: 'Marauder & Castle',
    aliases: ['mischief managed', 'clear map', 'wipe map'],
    secret: true,
  },
  {
    id: 'leviosa',
    incantation: 'Wingardium Leviosa',
    subtitle: 'Gently levitate lesson phases & floating tapers',
    category: 'Charms',
    aliases: ['wingardium leviosa', 'leviosa', 'float'],
  },
  {
    id: 'finite',
    incantation: 'Finite Incantatem',
    subtitle: 'Settle levitating cards, pranks & roaming footprints at once',
    category: 'Charms',
    aliases: ['finite incantatem', 'finite', 'reset spells'],
  },
  {
    id: 'incendio',
    incantation: 'Incendio',
    subtitle: 'Ignite every floating candle & kindle warm Hearth crackle',
    category: 'Charms',
    aliases: ['incendio', 'fire', 'light candles', 'relight'],
  },
  {
    id: 'aguamenti',
    incantation: 'Aguamenti',
    subtitle: 'Douse floating candles in mist & summon Castle Rain',
    category: 'Charms',
    aliases: ['aguamenti', 'water', 'rain', 'douse'],
  },
  {
    id: 'sonorus',
    incantation: 'Sonorus',
    subtitle: 'Enlarge reading prose & open Presentation Lectern mode',
    category: 'Charms',
    aliases: ['sonorus', 'magnify', 'teleprompter', 'present'],
  },
  {
    id: 'quietus',
    incantation: 'Quietus',
    subtitle: 'Silence all active Castle Soundscapes immediately',
    category: 'Charms',
    aliases: ['quietus', 'mute', 'hush', 'silence'],
  },
  {
    id: 'time-turner',
    incantation: 'Time-Turner',
    subtitle: 'Spin the brass rings to cycle Dawn, Day, Dusk & Night sky',
    category: 'Marauder & Castle',
    aliases: ['time-turner', 'time turner', 'turn time', 'sky'],
    secret: true,
  },
  {
    id: 'riddikulus',
    incantation: 'Riddikulus',
    subtitle: 'Banish tension with a lighthearted bounce & golden sparks',
    category: 'Charms',
    aliases: ['riddikulus', 'boggart'],
  },
  {
    id: 'obliviate',
    incantation: 'Obliviate',
    subtitle: 'Send a pearlescent memory-mist ripple (harmlessly visual)',
    category: 'Secret',
    aliases: ['obliviate', 'memory charm'],
    secret: true,
  },
  {
    id: 'alohomora',
    incantation: 'Alohomora',
    subtitle: 'Unlock the Restricted Section Grimoire of Secret Spells',
    category: 'Secret',
    aliases: ['alohomora', 'unlock', 'restricted section', 'secrets'],
    secret: true,
  },
  {
    id: 'peeves',
    incantation: 'Peeves',
    subtitle: 'Summon Hogwarts’ poltergeist to flip a candle upside down',
    category: 'Marauder & Castle',
    aliases: ['peeves', 'poltergeist', 'prank'],
    secret: true,
  },
];

export function matchSpellsForQuery(query: string): SpellDefinition[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return SPELLBOOK.filter(
    (s) =>
      s.incantation.toLowerCase().includes(q) ||
      s.aliases.some((alias) => alias.startsWith(q) || alias.includes(q))
  ).slice(0, 5);
}
