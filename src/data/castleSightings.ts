import type { SubjectId } from '../types/curriculum';

export const CASTLE_SIGHTINGS: string[] = [
  'Peeves was spotted juggling dungbombs outside the Third-Floor Trophy Room.',
  'The Grand Staircase has shifted toward the North Tower; mind the vanishing step.',
  'Nearly Headless Nick drifted through the East Wing whistling a sixteenth-century tune.',
  'A pair of tawny barn owls just swooped past the Owlery arched lancets.',
  'The Fat Lady is warming up for an aria — two octaves higher than yesterday.',
  'Steam drifts warmly up from the Kitchens; roast chestnuts and treacle tart tonight.',
  'Suits of armour along the Gallery murmured a bar of “Hoggy Warty Hogwarts.”',
  'Giant Squid tentacles were seen lazily surfacing across the Black Lake cove.',
  'Candles in the Great Hall hovered slightly lower against the brisk courtyard draft.',
  'Sir Cadogan challenged an empty tapestry and declared a draw before tea.',
  'Helena Ravenclaw glided quietly beneath the arched stone viaduct toward sunset.',
  'Self-inking quills in the Caretaker’s confiscated drawer have gone mysteriously missing again.',
  'Sunlight caught the brass filigree on the Seventh-Floor tapestry corridor.',
  'Headmaster Phineas Nigellus Black’s watchful gaze followed two hurried fourth-years across the Landing.',
  'Freshly chalked runes glow faintly across the Courtyard Duelling Ring.',
  'The Library’s Restricted Section chains rattled softly at the stroke of the half-hour.',
  'A choir of enchanted bullfrogs rehearsed from the Charms balcony before dusk.',
  'Autumn mist hangs over the Gamekeeper’s pumpkin patch and the Forbidden Forest edge.',
  'Warm lantern light gleams through the Clock Tower’s gilded swinging pendulum.',
  'An enchanted folded parchment crane swooped between the Heads of House pigeonholes.',
  'Phoenix ash shimmered briefly in the upper stairwell before settling into dusk.',
  'Toadstools near Greenhouse Two bioluminesced a soft pale azure this evening.',
  'Frost-rimmed owls arrived bearing parchment rolls stamped with scarlet wax seals.',
  'Torchlight flickered across the Entrance Hall flagstones as curfew bells faded.',
];

export const SUBJECT_SIGHTINGS: Record<SubjectId, string[]> = {
  charms: [
    'Two stray feathers from First-Year Wingardium Leviosa still hover by the rafters.',
    'Warm golden sparks drifted out from Classroom 2E between morning lectures.',
  ],
  dada: [
    'The battered oak boggart wardrobe rattled politely when someone stepped too close.',
    'Chalk dust rings mark yesterday’s Expelliarmus footwork across the stone floor.',
  ],
  potions: [
    'Silver-lilac vapour curls softly beneath the Dungeon arches from cooling phials.',
    'Crisp copper scales and dried ashwinder eggs line the apothecary slate.',
  ],
  transfiguration: [
    'Several porcelain teacups still bear suspicious furry tails near the lectern.',
    'Crisp tap-and-twist chalk diagrams gleam brightly above the front oak desk.',
  ],
  herbology: [
    'Misted panes hide rustling Devil’s Snare tendrils inside Greenhouse Three.',
    'Earthy dittany and sweet mandrake soil scent drifted down the stone path.',
  ],
  history: [
    'Spectrally neat stacks of Goblin Rebellion scrolls settle themselves into alphabetical order.',
    'The faint dip of a ghost’s quill scratches patiently across midnight vellum.',
  ],
  astronomy: [
    'Brass equatorial rings aligned smoothly toward Sirius above the Observatory dome.',
    'Crisp parchment star charts crackle in the high tower breeze.',
  ],
  flying: [
    'Fresh linseed oil gleams along the willow shafts of the school Oakshaft Seventy-Nines.',
    'A loose practice Snitch glinted briefly above the pitch before darting into the clouds.',
  ],
  beasts: [
    'Half-gnawed knarl quills and polished dragon-hide gloves hang beside the paddock gate.',
    'Faint purring from a warm basket of Niffler-guarded brass coins echoes nearby.',
  ],
  divination: [
    'Spiced sandalwood smoke curled twice to the left — a sign of attentive students.',
    'Polished quartz crystal orbs hold a warm amber reflection of the North Tower embers.',
  ],
  muggle: [
    'A brass pocket-watch ticks faithfully next to a copper telegraph key specimen.',
    'Three carefully labelled London omnibus tickets and a fountain pen sit pinned to the corkboard.',
  ],
  theory: [
    'Elder Futhark runes etched into the lectern rim warm faintly under candlelight.',
    'Clean compass arcs bisect the chalk circle of Arithmantic Law.',
  ],
};
