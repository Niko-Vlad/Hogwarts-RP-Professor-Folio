import type { SubjectId } from '../types/curriculum';

export interface ClassroomTwist {
  id: string;
  subjectId: SubjectId;
  title: string;
  prompt: string;
  meCommand: string;
}

export const CLASSROOM_TWISTS: ClassroomTwist[] = [
  // CHARMS (5)
  {
    id: 'tw-ch-1',
    subjectId: 'charms',
    title: 'Rogue Levitated Feather',
    prompt: 'A stray practice feather drifts straight into a floating brass sconce—have a student intercept it gently before it singes.',
    meCommand: '/me watches a stray white feather drift toward the high brass sconces and gestures sharply for a volunteer to catch it',
  },
  {
    id: 'tw-ch-2',
    subjectId: 'charms',
    title: 'Echoing Incantation',
    prompt: 'The stone arches bounce back an over-loud syllable from the back row—pause to drill breath control and crisp articulation.',
    meCommand: '/me tilts an ear toward the echoing vault above and holds up two fingers to cue a calmer, quieter cadence',
  },
  {
    id: 'tw-ch-3',
    subjectId: 'charms',
    title: 'Jittery Wand Spark',
    prompt: 'A nervous first-year’s wand spits harmless lavender sparks onto the desk—demonstrate relaxing the wrist before re-casting.',
    meCommand: '/me steps calmly beside the sparking desk, lowers the student’s elbow an inch, and resets the practice cushion',
  },
  {
    id: 'tw-ch-4',
    subjectId: 'charms',
    title: 'Peeves’s Jammed Latch',
    prompt: 'The classroom supply cabinet clicks shut on its own mid-lesson—invite someone forward to unlock it cleanly.',
    meCommand: '/me turns toward the supply cupboard as its brass latch snaps shut by itself and beckons a student forward',
  },
  {
    id: 'tw-ch-5',
    subjectId: 'charms',
    title: 'Dimming Sconces',
    prompt: 'A sudden Highland draft gutters half the wall torches—have the class illuminate their wand tips in unison.',
    meCommand: '/me glances up as a chilly draft dims the far sconces and raises an eyebrow across the shadowed desks',
  },

  // DADA (5)
  {
    id: 'tw-da-1',
    subjectId: 'dada',
    title: 'Rattling Wardrobe Thump',
    prompt: 'Something inside the locked demonstration cabinet gives a sudden heavy knock—test who keeps their wand hand steady without flinching.',
    meCommand: '/me freezes mid-sentence as a sharp thump rattles the mahogany cabinet doors behind the lectern',
  },
  {
    id: 'tw-da-2',
    subjectId: 'dada',
    title: 'Whistling Sneakoscope',
    prompt: 'The brass Sneakoscope on the shelf suddenly spins and whistles—someone in the room is hiding a prank or a white lie.',
    meCommand: '/me narrows their eyes as the brass Sneakoscope on the lectern begins to spin and emit a piercing whistle',
  },
  {
    id: 'tw-da-3',
    subjectId: 'dada',
    title: 'Loose Cage Latch',
    prompt: 'A rattling birdcage latch slides halfway open—challenge the front row to secure or freeze the contents calmly.',
    meCommand: '/me catches the sliding iron latch of the pixie cage with a booted toe and points briskly at the front row',
  },
  {
    id: 'tw-da-4',
    subjectId: 'dada',
    title: 'Sudden Corridor Footsteps',
    prompt: 'Heavy hurried footsteps echo outside the oak door—drill instant defensive stance and eye-line awareness.',
    meCommand: '/me pivots smoothly toward the heavy oak door as hurried footsteps echo down the corridor outside',
  },
  {
    id: 'tw-da-5',
    subjectId: 'dada',
    title: 'Flickering Foe-Glass',
    prompt: 'Shadowy shapes shift momentarily inside the silver Foe-Glass—use it to teach calm observation over panic.',
    meCommand: '/me steps beside the clouded Foe-Glass as pale silhouettes drift across its silver surface and vanish',
  },

  // POTIONS (5)
  {
    id: 'tw-po-1',
    subjectId: 'potions',
    title: 'Purple Vapor Puff',
    prompt: 'A nearby pewter cauldron abruptly belches thick violet smoke—have the class identify whether it needs cooling or clockwise stirring.',
    meCommand: '/me waves a gloved hand through a sudden plume of violet smoke curling out of a back-row cauldron',
  },
  {
    id: 'tw-po-2',
    subjectId: 'potions',
    title: 'Rolling Bezoar',
    prompt: 'A glass jar tips and sends a single gnarled bezoar rolling across the flagstones—turn it into an instant antidote pop-quiz.',
    meCommand: '/me scoops a runaway bezoar off the flagstones between desks and holds it high between thumb and forefinger',
  },
  {
    id: 'tw-po-3',
    subjectId: 'potions',
    title: 'Crackling Burner Flare',
    prompt: 'A dungeon burner surges bright orange beneath a delicate root infusion—cue immediate flame reduction.',
    meCommand: '/me sweeps a wand tip smoothly downward to tame a flaring dungeon burner back to a low blue simmer',
  },
  {
    id: 'tw-po-4',
    subjectId: 'potions',
    title: 'Tangled Lacewing Jar',
    prompt: 'Two unlabeled phials sit side by side—ask a volunteer to judge by scent and sheen rather than guessing blindly.',
    meCommand: '/me sets two nearly identical glass phials on the slate bench and taps the stoppers lightly with a silver knife',
  },
  {
    id: 'tw-po-5',
    subjectId: 'potions',
    title: 'Damp Dungeon Draft',
    prompt: 'Chilly Black Lake condensation drips onto a hot crucible, hissing loudly—reinforce keeping workbenches bone-dry.',
    meCommand: '/me glances up at the damp dungeon ceiling as a stray droplet hisses sharply on the edge of a warm crucible',
  },

  // TRANSFIGURATION (5)
  {
    id: 'tw-tr-1',
    subjectId: 'transfiguration',
    title: 'Whiskered Teacup',
    prompt: 'A leftover demonstration teacup sprouts long twitching grey whiskers on the shelf—have a student reverse it cleanly.',
    meCommand: '/me plucks a porcelain teacup off the side shelf as two long grey whiskers twitch indignantly along its rim',
  },
  {
    id: 'tw-tr-2',
    subjectId: 'transfiguration',
    title: 'Escaped Clockwork Beetle',
    prompt: 'A half-transfigured brass button scuttles across the front desk on tiny legs—freeze or complete the cast cleanly.',
    meCommand: '/me traps a scuttling four-holed brass button beneath an upturned glass goblet with a dry smile',
  },
  {
    id: 'tw-tr-3',
    subjectId: 'transfiguration',
    title: 'Hollow Stool Creak',
    prompt: 'A conjured wooden stool groans loudly when tapped—remind students to visualize internal grain, not just outer shape.',
    meCommand: '/me presses one palm onto a conjured oak stool as its hollow legs emit a loud, unconvincing groan',
  },
  {
    id: 'tw-tr-4',
    subjectId: 'transfiguration',
    title: 'Drifting Bluebird',
    prompt: 'A conjured songbird perches on the chalkboard ledge and refuses to turn back—ask who can maintain calm reversal focus.',
    meCommand: '/me watches a bright blue conjured songbird hop along the top of the chalkboard and tilt its head at the class',
  },
  {
    id: 'tw-tr-5',
    subjectId: 'transfiguration',
    title: 'Split-Focus Ripple',
    prompt: 'A Switching Spell target shimmers halfway between quill and inkwell—diagnose the broken mental blueprint.',
    meCommand: '/me holds up a shimmering feather quill whose tip keeps rippling back into dark glass and ink',
  },

  // HERBOLOGY (5)
  {
    id: 'tw-he-1',
    subjectId: 'herbology',
    title: 'Creeping Tendril',
    prompt: 'A young potted vine quietly wraps around a student’s sleeve cuff—spot it early and handle it calmly.',
    meCommand: '/me points calmly toward a green shoot slowly curling around the cuff of a front-row robe sleeve',
  },
  {
    id: 'tw-he-2',
    subjectId: 'herbology',
    title: 'Spore Cloud Puff',
    prompt: 'A bump against the bench knocks golden pollen into the air—cue dragon-hide gloves and protective spacing.',
    meCommand: '/me steps back calmly as a small puff of shimmering golden pollen drifts upward from the potting tray',
  },
  {
    id: 'tw-he-3',
    subjectId: 'herbology',
    title: 'Shivering Earmuffs',
    prompt: 'A faint muffled wail seeps from a distant greenhouse bay—remind everyone why earmuffs stay snug until soil settles.',
    meCommand: '/me taps a pair of thick furry earmuffs resting on the workbench as a distant greenhouse pane vibrates softly',
  },
  {
    id: 'tw-he-4',
    subjectId: 'herbology',
    title: 'Thirsty Flutterby Bush',
    prompt: 'A neighbouring potted shrub shivers violently on the sill—have a student check soil moisture and sunlight angle.',
    meCommand: '/me leans toward a shivering silver-leafed shrub on the sill and pats its dry clay pot thoughtfully',
  },
  {
    id: 'tw-he-5',
    subjectId: 'herbology',
    title: 'Dropped Mooncalf Dung',
    prompt: 'Someone knocks over a bucket of silver fertilizer near the compost bin—keep the greenhouse path tidy and safe.',
    meCommand: '/me flicks a brass trowel toward a spilled scoop of silvery fertilizer and gestures for a swift cleanup spell',
  },

  // HISTORY (5)
  {
    id: 'tw-hi-1',
    subjectId: 'history',
    title: 'Spectral Chalkboard Note',
    prompt: 'A ghostly smudge appears beside a treaty date on the slate—invite students to catch the historical inaccuracy.',
    meCommand: '/me squints at a faintly smudged date on the chalkboard and circles it twice with a stub of white chalk',
  },
  {
    id: 'tw-hi-2',
    subjectId: 'history',
    title: 'Torn Goblin Charter',
    prompt: 'Half a parchment scroll is missing its final clause—ask the class to argue what both sides truly meant by "ownership".',
    meCommand: '/me unrolls an aged parchment replica whose lower seal has been torn cleanly away along the fold',
  },
  {
    id: 'tw-hi-3',
    subjectId: 'history',
    title: 'Sleepy Front Row',
    prompt: 'A student nearly nods off onto wet ink—deliver an immediate "what would your character do in 1692?" challenge.',
    meCommand: '/me raps a heavy leather chronicle shut with a crisp snap that echoes brightly through the quiet classroom',
  },
  {
    id: 'tw-hi-4',
    subjectId: 'history',
    title: 'Misdated Chocolate Frog Card',
    prompt: 'Hold up a collectible wizard card with an exaggerated rumour—ask the room to separate folklore from Wizengamot fact.',
    meCommand: '/me flips a pentagonal silver-rimmed wizard card between their fingers and reads its ornate back aloud',
  },
  {
    id: 'tw-hi-5',
    subjectId: 'history',
    title: 'Midnight Bell Tolls',
    prompt: 'The distant castle clock chimes softly outside—connect the passing hour to how wizarding secrecy endured for centuries.',
    meCommand: '/me pauses beside the tall arched window as a distant clock chime drifts across the castle courtyard',
  },

  // ASTRONOMY (5)
  {
    id: 'tw-as-1',
    subjectId: 'astronomy',
    title: 'Sudden Highland Cloudbank',
    prompt: 'Thick mist drifts across the Orion belt just as students align lenses—pivot cleanly to chart coordinates from memory.',
    meCommand: '/me lowers an eye from the brass telescope as thick Highland cloudbanks roll smoothly across the starfield',
  },
  {
    id: 'tw-as-2',
    subjectId: 'astronomy',
    title: 'Shooting Star Streak',
    prompt: 'A bright meteor cuts across the northern parapet—use the moment to teach true planetary motion vs. transient meteors.',
    meCommand: '/me points swiftly toward the northern parapet as a silver-white meteor streaks cleanly above the Forbidden Forest',
  },
  {
    id: 'tw-as-3',
    subjectId: 'astronomy',
    title: 'Drifting Brass Orrery',
    prompt: 'The miniature moon on the desk orrery clicks out of phase—ask a volunteer to spot which orbital ring shifted.',
    meCommand: '/me reaches out to halt the spinning brass orrery with one fingertip as a tiny silver moon wobbles off track',
  },
  {
    id: 'tw-as-4',
    subjectId: 'astronomy',
    title: 'Blown Inked Star Chart',
    prompt: 'A gust catches an unweighted parchment chart near the battlements—remind students to anchor corners with brass weights.',
    meCommand: '/me snatches a corner of a fluttering star chart before the night wind lifts it toward the tower battlements',
  },
  {
    id: 'tw-as-5',
    subjectId: 'astronomy',
    title: 'Bright Lumos Breach',
    prompt: 'Someone’s wand light shines too white for night observation—drill casting a soft red filter to save everyone’s night vision.',
    meCommand: '/me shields their eyes dramatically as a bright white wand tip flares across the darkened Astronomy Tower deck',
  },

  // FLYING (5)
  {
    id: 'tw-fl-1',
    subjectId: 'flying',
    title: 'Stubborn School Broom',
    prompt: 'A scarred school ash broomstick rolls sideways instead of jumping into a hand—coach steady confidence in the voice.',
    meCommand: '/me watches an old school broomstick roll lazily onto its bristles and nudges it upright with a boot toe',
  },
  {
    id: 'tw-fl-2',
    subjectId: 'flying',
    title: 'Crosswind Gust',
    prompt: 'A sudden lakeside gust nudges hovering flyers a foot left—drill leaning gently into the wind instead of over-correcting.',
    meCommand: '/me raises a brass whistle as a crisp gust from the Black Lake ripples the grass and sways the hovering brooms',
  },
  {
    id: 'tw-fl-3',
    subjectId: 'flying',
    title: 'Drifting Tail Twigs',
    prompt: 'A flyer’s heels dip too low, dragging tail twigs across the turf—correct hip balance and forward eye-line.',
    meCommand: '/me jogs two paces alongside a low-drifting flyer and signals upward with an open palm to lift the tail twigs',
  },
  {
    id: 'tw-fl-4',
    subjectId: 'flying',
    title: 'Loose Quaffle Bounce',
    prompt: 'A spare leather Quaffle rolls onto the grass—challenge two flyers to execute a clean pass without colliding.',
    meCommand: '/me scoops a stray crimson Quaffle off the practice turf and spins it calmly on one gloved knuckle',
  },
  {
    id: 'tw-fl-5',
    subjectId: 'flying',
    title: 'Hawk Overhead',
    prompt: 'A wild Highland hawk banks over the pitch—remind students to keep their heads up and scan airspace before climbing.',
    meCommand: '/me shades their eyes toward the stadium towers as a wild hawk wheels gracefully above the golden hoops',
  },

  // BEASTS (5)
  {
    id: 'tw-be-1',
    subjectId: 'beasts',
    title: 'Glinting Pocket Watch Thief',
    prompt: 'Something small and fuzzy eyes a student’s shiny belt buckle—teach keeping shiny trinkets tucked deep away.',
    meCommand: '/me spots a pair of bright, greedy eyes fixed on a shiny brass buckle and clears their throat meaningfully',
  },
  {
    id: 'tw-be-2',
    subjectId: 'beasts',
    title: 'Snapping Paddock Twig',
    prompt: 'A loud twig crack startles the enclosure—have every student freeze calmly and drop their gaze to reassure the beast.',
    meCommand: '/me raises one calm hand flat in the air the instant a dry branch snaps behind the wooden paddock fence',
  },
  {
    id: 'tw-be-3',
    subjectId: 'beasts',
    title: 'Unlatched Feed Bucket',
    prompt: 'The scent of chopped liver draws restless shuffling along the fence—drill clean, unhurried feeding distance.',
    meCommand: '/me slides the heavy lid back onto a tin feed bucket as eager claws click softly inside the paddock',
  },
  {
    id: 'tw-be-4',
    subjectId: 'beasts',
    title: 'Bowtruckle in the Pocket',
    prompt: 'Tiny twig fingers peek out from a student’s coat pocket—remind the class not to pocket wild bark-dwellers.',
    meCommand: '/me leans slightly closer to the front row as two tiny green twig-fingers wave calmly from a student’s pocket',
  },
  {
    id: 'tw-be-5',
    subjectId: 'beasts',
    title: 'Sudden Mist Roll',
    prompt: 'A chill mist drifts out of the Forbidden Forest border—cue checking paddock latches twice before heading back up.',
    meCommand: '/me tugs the iron paddock latch twice to test its catch as pale mist curls silently from the forest edge',
  },

  // DIVINATION (5)
  {
    id: 'tw-di-1',
    subjectId: 'divination',
    title: 'Cracked Incense Cone',
    prompt: 'Thick sweet smoke spirals into an uncanny serpent shape—invite two wildly different symbolic readings.',
    meCommand: '/me leans back in a velvet armchair as a ribbon of sweet sandalwood smoke curls briefly into a coiled spire',
  },
  {
    id: 'tw-di-2',
    subjectId: 'divination',
    title: 'Clinking Teacup Spill',
    prompt: 'A teacup saucer rattles nervously—reassure the student that clumsy hands are not an omen of doom.',
    meCommand: '/me steadies a rattling porcelain saucer with two fingertips and smiles gently across the round velvet table',
  },
  {
    id: 'tw-di-3',
    subjectId: 'divination',
    title: 'Milky Crystal Cloud',
    prompt: 'Swirling grey fog fills the glass orb—teach softening the eyes rather than straining desperately to see shapes.',
    meCommand: '/me drapes a corner of velvet cloth lightly beside the glowing crystal orb as milky fog drifts within the glass',
  },
  {
    id: 'tw-di-4',
    subjectId: 'divination',
    title: 'Flipped Tarock Card',
    prompt: 'A stray draft flips a single illustrated card face-up on the table—challenge a pair to weave it into their reading.',
    meCommand: '/me taps a single overturned parchment card on the velvet tablecloth without saying a word',
  },
  {
    id: 'tw-di-5',
    subjectId: 'divination',
    title: 'Trapdoor Creak',
    prompt: 'The silver ladder trapdoor creaks faintly beneath the rug—keep focus anchored on quiet, unhurried discernment.',
    meCommand: '/me glances briefly toward the circular trapdoor rug as the wooden floorboards settle with a soft creak',
  },

  // MUGGLE STUDIES (5)
  {
    id: 'tw-mu-1',
    subjectId: 'muggle',
    title: 'Chattering Wax Phonograph',
    prompt: 'A spring-wound Muggle beeswax phonograph suddenly blares music-hall brass through its horn—watch the purebloods jump!',
    meCommand: '/me releases a brass brake lever as an Edison wax phonograph suddenly trumpets music-hall brass across the desk',
  },
  {
    id: 'tw-mu-2',
    subjectId: 'muggle',
    title: 'Snapped Rubber Duck Mystery',
    prompt: 'Squeeze a bright yellow bath toy loudly—ask the class to hypothesize its true household purpose without magic.',
    meCommand: '/me squeezes a bright yellow rubber duck firmly so a loud, comical squeak echoes across the silent room',
  },
  {
    id: 'tw-mu-3',
    subjectId: 'muggle',
    title: 'Tangled Telegraph Ribbon',
    prompt: 'A ribbon of blue Morse paper tape spills off a brass ticker spool—challenge a volunteer to rewind it neatly by hand.',
    meCommand: '/me holds up a brass Morse ticker spool trailing a limp loop of ink-dotted paper ribbon beside an ordinary wooden pencil',
  },
  {
    id: 'tw-mu-4',
    subjectId: 'muggle',
    title: 'Strange Postage Stamp',
    prompt: 'Pass around a Muggle stamped envelope—ask why it carries no owl treats, wax seal, or Howler warning.',
    meCommand: '/me holds up a neat white envelope bearing a tiny perforated paper stamp in the upper right corner',
  },
  {
    id: 'tw-mu-5',
    subjectId: 'muggle',
    title: 'Clicking Ballpoint Pen',
    prompt: 'Click a spring-loaded biro three times—ask why Muggles prefer it over leaky feather quills on crowded buses.',
    meCommand: '/me clicks a silver Muggle ballpoint pen three crisp times and offers it to the nearest skeptical student',
  },

  // MAGICAL THEORY (5)
  {
    id: 'tw-mt-1',
    subjectId: 'theory',
    title: 'Unfinished Chalk Equation',
    prompt: 'Leave the final term of Waffling’s principle blank on the slate—invite the sharpest student to complete the law.',
    meCommand: '/me leaves the final variable on the chalkboard blank and turns slowly with chalk dust still on their fingers',
  },
  {
    id: 'tw-mt-2',
    subjectId: 'theory',
    title: 'Hum of Two Wands',
    prompt: 'Set two different wand woods side by side—ask how wandlore temperament shifts the exact same spoken incantation.',
    meCommand: '/me lays two contrasting wands gently side by side upon a dark velvet cloth in front of the lectern',
  },
  {
    id: 'tw-mt-3',
    subjectId: 'theory',
    title: 'Paradox Edge Case',
    prompt: 'Pose a tricky hypothetical where Charms and Transfiguration overlap—make the class debate which branch wins.',
    meCommand: '/me draws two overlapping chalk circles on the slate and taps the narrow crescent where they intersect',
  },
  {
    id: 'tw-mt-4',
    subjectId: 'theory',
    title: 'Crackling Ambient Static',
    prompt: 'Tiny blue sparks pop off a brass astrolabe—use it to demonstrate how ambient castle magic responds to strong emotion.',
    meCommand: '/me watches a faint blue spark snap off the brass astrolabe beside the lectern and smiles thoughtfully',
  },
  {
    id: 'tw-mt-5',
    subjectId: 'theory',
    title: 'Locked Tome Clasp',
    prompt: 'A thick theoretical treatise clicks its brass clasp shut mid-chapter—frame why restraint matters as much as raw knowledge.',
    meCommand: '/me rests one hand atop an ancient brass-clasped tome as its heavy cover settles shut with a quiet thud',
  },
];
