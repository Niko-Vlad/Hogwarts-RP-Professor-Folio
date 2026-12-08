import type { QuickMacro } from '../types/curriculum';

export const DEFAULT_QUICK_MACROS: QuickMacro[] = [
  {
    id: 'macro-quiet',
    label: 'Quiet Room',
    command: '/me taps the oak lectern twice with their wand and waits for the chatter to settle into silence',
  },
  {
    id: 'macro-nod',
    label: 'Approve',
    command: '/me offers an approving nod toward the student who answered and gestures to the front board',
  },
  {
    id: 'macro-smoke',
    label: 'Clear Smoke',
    command: '/me flicks their wand through the air, dispersing a stray puff of classroom smoke in a clean spiral',
  },
  {
    id: 'macro-watch',
    label: 'Check Watch',
    command: '/me glances briefly at a brass pocket watch resting beside the lesson folio and taps the sandglass',
  },
  {
    id: 'macro-aisles',
    label: 'Walk Aisles',
    command: '/me paces unhurriedly down the central aisle, glancing over students’ parchment notes and posture',
  },
  {
    id: 'macro-board',
    label: 'Tap Board',
    command: '/me taps the chalkboard firmly with a stick of enchanted white chalk to draw everyone’s eyes forward',
  },
  {
    id: 'macro-wands',
    label: 'Wands Down',
    command: '/me lowers their own wand calmly to waist height and signals for the class to pause and listen',
  },
  {
    id: 'macro-dismiss',
    label: 'Dismiss',
    command: '/me snaps the heavy leather folio shut and gestures gracefully toward the arched oak classroom doors',
  },
];
