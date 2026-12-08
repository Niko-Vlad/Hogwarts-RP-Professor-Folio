import type { HouseTheme, SubjectId } from '../types/curriculum';

export interface HouseThemeMeta {
  id: HouseTheme;
  name: string;
  shortLabel: string;
  motto: string;
  atmosphereLabel: string;
  crestFile: string;
  swatchGradient: string;
}

export const HOGWARTS_CREST_FILE = 'hogwarts.jpg';

export function normalizeHouseTheme(raw: unknown): HouseTheme {
  if (raw === 'gryffindor' || raw === 'slytherin' || raw === 'ravenclaw' || raw === 'hufflepuff') {
    return raw;
  }
  return 'gryffindor';
}

export const HOUSE_THEMES: Record<HouseTheme, HouseThemeMeta> = {
  gryffindor: {
    id: 'gryffindor',
    name: 'Gryffindor',
    shortLabel: 'Gryffindor',
    motto: 'Daring, Nerve & Chivalry',
    atmosphereLabel: 'Tower Hearth Tapestry',
    crestFile: 'gryffindor.jpg',
    swatchGradient: 'linear-gradient(135deg, #991b1b 50%, #e5b32a 50%)',
  },
  slytherin: {
    id: 'slytherin',
    name: 'Slytherin',
    shortLabel: 'Slytherin',
    motto: 'Ambition, Cunning & Resolve',
    atmosphereLabel: 'Black Lake Dungeon Stone',
    crestFile: 'slytherin.jpg',
    swatchGradient: 'linear-gradient(135deg, #1b5e3c 50%, #b8c4c9 50%)',
  },
  ravenclaw: {
    id: 'ravenclaw',
    name: 'Ravenclaw',
    shortLabel: 'Ravenclaw',
    motto: 'Wit Beyond Measure Is Man’s Greatest Treasure',
    atmosphereLabel: 'Astronomy Tower Starfield',
    crestFile: 'ravenclaw.jpg',
    swatchGradient: 'linear-gradient(135deg, #1e3a6e 50%, #c68e4d 50%)',
  },
  hufflepuff: {
    id: 'hufflepuff',
    name: 'Hufflepuff',
    shortLabel: 'Hufflepuff',
    motto: 'Just, Loyal & Unafraid of Toil',
    atmosphereLabel: 'Sunlit Botanical Gold',
    crestFile: 'hufflepuff.jpg',
    swatchGradient: 'linear-gradient(135deg, #d8ac2e 50%, #24201c 50%)',
  },
};

export const HOUSE_THEME_ORDER: HouseTheme[] = [
  'gryffindor',
  'slytherin',
  'ravenclaw',
  'hufflepuff',
];

export function getCrestUrl(crestFile: string): string {
  const base = import.meta.env.BASE_URL || '/';
  return `${base.endsWith('/') ? base : `${base}/`}crests/${crestFile}`;
}

export function getBannerUrl(subjectId: SubjectId): string {
  const base = import.meta.env.BASE_URL || '/';
  return `${base.endsWith('/') ? base : `${base}/`}banners/${subjectId}.jpg`;
}

export const CASTLE_ROOMS: Record<SubjectId, { wing: string; mood: string }> = {
  charms: {
    wing: 'Third-Floor Corridor · Classroom 2E',
    mood: 'Feathers drifting in warm lantern light',
  },
  dada: {
    wing: 'Second-Floor · Dark Arts Classroom',
    mood: 'Iron sconces & duelists’ chalk dust',
  },
  potions: {
    wing: 'Lower Dungeons · Subterranean Vault',
    mood: 'Copper steam rising off chilled stone',
  },
  transfiguration: {
    wing: 'First-Floor · Classroom 1B',
    mood: 'Quiet desk-taps beside tall arched panes',
  },
  herbology: {
    wing: 'Castle Grounds · Greenhouses One–Three',
    mood: 'Misted glass & damp Dragon-dung soil',
  },
  history: {
    wing: 'Second-Floor · Professor Binns’s Hall',
    mood: 'Fluttering parchment in draughty twilight',
  },
  astronomy: {
    wing: 'Highest Turret · Astronomy Tower',
    mood: 'Brass orreries beneath Highland stars',
  },
  flying: {
    wing: 'Western Lawns · Training Grounds',
    mood: 'Cool Highland wind over trim turf',
  },
  beasts: {
    wing: 'Edge of the Forbidden Forest · Paddock',
    mood: 'Woodsmoke from the Gamekeeper’s hearth nearby',
  },
  divination: {
    wing: 'North Tower · Circular Tearoom',
    mood: 'Sweet heather steam & shadowed shawls',
  },
  muggle: {
    wing: 'First-Floor Corridor · Muggle Studies',
    mood: 'Curious brass gadgets ticking beside quills',
  },
  theory: {
    wing: 'Fourth-Floor Gallery · Quiet Study',
    mood: 'Ancient tomes & silver inkwells',
  },
};
