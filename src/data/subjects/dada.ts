import type { SubjectCurriculum } from '../../types/curriculum';

export const DADA_CURRICULUM: SubjectCurriculum = {
  id: 'dada',
  name: 'Defence Against the Dark Arts',
  shortName: 'DADA',
  tagline: 'Vigilance, counter-curses, creature defense, and composure under pressure',
  years: {
    y12: [
      {
        id: 'da-12-1',
        title: 'Boggarts & the Psychology of Riddikulus',
        canon: 'The Dark Forces: A Guide to Self-Protection · Amortal Non-Beings',
        opening: {
          meCommands: [
            {
              label: 'Rattle the wardrobe',
              command: '/me raps sharply on a shuddering mahogany wardrobe so a muffled thump answers from inside the dark timber.',
            },
            {
              label: 'Draw back the latch',
              command: '/me rests one hand on the brass handle and warns the front row to keep two paces clear of the doors.',
            },
          ],
          hook:
            '"Listen closely—something is already listening back from behind this oak door. Nobody alive truly knows what a Boggart looks like when it sits alone in the dark, because the instant a door creaks open, it wears the shape of your sharpest dread. Today you learn why a good laugh strips a monster of its fangs faster than any blasting curse."',
          context:
            'First- and second-years meet Boggarts in dusty cupboards, attics, and unused classrooms before they ever face dueling curses. Mastering emotional steadiness and clear mental imagery here builds the foundation for every fear-resisting charm you will cast later at Hogwarts.',
          warmupPrompt: {
            question: 'Why does nobody know a Boggart’s true solitary appearance?',
            answer: 'Because a Boggart shifts instantaneously the moment it senses an observer, taking the form of whatever that person fears most.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace the wand arc',
              command: '/me sweeps a brisk flick through the dusty air while chalking the incantation Riddikulus across the slate.',
            },
            {
              label: 'Sketch the wardrobe',
              command: '/me pins a charcoal diagram showing a shadowy shape shrinking back beneath desk drawers and floorboards.',
            },
          ],
          points: [
            {
              heading: 'Amortal Non-Being Nature',
              detail:
                'Boggarts are amortal non-beings born from lingering fear rather than living flesh, much like Poltergeists or Dementors. Because they were never truly alive, you cannot kill one with a stunning bolt or cutting hex; you can only banish it through laughter until its shape dissolves into smoke.',
            },
            {
              heading: 'Dark Enclosed Haunts',
              detail:
                'Boggarts seek cramped, unlit corners such as wardrobes, grandfather clocks, desk drawers, and spaces beneath beds. They wait quietly in darkness to ambush lone victims, growing bolder the longer nobody checks behind locked doors.',
            },
            {
              heading: 'Safety in Numbers',
              detail:
                'Never confront a suspected Boggart alone if a companion is within shouting distance. When two or more people face a Boggart together, it fractures between competing fears and stalls in clumsy half-forms—such as half a banshee, half a slug—weakening its shock value.',
            },
            {
              heading: 'The Mechanics of Riddikulus',
              detail:
                'The Boggart-Banishing Spell requires a crisp wand flick, a firm shout of "Riddikulus!", and a vivid mental picture of your fear looking utterly absurd. Genuine laughter breaks the creature’s hold, forcing it through comical transformations until it bursts into harmless wisps.',
            },
          ],
          pitfall: {
            mistake: 'Shouting "Riddikulus!" on reflex without picturing a concrete comical change beforehand.',
            correction: 'Hold one specific silly detail—frilly bonnets, roller skates, or polka-dot trousers—clear in your mind before you ever raise your wand.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Model the twist',
              command: '/me raises a wand toward the trembling cabinet, laughs softly at a mental image, and snaps a bright blue spark.',
            },
            {
              label: 'Coach hesitant casters',
              command: '/me walks down the center aisle, nodding to students who describe absurd details aloud before flicking their wands.',
            },
          ],
          activityTitle: 'The Wardrobe Twist Drill',
          setup:
            'Students remain three paces back from the rattling wardrobe in pairs so the imaginary Boggart cannot single anyone out alone. Each student chooses a mild fear and rehearses the exact absurd transformation before casting.',
          steps: [
            'Ask two volunteers to state a mild fear aloud—such as a hissing garden snake, a giant spider, or a stern overdue-essay scroll—and name the comical twist they will force upon it.',
            'Have the pair step forward shoulder-to-shoulder, breathe steadily, picture the funny detail clearly, and deliver a sharp flick with "Riddikulus!" in unison.',
            'Rotate two new pairs through the floor space, praising vivid visual twists and prompting anyone who freezes to simplify their gag immediately.',
          ],
          stretchChallenge:
            'Call out an unexpected second fear mid-cast ("Wait—it just turned into a roaring troll!") and challenge confident students to snap-assign roller skates or a squeaky voice without breaking stance.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock the cabinet',
              command: '/me turns the iron key in the wardrobe lock with a dull click and drapes a heavy canvas sheet over its doors.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is a Boggart significantly weaker when faced by a group rather than one person?',
              answer: 'It tries to frighten everyone at once and becomes confused, splitting into silly half-forms instead of one terrifying image.',
            },
            {
              question: 'Why do regular damage spells fail to permanently destroy a Boggart?',
              answer: 'As an amortal non-being, a Boggart has no mortal body to slay and can only be forced to burst and disperse through genuine laughter.',
            },
          ],
          homework:
            'In your defence notebook, sketch your chosen mild fear beside its Riddikulus transformation and write two sentences explaining why that twist breaks the tension.',
          takeaway:
            'Fear feeds a Boggart, but preparation, allies, and one sharp absurd image shatter its power in a single burst of laughter.',
        },
      },
      {
        id: 'da-12-2',
        title: 'Low-Level Dark Creatures by Habitat',
        canon: 'Dark Forces Guide · Red Caps, Grindylows & Hinkypunks',
        opening: {
          meCommands: [
            {
              label: 'Pin habitat sketches',
              command: '/me pins three charcoal field sketches—Red Cap, Grindylow, and Hinkypunk—across the damp slate chalkboard.',
            },
            {
              label: 'Trace marsh routes',
              command: '/me taps a silver pointer against the Highland bog and Black Lake borders on a faded parchment map.',
            },
          ],
          hook:
            '"Out beyond the castle gates, monsters rarely introduce themselves politely before lunging. Most low-level Dark creatures announce their presence by the ground beneath your boots—ancient stone ruins, reed-choked lakes, or cold moorland fog. Learn to read the terrain first, and you will already have your wand drawn before a single claw breaks cover."',
          context:
            'First- and second-years spend plenty of time near the Black Lake, old castle ruins, and damp grounds. Recognizing where Red Caps, Grindylows, and Hinkypunks lurk keeps casual walks from turning into hospital-wing emergencies.',
          warmupPrompt: {
            question: 'What clue warns a traveler long before a Red Cap or Grindylow actually leaps out?',
            answer: 'The surrounding habitat—blood-stained ruins, murky reedy lake water, or misty bogs—reveals which creature belongs there.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Point out weak spots',
              command: '/me circles the brittle horned fingers on the Grindylow sketch with bright yellow chalk.',
            },
            {
              label: 'Mimic the lantern',
              command: '/me lifts a tiny bluish flame on the wand tip and sways it slowly to mimic a distant bog lantern.',
            },
          ],
          points: [
            {
              heading: 'Red Caps in Ruins',
              detail:
                'Red Caps are squat, goblin-like creatures that haunt old battlefields, crumbling towers, and dungeons where human blood once soaked the stones. They dye their woolen caps crimson in fresh blood and ambush lone travelers after dark with heavy clubs or iron boots.',
            },
            {
              heading: 'Grindylows in Lakes',
              detail:
                'Grindylows are pale-green horned water demons living among weed beds across British and Irish lakes, including the Hogwarts Black Lake. Their long fingers look menacing when they wrap around an ankle, yet those joints are surprisingly brittle and snap cleanly under a firm twist or revulsion hex.',
            },
            {
              heading: 'Hinkypunks on Bogs',
              detail:
                'Hinkypunks are frail, one-legged wisps of smoke that dangle bright lanterns across foggy Highland moors and marshes. They appear harmless and even helpful from afar, luring lost travelers off firm footpaths until the ground swallows them waist-deep in mire.',
            },
            {
              heading: 'Terrain-First Readiness',
              detail:
                'Reading habitat cues determines whether you raise a light charm, check the reeds, or keep to high dry stone. A spell aimed at a marsh phantom wastes focus if you never noticed the sinking peat beneath your shoes.',
            },
          ],
          pitfall: {
            mistake: 'Following a lone bobbing blue or amber lantern across foggy ground because you assume a guide is nearby.',
            correction: 'Stop immediately on solid turf, light your own wand with Lumos, and watch whether the distant light hops on a single smoky leg.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Call terrain prompts',
              command: '/me slaps the Highland map briskly and calls out a murky environment to test the class’s reflexes.',
            },
            {
              label: 'Check grip technique',
              command: '/me walks past desks demonstrating the crisp finger-prying twist used to break a Grindylow’s hold.',
            },
          ],
          activityTitle: 'Terrain & Threat Callout',
          setup:
            'The professor rapidly names Scottish and castle-ground habitats while students identify the resident Dark creature and the immediate survival response. Keep responses snappy so students build instant terrain-to-threat reflexes.',
          steps: [
            'Call out three distinct settings one by one—"Weedy Black Lake shallows!", "Misty Highland bog!", and "Crumbling battlefield cellar!"—giving students three seconds to name the creature.',
            'For each correct callout, have a student demonstrate or state the physical or magical counter: snapping brittle fingers, halting on firm ground with Lumos, or scattering with a knockback jinx.',
            'Finish with a tricky decoy scenario ("A friendly floating lantern waving beside the Owlery path") so students distinguish Hinkypunk bait from safe castle torches.',
          ],
          stretchChallenge:
            'Describe a misty dusk walk crossing both an old stone bridge and reedy water, asking students which creature could strike from each side and how they would scan both zones.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll the map',
              command: '/me unpins the three creature sketches, rolls up the stained map, and extinguishes the swaying blue wand light.',
            },
          ],
          reviewQA: [
            {
              question: 'Which of the three creatures relies on deception rather than brute physical ambush?',
              answer: 'The Hinkypunk, which poses as a helpful lantern-bearer to lure lost travelers off solid trails into deep bogs.',
            },
            {
              question: 'What is the fastest physical way to escape a Grindylow gripping your ankle underwater?',
              answer: 'Stay calm and snap or pry back its long, brittle fingers rather than thrashing blindly deeper into the weeds.',
            },
          ],
          homework:
            'Draw a three-column habitat-matching chart listing Red Cap, Grindylow, and Hinkypunk alongside their territory, warning sign, and primary escape method.',
          takeaway:
            'Notice where your boots are standing before trouble strikes—every habitat whispers which Dark creature waits in the shadows.',
        },
      },
      {
        id: 'da-12-3',
        title: 'Counter-Jinxes vs. Counter-Curses (Finite)',
        canon: 'Defensive Spellwork · Finite / Finite Incantatem',
        opening: {
          meCommands: [
            {
              label: 'Release a dancing quill',
              command: '/me flicks a pewter inkwell lid open so a charmed eagle feather leaps out and tap-dances wildly across the lectern.',
            },
            {
              label: 'Halt the enchantment',
              command: '/me taps the frantic quill cleanly and speaks "Finite!" until it drops motionless onto the blotter.',
            },
          ],
          hook:
            '"Picture the corridor outside the Great Hall five minutes before lunch: your friend is hopping sideways with a Jelly-Legs Jinx while their robes try to waltz them down the staircase. Do you stop one nuisance spell, or clear the whole chaotic mess at once? Knowing the difference between Finite and Finite Incantatem—and knowing what neither spell can mend—saves panic when spells fly thick."',
          context:
            'First- and second-years encounter hallway jinxes, charmed pranks, and stray hexes daily. Learning how counter-spells halt active magic—without pretending they cure real bruises or Dark injuries—keeps minor mishaps from spiraling.',
          warmupPrompt: {
            question: 'What happened to the charmed quill the instant Finite struck it?',
            answer: 'The ongoing enchantment snapped off immediately, returning the quill to normal rest.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Animate two props',
              command: '/me charms both a tin soldier and a folded paper owl to circle the desk in overlapping erratic loops.',
            },
            {
              label: 'Clear the desk',
              command: '/me sweeps a broad circle overhead and casts "Finite Incantatem!" so both toys clatter still at once.',
            },
          ],
          points: [
            {
              heading: 'Single-Target Finite',
              detail:
                'Finite acts like a crisp pair of shears on a single ongoing jinx or hex affecting one object or person. Use it when you can see the exact spell at work—such as halting a Dancing Feet Spell or stopping a rogue Bludger—without disturbing helpful charms nearby.',
            },
            {
              heading: 'Area-Wide Finite Incantatem',
              detail:
                'Finite Incantatem is the broader general counter-spell designed to terminate multiple active enchantments across a target or small space. When a classmate is tangled in overlapping jinxes, or several objects run wild together, this broader sweep clears the board.',
            },
            {
              heading: 'Stopping Magic, Not Damage',
              detail:
                'Both spells halt active magical effects, yet neither repairs physical tissue or reverses deep Dark curses. If a hex shoved someone into a stone pillar and broke their wrist, Finite ends the pushing charm, while the Hospital Wing Matron or Episkey must mend the bone.',
            },
            {
              heading: 'Precision Aim & Escalation',
              detail:
                'Keep your wand aimed steadily at the afflicted spot when casting Finite, then widen your wrist arc only if multiple spells remain active. Wasting broad counter-spells on tiny single jinxes drains focus you may need for a second attacker.',
            },
          ],
          pitfall: {
            mistake: 'Shouting "Finite!" repeatedly at a bleeding scrape, burn, or broken bone caused by an earlier spell.',
            correction: 'Verify whether active magic is still running; once the spell has stopped, switch immediately to first aid or fetch a healer.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Launch desk hazards',
              command: '/me sends a pair of wooden practice blocks skittering across the stone floor under twin minor jinxes.',
            },
            {
              label: 'Critique wand arcs',
              command: '/me crouches near the practice line, reminding students to keep their wrists loose between tight points and wide sweeps.',
            },
          ],
          activityTitle: 'Target vs. Sweep Triage',
          setup:
            'Students respond to rapid classroom scenarios by choosing either tight single-target Finite, broad Finite Incantatem, or urgent first-aid escalation. Practice the distinct wand movements cleanly without colliding with neighbors.',
          steps: [
            'Present Scenario 1 ("One classmate’s quill keeps scribbling insults") and have students aim a crisp pinpoint point while calling "Finite!"',
            'Present Scenario 2 ("Both a student’s boots and cloak are bewitched simultaneously") and drill the wider sweeping arc of "Finite Incantatem!"',
            'Present Scenario 3 ("A jinx knocked someone down and their ankle is swollen") so students call out "No active spell—stabilize and fetch the Hospital Wing Matron!"',
          ],
          stretchChallenge:
            'Ask pairs to invent a two-spell prank mashup—such as Tickling Hex plus Babbling Curse—and demonstrate which counter-spell clears both cleanly.',
        },
        closing: {
          meCommands: [
            {
              label: 'Collect the props',
              command: '/me gathers the resting tin soldier, parchment plane, and still quill back into a lined wooden tray.',
            },
          ],
          reviewQA: [
            {
              question: 'Why will Finite never heal a fresh gash left behind by a cutting curse?',
              answer: 'Counter-spells only terminate active ongoing magic; physical wounds require healing magic or proper medical care afterward.',
            },
            {
              question: 'When should you step up from Finite to Finite Incantatem?',
              answer: 'Escalate to Finite Incantatem whenever multiple jinxes or overlapping enchantments are active across one target or room area.',
            },
          ],
          homework:
            'List three common schoolyard jinxes that Finite halts cleanly, plus one physical aftermath example where you would fetch the Hospital Wing Matron instead.',
          takeaway:
            'Finite cuts one thread and Finite Incantatem clears the tangle, yet neither replaces real healing once the magic stops.',
        },
      },
      {
        id: 'da-12-4',
        title: 'Cornish Pixies & Genuine Immobilization',
        canon: 'Dark Forces Guide · Rating XXX · Immobulus vs. Boastful Fake Latin',
        opening: {
          meCommands: [
            {
              label: 'Rattle the iron cage',
              command: '/me lifts a small latched iron birdcage gently so a chorus of high-pitched electric-blue chatter echoes inside.',
            },
            {
              label: 'Check the padlock',
              command: '/me tests the brass padlock twice before setting the rattling cage safely behind a heavy glass barrier.',
            },
          ],
          hook:
            '"Every few terms some vain duelist insists a rhyming pseudo-Latin flourish will scatter mischievous pests—right before ending up hoisted by his robes onto a sconce. Cornish Pixies stand eight inches tall, gleam cobalt-blue, and smell hesitation instantly. Today you learn the real spell that freezes a swarm mid-cackle."',
          context:
            'Lower-year students often confuse flashy phrasing with real defensive spellwork. This lesson separates bogus showmanship from the reliable Freezing Charm you need when lively Rating XXX pests break loose.',
          warmupPrompt: {
            question: 'Why do theatrical rhyming fake spells fail completely against panicked Cornish Pixies?',
            answer: 'Because it is a bogus, invented nonsense phrase with no real magical structure behind it.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace the sweeping freeze',
              command: '/me draws a wide, unbroken horizontal arc toward the rafters while pronouncing "Immobulus" slowly.',
            },
            {
              label: 'Point out ear-height threat',
              command: '/me gestures toward the high brass sconces where loose Pixies love to haul careless students or satchels.',
            },
          ],
          points: [
            {
              heading: 'Profile of Cornish Pixies',
              detail:
                'Cornish Pixies carry a Ministry XXX rating despite standing barely eight inches high and lacking wings in every depiction, though in flight they dart like buzzing hornets. Native to Cornwall, they delight in practical jokes, pulling victims skyward by the ears, and shredding unattended spellbooks.',
            },
            {
              heading: 'Spotting Bogus Incantations',
              detail:
                'Theatrical invented rhymes carry zero magical lineage or disciplined wand geometry. Relying on rhyming nonsense in a crisis invites pests to snatch your wand right out of your hand and drop it out a high window.',
            },
            {
              heading: 'The Freezing Charm (Immobulus)',
              detail:
                'Immobulus is the proven counter-charm for airborne pests and fast-moving magical hazards. Delivered with a wide, smooth sweep across the swarm’s flight path, it suspends every caught Pixie motionless in mid-air without harming them.',
            },
            {
              heading: 'Safe Cage Recovery',
              detail:
                'Freezing a Pixie only buys a temporary window before the charm wears off. Always keep your spare hand ready—ideally wearing dragon-hide gloves—to scoop frozen pests swiftly back inside a double-latched iron cage.',
            },
          ],
          pitfall: {
            mistake: 'Trying to swat dodging Pixies individually with pinpoint stunning spells or invented rhymes.',
            correction: 'Step back from your desk so you have room, raise your wand toward the ceiling, and sweep one broad Immobulus arc across the swarm.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Cue the mock swarm',
              command: '/me tosses three floating blue paper darts aloft under a gentle hovering charm to mimic darting Pixies.',
            },
            {
              label: 'Adjust student posture',
              command: '/me taps a student’s elbow gently upward to widen their ceiling sweep so they clear the whole chandelier zone.',
            },
          ],
          activityTitle: 'Chandelier Sweep Drill',
          setup:
            'Students space out at arm’s length from desks and practice tracking fast overhead targets with a smooth Immobulus sweep. Hovering blue paper darts act as safe stand-ins for an escaped Cornish Pixie swarm.',
          steps: [
            'Check spacing so every student can sweep a wide overhead arc without clipping a classmate’s nose or hat.',
            'On the cue "Latch broke!", track the drifting blue darts overhead, call "Immobulus!" crisply, and sweep smoothly from left to right.',
            'Once the darts stall mid-air, practice the immediate follow-up habit: keep eyes up, move swiftly, and mime latching the cage cleanly before the charm fades.',
          ],
          stretchChallenge:
            'Have one student call out a noisy decoy syllable while their partner keeps poise and executes a calm, accurate Immobulus sweep.',
        },
        closing: {
          meCommands: [
            {
              label: 'Drape the iron cage',
              command: '/me settles a dark wool cloth over the iron birdcage, quieting the muffled blue chatter to soft clicks.',
            },
          ],
          reviewQA: [
            {
              question: 'Why does Immobulus succeed where theatrical pseudo-Latin chants fail?',
              answer: 'Immobulus is a genuine Freezing Charm tuned to halt moving targets mid-air, whereas invented rhyming chants carry no focused magic.',
            },
            {
              question: 'What must you do immediately after freezing a swarm of Cornish Pixies?',
              answer: 'Gather them swiftly back into a secure latched cage before the Freezing Charm wears off and they resume tearing up the room.',
            },
          ],
          homework:
            'Write three inches on parchment detailing Cornish Pixie habitats, favorite pranks, and why double-latched iron cages beat wooden crates.',
          takeaway:
            'Real defensive magic never depends on flashy nonsense—one disciplined sweep of Immobulus outperforms a dozen theatrical rhymes.',
        },
      },
      {
        id: 'da-12-5',
        title: 'Imps & Garden Gnomes (De-Gnoming)',
        canon: 'Household Pests · Rating XX · Non-Lethal Removal',
        opening: {
          meCommands: [
            {
              label: 'Pin pest illustrations',
              command: '/me unfolds a pair of muddy parchment plates showing a leathery Garden Gnome beside a grinning marsh Imp.',
            },
            {
              label: 'Pull on work gloves',
              command: '/me tugs a worn pair of thick dragon-hide gardening gloves snugly over both wrists.',
            },
          ],
          hook:
            '"Not every magical nuisance around a wizard’s home deserves a cracking red bolt from your wand. If you fire heavy hexes into your own cabbage patch just to chase off a few pests, you will ruin the garden and risk a Ministry fine on top. Today we handle Rating XX pests the sensible way: quick scatter jinxes for Imps, and dizzying ankle-spins for Garden Gnomes."',
          context:
            'First- and second-years often grow up around wizarding gardens or encounter mischievous pests near damp grounds. Learning proportional, humane removal builds good magical judgment before you ever touch stronger offensive spells.',
          warmupPrompt: {
            question: 'What household vegetable does a common Garden Gnome most resemble?',
            answer: 'A small, mud-caked, leathery potato with knobby legs and sharp little teeth.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate the ankle grip',
              command: '/me holds an imaginary squirming bundle upside down by the ankles and outlines a wide circular spin.',
            },
            {
              label: 'Point to the welfare seal',
              command: '/me taps the stamped Ministry Beast Division seal at the bottom of the household pest notice.',
            },
          ],
          points: [
            {
              heading: 'Damp-Loving British Imps',
              detail:
                'Imps are small, mischievous creatures around six to eight inches tall found exclusively in damp, marshy corners of Britain and Ireland. They lack pixie flight yet specialize in tripping unwary walkers and chuckling at small spills; a quick Knockback Jinx scatters them harmlessly.',
            },
            {
              heading: 'Identifying Garden Gnomes',
              detail:
                'Garden Gnomes infest wizarding flowerbeds and vegetable rows, digging tunnels beneath roots and shouting cheeky insults like "Gerroff me!" Though their sharp teeth can nip careless fingers, they carry only a Rating XX threat.',
            },
            {
              heading: 'Proper De-Gnoming Technique',
              detail:
                'To de-gnome a yard without harming the pests, grab a Gnome firmly behind the ankles—wearing thick gloves—and swing it in wide circles until thoroughly dizzy. Release it cleanly over the garden wall or hedge so it loses its bearings and wanders elsewhere.',
            },
            {
              heading: 'Proportional Force & Law',
              detail:
                'Ministry creature-welfare rules forbid blasting harmless Rating XX pests with cutting curses or dangerous hexes. Proportional defense protects neighbors from ricochets and keeps young wizards out of trouble with the Magical Law Enforcement Patrol.',
            },
          ],
          pitfall: {
            mistake: 'Tossing a Gnome straight over the hedge without spinning it first—or aiming heavy offensive hexes into shrubbery.',
            correction: 'Always spin a Gnome until its eyes go cross-wise so it cannot march straight back down its burrow five minutes later.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Mark safe spin circles',
              command: '/me draws wide chalk circles across the floor so pairs stay well clear of neighboring elbows.',
            },
            {
              label: 'Inspect glove grip',
              command: '/me walks along the row checking that students mime gripping firmly above the ankles away from snapping teeth.',
            },
          ],
          activityTitle: 'Safe De-Gnoming & Imp Scatter',
          setup:
            'Students work inside spaced chalk circles using rolled wool sacks as practice Gnomes, pairing physical de-gnoming mechanics with quick Imp identification. Safety awareness comes first so nobody bumps a neighbor mid-spin.',
          steps: [
            'Have students step into spaced circles, pull on imaginary gloves, and grip a rolled wool sack cleanly behind the bottom corners.',
            'Execute three smooth, controlled circular swings—keeping knees bent and feet planted—before mimicking a clean release over an imaginary garden hedge.',
            'Switch gears on the professor’s shout of "Marsh Imp!" by halting the spin, dropping into guard stance, and aiming a crisp low Knockback gesture.',
          ],
          stretchChallenge:
            'Present a mixed garden emergency where two Gnomes pop out of a strawberry bed while an Imp trips your partner, and ask students to prioritize non-lethal steps in order.',
        },
        closing: {
          meCommands: [
            {
              label: 'Dust off gloves',
              command: '/me claps chalk dust from the dragon-hide gloves and tucks the rolled practice sacks back into a wicker basket.',
            },
          ],
          reviewQA: [
            {
              question: 'Why must you spin a Garden Gnome until dizzy before tossing it over the garden hedge?',
              answer: 'Spinning disorients the Gnome so it forgets which burrow was hers and wanders off instead of marching right back into the flowerbeds.',
            },
            {
              question: 'Why are heavy destructive curses inappropriate for clearing Imps and Gnomes?',
              answer: 'They are low-level Rating XX pests; heavy spells risk dangerous ricochets and violate Ministry creature-welfare laws.',
            },
          ],
          homework:
            'Create a side-by-side pest identification chart contrasting Imps and Garden Gnomes by habitat, size, behavior, and approved non-lethal removal.',
          takeaway:
            'Wise defenders match the response to the threat—a firm spin or light scatter jinx solves what a heavy curse would only ruin.',
        },
      },
      {
        id: 'da-12-6',
        title: 'Expelliarmus Basics & Defensive Stance',
        canon: 'Dueling Foundations · The Disarming Charm',
        opening: {
          meCommands: [
            {
              label: 'Step into guard stance',
              command: '/me turns side-on beside the lectern, unlocks both knees, and raises a steady wand to chin height.',
            },
            {
              label: 'Trace the scarlet line',
              command: '/me extends an index finger toward an empty dummy’s wooden hand to mark the exact line of fire.',
            },
          ],
          hook:
            '"Many beginners imagine real defense means trading dramatic explosions until one side drops. In truth, a trained defender ends trouble far sooner by taking away the attacker’s wand cleanly. Expelliarmus is simple enough for a second-year to practice, yet mighty enough that seasoned Aurors still trust their lives to it every week."',
          context:
            'Expelliarmus is the cornerstone spell of Hogwarts dueling instruction for first- and second-years. Mastering balanced footwork and clean aim now prevents bad habits that trip duelists up in upper-year matches.',
          warmupPrompt: {
            question: 'What single piece of an attacker’s equipment makes Expelliarmus so decisive when removed?',
            answer: 'Their wand—removing it cuts off their primary magical weapon without needing to injure them severely.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Point out foot placement',
              command: '/me taps two chalk footprints angled diagonally across the floorboards to show proper shoulder-width balance.',
            },
            {
              label: 'Snap the wrist cleanly',
              command: '/me delivers a crisp forward wand jab along eye-line while speaking "Expelliarmus" clearly.',
            },
          ],
          points: [
            {
              heading: 'Purpose of Disarming',
              detail:
                'Expelliarmus fires a jet of scarlet light that wrenches whatever an opponent is holding—most crucially their wand—straight out of their fingers. Stopping an attacker from casting again brings a duel to an immediate, honorable close.',
            },
            {
              heading: 'Balanced Side-On Stance',
              detail:
                'Plant your feet shoulder-width apart with your wand-side foot angled slightly back and knees gently unlocked. Standing square with straight legs offers a wide target and lets even a weak knockback shove you flat onto the cobblestones.',
            },
            {
              heading: 'Eye-Line & Wrist Precision',
              detail:
                'Keep your eyes locked on the opponent’s wand hand rather than their face or the rafters above. Follow through smoothly along that exact sightline so the scarlet jet strikes the wand cleanly instead of sailing harmlessly overhead.',
            },
            {
              heading: 'Kinetic Knockback Effect',
              detail:
                'When cast with strong focus and steady footing, Expelliarmus often jolts an unprepared foe backward several feet in addition to snatching their wand. Be ready to catch or recover a flying wand before a bystander picks it up.',
            },
          ],
          pitfall: {
            mistake: 'Locking both knees together in a stiff front-facing stance and swinging your wand wildly toward the ceiling.',
            correction: 'Drop your center of gravity slightly, turn side-on to narrow your profile, and thrust straight toward the target wand hand.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Demonstrate dry-run timing',
              command: '/me counts out a steady "Step, sight, cast!" cadence while sliding smoothly into a low disarming lunge.',
            },
            {
              label: 'Correct locked knees',
              command: '/me strolls between paired lines, reminding taller students to bend their front knees and keep elbows tucked.',
            },
          ],
          activityTitle: 'Dry-Run Disarming Stance Drill',
          setup:
            'Pairs face each other across six feet of clear floor using wooden practice dowels or uncharged wands for dry-run form work. Focus strictly on stance, eye-line, and crisp pronunciation before any live sparks are attempted.',
          steps: [
            'Form two facing rows six feet apart and guide every student into a side-on defensive stance with knees unlocked and wand raised to chin height.',
            'On the cadence "Ready—Aim—Expelliarmus!", Student A sights Student B’s wand hand and executes a crisp level thrust without breaking foot balance.',
            'Have Student B hold form and give one piece of posture feedback ("Your front knee stayed bent" or "Your tip drifted high"), then swap roles for three clean reps.',
          ],
          stretchChallenge:
            'Ask pairs to take one sideways pace left or right right before the cadence so the caster must adjust eye-line smoothly without crossing their ankles.',
        },
        closing: {
          meCommands: [
            {
              label: 'Call class to rest',
              command: '/me lowers the wand to a calm carry beside one hip and erases the chalk footprints with a broad brush.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is disarming an opponent often smarter than trying to overpower a stronger duelist?',
              answer: 'A single clean Disarming Charm removes their wand immediately, ending the fight without forcing a dangerous power struggle.',
            },
            {
              question: 'Why must your knees remain unlocked in a side-on defensive stance?',
              answer: 'Unlocked knees absorb recoil and keep you stable if an opponent’s spell grazes you or forces a sudden sidestep.',
            },
          ],
          homework:
            'Practice five slow-motion side-on stance transitions in front of a dormitory mirror, checking that your wand tip tracks straight at shoulder height.',
          takeaway:
            'A steady stance and level eye-line turn Expelliarmus from a lucky spark into a fight-ending shield.',
        },
      },
      {
        id: 'da-12-7',
        title: 'Knockback & Tripping Jinxes',
        canon: 'Curses and Counter-Curses · Flipendo & Tripping Jinx',
        opening: {
          meCommands: [
            {
              label: 'Mark an ambush line',
              command: '/me taps the stone floor sharply with a boot heel to mark an imaginary hallway ambush three paces ahead.',
            },
            {
              label: 'Trace a low arc',
              command: '/me dips the wand tip cleanly toward ankle height before snapping upward in a tight backward flick.',
            },
          ],
          hook:
            '"Suppose someone sprints straight at you around a blind corridor corner, wand already drawn and shouting halfway through an incantation. You do not always have three seconds for a grand duel. A clean Tripping Jinx or a quick Knockback Jinx shatters their stride, breaks their concentration, and buys you the room you need to escape or raise a guard."',
          context:
            'First- and second-years need reliable, low-harm kinetic jinxes to break up sudden hallway ambushes or keep aggressive pests at bay without escalating into serious injury.',
          warmupPrompt: {
            question: 'What happens to a charging opponent’s wand aim the split-second their ankle catches a Tripping Jinx?',
            answer: 'Their balance collapses, snapping their concentration and sending any half-formed spell harmlessly off target.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare spell arcs',
              command: '/me draws two chalk trajectories on the board: one low ankle hook and one chest-level backward push.',
            },
            {
              label: 'Demonstrate Flipendo snap',
              command: '/me flicks a crisp diagonal checkmark in the air while speaking "Flipendo!" with firm clarity.',
            },
          ],
          points: [
            {
              heading: 'Disrupting Stride with Tripping',
              detail:
                'The Tripping Jinx hooks an opponent’s moving feet or ankles, tumbling a sprinting bully or pursuing creature onto the flagstones. Because steady breath and posture matter for spellcasting, losing footing breaks their concentration instantly.',
            },
            {
              heading: 'Creating Space with Flipendo',
              detail:
                'The Knockback Jinx—Flipendo—delivers a blunt invisible shove across a foe’s torso or an advancing garden pest. It drives threats backward several paces without sharp cuts or burns, opening a safe path toward an exit.',
            },
            {
              heading: 'Low-Harm Early Defense',
              detail:
                'Both kinetic jinxes sit well within safe lower-year boundaries when used responsibly against active threats. They deter aggression and allow clean retreat without crossing into vindictive or Dark magic.',
            },
            {
              heading: 'Concealing Your Aim',
              detail:
                'Seasoned duelists read a caster’s eyes long before a jet leaves the wand. Avoid staring rigidly down at a runner’s boots for two full seconds, or an alert foe will simply hop clean over your Tripping Jinx.',
            },
          ],
          pitfall: {
            mistake: 'Dropping your chin and staring straight at an attacker’s shoes, telegraphing the Tripping Jinx early.',
            correction: 'Keep your gaze level near the opponent’s shoulders while dipping only your wrist subtly at the instant of casting.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Walk a steady charge',
              command: '/me paces briskly down the center aisle toward a volunteer, calling out distance markers at five, three, and two paces.',
            },
            {
              label: 'Check level eyes',
              command: '/me taps near eye level beside each caster so they practice dipping the wand wrist without dropping their gaze.',
            },
          ],
          activityTitle: 'Corridor Ambush Decision Drill',
          setup:
            'Students respond to two different corridor distances—a sprinting ambush vs. a cornered close-quarters shove—choosing the right kinetic jinx while keeping their eyes level.',
          steps: [
            'Call Scenario A ("Runner charging from six paces down the hall!") and have students keep eyes level while flicking a low Tripping Jinx toward the floor line.',
            'Call Scenario B ("Aggressive imp or bully crowding inside three paces!") and drill the crisp diagonal push of "Flipendo!" followed by one backward step.',
            'Pair students so one holds up either one finger (sprint) or two fingers (close crowd) at random, forcing their partner to pick the matching spell cleanly.',
          ],
          stretchChallenge:
            'Add a hallway bystander rule: call "Prefect behind the target!" and ask students why a Tripping Jinx beats blindly knocking someone backward into a friend.',
        },
        closing: {
          meCommands: [
            {
              label: 'Reset the floor line',
              command: '/me wipes the chalk ambush mark away with one sweep of a boot sole and sets the wand aside.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is breaking an attacker’s concentration so effective in early self-defense?',
              answer: 'Without steady footing and focus, most casters fumble their incantation or send their spell wide, giving you time to escape.',
            },
            {
              question: 'When does Flipendo serve you better than a Tripping Jinx?',
              answer: 'Flipendo is best when a pest or foe is crowding close or standing braced, pushing them directly back to create breathing room.',
            },
          ],
          homework:
            'Write a short comparison table contrasting Flipendo and the Tripping Jinx by target zone, ideal distance, and safest defensive follow-up.',
          takeaway:
            'Control the space between you and an attacker—one well-timed trip or push buys all the seconds you need to get safe.',
        },
      },
      {
        id: 'da-12-8',
        title: 'Wand-Lighting Against Darkness & Devil’s Snare',
        canon: 'Emergency Illumination · Lumos & Lumos Solem',
        opening: {
          meCommands: [
            {
              label: 'Draw the classroom shutters',
              command: '/me pulls the heavy oak shutters closed until cool twilight fills the desks, then sparks a crisp blue-white wand tip.',
            },
            {
              label: 'Raise a sunlit burst',
              command: '/me thrusts the wand briskly upward so a brief golden flare washes over the stone ceiling.',
            },
          ],
          hook:
            '"Look around this darkened room—half the creatures and subterranean hazards we study rely on shadow to conceal their trap. A tripwire, a mossy drop-off, or a damp tangle of Devil’s Snare hides effortlessly until light peels the dark away. Tonight—or rather right here under closed shutters—you learn why ordinary Lumos keeps you from stumbling, while Lumos Solem sends light-hating tendrils recoiling in panic."',
          context:
            'First- and second-years navigate shadowy castle cellars, evening paths from Herbology, and dimly lit corridors. Knowing how to pair steady navigation light with sudden sunlight bursts protects you against both hidden obstacles and light-fearing hazards.',
          warmupPrompt: {
            question: 'What kind of plants and pests recoil immediately from intense sunlight-grade magic?',
            answer: 'Dark-dwelling vines like Devil’s Snare and subterranean pests accustomed to damp, unlit cellars.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Pin Devil’s Snare plate',
              command: '/me illuminates a botanical plate of coiling dark-green Devil’s Snare tendrils with a narrow beam of wand-light.',
            },
            {
              label: 'Shield eyes sideways',
              command: '/me angles one palm lightly across the brow to demonstrate protecting your own night vision before firing bright light.',
            },
          ],
          points: [
            {
              heading: 'Steady Lumos Reconnaissance',
              detail:
                'Standard Lumos produces a calm, continuous glow at your wand tip strong enough to expose damp stone stairs, lurking Red Caps, or marsh edges. Hold your wand slightly out to one side rather than directly beneath your chin so shadows still show depth cleanly.',
            },
            {
              heading: 'Sunlight-Grade Lumos Solem',
              detail:
                'Lumos Solem unleashes a sharp, blinding burst of golden light equivalent to sudden midday sun. Against strangling vines such as Devil’s Snare—which tighten when victims struggle in darkness—a sudden sunlit flare forces the tendrils to shrink away instantly.',
            },
            {
              heading: 'Never Walk Cellars Blind',
              detail:
                'Always cast Lumos before stepping down an unlit staircase, dungeon alcove, or greenhouse cellar. Stumbling blindly in darkness invites twisted ankles and prevents you from spotting a warning sign until it wraps around your boots.',
            },
            {
              heading: 'Protecting Team Night Vision',
              detail:
                'Once you fire Lumos Solem, pupils constrict rapidly and everyone nearby becomes momentarily dazzled if they stare into the flash. Warn companions with "Eyes!" and aim the burst toward the hazard—never straight into an ally’s face.',
            },
          ],
          pitfall: {
            mistake: 'Firing Lumos Solem recklessly at eye level near classmates, blinding your own group while a creature creeps closer.',
            correction: 'Call out "Eyes!" a beat ahead, shield your sight slightly, and aim the upward flare squarely into the coiling shadows.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Simulate coiling vines',
              command: '/me coils a length of dark green hemp rope across the lectern and dims the room to a shadowy hush.',
            },
            {
              label: 'Cue light shifts',
              command: '/me moves between pairs under the dimmed shutters, checking wand angles and reminding callers to shout an eye warning.',
            },
          ],
          activityTitle: 'Shadow Sweep & Sunburst Drill',
          setup:
            'Under dimmed shutters, students practice transitioning smoothly from quiet corridor scanning with Lumos to an urgent sunlight flare with Lumos Solem. Use uncharged or gentle dry-run gestures so nobody blinds a classmate.',
          steps: [
            'Begin in quiet Lumos patrol posture: wand held slightly forward and off-center to sweep imaginary damp cellar flagstones safely.',
            'On the professor’s call "Vines on the ankles!", relax your shoulders (remembering not to thrash), shout "Eyes!", and thrust upward calling "Lumos Solem!"',
            'Immediately follow up with "Nox!" or return to steady patrol scanning once the imaginary tendrils recoil, keeping calm breathing throughout.',
          ],
          stretchChallenge:
            'Ask students how they would adapt if their wand dropped in pitch-black Devil’s Snare: stay still to slow the grip while directing a free companion exactly where to aim Lumos Solem.',
        },
        closing: {
          meCommands: [
            {
              label: 'Reopen the shutters',
              command: '/me unlatches the oak shutters and swings them wide so crisp daylight pours back across the slate desks.',
            },
          ],
          reviewQA: [
            {
              question: 'What sets Lumos Solem apart from ordinary Lumos in an emergency?',
              answer: 'Ordinary Lumos gives steady, gentle navigation light, whereas Lumos Solem unleashes a blinding sunlight-grade burst that drives back light-fearing threats like Devil’s Snare.',
            },
            {
              question: 'Why must you warn teammates before casting Lumos Solem in a dark cellar?',
              answer: 'An unexpected blinding flare ruins your allies’ night vision, leaving everyone temporarily dazzled if a threat remains.',
            },
          ],
          homework:
            'Write a five-point Darkness Safety Checklist covering unlit castle corridors, cellar entrances, Devil’s Snare encounters, and teammate light etiquette.',
          takeaway:
            'Light is both your map and your shield in dark places—use steady Lumos to see trouble early, and Lumos Solem to force the shadows back.',
        },
      },
      {
        id: 'da-12-9',
        title: 'Stinging Jinx & Basic Counter-Hexes',
        canon: 'Defensive Basics · Minor Deterrents & Soothing',
        opening: {
          meCommands: [
            {
              label: 'Set out soothing salve',
              command: '/me places a sealed blue glass jar of cool soothing salve beside a diagram of minor defensive distraction hexes.',
            },
            {
              label: 'Point to safe zones',
              command: '/me taps a chalk silhouette on the shoulder and forearm while circling the head and throat in bright red.',
            },
          ],
          hook:
            '"Not every jinx is meant to flatten an opponent across the room. Sometimes a single sharp sting—no worse than an angry wasp—is enough to make a pursuing pest flinch and drop its guard. Yet even a minor Stinging Jinx demands discipline: aim recklessly near a face or throat, and a small deterrent turns into a serious trip to the Hospital Wing Matron."',
          context:
            'First- and second-years must learn both the defensive usefulness of minor distraction hexes and the strict safety boundaries separating sensible self-defense from reckless hallway pranking.',
          warmupPrompt: {
            question: 'How does a minor Stinging Jinx disrupt an attacker without inflicting lasting wounds?',
            answer: 'It produces a sudden sharp wasp-like welt that breaks the attacker’s concentration mid-cast.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate torso targeting',
              command: '/me aims a steady wooden pointer squarely at the padded shoulder of a canvas dueling dummy.',
            },
            {
              label: 'Uncap the cooling cloth',
              command: '/me lays a clean folded linen compress beside the salve jar to illustrate prompt aftermath care.',
            },
          ],
          points: [
            {
              heading: 'Sharp Distraction Deterrent',
              detail:
                'The Stinging Jinx inflicts a sudden stinging welt similar to a wasp bite, startling an aggressive pest or breaking a hostile caster’s focus. It buys a crucial beat to duck behind cover or follow up with Expelliarmus.',
            },
            {
              heading: 'Emergency Disguise Application',
              detail:
                'In rare, desperate emergencies, highly skilled witches and wizards have used precisely controlled Stinging Jinxes to swell facial features temporarily for rapid disguise. That advanced tactic demands medical composure and exact dosing—never attempt it casually.',
            },
            {
              heading: 'Strict Safe-Zone Targeting',
              detail:
                'Never aim a Stinging Jinx toward the eyes, ears, or throat. Swelling near the airway or vision can turn a minor deterrent into a dangerous Hospital Wing injury, so keep all defensive aim squarely on shoulders, outer arms, or legs.',
            },
            {
              heading: 'Prompt Soothing Aftercare',
              detail:
                'Once danger passes, treat accidental welts promptly with a cool damp cloth, soothing Murtlap-infused salve, or trained healing spells like Episkey. Responsible casters always know how to calm the sting they cause.',
            },
          ],
          pitfall: {
            mistake: 'Casting Stinging Jinxes carelessly toward a classmate’s head or laughing off a welt near the collar.',
            correction: 'Keep aim strictly on padded limbs or torso zones, and apply cool compresses or report immediately if any hit lands high.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Mark target zones',
              command: '/me chalks crisp green target rings on the canvas dummy’s outer sleeves and knees before stepping back.',
            },
            {
              label: 'Evaluate partner answers',
              command: '/me circulates among pairs, asking each student to justify both their target zone and their immediate follow-up care.',
            },
          ],
          activityTitle: 'Safe-Zone & Ethics Breakdown',
          setup:
            'Pairs practice identifying safe target rings on the canvas dummy while contrasting responsible defensive distraction against reckless misuse. Keep wands in dry-run check mode with zero live hexing toward classmates.',
          steps: [
            'Point to the canvas dummy and have each pair trace a dry-run wand aim onto one green safe-zone ring (outer forearm or shoulder) while stating why the red head zone stays off-limits.',
            'Ask each student to name one valid defensive situation for a Stinging Jinx (distracting a pursuing beast or attacker) and one irresponsible misuse (hallway pranks or high facial aim).',
            'Practice the three-step aftermath check: lower wand once safe, inspect the welt calmly, and fetch a cool damp cloth or healer.',
          ],
          stretchChallenge:
            'Present an ethical dilemma: a friend suggests using a Stinging Jinx to stop someone from boarding a broom before a match—ask students why that crosses the line from defense into sabotage.',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal the salve jar',
              command: '/me twists the brass lid back onto the soothing salve jar and wipes the chalk rings from the canvas dummy.',
            },
          ],
          reviewQA: [
            {
              question: 'Why must first- and second-years never aim a Stinging Jinx near a target’s eyes or throat?',
              answer: 'Sudden swelling near the eyes or airway turns a minor deterrent into a serious injury requiring immediate medical care.',
            },
            {
              question: 'What simple steps soothe an accidental Stinging Jinx welt once the threat is gone?',
              answer: 'Apply a cool damp cloth or soothing salve, and fetch the Hospital Wing Matron or a skilled healer for Episkey if swelling persists.',
            },
          ],
          homework:
            'Complete a brief Counter-Hex Review listing safe target zones, emergency first-aid steps, and two clear rules separating defense from bullying.',
          takeaway:
            'A distraction hex only works for a defender when aimed cleanly, kept away from faces, and paired with proper care.',
        },
      },
      {
        id: 'da-12-10',
        title: 'Recognizing Cursed & Dark Objects',
        canon: 'Ministry Warning Pamphlet · Never Touch Unknown Relics',
        opening: {
          meCommands: [
            {
              label: 'Place the velvet box',
              command: '/me sets a heavy velvet-draped silver necklace box on the lectern and steps two paces back with arms folded.',
            },
            {
              label: 'Tap the Ministry leaflet',
              command: '/me smooths a crumpled Ministry Warning Pamphlet beside the box without letting bare fingertips near the latch.',
            },
          ],
          hook:
            '"Look closely at this gleaming box—would you lift the lid just to admire the jewels inside? Do not dare. Some of the deadliest Dark magic ever smuggled into Hogwarts or Hogsmeade arrived tucked inside pretty packages, antique rings, or innocent-looking diaries. Today’s rule is simple enough to save your life: never touch an unknown magical object with bare skin."',
          context:
            'First- and second-years are naturally curious when they spot gleaming trinkets in corridors, Hogsmeade lanes, or forgotten trunks. Learning to spot cursed warning signs and keep hands back builds lifelong Dark-object discipline.',
          warmupPrompt: {
            question: 'What is the very first protective rule when you stumble across an unattended suspicious magical object?',
            answer: 'Do not touch it with bare skin—keep clear and alert a Professor immediately.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Pull on thick gloves',
              command: '/me slips into heavy dragon-hide gloves before lifting a tarnished brass magnifying lens above the closed box.',
            },
            {
              label: 'Display three test props',
              command: '/me sets three harmless props apart on the desk: a humming pewter ring, a plain goose quill, and a blank pocket journal.',
            },
          ],
          points: [
            {
              heading: 'Sensory Warning Signs',
              detail:
                'Cursed items such as enchanted Opal Necklaces or poisoned goblets rarely announce danger with skulls and crossbones. Instead, watch for unnatural cold, faint metallic humming, oily shadows, or a sudden nagging compulsion urging you to pick the item up.',
            },
            {
              heading: 'Deceptive Dark Disguises',
              detail:
                'Dark artifacts deliberately mimic beauty or usefulness—self-writing notebooks, heirloom jewelry, or generous anonymous gifts. Anything that whispers, leaks ink without a hand, or seems far too valuable to sit abandoned should trigger instant suspicion.',
            },
            {
              heading: 'Barriers & Diagnostics First',
              detail:
                'Even trained curse-breakers inspect unknown relics through dragon-hide gloves and diagnostic charms before lifting them. Never test a suspicious object by poking it with your bare knuckle or tucking it into a bookbag.',
            },
            {
              heading: 'Immediate Professor Alert',
              detail:
                'When you find an unattended suspicious item, note its exact location, keep younger students clear, and summon a Professor or Head of House at once. Curiosity is admirable in libraries—fatal around cursed relics.',
            },
          ],
          pitfall: {
            mistake: 'Picking up a gleaming ring or whispering notebook "just to hand it in to Lost Property" with bare hands—or through a thin hole in a glove.',
            correction: 'Leave the object untouched right where it lies, guard the doorway if needed, and fetch a Professor with proper containment gear.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present three scenarios',
              command: '/me gestures toward the humming ring, ordinary quill, and blank diary, asking the room to judge each safely.',
            },
            {
              label: 'Test safe perimeter habits',
              command: '/me paces slowly around the desk like an intrigued student to test whether volunteers block bare-handed reaches properly.',
            },
          ],
          activityTitle: 'Hands-Off Hazard Inspection',
          setup:
            'Students examine three staged classroom objects strictly with their eyes from three feet away, sorting ordinary lost items from suspicious Dark artifacts and rehearsing proper reporting protocol.',
          steps: [
            'Inspect the three props visually from behind the chalk safety line: a faintly humming silver ring, a plain school quill, and a leather diary whose pages turn on their own.',
            'Call on pairs to name every sensory red flag on each suspicious object and explain why even a torn cloth sleeve is unsafe protection.',
            'Roleplay the clean reporting sequence: freeze footstep distance, warn approaching classmates back, and deliver a concise description ("Second-floor landing, humming silver ring by the armor") to the Professor.',
          ],
          stretchChallenge:
            'Ask what makes a seductive warmth or "pick me up" feeling inside your head even more dangerous than an obvious cold hum—and how to step backward the instant you notice it.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock the velvet box',
              command: '/me lowers a rune-etched lead cover neatly over the velvet box with gloved tongs and slides it into the lectern drawer.',
            },
          ],
          reviewQA: [
            {
              question: 'What is the number-one rule whenever you discover an unattended, suspicious magical object?',
              answer: 'Never touch it with bare skin—step back, keep others away, and report its exact location to a Professor immediately.',
            },
            {
              question: 'Why are thin cloth wraps or worn gloves unreliable protection against a cursed necklace?',
              answer: 'Even a tiny pinhole or seam lets deadly Dark magic reach your skin; only intact dragon-hide and trained diagnostic magic suffice.',
            },
          ],
          homework:
            'Write down three unmistakable warning signs of a cursed object and outline the exact three steps you would take if you found one in a corridor.',
          takeaway:
            'A gleaming relic left waiting in the open is a trap for the curious—keep your hands off, your eyes sharp, and fetch help fast.',
        },
      },
    ],
    y34: [
      {
        id: 'da-34-1',
        title: 'The Patronus Charm & Andros the Invincible',
        canon: 'Ancient Defensive Lore · Expecto Patronum · Andros the Invincible',
        opening: {
          meCommands: [
            {
              label: 'Dim the classroom torches',
              command: '/me lowers the wall sconces until quiet silver twilight settles over the third- and fourth-year benches.',
            },
            {
              label: 'Sweep a silver arc',
              command: '/me sweeps a slow, deliberate circle through the cool air to evoke the hushed stillness before silver mist gathers.',
            },
          ],
          hook:
            '"Ancient Greek lore remembers Andros the Invincible—a wizard said to conjure a Patronus the sheer size of a mountain giant. Most witches and wizards never match that scale, yet every single one faces the same inner test when dark cold closes in: can you summon hope strong enough to stand between your soul and utter despair?"',
          context:
            'Third- and fourth-years sit on the threshold of O.W.L.-track defense, where simple jinxes give way to deep emotional magic. Expecto Patronum tests clarity of memory and resilience against the bleakest creatures in the wizarding world.',
          warmupPrompt: {
            question: 'What legendary feat earned the ancient Greek wizard Andros his title "the Invincible"?',
            answer: 'He was said to conjure an enormous corporeal Patronus the size of a giant.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace the circular sweep',
              command: '/me demonstrates the broad clockwise wand sweep of Expecto Patronum while stressing calm, unhurried breath.',
            },
            {
              label: 'Unroll ancient scroll',
              command: '/me spreads a parchment copy depicting Raczidian’s grim cautionary tale beside silver Patronus sketches.',
            },
          ],
          points: [
            {
              heading: 'Shield of Positive Energy',
              detail:
                'Expecto Patronum projects concentrated positive force—hope, joy, and the fierce will to survive—forming a barrier between the caster and soul-draining creatures. Neither Dementors nor deadly Lethifolds can feed upon or pass through a strong Patronus.',
            },
            {
              heading: 'Mist vs. Corporeal Forms',
              detail:
                'When a caster’s memory is steady enough to push back cold yet still forming, the wand emits billowing silver vapor—useful as a brief shield. With deeper emotional focus, the charm crystallizes into a corporeal guardian animal reflecting the caster’s spirit, capable even of carrying spoken messages.',
            },
            {
              heading: 'Why Dark Wizards Fail',
              detail:
                'Expecto Patronum resists malice and cruelty; witches and wizards steeped in Dark magic almost universally fail to cast it. Legend warns of the Dark wizard Raczidian, who tried to force the charm out of arrogance and was devoured by flesh-eating maggots bursting from his own wand.',
            },
            {
              heading: 'Deep Anchor vs. Pleasant Thought',
              detail:
                'A merely pleasant afternoon will not hold against real Dementor chill. You must anchor onto one deeply felt memory—a moment of triumph, fierce love, or profound relief—letting that warmth fill your chest before you speak the incantation.',
            },
          ],
          pitfall: {
            mistake: 'Grabbing the first mildly nice thought that crosses your mind—like eating pastry—and wondering why only faint sparks flutter out.',
            correction: 'Pause for a steady breath, dive straight into a memory that makes your heart surge with genuine warmth, and sweep cleanly.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Guide quiet centering',
              command: '/me lowers the wand softly and counts out twenty silent seconds so every student can anchor one true memory uninterrupted.',
            },
            {
              label: 'Observe wand rhythm',
              command: '/me moves silently along the aisles, watching shoulders relax and nodding when students sweep smoothly without tension.',
            },
          ],
          activityTitle: 'Memory-Anchor & Sweep Calibration',
          setup:
            'Students close their eyes briefly in quiet focus to lock onto one deeply resonant happy memory before practicing the clean Patronus wand sweep. No pressure is placed on corporeal results—steadiness and emotional clarity come first.',
          steps: [
            'Have students rest wands on desks, close their eyes for twenty calm seconds, and recall a single vivid memory rich with joy, pride, or belonging.',
            'Open eyes while holding that feeling steadily, step into balanced stance, and execute a smooth clockwise sweep calling "Expecto Patronum!" cleanly.',
            'Pair up briefly to critique pacing only: did your partner rush the incantation before their breath settled, or let the memory hold steady through the sweep?',
          ],
          stretchChallenge:
            'Ask pairs to test how quickly they can re-anchor their chosen memory after a sudden loud clap disrupts their quiet focus—mimicking Dementor chill hitting mid-corridor.',
        },
        closing: {
          meCommands: [
            {
              label: 'Brighten the sconces',
              command: '/me flicks the wall sconces back to warm amber glow and rolls up the cautionary scroll on Raczidian.',
            },
          ],
          reviewQA: [
            {
              question: 'Why can a corporeal Patronus occasionally change its animal form later in a wizard’s life?',
              answer: 'A profound emotional upheaval, bereavement, or deep love can reshape a person’s inner spirit, altering the guardian form their magic reflects.',
            },
            {
              question: 'What separates a non-corporeal silver shield from a corporeal Patronus?',
              answer: 'Non-corporeal silver vapor blocks creatures briefly, whereas a fully formed corporeal Patronus charges them back and can even deliver spoken messages.',
            },
          ],
          homework:
            'Write a private journal paragraph describing your strongest anchor memory and note two sensory details—sound, warmth, or smell—that bring it back instantly.',
          takeaway:
            'Hope is not soft sentiment—when forged into Expecto Patronum, one true memory stands stronger than any shadow.',
        },
      },
      {
        id: 'da-34-2',
        title: 'Werewolf Lore, Silver & Full-Moon Containment',
        canon: 'Ministry Lycanthropy Records · Lunar Cycle & Bite First Aid',
        opening: {
          meCommands: [
            {
              label: 'Unroll lunar phase chart',
              command: '/me unrolls a silver-inked lunar calendar marking the three tense nights surrounding every full moon.',
            },
            {
              label: 'Set out silver tongs',
              command: '/me lays a pair of tarnished silver apothecary tongs beside a stoppered vial of dittany essence and powdered silver.',
            },
          ],
          hook:
            '"Forget Muggle tavern tales about silver bullets and garlic wreaths—half of them will get a careless wizard killed faster than an angry wolf. Silver will not shoot a werewolf down, though powdered silver mixed with dittany can save a bite victim from bleeding out. Tonight we separate dangerous myth from Ministry fact, and honor the brewer who changed werewolf lives forever."',
          context:
            'O.W.L.-track students must separate terrifying tavern superstition from real lunar-cycle defense and bite treatment. Understanding both true hazard and basic human decency prevents panic across British parishes.',
          warmupPrompt: {
            question: 'When can a werewolf actually pass lycanthropy on to another person?',
            answer: 'Only through a bite while fully transformed under the full moon; bites in human form leave cursed marks, not full lycanthropy.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace full-moon window',
              command: '/me circles the central bright disc on the lunar chart and underlines the seven preceding days in blue chalk.',
            },
            {
              label: 'Compare bite vs. claw',
              command: '/me points out two distinct Ministry medical illustrations contrasting jagged claw scars with contagious bite marks.',
            },
          ],
          points: [
            {
              heading: 'Transmission & Cursed Scars',
              detail:
                'Lycanthropy passes solely when a fully transformed werewolf bites a victim beneath the full moon, mingling blood and saliva. Claw wounds or bites delivered outside transformation cause stubborn cursed scars that refuse ordinary healing, yet do not turn the victim into a werewolf.',
            },
            {
              heading: 'Quarantine & Humane Isolation',
              detail:
                'Without any known 1890 elixir able to preserve human reason during a transformation, responsible sufferers retreat beforehand behind reinforced stone, bolted oak, or forest wards far from populated lanes until sunrise.',
            },
            {
              heading: 'Containment Over Melee',
              detail:
                'Should you ever confront an unmedicated, transformed werewolf in the wild, never attempt hand-to-hand bravado or rely on Muggle silver myths. Prioritize high ground, solid stone barriers, containment wards, and swift escape—remembering that silver plus dittany seals bites afterward.',
            },
            {
              heading: 'Prejudice Beyond the Moon',
              detail:
                'Throughout the rest of the month, werewolves are ordinary people indistinguishable from any neighbor. Harsh social prejudice—tracing back to the failed 1637 Code of Conduct—drives many peaceful sufferers into destitution and isolated hiding.',
            },
          ],
          pitfall: {
            mistake: 'Assuming a werewolf is monstrous all month long—or believing waving a silver candlestick drives a transformed beast away.',
            correction: 'Respect the three-day full-moon danger window with firm barriers and escape routes, while treating human sufferers fairly outside the lunar peak.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Host rapid myth quiz',
              command: '/me taps the lunar chart rhythmically while firing crisp true-or-false claims across the classroom.',
            },
            {
              label: 'Model containment triage',
              command: '/me sketches a hilltop watchtower beside a dense forest edge to frame the class’s tactical survival choices.',
            },
          ],
          activityTitle: 'Lycanthropy Myth-Buster & Escape Drill',
          setup:
            'Students test their Ministry lore in a brisk myth-versus-fact callout before mapping a practical escape plan for an unmedicated full-moon encounter.',
          steps: [
            'Quiz the room rapidly on four statements: crescent-moon infection (False), ordinary aconite tinctures curing lycanthropy (False), silver bullets killing werewolves (False), and powdered silver with dittany sealing bites (True).',
            'Split into pairs to plan the safest 10-second response if howling erupts near a woodland footpath on full-moon night: climb high stone, seal heavy oak doors, or break sightlines quietly.',
            'Have two pairs explain aloud why driving a peaceful human werewolf out of honest lodging worsens full-moon risks by forcing dangerous wandering away from secure stone shelters.',
          ],
          stretchChallenge:
            'Ask students why powdered silver and dittany seal the wound without lifting lycanthropy—and why community vigilance keeps lanes safe.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cap the sample vial',
              command: '/me settles a weighted brass cap over the silver-and-dittany demonstration vial and rolls the silver lunar chart shut.',
            },
          ],
          reviewQA: [
            {
              question: 'Why does driving suspected werewolves into isolation outside villages increase full-moon danger?',
              answer: 'Destitute sufferers forced onto open moors lack locked stone shelters, increasing accidental full-moon encounters.',
            },
            {
              question: 'What is the proper emergency treatment for a werewolf bite wound?',
              answer: 'Pack fresh wounds immediately with a mixture of powdered silver and dittany to seal the tear and stem bleeding.',
            },
          ],
          homework:
            'Write five inches on parchment summarizing true full-moon risks, secure stone containment, and the silver-and-dittany bite treatment.',
          takeaway:
            'Knowledge conquers superstition—stone barriers save lives, silver and dittany heal wounds, and fairness prevents needless tragedy.',
        },
      },
      {
        id: 'da-34-3',
        title: 'Dark Detectors & Their Blind Spots',
        canon: 'Auror Field Manual · Sneakoscope, Foe-Glass, Secrecy Sensor',
        opening: {
          meCommands: [
            {
              label: 'Spin the Sneakoscope',
              command: '/me sets a polished brass Pocket Sneakoscope whistling noisily in dizzying circles beside a clouded Foe-Glass.',
            },
            {
              label: 'Wave a Secrecy Sensor',
              command: '/me holds up a twisted golden aerial that shivers wildly the moment a student shifts nervously in the back row.',
            },
          ],
          hook:
            '"Listen to that shrill little whistle—either someone in this room hid a Fanged Frisbee under their robes, or someone bought a cheap knockoff in Diagon Alley. Aurors carry Dark Detectors because human eyes miss traps, yet every single detector has glaring blind spots. Trust a spinning brass toy over your own wits, and a clever enemy will walk right past it."',
          context:
            'Third- and fourth-years frequently encounter Pocket Sneakoscopes, Foe-Glasses, and school-gate Secrecy Sensors. Learning how each device works—and exactly how disguised foes fool them—sharpens O.W.L.-level vigilance.',
          warmupPrompt: {
            question: 'Why do Secrecy Sensors vibrate almost nonstop inside a crowded Hogwarts corridor?',
            answer: 'Because they react to any concealment or white lie, and dozens of students constantly hide snacks, late essays, or small secrets.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Point at the Foe-Glass',
              command: '/me tilts the clouded Foe-Glass toward the doorway so faint blurred shapes drift across its dark surface.',
            },
            {
              label: 'Chalk detector limits',
              command: '/me writes three headings across the slate—Sneakoscope, Foe-Glass, Secrecy Sensor—with "Blind Spot" underlined below each.',
            },
          ],
          points: [
            {
              heading: 'Sneakoscope Deception Triggers',
              detail:
                'A Sneakoscope lights up, spins, and whistles whenever someone untrustworthy is nearby or practicing deception. Cheap pocket models are notoriously twitchy, triggering off harmless pranks or even an oblivious beetle hiding inside someone’s pocket.',
            },
            {
              heading: 'Reading the Foe-Glass',
              detail:
                'A Foe-Glass reveals the owner’s enemies as dark shadowy forms that sharpen into clear faces as danger draws closer. However, it cannot clarify who stands behind a Polyjuice disguise or an Obliviated pawn, and false security invites carelessness.',
            },
            {
              heading: 'Secrecy Sensor Overload',
              detail:
                'Shaped like a quivering golden corkscrew spire, a Secrecy Sensor vibrates sharply when pointed at concealed dark magic or deliberate lies. In bustling public halls or classrooms full of nervous teenagers, its constant buzzing soon becomes useless background noise.',
            },
            {
              heading: 'Vigilance Over Gadgets',
              detail:
                'Auror manuals treat Dark Detectors as helpful secondary alarms, never primary proof. A wizard who ignores footsteps because their Sneakoscope stayed quiet overlooks enemies using honest-believing agents or charmed blindfolds.',
            },
          ],
          pitfall: {
            mistake: 'Ignoring suspicious behavior because your Pocket Sneakoscope stayed silent—or assuming every whistle proves a Dark plot.',
            correction: 'Cross-check every alarm with your own eyes, ears, and exit awareness before drawing conclusions.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Stage the Foe-Glass riddle',
              command: '/me turns the Foe-Glass mirror sharply toward an empty corner behind the lectern to spark immediate suspicion.',
            },
            {
              label: 'Poll pair theories',
              command: '/me steps down the aisle, collecting quick deductions from pairs before confirming how disguises fool magical mirrors.',
            },
          ],
          activityTitle: 'The Empty-Room Foe-Glass Case',
          setup:
            'Pairs analyze an Auror field puzzle involving contradictory detector readings and design a brief two-step verification routine without relying on gadgets alone.',
          steps: [
            'Pose the core puzzle: "Your Foe-Glass shows crystal-clear enemy faces right behind your shoulder, yet the room looks empty and your Sneakoscope sits dead quiet. What could be happening?"',
            'Give pairs ninety seconds to brainstorm possibilities—such as an Invisibility Cloak, an enchanted trunk nearby, or a Disillusioned stalker believing they are on an honest errand.',
            'Have pairs demonstrate the physical check they perform next: angle toward a wall corner so nothing can flank from behind, cast Homenum Revelio or sweep a light beam, and verify exits.',
          ],
          stretchChallenge:
            'Ask how an enemy under Imperius or Polyjuice Potion might pass right beneath a Secrecy Sensor if they genuinely forgot they were smuggling a cursed item.',
        },
        closing: {
          meCommands: [
            {
              label: 'Mute the brass whistle',
              command: '/me wraps the whistling Sneakoscope inside a velvet pouch and sets a dark cover cloth across the Foe-Glass.',
            },
          ],
          reviewQA: [
            {
              question: 'Why must a Dark Detector never replace genuine human vigilance in the field?',
              answer: 'Gadgets have blind spots—cheap models cry wolf, crowded rooms swamp Secrecy Sensors, and clever disguises or Obliviated couriers slip past unflagged.',
            },
            {
              question: 'What visual cue inside a Foe-Glass warns that danger has moved from distant to immediate?',
              answer: 'The shadowy figures inside the glass stop drifting dimly and sharpen into crisp, recognizable faces.',
            },
          ],
          homework:
            'Build a comparison table covering Sneakoscope, Foe-Glass, and Secrecy Sensor: trigger condition, appearance, and top blind spot.',
          takeaway:
            'Instruments whisper clues, yet only a sharp mind catches what a brass needle cannot see.',
        },
      },
      {
        id: 'da-34-4',
        title: 'Dementors, Azkaban & Chocolate Lore',
        canon: 'Ministry Restricted Archives · Fortress of Azkaban / Ekrizdis',
        opening: {
          meCommands: [
            {
              label: 'Set out Honeydukes bar',
              command: '/me places a neat square of dark Honeydukes chocolate on the lectern beside a yellowed sea chart of the North Sea.',
            },
            {
              label: 'Trace the cold mist',
              command: '/me draws a ring of pale chalk around a blank patch of ocean labeled Unplottable to mark Azkaban’s hidden reef.',
            },
          ],
          hook:
            '"Long before Azkaban held a single Ministry prisoner, an Unplottable island fortress in the North Sea hid the foulest secrets of a forgotten Dark wizard named Ekrizdis. When his wards finally fell after his death, Ministry investigators broke inside—and recoiled from the teeming, rotting things waiting in the dark. Today we trace where Dementors come from, how they hunt, and why the Hospital Wing Matron never runs short on chocolate."',
          context:
            'Third- and fourth-years need accurate Ministry history and first-aid awareness alongside Patronus drills. Knowing the physical signs of Dementor proximity prevents panic and protects collapsed allies after exposure.',
          warmupPrompt: {
            question: 'What two physical signs warn you a Dementor is approaching before its black cloak appears?',
            answer: 'Biting unnatural frost coating nearby surfaces and a sudden hollow wave of creeping despair.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Show Azkaban archive plate',
              command: '/me turns over a restricted-archive engraving showing jagged black stonework rising out of grey North Sea swells.',
            },
            {
              label: 'Break chocolate squares',
              command: '/me snaps a crisp bar of dark chocolate neatly into clean squares along the foil wrapper.',
            },
          ],
          points: [
            {
              heading: 'Ekrizdis & Azkaban’s Origin',
              detail:
                'In the fifteenth century, a deranged Dark wizard called Ekrizdis concealed an island fortress under Unplottable charms, luring and torturing Muggle sailors inside. After his death, those wards dissolved and horrified Ministry wizards found the festering halls infested with Dementors.',
            },
            {
              heading: 'Amortal Soul-Feeders',
              detail:
                'Dementors are blind, hooded amortal non-beings that drain every warm memory and shred of happiness from anyone nearby, forcing victims to relive their worst trauma. Left unchecked, they lower their hoods to deliver the Dementor’s Kiss—sucking out a victim’s soul and leaving an empty living shell.',
            },
            {
              heading: 'Sensory Warning Signs',
              detail:
                'Because Dementors glide silently through darkness, nature announces them first. Air chills sharply enough to frost windowpanes and puddles, torches dim toward blue embers, and every cheerful thought drains out like cold bathwater.',
            },
            {
              heading: 'Chocolate Recovery Protocol',
              detail:
                'No jinx, stunner, or fire curse harms a Dementor—only Expecto Patronum forces them to retreat. Afterward, real chocolate restores physical warmth, steadies trembling hands, and lifts the lingering chill after exposure far better than ordinary tea.',
            },
          ],
          pitfall: {
            mistake: 'Trying to blast an advancing Dementor with Stupefy, Reducto, or Incendio while frost already creeps over your boots.',
            correction: 'Hold steady, bypass attack spells completely, anchor one vivid happy memory, and cast Expecto Patronum—then administer chocolate once safe.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Cue frost symptoms',
              command: '/me exhales sharply into the cool air and mimics frost spidering down a nearby windowpane.',
            },
            {
              label: 'Guide recovery drill',
              command: '/me kneels beside a volunteer pretending to shiver from exposure, modeling calm steady reassurance and warmth checks.',
            },
          ],
          activityTitle: 'Proximity Alert & Exposure Triage',
          setup:
            'Pairs practice spotting early Dementor warning cues and running rapid post-exposure recovery while keeping Expecto Patronum ready as the sole true defense.',
          steps: [
            'Announce environmental cues one by one ("Breath clouds inside the corridor!", "Torches shrink to blue sparks!", "Old grief floods your thoughts!") while pairs identify the threat immediately.',
            'Have Partner A simulate dropping to one knee from sudden Dementor chill while Partner B raises a calm protective Patronus stance between them and the doorway.',
            'Once the imaginary threat retreats, Partner B assists Partner A upright, wraps a warm cloak around their shoulders, and offers a square of chocolate while checking breathing.',
          ],
          stretchChallenge:
            'Ask why Ministry officials in 1718 debated destroying Azkaban altogether—and what tragic fear of unleashing homeless Dementors across mainland Britain kept the prison open.',
        },
        closing: {
          meCommands: [
            {
              label: 'Pack the archive chart',
              command: '/me folds the North Sea chart neatly over the engraving and wraps the remaining chocolate squares back in silver foil.',
            },
          ],
          reviewQA: [
            {
              question: 'Why can Dementors never be slain outright, only driven back from an area?',
              answer: 'Like Boggarts, they are amortal non-beings born from decay and despair rather than living flesh; only Expecto Patronum repels them.',
            },
            {
              question: 'Why does the Hospital Wing Matron keep large stores of chocolate ready whenever Dementors patrol near Hogwarts?',
              answer: 'Chocolate acts as a genuine restorative after Dementor chill, quickly warming shaken survivors and easing lingering shock.',
            },
          ],
          homework:
            'Write five inches summarizing Azkaban’s fifteenth-century discovery under Ekrizdis and explaining why Patronuses and chocolate serve two completely different roles.',
          takeaway:
            'Read the frost before the hood appears, answer despair with Expecto Patronum, and mend the cold afterward with warmth and chocolate.',
        },
      },
      {
        id: 'da-34-5',
        title: 'Kappas & Erklings',
        canon: 'Dark Forces Guide · Japanese Water Demons & Black Forest Pests',
        opening: {
          meCommands: [
            {
              label: 'Place a fresh cucumber',
              command: '/me sets a crisp green cucumber squarely atop the oak lectern, waiting calmly for puzzled whispers to ripple across the desks.',
            },
            {
              label: 'Unpin twin creature plates',
              command: '/me pins a scaly green Kappa sketch beside an engraving of a cackling woodland Erkling among pine trees.',
            },
          ],
          hook:
            '"Look at this humble salad vegetable on my desk. If you ever wade carelessly into a shallow Japanese river and feel scaly webbed fingers tighten around your throat, that cucumber may save your life—provided you carved your name onto the rind first. Today we travel beyond British lakes to compare cunning Kappas with the cackling Erklings of the German Black Forest."',
          context:
            'O.W.L. Dark Creature questions love testing international hazards beyond familiar British pests. Mastering Kappa head-water mechanics and Erkling vocal lures prepares you for global travel and written exams alike.',
          warmupPrompt: {
            question: 'What single anatomical feature gives a Japanese Kappa all of its unnatural strength?',
            answer: 'A shallow hollow atop its skull filled with water.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate a deep bow',
              command: '/me folds smoothly at the waist in a formal polite bow, tilting the crown of the head well forward.',
            },
            {
              label: 'Trace a forest trail',
              command: '/me draws winding pine paths on the slate and taps a dart-shaped chalk arrow beside a child’s footprints.',
            },
          ],
          points: [
            {
              heading: 'Kappas & Skull Hollows',
              detail:
                'Kappas are scaly, monkey-like Japanese water demons with webbed hands that creep out of shallow ponds to strangle waders. Every drop of their terrifying strength relies on water held inside a shallow basin atop their skull; drain that basin and they become helpless.',
            },
            {
              heading: 'Two Ways to Defeat Kappas',
              detail:
                'First, toss a Kappa a cucumber carved with your own name—tradition binds it not to harm a person whose named offering it accepts. Second, bow deeply and politely; bound by odd etiquette, the Kappa bows back, spilling its precious head-water onto the riverbank.',
            },
            {
              heading: 'Black Forest Erklings',
              detail:
                'Erklings are three-foot-tall elfish creatures native to Germany’s Black Forest with shrill, infectious cackling laughter. They delight in mimicking playmates to lure lone children off forest trails before firing stinging darts from ambush.',
            },
            {
              heading: 'Ministry Enforcement Success',
              detail:
                'Whereas Kappas remain an everyday river hazard in rural Japan, strict German Ministry tracking and protective ward sweeps over recent centuries have made wild Erkling attacks extraordinarily rare today.',
            },
          ],
          pitfall: {
            mistake: 'Trying to wrestle a Kappa inside waist-deep water—or chasing cheerful giggling through deep German pines.',
            correction: 'Keep out of unfamiliar pond reeds, trick any Kappa into bowing on dry ground, and treat isolated woodland giggles as an ambush warning.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lead the bowing drill',
              command: '/me steps opposite the front row pretending to snarl like a riverbank Kappa until students bow smoothly.',
            },
            {
              label: 'Test vocal lure reactions',
              command: '/me cups one hand and lets out a sharp, eerie woodland giggle from behind the tall cupboard to test class discipline.',
            },
          ],
          activityTitle: 'The Polite Bow & Forest Discipline Drill',
          setup:
            'Pairs practice the calm Kappa etiquette trick—keeping eyes up so you spot when its skull water spills—followed by quick decision drills against Erkling vocal lures.',
          steps: [
            'In pairs, Partner A crouches as a scaly Kappa guarding a river crossing while Partner B halts well clear of the water’s edge, checks a pocket for a carved cucumber, and offers a crisp, deep bow.',
            'Partner A mimics bowing back—spilling imaginary skull water—while Partner B immediately steps sideways out of reach rather than standing still to celebrate.',
            'On the professor’s sudden cackle from the side wall, students snap into guard stance facing the sound rather than walking blindly forward toward an Erkling dart ambush.',
          ],
          stretchChallenge:
            'Ask students how a Grindylow from Lesson 2 compares with a Kappa: both are water-dwelling stranglers, yet one breaks at the fingers while the other fails through manners and skull water.',
        },
        closing: {
          meCommands: [
            {
              label: 'Tuck cucumber away',
              command: '/me sets the green cucumber inside a wicker basket and rolls up both the Kappa and Erkling field plates.',
            },
          ],
          reviewQA: [
            {
              question: 'What happens to a Kappa’s physical strength the moment the water in its skull hollow spills out?',
              answer: 'Its unnatural strength drains away instantly, leaving it weak and unable to strangle waders.',
            },
            {
              question: 'How do German Erklings lure targets into range of their darts?',
              answer: 'They hide behind forest pines and utter high-pitched, infectious giggles to entice wandering children off safe paths.',
            },
          ],
          homework:
            'Write a comparison paragraph contrasting Japanese Kappas and British Grindylows across habitat, attack style, and exact escape trick.',
          takeaway:
            'Know your creature’s weakness before you step in—politeness empties a Kappa, while steady skepticism foils an Erkling’s laugh.',
        },
      },
      {
        id: 'da-34-6',
        title: 'Stunning Spell (Stupefy) & Rennervate',
        canon: 'Dueling Club Protocol · Stupefy / Rennervate',
        opening: {
          meCommands: [
            {
              label: 'Mark chest target',
              command: '/me pins a crisp white linen square directly onto the center chest of the stuffed canvas dueling dummy.',
            },
            {
              label: 'Demonstrate sharp thrust',
              command: '/me steps cleanly forward with a level wand jab, calling "Stupefy!" before drawing a calm upward recovery loop.',
            },
          ],
          hook:
            '"Ask any trained Auror which offensive spell sees the most honest field work, and nine out of ten will name Stupefy. One clean scarlet bolt knocks a dangerous foe unconscious without leaving broken bones or dark scars. Yet power demands accountability: in this classroom, nobody earns the right to stun a partner unless they already master Rennervate to wake them cleanly afterward."',
          context:
            'Third- and fourth-years advance from disarming drills into live immobilization spells. Pairing Stupefy discipline with prompt Rennervate recovery keeps Dueling Club practice safe and prevents dangerous multi-spell accidents.',
          warmupPrompt: {
            question: 'Why is Stupefy preferred over cutting or blasting spells in magical law enforcement?',
            answer: 'It renders a target immediately unconscious for safe arrest without causing permanent bodily wounds.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare target lines',
              command: '/me draws a chalk arrow pointing straight to center mass rather than narrow limbs or shifting heads.',
            },
            {
              label: 'Model Rennervate tap',
              command: '/me steps quietly over to the fallen practice cushion and delivers a gentle upward flick calling "Rennervate!"',
            },
          ],
          points: [
            {
              heading: 'Clean Center-Mass Targeting',
              detail:
                'Stupefy launches a bright jet of red light that knocks a living target straight into unconsciousness. Because arms and heads weave quickly during a duel, aiming squarely at the torso gives the straightest bolt trajectory and cleanest follow-through.',
            },
            {
              heading: 'Danger of Stacked Stunners',
              detail:
                'A single Stunning Spell is non-lethal on a healthy adult, yet multiple Stunning Spells striking the same chest simultaneously—especially against older or frail victims—can stop a heart or cause fatal shock. Always coordinate fire with allies rather than piling bolts together.',
            },
            {
              heading: 'Mandatory Rennervate Pairing',
              detail:
                'Rennervate—the Reviving Charm—snaps an unconscious victim briskly back to alertness once the threat has passed. Every dueling partner must drill Rennervate before ever aiming Stupefy in live rounds.',
            },
            {
              heading: 'Catch & Fall Awareness',
              detail:
                'An unconscious duelist drops like wet laundry wherever they stand. In training halls, always confirm padded mats lie behind your partner before calling live Stupefy, preventing skull bruises on hard flagstones.',
            },
          ],
          pitfall: {
            mistake: 'Four defenders panicking and blasting Stupefy simultaneously at one cornered chest—or stunning a friend near stone steps.',
            correction: 'Call targets clearly ("Mine!") so only one bolt flies per foe, check the floor behind them, and keep Rennervate ready.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lead slow-motion cadence',
              command: '/me counts out a slow, crisp "Step, sight chest, Stupefy—check floor—Rennervate!" rhythm across the facing lines.',
            },
            {
              label: 'Check follow-through height',
              command: '/me walks beside the dueling mat ensuring students drive wands straight level instead of dipping downward mid-cast.',
            },
          ],
          activityTitle: 'Stun & Revive Accountability Drill',
          setup:
            'Pairs run slow-motion dry drills over padded mats, uniting clean Stupefy posture with immediate target-safety checks and calm Rennervate recovery.',
          steps: [
            'Line pairs up across padded mats; Partner A verifies clear landing space behind Partner B before stepping into side-on stance.',
            'On cue, Partner A delivers a crisp, level center-mass thrust calling "Stupefy!" while Partner B drops gently backward onto the mat in controlled collapse.',
            'Partner A immediately approaches safely, checks breathing calmly, sweeps a firm upward wand flick calling "Rennervate!", and helps Partner B regain balance.',
          ],
          stretchChallenge:
            'Run a two-on-one coordination test: two students stand beside each other while one dummy threat charges—require them to call who casts Stupefy and who covers with Protego so two red bolts never collide on one chest.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll the practice mats',
              command: '/me stacks the padded canvas dueling mats neatly along the wainscoting and removes the linen chest square.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is hitting one target with four Stunning Spells at the same instant extremely dangerous?',
              answer: 'Multiple simultaneous Stunning Spells deliver massive magical shock to the heart and chest, which can prove fatal.',
            },
            {
              question: 'What must every student verify before casting Stupefy during friendly dueling practice?',
              answer: 'Check that padded floor space lies behind your partner and ensure you can cast Rennervate cleanly afterward.',
            },
          ],
          homework:
            'Write a brief Dueling Stance & Safety Review noting why center-mass aim improves Stupefy accuracy and listing two rules for coordinating team stunners.',
          takeaway:
            'Stupefy ends a fight cleanly only when backed by disciplined aim, coordinated fire, and steady Rennervate care.',
        },
      },
      {
        id: 'da-34-7',
        title: 'Impedimenta & Petrificus Totalus',
        canon: 'Tactical Immobilization · Impediment Jinx & Full Body-Bind',
        opening: {
          meCommands: [
            {
              label: 'Freeze mid-stride',
              command: '/me strides briskly forward three paces, then snaps both arms and boots rigidly shut like a fallen marble statue.',
            },
            {
              label: 'Contrast pace vs. lock',
              command: '/me chalks a slowing zigzag beside a stiff vertical bar to contrast slowing momentum against full bodily arrest.',
            },
          ],
          hook:
            '"Imagine a charging Erumpent—or a sprinting attacker—closing distance across a narrow courtyard. Slowing them down for three precious seconds buys you an escape route; snapping their arms tight to their sides ends their spellcasting altogether. Today you compare two non-lethal crowd-control classics: the Impediment Jinx and the Full Body-Bind."',
          context:
            'O.W.L.-track duelists need flexible non-lethal options between light tripping jinxes and full unconsciousness. Choosing accurately between Impedimenta and Petrificus Totalus separates sharp tacticians from clumsy casters.',
          warmupPrompt: {
            question: 'When a target is hit by Petrificus Totalus, do they lose consciousness like someone hit with Stupefy?',
            answer: 'No—their limbs snap rigidly together, yet they remain wide awake, breathing, and able to see and hear everything around them.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace the Impediment sweep',
              command: '/me draws a sharp horizontal barrier sweep through the air while speaking "Impedimenta!" firmly.',
            },
            {
              label: 'Show safe catch angle',
              command: '/me demonstrates bracing a wooden dummy’s shoulders gently so a rigid statue-like fall never cracks against stone.',
            },
          ],
          points: [
            {
              heading: 'Momentum Control with Impedimenta',
              detail:
                'Impedimenta—the Impediment Jinx—slows, trips, freezes, or knocks backward any charging opponent or creature for several crucial seconds. Because it hits fast and broadens easily against large targets, it shines whenever you need instant distance against speed.',
            },
            {
              heading: 'Lockdown via Petrificus Totalus',
              detail:
                'The Full Body-Bind Curse snaps an opponent’s arms stiffly to their flanks and locks their legs together like a wooden plank. While the victim topples helplessly, they stay fully conscious, breathing normally and hearing every word spoken nearby.',
            },
            {
              heading: 'Tactical Non-Lethal Choice',
              detail:
                'Both spells allow you to neutralize threats or capture fleeing suspects safely without causing burns or lethal harm. Choose Impedimenta to stall heavy momentum mid-charge, and Petrificus Totalus when you need a prisoner completely immobilized for transport.',
            },
            {
              heading: 'Protecting Rigid Falls',
              detail:
                'Because someone bound by Petrificus Totalus cannot stick out an elbow to break a fall, they tip over onto stone floors like a felled timber. Watch drop zones near staircases or table corners, and release with Finite promptly once secured.',
            },
          ],
          pitfall: {
            mistake: 'Casting Petrificus Totalus on someone standing at the top of a stone stairwell—or spilling sensitive team plans aloud right beside a bound prisoner.',
            correction: 'Guide or cushion rigid falls away from hazards, and remember a petrified captive still hears every word you say.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Call charging scenarios',
              command: '/me paces rapidly along the classroom border while calling out changing target speeds and hallway hazards.',
            },
            {
              label: 'Inspect safe-talk discipline',
              command: '/me pauses beside pairs acting out captured targets, reminding captors not to whisper rescue routes beside conscious ears.',
            },
          ],
          activityTitle: 'Momentum vs. Lockdown Drill',
          setup:
            'Students respond to dynamic tactical prompts by selecting either Impedimenta or Petrificus Totalus, then practicing safe fall awareness and prisoner-quiet discipline.',
          steps: [
            'Call Threat 1 ("Heavy beast charging fast down a mud slope!") and have students sweep a crisp "Impedimenta!" to buy distance and step laterally.',
            'Call Threat 2 ("Captured thief cornered safely on flat carpet, still trying to reach a pocket!") and drill "Petrificus Totalus!" cleanly.',
            'Have Partner A act frozen stiff on the floor while Partner B practices two smart post-bind habits: checking clear head space and staying silent about next tactical moves.',
          ],
          stretchChallenge:
            'Ask how a caster should reverse Petrificus Totalus safely on an injured friend—and why lowering someone onto a soft surface before casting Finite prevents another jolt.',
        },
        closing: {
          meCommands: [
            {
              label: 'Clear the floor diagram',
              command: '/me wipes the zigzag and vertical bar off the slate board and returns the wooden dummy cleanly to its corner.',
            },
          ],
          reviewQA: [
            {
              question: 'Can a person immobilized by Petrificus Totalus still see and hear everything happening around them?',
              answer: 'Yes—unlike Stupefy, the Full Body-Bind leaves the victim fully conscious and aware while locking their limbs rigid.',
            },
            {
              question: 'Why is Impedimenta usually a better first reaction against a fast-charging creature?',
              answer: 'It disrupts heavy forward speed across several vital seconds immediately, buying room to reposition or cast deeper defenses.',
            },
          ],
          homework:
            'Draft a tactical three-way comparison chart covering Stupefy, Impedimenta, and Petrificus Totalus: consciousness, duration, best situation, and fall hazard.',
          takeaway:
            'Slow the charge with Impedimenta, lock the threat with Petrificus Totalus, and never forget that a bound prisoner still has ears.',
        },
      },
      {
        id: 'da-34-8',
        title: 'Vampires & Garlic Myths',
        canon: 'Dark Creature Law · Guidelines for the Treatment of Non-Wizard Part-Humans',
        opening: {
          meCommands: [
            {
              label: 'Display garlic & treaty',
              command: '/me sets a braided white bulb of pungent garlic beside a leather-bound copy of the Ministry’s Part-Human Guidelines.',
            },
            {
              label: 'Open the 1811 scroll',
              command: '/me unrolls an 1811 classification parchment showing Centaur, Goblin, and Vampire registry seals.',
            },
          ],
          hook:
            '"Step outside Muggle melodrama for ten minutes: Vampires are not mindless bats flapping out of castle towers waiting for wooden stakes. They are intelligent, sentient nocturnal beings protected by strict Ministry treaties—and attacking a peaceful Vampire on sight is a serious crime. Yet strong garlic genuinely repels them, and sunlight spells remain vital if a rogue ever turns hostile."',
          context:
            'O.W.L. Defence tests wizarding law alongside creature defense. Distinguishing peaceful treaty-bound Beings from genuine nocturnal threats keeps students safe, lawful, and immune to silly Muggle folklore.',
          warmupPrompt: {
            question: 'Under Ministry law, why is hunting or hexing a peaceful Vampire on sight illegal?',
            answer: 'Because Vampires are sentient part-human Beings protected under Ministry treaties unless they commit an actual attack.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Crack a garlic clove',
              command: '/me crushes a single garlic clove lightly between brass mortar stones so a sharp scent drifts across the front desks.',
            },
            {
              label: 'Trace sunlight defense',
              command: '/me raises the wand tip slightly overhead to remind students of dazzling sunlight-grade brilliance.',
            },
          ],
          points: [
            {
              heading: 'Sentient Beings Under Law',
              detail:
                'Vampires are pale, fanged, immortal-leaning nocturnal beings bound by Ministry laws such as the Guidelines for the Treatment of Non-Wizard Part-Humans. Most live discreetly on animal blood or polite social arrangements and never trouble wizards.',
            },
            {
              heading: 'The 1811 Being Dispute',
              detail:
                'When Minister Grogan Stump redefined "Beings" in 1811 as creatures with intelligence enough to share wizarding law, Centaurs famously refused shared classification with Vampires and Hags—choosing Beast status instead rather than sitting beside blood-drinkers.',
            },
            {
              heading: 'Real Sensitivities vs. Stakes',
              detail:
                'Wooden stakes through the heart are largely theatrical Muggle folklore. By contrast, acute olfactory sensitivity makes pungent garlic genuinely nauseating and repellent to Vampires, creating an effective non-violent barrier around doorways.',
            },
            {
              heading: 'Bright Light Against Rogues',
              detail:
                'True sunlight blisters and severely weakens Vampires. In the rare event a rogue Vampire lunges inside a darkened alley, cast Lumos Solem immediately to force them shielding their eyes and retreating, giving you room to flee.',
            },
          ],
          pitfall: {
            mistake: 'Drawing your wand to hex an eccentric pale guest at a Hogsmeade party—or relying on a wooden chair leg instead of Lumos Solem.',
            correction: 'Keep calm, stay polite unless directly threatened, and rely on distance, garlic barriers, or sunlight-grade light spells if attacked.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pose legal judgment prompts',
              command: '/me taps the Ministry treaty leather loudly before reading out three realistic Hogsmeade street encounters.',
            },
            {
              label: 'Check light-flare posture',
              command: '/me walks along the desks confirming students shield their own eyes properly while drilling rapid Lumos Solem retreat steps.',
            },
          ],
          activityTitle: 'Treaty vs. Threat Judgment Drill',
          setup:
            'Students weigh legal etiquette against emergency defense across realistic twilight scenarios, practicing calm de-escalation as well as rapid retreat drills.',
          steps: [
            'Quiz the class on Case 1 ("A pale stranger with faint fangs steps quietly past you in Hogsmeade without approaching")—students call "Peaceful Being—nod politely, keep distance, no hexing!"',
            'Present Case 2 ("A rogue Vampire corners you inside an unlit cellar")—students snap into defensive stance, call "Lumos Solem!", and step smoothly back toward the stairs.',
            'Discuss Case 3 ("Sorting folklore from fact"): students rapidly reject wooden stakes and holy water while naming garlic scent and intense light as genuine deterrents.',
          ],
          stretchChallenge:
            'Ask why wizarding societies permit Vampires like Sanguini to attend social gatherings under chaperone rather than locking them away automatically.',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal the garlic jar',
              command: '/me drops the crushed garlic clove into an airtight apothecary jar and folds the 1811 classification parchment away.',
            },
          ],
          reviewQA: [
            {
              question: 'Why did Centaurs refuse official "Being" status alongside Vampires back in 1811?',
              answer: 'Centaurs objected to sharing legal classification with dark blood-drinking creatures like Vampires and Hags, choosing independent Beast status instead.',
            },
            {
              question: 'What two genuine deterrents repel a hostile Vampire far better than Muggle folklore stakes?',
              answer: 'Strong pungent garlic—which overwhelms their acute senses—and sudden sunlight-grade spells like Lumos Solem.',
            },
          ],
          homework:
            'Create a two-column Fact vs. Myth sheet separating genuine Vampire biology and Ministry law from five Muggle fairy-tale exaggerations.',
          takeaway:
            'Discernment protects both your safety and your standing—never confuse lawful nocturnal Beings with rogue predators, and keep Lumos Solem ready.',
        },
      },
      {
        id: 'da-34-9',
        title: 'Boggart-Banishing Under Pressure',
        canon: 'Applied Fear-Control · Rapid Riddikulus Drills',
        opening: {
          meCommands: [
            {
              label: 'Startle the room',
              command: '/me claps both palms together like a rifle crack, simulating a Boggart bursting straight out of a forgotten trunk.',
            },
            {
              label: 'Point at the tight corner',
              command: '/me steps backward toward a narrow stone wall angle to show how easily panic pins a wizard into a dead end.',
            },
          ],
          hook:
            '"Facing a Boggart in a bright first-year classroom with twenty friends cheering behind you is almost cheerful. Facing one at midnight when a hallway trunk flies open in your face is another test entirely. Adrenaline makes your tongue thick and wipes complicated jokes clean out of your head—unless you drill one instant, unshakeable visual reflex beforehand."',
          context:
            'Third- and fourth-years revisit Riddikulus under simulated ambush shock. Building rapid breath recovery and universal funny twists turns basic first-year theory into real hallway readiness.',
          warmupPrompt: {
            question: 'Why does sudden adrenaline ruin complicated humorous ideas during a surprise Boggart encounter?',
            answer: 'Panic tightens breathing and crowds working memory, making intricate jokes vanish while simple visual reflexes still fire.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Model breath reset',
              command: '/me drops both shoulders visibly, draws one steady low breath, and snaps a clean Riddikulus flick without rushing.',
            },
            {
              label: 'Chalk universal gags',
              command: '/me writes three instant gag templates on the board: "Roller Skates", "Frilly Bonnet", and "Helium Squeak".',
            },
          ],
          points: [
            {
              heading: 'Adrenaline Memory Lock',
              detail:
                'When a Boggart lunges out of a dark broom cupboard unannounced, shock spikes your pulse and steals complex imagination. Expecting yourself to invent a clever story on the spot leaves your wand sputtering blank sparks.',
            },
            {
              heading: 'Pre-Loaded Universal Twists',
              detail:
                'Train one universal comical image—such as wobbling pink roller skates, an oversized floral bonnet, or a squeaky toy voice—that snaps onto almost any frightening shape in half a second. Simplicity always beats cleverness under pressure.',
            },
            {
              heading: 'Breath & Shoulder Reset',
              detail:
                'Fear tightens the throat and squeezes your voice into a gasp, weakening spell articulation. Drop your shoulders one inch, exhale sharply, and deliver "Riddikulus!" cleanly from the diaphragm rather than shrieking.',
            },
            {
              heading: 'Never Back Into Corners',
              detail:
                'Instinct pushes startled students backward until stone walls block their retreat. Sidestep toward open corridor space or call loudly for a companion so the Boggart cannot trap you alone.',
            },
          ],
          pitfall: {
            mistake: 'Stepping straight backward into a dead-end wall while straining to invent a brand-new joke for an unexpected fear.',
            correction: 'Sidestep laterally toward open floor, drop your shoulders, slap your pre-loaded universal gag onto the shape, and cast cleanly.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Fire rapid ambush cues',
              command: '/me snaps fingers briskly at random intervals while calling out sudden fears to test three-second student reflexes.',
            },
            {
              label: 'Coach lateral footwork',
              command: '/me reminds startled casters to step sideways off the imaginary wall line before raising their wands.',
            },
          ],
          activityTitle: 'Three-Second Ambush Gauntlet',
          setup:
            'Students practice reacting within three crisp seconds to surprise fear callouts using one pre-chosen universal twist while stepping laterally out of danger.',
          steps: [
            'Give every student ten seconds to lock onto one personal universal gag (such as roller skates, giant bunny ears, or a banana-peel slip) before the drill begins.',
            'Fire sudden fear prompts across the room ("Acromantula!", "Wailing Banshee!", "Crumbling Cliff Edge!", "Angry Dragon!")—giving students only three seconds to exhale, sidestep, picture the gag, and snap "Riddikulus!"',
            'Swap into rapid partner ambushes: Partner A claps behind a blindfold-free turn and names a fear while Partner B executes the breath-reset and gag twist without freezing.',
          ],
          stretchChallenge:
            'Name an abstract fear like "Failing every O.W.L. exam" and challenge students to turn an abstract dread into a physical cartoon image in under four seconds.',
        },
        closing: {
          meCommands: [
            {
              label: 'Quiet the mock trunk',
              command: '/me taps the chalk gag list once with the pointer and settles calmly back behind the oak lectern.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is pre-rehearsing one universal funny image far stronger than improvising during a Boggart ambush?',
              answer: 'Sudden panic blanks creative thinking, whereas a pre-loaded gag attaches to almost any terrifying shape in a split second.',
            },
            {
              question: 'What should your feet do the instant a Boggart surprises you in a narrow hallway?',
              answer: 'Sidestep toward open exit space or allies rather than backing blindly into a tight dead-end corner.',
            },
          ],
          homework:
            'Write down three reliable backup Riddikulus gags that work equally well on monsters, dark figures, and everyday disasters.',
          takeaway:
            'Breathe low, sidestep clear of corners, and slap your simplest rehearsed laugh straight onto whatever leaps from the dark.',
        },
      },
      {
        id: 'da-34-10',
        title: 'Duelling Etiquette & Shielding',
        canon: 'Official Duelling Protocol · Bow, Pace & Protego',
        opening: {
          meCommands: [
            {
              label: 'Execute formal dueling bow',
              command: '/me brings wand cleanly upright before the brow, executes a crisp formal bow, and glides smoothly back into guard.',
            },
            {
              label: 'Snap up Protego guard',
              command: '/me slices an upward defensive arc across the chest, conjuring a faint shimmering ripple of Shield Charm air.',
            },
          ],
          hook:
            '"Look closely at the difference between a tavern scuffle and a formal magical duel. One starts with wild elbows and cheap shots; the other begins with a respectful bow, three measured paces, and an unshakeable Shield Charm. Watching your opponent’s shoulder half a heartbeat before their wand moves is what turns Protego from lucky guesswork into an iron wall."',
          context:
            'As third- and fourth-years wrap up their O.W.L.-track foundations, official dueling etiquette and split-second Protego timing unite everything learned from stances, Stupefy, and counter-spells into disciplined live combat poise.',
          warmupPrompt: {
            question: 'What physical cue betrays an opponent’s incoming spell half a second before their bolt leaves the wand?',
            answer: 'A subtle tightening of their wand shoulder, elbow draw-back, or sudden focus snap in their eyes.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Pace three duel lengths',
              command: '/me paces three measured heel-to-toe steps back from the center line while keeping eyes locked safely on the opposite wall.',
            },
            {
              label: 'Angle the shield plane',
              command: '/me tilts a flat wooden shield slightly sideways to show how angling Protego deflects bolts clear of allies.',
            },
          ],
          points: [
            {
              heading: 'Formal Bow & Three Paces',
              detail:
                'Every sanctioned wizard’s duel opens with both duelists facing center, raising wands briefly in salute, bowing formally, and stepping back three measured paces. That spacing prevents reckless point-blank collisions and gives both sides clear sightlines.',
            },
            {
              heading: 'Reading Shoulder Telegraphs',
              detail:
                'Nobody fires a clean spell without preparing breath, stance, and wand arm. Watch your opponent’s wand-side shoulder and eyes rather than the wand tip alone—subtle muscle shifts reveal an attack half a beat early so your Protego rises in time.',
            },
            {
              heading: 'Timing & Angling Protego',
              detail:
                'Protego projects an invisible barrier capable of bouncing minor to moderate jinxes, hexes, and curses aside. Raising it constantly drains stamina fast; instead, snap it up sharply on incoming cues and angle your wrist slightly to deflect sparks away from spectators.',
            },
            {
              heading: 'Honor After the Cast',
              detail:
                'Never strike an opponent while they are still bowing, unarmed, or visibly yielding. Dropping your guard early to grin after landing one spell invites a sharp counter-hex from a recovered rival—keep your wand poised until the match closes.',
            },
          ],
          pitfall: {
            mistake: 'Dropping your wand arm prematurely to celebrate a near-miss—or standing rigid waiting to hear the entire incantation before blocking.',
            correction: 'Keep your guard raised until the referee calls halt, and trigger Protego the instant your opponent’s shoulder coils to cast.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Call formal duel openings',
              command: '/me acts as match marshal at center floor, calling "Salute, bow, three paces—on guard!" with crisp authority.',
            },
            {
              label: 'Critique shoulder reads',
              command: '/me signals quietly behind one line of duelists so partners practice reading subtle shoulder drops for Protego timing.',
            },
          ],
          activityTitle: 'Sanctioned Bow & Telegraph Shielding',
          setup:
            'Pairs walk through official dueling protocol from salute to guard, then run non-contact telegraph drills where defenders raise Protego off shoulder cues alone.',
          steps: [
            'Line pairs down the center floor; on the marshal’s command, execute a synchronized wand salute, crisp bow, and three smooth backward paces without turning eyes away.',
            'Attacker A pauses in guard, then subtly tightens their shoulder and begins a slow dry-run cast while Defender B reads the shoulder cue and snaps upward with "Protego!"',
            'Swap attacker and defender roles for three rounds, ending each bout with a controlled wand-lowering salute rather than dropping guard abruptly.',
          ],
          stretchChallenge:
            'Ask how Protego behaves differently against physical objects versus spells—and why deflecting a heavy thrown stool calls for solid footwork behind the shield.',
        },
        closing: {
          meCommands: [
            {
              label: 'Dismiss dueling lines',
              command: '/me bows once in formal courtesy to the class, lowers the wand smoothly, and clears the center floor markers.',
            },
          ],
          reviewQA: [
            {
              question: 'What physical cues warn a watchful duelist that an opponent is about to cast?',
              answer: 'A tightening in the wand shoulder, a drawn-in breath, or a sudden narrowing of the eyes onto a target spot.',
            },
            {
              question: 'Why do official dueling rules mandate three full paces of separation after the opening bow?',
              answer: 'Three paces provide safe reaction space to read telegraphs, sidestep, and angle Protego cleanly without point-blank collisions.',
            },
          ],
          homework:
            'Summarize the complete Official Duelling Protocol in four clean steps—from opening bow through final salute—and note two Shield Charm timing habits.',
          takeaway:
            'True duelists combine courtesy with razor alertness—honor the bow, read the shoulder, and raise Protego on time.',
        },
      },
    ],
    y57: [
      {
        id: 'da-57-1',
        title: 'The Unforgivable Curses (1717 Classification)',
        canon: 'Ministry Law (1717) · Imperius, Cruciatus, Avada Kedavra',
        opening: {
          meCommands: [
            {
              label: 'Chalk the year 1717',
              command: '/me writes the year 1717 in stark white chalk across the slate before underlining three spaces beneath it.',
            },
            {
              label: 'Rest hands squarely',
              command: '/me sets the wand completely down atop the lectern, keeping both hands open and solemn as N.E.W.T. students settle.',
            },
          ],
          hook:
            '"In 1717, the Ministry of Magic drew an iron line across wizarding law. Plenty of Dark curses maim, scar, or blind—yet these three stand apart. Cast any one of them upon another human being, and there is no fine, no second chance, and no appeal: only a one-way journey to a cell in Azkaban for life. At N.E.W.T. level, you study them solely to recognize their mechanisms and survive them."',
          context:
            'Fifth- through seventh-years enter N.E.W.T. theory and Auror-prep survival. Understanding why emotional intent governs the Unforgivables—and how to survive an unblockable Killing Curse—is mandatory advanced defense.',
          warmupPrompt: {
            question: 'What legal penalty automatically follows casting any of the three Unforgivable Curses on another human being?',
            answer: 'An automatic life sentence in Azkaban under the 1717 Ministry classification.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'List the three curses',
              command: '/me chalks Imperio, Crucio, and Avada Kedavra deliberately below 1717 while maintaining a quiet, measured tone.',
            },
            {
              label: 'Point to stone pillars',
              command: '/me gestures toward the thick stone classroom columns to emphasize physical cover over shimmering magical barriers.',
            },
          ],
          points: [
            {
              heading: 'Imperius Curse & Willpower',
              detail:
                'Imperio erases a victim’s judgment under a pleasant floating haze, forcing them to obey every command from theft to murder. Throwing it off demands extraordinary mental clarity—questioning every inner impulse and fighting the warm fog with stubborn will.',
            },
            {
              heading: 'Cruciatus Curse & Sadistic Intent',
              detail:
                'Crucio inflicts agonizing, white-hot torment across every nerve without leaving a single physical mark. Crucially, righteous fury cannot sustain it cleanly; truly casting Crucio demands genuine malice and sadistic delight in watching another suffer.',
            },
            {
              heading: 'Avada Kedavra & Unblockability',
              detail:
                'The Killing Curse bursts in a blinding flash of green light and snuffs out life instantaneously without bodily trace. No Shield Charm, counter-curse, or magical ward can halt it mid-flight—only solid physical obstructions, swift evasion, or ancient sacrificial love.',
            },
            {
              heading: 'Auror Survival Against Green',
              detail:
                'Because Protego shatters uselessly against Avada Kedavra, veteran duelists fight with movement and environment. Conjure thick stone statues, animate heavy furniture into the bolt’s path, duck behind granite pillars, and keep mobile.',
            },
          ],
          pitfall: {
            mistake: 'Assuming a strong Protego blocks every curse in a duel—or believing angry desperation alone lets someone wield Unforgivables cleanly.',
            correction: 'Against Dark duelists, rely on stone cover, transfigured shields, and dodging rather than static Shield Charms.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Frame tactical cover map',
              command: '/me sketches a cramped atrium floor plan showing pillars, marble fountains, and open lanes for tactical debate.',
            },
            {
              label: 'Moderate Auror seminar',
              command: '/me folds arms near the chalkboard, calling on upper-year students to critique each other’s cover and evasion ideas.',
            },
          ],
          activityTitle: 'Auror Survival Seminar: Countering the Unblockable',
          setup:
            'This strictly theoretical N.E.W.T. tactical seminar examines how trained defenders survive encounters where Shield Charms fail outright.',
          steps: [
            'Present the atrium diagram: "A Dark wizard fires green bolts across open marble floor—why does holding Protego get you killed instantly?"',
            'Have students propose three active survival responses in sequence: drop below sightlines, vanish or transfigure solid stone/metal obstructions into the green line, and flank toward cover.',
            'Discuss Imperio resistance: ask students what mental habit helps someone detect the dreamy false calm of Imperio before obeying a dangerous order.',
          ],
          stretchChallenge:
            'Debate why the Ministry temporarily authorized Aurors to use Unforgivable Curses during the First Wizarding War—and what lasting moral cost that policy left behind.',
        },
        closing: {
          meCommands: [
            {
              label: 'Erase the cursed names',
              command: '/me sweeps a damp felt eraser across all three cursed names on the slate until only 1717 remains faintly visible.',
            },
          ],
          reviewQA: [
            {
              question: 'Why did the Ministry classify intent as central to casting the Unforgivable Curses cleanly?',
              answer: 'Because saying the words is not enough—Imperio demands absolute dominance, Crucio requires genuine desire to inflict pain, and Avada Kedavra demands true murderous intent.',
            },
            {
              question: 'Since Protego cannot stop Avada Kedavra, how do skilled duelists survive green bolts in combat?',
              answer: 'By using solid stone cover, evading out of the line of fire, or conjuring physical barriers to intercept the curse.',
            },
          ],
          homework:
            'Write a six-inch analytical essay on the 1717 Classification Law explaining why physical cover beats static shielding against extreme Dark curses.',
          takeaway:
            'Know the law, recognize the intent behind forbidden magic, and trust solid cover and clear will when shields cannot hold.',
        },
      },
      {
        id: 'da-57-2',
        title: 'Occlumency & Legilimency',
        canon: 'Mind Arts · Legilimens · "The mind is not a book"',
        opening: {
          meCommands: [
            {
              label: 'Hold silent eye contact',
              command: '/me stands perfectly still behind the lectern and holds calm, unblinking eye contact across the silent room for five slow seconds.',
            },
            {
              label: 'Close a leather volume',
              command: '/me snaps a thick spellbook shut firmly to illustrate why human memory resists neat page-turning metaphors.',
            },
          ],
          hook:
            '"Drop the lazy Muggle phrase \'mind-reading\' at the door. The human mind is not a tidy bound book waiting for someone to flip to chapter four and read your secrets aloud. It is a churning sea of layered emotions, half-forgotten rooms, and sharp wounds. A Legilimens dives straight into those currents—and only disciplined Occlumency closes the water above their head."',
          context:
            'N.E.W.T. students preparing for Ministry intelligence, Auror work, or sensitive wartime defense must learn mental hygiene. Emotional volatility hands an enemy Legilimens everything you hope to hide.',
          warmupPrompt: {
            question: 'What physical habit greatly strengthens a Legilimens’s ability to slip inside another person’s thoughts?',
            answer: 'Direct, sustained eye contact—because the eyes serve as an unguarded doorway to emotional reaction.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk layered waves',
              command: '/me draws overlapping irregular chalk waves to depict tangled feelings beneath calm surface poise.',
            },
            {
              label: 'Demonstrate breathing stillness',
              command: '/me lowers eyelids briefly, smooths every facial muscle neutral, and exhales without a flicker of tension.',
            },
          ],
          points: [
            {
              heading: 'Navigating Emotional Layers',
              detail:
                'Legilimency does not extract neat printed sentences; it drifts through linked emotions, sensory flashes, and vivid memories. An intruder follows whatever fear, pride, or guilt burns brightest on the surface, especially when holding direct eye contact.',
            },
            {
              heading: 'Emptying the Mind',
              detail:
                'Occlumency seals the mind against external intrusion by releasing strong surface emotion rather than slamming imaginary iron doors. By clearing anger, dread, and frantic denial, you deny the Legilimens any bright thread to tug.',
            },
            {
              heading: 'Why Anger Betrays You',
              detail:
                'Trying to fight a mental probe with rage or panic works like shining a lantern onto the exact memory you want concealed. Every spike of fury or shame illuminates the target chamber immediately.',
            },
            {
              heading: 'Planting False Decoys',
              detail:
                'Grandmasters of Occlumency go beyond emptiness: they layer calm, believable false thoughts right beneath the surface. A skilled intruder walks away convinced they uncovered the truth, never realizing they were steered onto a decoy.',
            },
          ],
          pitfall: {
            mistake: 'Clenching your jaw in fury and desperately thinking "Don’t look at that memory!" while staring straight into a Legilimens’s eyes.',
            correction: 'Soften your gaze slightly, release your grip on the secret emotion, and let your mind settle into quiet, featureless dark water.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Guide stillness timer',
              command: '/me lowers the lights slightly and taps a quiet brass pocket watch to mark thirty unbroken seconds of mental clearing.',
            },
            {
              label: 'Test subtle distractions',
              command: '/me walks softly past benches tapping a ring lightly against oak wood to see whose focus ripples under mild intrusion.',
            },
          ],
          activityTitle: 'Dark-Lake Mental Stillness Drill',
          setup:
            'Students run a quiet thirty-second mental-clearing exercise—no invasive spells cast—simply observing how rapidly stray feelings intrude and practicing returning to calm neutrality.',
          steps: [
            'Sit upright with hands resting open on desks, relax the jaw, and focus steadily on slow nasal breathing for thirty silent seconds.',
            'At the fifteen-second mark, the professor drops a sudden distracting remark ("Your O.W.L. results arrived early")—notice which flash of emotion surfaces first without dwelling on it.',
            'Briefly compare notes with a partner: what subtle physical tell (tapping fingers, narrowed eyes, held breath) betrayed an emotional spike before your focus settled again?',
          ],
          stretchChallenge:
            'Ask advanced students why casting Protego blocks physical spells yet fails completely against silent Legilimency eye contact—and what social habits protect secret keepers daily.',
        },
        closing: {
          meCommands: [
            {
              label: 'Snap pocket watch shut',
              command: '/me clicks the brass pocket watch closed cleanly and raises the warm classroom lanterns back to full brightness.',
            },
          ],
          reviewQA: [
            {
              question: 'Why does anger or panic make a wizard’s mind far easier for a Legilimens to invade?',
              answer: 'Strong emotions surface linked memories immediately, giving the Legilimens bright, unmistakable paths straight toward what you feel most fiercely.',
            },
            {
              question: 'What distinguishes master-level Occlumency from basic mental clearing?',
              answer: 'Basic Occlumency clears the mind blank; true masters can quietly project plausible false memories so an intruder departs deceived without suspecting a barrier.',
            },
          ],
          homework:
            'Commit to two quiet minutes of mental clearing before sleep for the next three nights, noting in one sentence which stray emotion proves hardest to dismiss.',
          takeaway:
            'Quiet your feelings before someone else reads them—an unreadable mind rests like still black water, offering no ripple to follow.',
        },
      },
      {
        id: 'da-57-3',
        title: 'Inferi vs. Ghosts',
        canon: 'Necromantic Dark Arts · Fire & Light Vulnerability',
        opening: {
          meCommands: [
            {
              label: 'Contrast silver & charcoal',
              command: '/me pins a luminous pearly-white ghost portrait beside a grim charcoal sketch of cold hands rising from black cavern water.',
            },
            {
              label: 'Spark a warm flame',
              command: '/me flares a bright orange candle-flame cleanly from the wand tip, casting dancing shadows over the cavern drawing.',
            },
          ],
          hook:
            '"Hogwarts students grow up passing Nearly Headless Nick and the Grey Lady in the corridors, so it is easy to confuse spectral things with real Dark necromancy. Hear this clearly: ghosts are harmless imprints left behind by departed souls, whereas Inferi are soulless corpses dragged back as cold, unfeeling puppets. Meet them in dark water, and only fire saves you."',
          context:
            'N.E.W.T. students must separate benign castle hauntings from the grim necromantic realities of Inferi. Knowing why standard stunning bolts fail against animated corpses prevents fatal hesitation.',
          warmupPrompt: {
            question: 'What fundamental nature separates a castle ghost from an Inferius?',
            answer: 'A ghost is the sentient spiritual imprint of a departed wizard’s soul, whereas an Inferius is a mindless corpse animated purely by Dark magic.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace fire barrier arc',
              command: '/me sweeps a broad protective semicircle through the air to model keeping live flame between yourself and dark water.',
            },
            {
              label: 'Cross out stun bolts',
              command: '/me draws a firm chalk cross over "Stupefy" and "Diffindo" beneath the Inferius cavern column.',
            },
          ],
          points: [
            {
              heading: 'Harmless Imprints vs. Puppets',
              detail:
                'Ghosts retain personality, memory, and free will, floating translucently through walls without physical weight. Inferi possess no soul, thought, or pain receptors whatsoever—they obey their Dark master’s programmed commands relentlessly like grisly clockwork.',
            },
            {
              heading: 'Failure of Ordinary Hexes',
              detail:
                'Stunning Spells, knocking jinxes, and even slashing curses rarely stop an advancing horde of Inferi. Because dead flesh feels zero shock or bleeding, severed or stunned limbs keep clawing forward until physically pushed back or incinerated.',
            },
            {
              heading: 'Primal Recoil from Fire',
              detail:
                'Bound in icy darkness and decay, Inferi instinctively shrink away from intense heat and blazing light. Conjuring bright flames—such as Incendio or an encircling firestorm—is the sole reliable defense against swarming Inferi.',
            },
            {
              heading: 'Cavern Flame Safety',
              detail:
                'Using fire inside cramped underground caverns carries real risks of smoke inhalation and stray sparks. Cast controlled sweeping arcs rather than wild blasts, keeping an unmistakable wall of heat between your escape boat and the water’s edge.',
            },
          ],
          pitfall: {
            mistake: 'Shouting "Stupefy!" repeatedly at cold hands emerging from black water—or turning away to reason with them like ghosts.',
            correction: 'Switch instantly to blazing fire and light charms, keeping flames cleanly between your boots and the dark shore.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Call cavern scenarios',
              command: '/me lowers the room glow to shadowy twilight and points across the floor as though dark lake water laps near the desks.',
            },
            {
              label: 'Critique flame control',
              command: '/me circulates past students checking that fire-charm arcs sweep wide in front of teammates rather than overhead or backward.',
            },
          ],
          activityTitle: 'Cavern Fire-Wall Triage',
          setup:
            'Students evaluate rapid fire-producing charms under simulated subterranean confinement, balancing intense defensive heat against smoke and ally safety.',
          steps: [
            'Call out three common spells—"Stupefy!", "Petrificus Totalus!", and "Incendio!"—requiring students to explain aloud why the first two fail while fire succeeds.',
            'Have students name the fastest fire-conjuring options available at N.E.W.T. level (Incendio, Lacarnum Inflamari, or Flagrate-style heat barriers) and critique which risk trapping a caster in smoke.',
            'Practice the disciplined defensive posture: back toward the dry stone exit, wand sweeping a low protective flame arc along the water’s rim without blazing recklessly into the ceiling.',
          ],
          stretchChallenge:
            'Ask why water-dwelling Inferi wait beneath cold surfaces rather than rotting openly in daylight—and how Lumos Solem might buy one second to switch smoothly into Incendio.',
        },
        closing: {
          meCommands: [
            {
              label: 'Extinguish wand flame',
              command: '/me closes one palm smoothly above the orange wand flame to snuff it out and pins both portraits back in their folio.',
            },
          ],
          reviewQA: [
            {
              question: 'What is the fundamental difference between a castle ghost and an Inferius?',
              answer: 'A ghost is the conscious imprint of a wizard’s soul, while an Inferius is a soulless human corpse puppeteered by Dark necromancy.',
            },
            {
              question: 'Why are fire and intense light essential when trapped near Inferi?',
              answer: 'Inferi feel no pain from stunning or cutting spells, yet as creatures of cold shadow they recoil violently from heat and bright flames.',
            },
          ],
          homework:
            'Draft a four-row contrast table comparing Ghosts and Inferi across origin, sentience, physical threat, and appropriate magical response.',
          takeaway:
            'Never confuse a sad spirit with a necromantic puppet—when cold dead hands rise from the dark, answer instantly with controlled fire.',
        },
      },
      {
        id: 'da-57-4',
        title: 'Fiendfyre & Cursed Flame Control',
        canon: 'N.E.W.T. Dark Arts · Uncontrollable Cursed Fire',
        opening: {
          meCommands: [
            {
              label: 'Trace a serpent silhouette',
              command: '/me draws a twisting serpent silhouette in the dusty air, then drops the wand cleanly to stress that today stays strictly theoretical.',
            },
            {
              label: 'Set out stone bucket',
              command: '/me taps a cold iron water bucket lightly to note how futile ordinary water proves against cursed flame.',
            },
          ],
          hook:
            '"Here lies one of the deadliest paradoxes of N.E.W.T. Dark magic: conjuring Fiendfyre takes frighteningly little talent, yet bringing it back under control defeats almost everyone reckless enough to summon it. These cursed flames sprout roaring chimeras, dragons, and serpents hungry for living flesh—and far more often than not, they devour their own caster before anyone else."',
          context:
            'Upper-year students must understand extreme Dark hazards without ever attempting them. Recognizing Fiendfyre’s destructive signature—and knowing that escape beats foolish firefighting—can save an entire squad.',
          warmupPrompt: {
            question: 'Why does Fiendfyre look unlike ordinary magical fire such as Incendio?',
            answer: 'It takes on roaring sentient beast shapes—fiery serpents, chimeras, and dragons—that actively hunt and consume everything nearby.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Mark Horcrux exception',
              command: '/me underlines the phrase "Beyond Magical Repair" on the slate while explaining Fiendfyre’s catastrophic potency.',
            },
            {
              label: 'Map emergency exits',
              command: '/me sweeps a pointer straight toward the heavy oak doors and tall broom-escape windows at the rear of the room.',
            },
          ],
          points: [
            {
              heading: 'Sentient Cursed Beast Flames',
              detail:
                'Fiendfyre is no simple blaze; it behaves like a ravenous living predator, twisting into fiery serpents, chimeras, and dragons that lunge independently toward movement. Every surface it touches ignites in roaring unnatural heat.',
            },
            {
              heading: 'Utter Artifact Annihilation',
              detail:
                'So violently potent is Fiendfyre that it ranks among the very few forces capable of shattering Horcrux-grade Dark artifacts beyond repair. That terrifying power tempts desperate or arrogant wizards who overlook the certainty of losing control.',
            },
            {
              heading: 'Futility of Water Charms',
              detail:
                'Casting Aguamenti or ordinary extinguishing spells against Fiendfyre achieves nothing—the cursed flame drinks moisture into scalding steam and keeps surging forward. Only rare, master-level Dark counter-curses can snuff it once unleashed.',
            },
            {
              heading: 'Survival Means Immediate Flight',
              detail:
                'Because few wizards alive possess the mental iron to cage Fiendfyre safely, your sole realistic priority inside an enclosed room is immediate evacuation. Shield your airway, snatch teammates clear, ride brooms or sprint for air, and seal fire doors behind you.',
            },
          ],
          pitfall: {
            mistake: 'Trying to heroically duel Fiendfyre with Aguamenti or Protego inside a narrow storage room while exits seal shut behind you.',
            correction: 'Abandon the room the split-second cursed flame takes beast shape—prioritize rapid flight and rescuing trapped companions.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Simulate room-escape drill',
              command: '/me points sharply toward three imaginary walls closing in with rising flame to test N.E.W.T. evacuation priorities.',
            },
            {
              label: 'Challenge water-charm habits',
              command: '/me shakes a firm head whenever a student instinctively raises Aguamenti, pressing them to identify true exit lines instead.',
            },
          ],
          activityTitle: 'Enclosed-Room Evacuation Triage',
          setup:
            'Students run a rapid tactical decision exercise simulating Fiendfyre erupting inside a cluttered storage hall, focusing strictly on escape speed and team coordination.',
          steps: [
            'Ask the room directly: "Fiendfyre leaps from a panicked rival’s wand inside a narrow vaulted chamber—what is your first, second, and third priority?" (Do not fight it; grab downed allies; sprint or fly straight for the nearest clear exit).',
            'Have pairs point out every obstacle inside a typical castle storeroom that turns deadly during a flame surge—wooden shelves, blocked doors, smoke traps—and map a clear exit path.',
            'Discuss why brooms, Bubble-Head Charms against dense smoke, and Protego-shielded sprints beat standing still to cast futile water spells.',
          ],
          stretchChallenge:
            'Ask why a caster who loses nerve after conjuring Fiendfyre becomes the fire’s most likely victim: panic breaks the fragile leash holding the beast shapes away from their own robes.',
        },
        closing: {
          meCommands: [
            {
              label: 'Set chalk down calmly',
              command: '/me sets the white chalk back into its tray and lowers the pointer flat across the heavy oak lectern.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is Fiendfyre considered one of the most reckless spells in all of Dark magic?',
              answer: 'It is dangerously easy to summon yet nearly impossible to extinguish, frequently turning upon and incinerating its own caster.',
            },
            {
              question: 'Why do ordinary water spells fail completely against Fiendfyre?',
              answer: 'Fiendfyre is sentient cursed flame rather than natural combustion, boiling Aguamenti away while resisting all but master-level Dark counter-magic.',
            },
          ],
          homework:
            'Write concise Fire-Curse Safety Notes contrasting ordinary magical fire against Fiendfyre and listing your immediate three-step evacuation protocol.',
          takeaway:
            'Never summon a flame you cannot command—and if cursed fire wakes in an enclosed room, run for open sky before the serpents close the door.',
        },
      },
      {
        id: 'da-57-5',
        title: 'Horcrux Theory & Soul-Splitting Taboos',
        canon: 'Secrets of the Darkest Art · Herpo the Foul (Ancient Greece)',
        opening: {
          meCommands: [
            {
              label: 'Shut the lectern tome',
              command: '/me closes a heavy brass-clasped reference tome with a quiet thud to underscore why Hogwarts keeps this lore locked away.',
            },
            {
              label: 'Write Herpo the Foul',
              command: '/me chalks the name Herpo the Foul carefully on the board beside the phrase "Ancient Greece" without further flourish.',
            },
          ],
          hook:
            '"Understand clearly why this subject appears solely in N.E.W.T. theory—and why even then we speak of what a Horcrux is, never how one is forged. This is the single darkest corruption ever conceived by wizardkind: mutilating one’s own immortal soul through deliberate murder just to tether a fragment inside an earthly vessel. We study its horror so you recognize its traces, never to admire its craft."',
          context:
            'Seventh-year and advanced N.E.W.T. defense demands moral clarity alongside arcane literacy. Knowing the historical origin, terrible human cost, and narrow destruction thresholds of Horcruxes completes upper-year Dark theory.',
          warmupPrompt: {
            question: 'Who was the ancient Greek Dark wizard credited with creating the very first known Horcrux?',
            answer: 'Herpo the Foul, who was also infamous for hatching the first recorded Basilisk.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Draw a fractured circle',
              command: '/me draws one whole chalk circle, then splits a jagged fragment off to show the unnatural mutilation of a human soul.',
            },
            {
              label: 'Note Basilisk venom',
              command: '/me lists "Basilisk Venom" and "Fiendfyre" neatly beneath the heading "Beyond Magical Repair".',
            },
          ],
          points: [
            {
              heading: 'Herpo the Foul’s Legacy',
              detail:
                'Recorded in ancient Greece, Herpo the Foul proved that an intact soul can be violently split through supreme evil—leaving behind the earliest known Horcrux. His name endures solely as a warning alongside his other dark creation, the deadly Basilisk.',
            },
            {
              heading: 'Murder Splits Humanity',
              detail:
                'A soul naturally remains whole and unharmed; only deliberate, cold-blooded murder rips it apart. Encasing that torn fragment inside an object anchors the creator to mortal life, yet diminishes their humanity into something unstable, withered, and less than human.',
            },
            {
              heading: 'Destruction Beyond Repair',
              detail:
                'Because the soul fragment inside a Horcrux aggressively guards its vessel—even healing mundane cracks or poisoning careless handlers—ordinary curses fail. Destroying a Horcrux requires forces that ruin a vessel beyond magical repair, such as potent Basilisk venom or Fiendfyre.',
            },
            {
              heading: 'The Agony of Remorse',
              detail:
                'Ancient texts record only one solitary path to reunite a torn soul without death: true, agonizing remorse for the murders committed. That emotional agony is so violent that the attempt alone can destroy a fractured caster.',
            },
          ],
          pitfall: {
            mistake: 'Viewing Horcruxes clinically as clever immortality charms—or assuming a simple Reducto shatters any cursed heirloom.',
            correction: 'Recognize Horcruxes as soul mutilation that corrupts mind and form, and remember why specialized destruction rules exist.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Open ethical roundtable',
              command: '/me steps clear of the lectern and folds hands calmly to invite sober, thoughtful N.E.W.T. seminar discussion.',
            },
            {
              label: 'Prompt critical reflection',
              command: '/me nods toward students raising historical points, guiding debate back toward Hogwarts’s strictest library locks.',
            },
          ],
          activityTitle: 'Restricted Lore & Ethics Colloquium',
          setup:
            'Students hold a measured seminar examining why Headmasters restrict Horcrux texts while still teaching older students enough theory to stay vigilant.',
          steps: [
            'Pose Question 1: "Why do Headmasters and Librarians remove foul soul-splitting texts from open shelves altogether rather than trusting curiosity to stop at warning labels?"',
            'Pose Question 2: "Contrast physical immortality via the Philosopher’s Stone with Horcruxes—why did Nicolas Flamel accept death gracefully while Dark wizards mutilate their souls?"',
            'Summarize three protective habits when encountering an unusually persuasive, possessive Dark artifact: never confide in it, never wear it, and summon expert help immediately.',
          ],
          stretchChallenge:
            'Ask why a soul fragment locked inside an object behaves almost like a separate parasite—defending itself with emotional compulsion, hallucinations, or fear against anyone trying to destroy it.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock the heavy tome',
              command: '/me turns a small brass key inside the reference tome’s clasp and slides the sealed volume inside the locked lectern cabinet.',
            },
          ],
          reviewQA: [
            {
              question: 'What is the sole way recorded in ancient lore to mend a soul torn by creating a Horcrux?',
              answer: 'Deep, agonizing genuine remorse for the evil committed—a spiritual torment severe enough to prove fatal on its own.',
            },
            {
              question: 'Why do ordinary blasting curses fail to destroy a true Horcrux vessel?',
              answer: 'The enclosed soul fragment repairs standard damage automatically; only forces beyond magical repair—like Basilisk venom or Fiendfyre—destroy it.',
            },
          ],
          homework:
            'Write a half-page ethics reflection explaining why certain magical knowledge carries absolute moral boundaries even for brilliant scholars.',
          takeaway:
            'True mastery of Defence demands the wisdom to know which doors must stay bolted—some prices cost far more than life itself.',
        },
      },
      {
        id: 'da-57-6',
        title: 'Nonverbal Duelling & Chain-Casting',
        canon: 'N.E.W.T. Combat · Silent Sequences',
        opening: {
          meCommands: [
            {
              label: 'Flow silently into thrust',
              command: '/me sweeps silently upward into a crisp Protego arc, pivots one boot, and snaps a level disarming thrust without uttering a syllable.',
            },
            {
              label: 'Tap throat gently',
              command: '/me rests two fingertips briefly at the throat to emphasize keeping the lips closed while mental intent speaks first.',
            },
          ],
          hook:
            '"At O.W.L. level, shouting every spell cleanly wins most schoolyard bouts. At N.E.W.T. level, speaking every incantation aloud is like announcing your chess moves three turns early—you hand a sharp duelist the exact second they need to counter. Today we tighten your silent focus and link shield straight into counter-spell in one unbroken breath."',
          context:
            'N.E.W.T. Spellwork demands fluent nonverbal casting under pressure. Replacing frantic noisy flurries with clean two-spell chains—Protego straight into Expelliarmus or Stupefy—elevates students toward true Auror combat poise.',
          warmupPrompt: {
            question: 'What tactical advantage does nonverbal casting immediately steal from an attentive rival?',
            answer: 'It hides which spell is coming and cuts away the audible warning cue your rival relies on to time shields.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk two-beat chain',
              command: '/me writes "1. Protego -> 2. Step -> 3. Expelliarmus" in crisp sequence across the board.',
            },
            {
              label: 'Correct frantic flicks',
              command: '/me waves four sloppy rapid dashes in the air and shakes a firm head before demonstrating one calm fluid pairing.',
            },
          ],
          points: [
            {
              heading: 'Concealing Spell Intent',
              detail:
                'Nonverbal casting channels incantation cleanly inside the mind rather than speaking aloud. Because no syllable escapes your lips, an opponent cannot tell whether you are conjuring a Shield Charm, a Stunning bolt, or a Disarming sweep until light leaves your wand.',
            },
            {
              heading: 'Shield-to-Counter Rhythm',
              detail:
                'Chain-casting weaves two complementary spells together on a single fluid breath: block an incoming bolt with an angled Protego, take one crisp lateral step, and fire Expelliarmus before the attacker recovers posture.',
            },
            {
              heading: 'Rhythm Beats Frantic Speed',
              detail:
                'Trying to jam four panicked spells into one second breaks mental clarity on every single cast. A measured, accurate two-spell chain lands far faster in effect than four fizzling misfires.',
            },
            {
              heading: 'Mental Enunciation Clarity',
              detail:
                'Silent casting fails whenever your inner voice turns blurry or hurried. Hear the exact Latin syllables ringing crisp and distinct inside your head while matching them cleanly to your wrist arc.',
            },
          ],
          pitfall: {
            mistake: 'Rushing straight into the second thrust before the silent Shield Charm finishes forming, causing both spells to fizzle mid-air.',
            correction: 'Complete each silent beat cleanly—hear the first incantation finish inside your mind, pivot your foot, then fire the counter.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Clap two-beat cadence',
              command: '/me claps a steady "One—and—Two!" rhythm while pairs drill silent shield-to-disarm transitions across the mat.',
            },
            {
              label: 'Listen for whispers',
              command: '/me steps closely past dueling lines, gently reminding students whose lips still mouth silent words to trust pure mental focus.',
            },
          ],
          activityTitle: 'Silent Shield-to-Counter Cadence',
          setup:
            'Pairs practice silent dry-run sequences across dueling mats, stripping out lip movement and focusing on clean, unhurried transitions from defense to counter-attack.',
          steps: [
            'Stand in balanced guard with lips completely still; run three silent mental rehearsals hearing "Protego" crisp and clear inside your head while sweeping upward.',
            'Link the chain on the professor’s slow cadence: silent Protego sweep, quarter-step sideways off the center line, and crisp silent Expelliarmus thrust.',
            'Have Partner B watch Partner A’s lips and shoulders carefully, calling out any audible whisper or rushed transition before swapping roles.',
          ],
          stretchChallenge:
            'Switch the second spell in the chain mid-round—from Expelliarmus to Impedimenta—testing whether students keep crisp silent mental clarity under sudden adjustment.',
        },
        closing: {
          meCommands: [
            {
              label: 'Salute silently',
              command: '/me concludes the session with one crisp, completely silent wand salute and lowers the wand calmly to the desk.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is a clean two-spell chain far more effective than firing four sloppy spells in rapid panic?',
              answer: 'Two deliberate beats preserve mental clarity and accuracy, whereas frantic rushing breaks concentration and makes spells misfire.',
            },
            {
              question: 'What common silent-casting error causes the second spell in a chain to fizzle out?',
              answer: 'Starting the follow-up thrust before mentally finishing the opening Shield Charm, splitting focus between two half-formed thoughts.',
            },
          ],
          homework:
            'Run ten quiet silent-cadence reps daily—five Protego-into-Expelliarmus, five Protego-into-Stupefy—checking in a mirror that your lips stay completely still.',
          takeaway:
            'Silence steals your opponent’s warning, and steady rhythm turns defense seamlessly into victory.',
        },
      },
      {
        id: 'da-57-7',
        title: 'Countering Jinxes, Hexes & Curses',
        canon: 'Advanced Counter-Magic · Diagnostic Casting',
        opening: {
          meCommands: [
            {
              label: 'Lay out diagnostic strips',
              command: '/me lays three color-coded parchment strips across the desk—amber for Jinxes, crimson for Hexes, and pitch-black for Dark Curses.',
            },
            {
              label: 'Uncap dittany dropper',
              command: '/me sets a dark glass bottle of Essence of Dittany beside a clean rolled bandage to stress medical triage discipline.',
            },
          ],
          hook:
            '"First-years reach for Finite the second anything goes crooked. At N.E.W.T. level, casting the wrong counter-spell onto an unfamiliar Dark curse can tear a wound open twice as wide. Knowing the difference between a fleeting jinx, a stubborn hex, and a lingering Dark curse—and knowing when to stabilize and diagnose rather than guess—keeps bleeding teammates alive."',
          context:
            'Advanced defenders encounter severe cursed injuries that defy ordinary charms like Episkey or Skele-Gro. N.E.W.T. triage trains students to classify magic first and summon exact healing songs or Healers without worsening harm.',
          warmupPrompt: {
            question: 'Why do wounds carved by severe Dark curses refuse to heal cleanly under ordinary charms like Episkey or Reparo-grade bone mendings?',
            answer: 'Dark curses weave lingering magical malice into damaged tissue, rejecting standard medical shortcuts until countered specifically.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Vulnera Sanentur',
              command: '/me sweeps three slow, soothing wand arcs above an imaginary wound while humming the measured cadence of Vulnera Sanentur.',
            },
            {
              label: 'Tap diagnostic chart',
              command: '/me taps each color strip sharply while contrasting instant counter-spells against slow curse-breaking treatment.',
            },
          ],
          points: [
            {
              heading: 'Tiering Jinxes, Hexes, Curses',
              detail:
                'Magic escalates steadily in weight and malice: Jinxes are minor nuisances (Tripping, Jelly-Legs) stopped cleanly by Finite; Hexes bring moderate spite (Bat-Bogey, Densaugeo) needing targeted counter-charms; Dark Curses carry lasting cruelty and resist general remedies.',
            },
            {
              heading: 'Specialized Curse Counter-Songs',
              detail:
                'Deep Dark slashing curses carve jagged wounds that gush straight past ordinary bandages. Severing their hold demands exact counter-magic—such as singing the three-fold healing chant Vulnera Sanentur—followed by dittany to prevent deep scarring.',
            },
            {
              heading: 'Limits of Common Healing',
              detail:
                'Even formidable hospital potions like Skele-Gro or quick Episkey snaps fail when Dark malice remains active in the cut or limb—sometimes leaving irreversible scars or missing parts. Recognizing those limits stops young wizards from wasting fatal seconds.',
            },
            {
              heading: 'Signature Diagnosis & Triage',
              detail:
                'Stabilize bleeding with gentle pressure, clean linen, or dittany first, observe the wound’s color or magical hum, and report exact spell clues ("Silver slash, resisted Episkey") to Healers or Professors so the true counter-curse is found fast.',
            },
          ],
          pitfall: {
            mistake: 'Firing random untested counter-charms blindly onto an unknown Dark wound out of panic.',
            correction: 'Stop guessing—apply direct physical stabilization, test gentle diagnostic awareness, and deliver clear symptom notes to a skilled Healer.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present three medical slips',
              command: '/me drops three folded triage cards onto the front desk describing escalating magical injuries for rapid diagnosis.',
            },
            {
              label: 'Guide triage reasoning',
              command: '/me walks beside each discussion cluster asking students to explain why their chosen counter-step avoids making bleeding worse.',
            },
          ],
          activityTitle: 'Dark-Curse Triage & Counter-Charting',
          setup:
            'Groups analyze three escalating injury profiles—a jinxed limb, a targeted hex, and a dark-cursed gash—building a safe triage response without reckless guesswork.',
          steps: [
            'Read Triage Card 1 ("Classmate’s teeth keep growing rapidly after a hallway bolt")—identify it as a targeted Hex needing specific counter-reversal or Hospital Wing shrinkage rather than random cutting spells.',
            'Read Triage Card 2 ("Deep chest gash resists Episkey and refuses to clot")—identify active Dark-curse interference, apply calm stabilization plus Essence of Dittany, and summon specialized counter-curse care immediately.',
            'Have one volunteer demonstrate the gentle, measured three-sweep rhythm of Vulnera Sanentur over a practice bandage while stressing why hurried, choppy wand motions fail.',
          ],
          stretchChallenge:
            'Ask why preserving a tiny sample of the dark residue on a torn sleeve or noting the exact color of the enemy’s bolt helps St. Mungo’s Spell Damage healers identify an obscure curse.',
        },
        closing: {
          meCommands: [
            {
              label: 'Gather color strips',
              command: '/me stacks the amber, crimson, and black diagnostic strips neatly beside the corked Essence of Dittany bottle.',
            },
          ],
          reviewQA: [
            {
              question: 'Why do Dark-curse injuries resist standard magical cures like Episkey or Skele-Gro?',
              answer: 'Dark curses embed persistent hostile magic into the wound itself, rejecting general healing until the specific curse is countered.',
            },
            {
              question: 'What should you prioritize first if a classmate suffers a dark-cursed gash you do not recognize?',
              answer: 'Stop blind counter-guessing, stabilize bleeding with pressure or dittany, note the spell’s symptoms, and fetch an expert Healer immediately.',
            },
          ],
          homework:
            'Construct a clean three-tier Counter-Spell Triage Chart dividing Jinxes, Hexes, and Dark Curses by severity, diagnostic signs, and safe field response.',
          takeaway:
            'When Dark magic cuts deep, calm diagnosis and stabilization save far more lives than panicked guesswork.',
        },
      },
      {
        id: 'da-57-8',
        title: 'Hags & Dark Wizarding Artifacts',
        canon: 'Dark Lore · Hand of Glory & Cursed Relics',
        opening: {
          meCommands: [
            {
              label: 'Display Hand of Glory',
              command: '/me lifts a black velvet cloth to reveal an ink drawing of a shriveled, stiff Hand of Glory clutching a waxy tallow candle.',
            },
            {
              label: 'Set out lead pouch',
              command: '/me places a heavy dragon-hide and lead-lined Auror containment pouch beside the lectern’s edge.',
            },
          ],
          hook:
            '"Step off bright Diagon Alley into Knockturn Alley, and shop windows suddenly glitter with wares nobody should ever keep on a mantelpiece. From shriveled Hands of Glory that light the path solely for thieves, to cunning Hags haunting lonely forest edges with crude dark craft, illicit Dark trade thrives on stealth and temptation. Today you learn how Aurors sweep and contain cursed goods safely."',
          context:
            'Advanced students studying Dark Lore and Auror prep must recognize illicit Knockturn Alley artifacts and dangerous magical beings like Hags, applying strict containment rules during searches.',
          warmupPrompt: {
            question: 'What sinister ability makes a Hand of Glory far deadlier for a thief than casting ordinary Lumos?',
            answer: 'Its candle illuminates dark rooms exclusively for the holder, leaving guards and homeowners blind in pitch blackness.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Pin Hag forest plate',
              command: '/me pins a stark woodcut print of a fierce, wart-ridden Hag crouching near a shadowed pine clearing.',
            },
            {
              label: 'Model tongs retrieval',
              command: '/me uses long rune-etched brass tongs to lower a dummy silver goblet cleanly into the lead-lined pouch.',
            },
          ],
          points: [
            {
              heading: 'Profile of Wild Hags',
              detail:
                'Hags are gaunt, savage magical beings with fierce teeth and a grotesque appetite for human children. Though excluded from shared Being treaties alongside Vampires in 1811, they command rudimentary dark craft and haunt desolate forest borders.',
            },
            {
              heading: 'The Hand of Glory',
              detail:
                'Sold under counters in Knockturn Alley, a Hand of Glory is a desiccated human hand enchanted to grip a dark candle. Once lit, it guides its bearer through total darkness while casting zero visible glow to watchful patrols—a favorite tool of Dark burglars.',
            },
            {
              heading: 'Diagnostic Clearing Drills',
              detail:
                'Aurors sweeping a Dark wizard’s residence never sweep drawers with bare hands or rummage blindly under floorboards. Every suspicious box, ring, or goblet receives diagnostic detection spells first to unmask compulsion charms, poison traps, or contact curses.',
            },
            {
              heading: 'Sealed Containment Transport',
              detail:
                'Never slip a seized Dark artifact into your own cloak pocket for safekeeping. Lift verified hazards solely with shielded tongs or dragon-hide gauntlets and seal them straight inside rune-warded lead pouches before transport.',
            },
          ],
          pitfall: {
            mistake: 'Pocketing a seized Knockturn trinket "just until we get back to the Ministry"—cursing your own ribs or squad along the road.',
            correction: 'Leave unknown items untouched until cleared by diagnostics, then transfer them straight into sealed containment pouches via tongs.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Stage evidence table',
              command: '/me spreads three wrapped sample evidence bundles across a stone bench for proper squad containment procedure.',
            },
            {
              label: 'Check glove & tong habits',
              command: '/me watches pairs clearing the mock Dark parlor, halting anyone who reaches with bare fingers before checking diagnostic wards.',
            },
          ],
          activityTitle: 'Knockturn Sweep & Containment Protocol',
          setup:
            'Pairs act as an Auror search team entering a suspected Dark dealer’s back room, practicing calm diagnostic sweeps and sealed pouch retrieval.',
          steps: [
            'Scan the mock table visually from three feet away before approaching; Partner A calls out protective checks ("Dragon-hide gloves on—diagnostics ready!")',
            'Identify the staged hazards—a Hand of Glory replica, an unlabelled bottle, and a sealed brass locket—stating why each stays untouched by bare fingers.',
            'Practice the two-person containment lift: Partner A holds the lead-lined pouch wide open while Partner B transfers one wrapped bundle cleanly using tongs without brushing skin.',
          ],
          stretchChallenge:
            'Ask how an observant watchman could still spot a burglar carrying an active Hand of Glory—such as listening for floorboards, tracking faint wax odor, or setting dust traps.',
        },
        closing: {
          meCommands: [
            {
              label: 'Buckle containment pouch',
              command: '/me buckles the heavy straps across the lead-lined containment pouch and covers the Hand of Glory sketch.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is a Hand of Glory so dangerous when carried by an intruder inside a darkened building?',
              answer: 'It shines visible light solely for the person holding it, letting them move fast and steal while watchers see only darkness.',
            },
            {
              question: 'How do Aurors safely collect and carry seized cursed artifacts back to the Ministry?',
              answer: 'They test them with diagnostic charms, handle them only with tongs or dragon-hide gloves, and seal them inside warded containment pouches.',
            },
          ],
          homework:
            'Draft a five-point Artifact Safety & Containment Protocol detailing room entry, diagnostic scanning, tong handling, and transport rules.',
          takeaway:
            'Dark relics thrive on careless hands—diagnose before you lift, seal before you walk, and never carry a stranger’s curse in your pocket.',
        },
      },
      {
        id: 'da-57-9',
        title: 'Breaking Blood Curses & Summoning Brands',
        canon: 'Advanced Dark Magic Theory · Inherited & Branded Magic',
        opening: {
          meCommands: [
            {
              label: 'Sketch serpent-and-skull',
              command: '/me sketches an intertwined serpent-and-skull emblem beside an intricate branching bloodline rune on the slate.',
            },
            {
              label: 'Press forearm gently',
              command: '/me taps one bare inner forearm lightly to mark where Dark masters brand lifelong Protean servitude into skin.',
            },
          ],
          hook:
            '"Some curses cling to a cloak, a ring, or a single unlucky evening. Far darker magic binds straight into living bloodlines or burns permanent brands into flesh—tying a victim across decades or summoning followers across half a country in one burning sting. Today you study why blood curses and Dark Marks resist ordinary counter-magic, and what breaks their grip."',
          context:
            'Seventh-year theory examines the deepest structural magic in Dark Arts: inherited Maledictus curses versus voluntary Animagi, and advanced Protean branding used to command loyalists.',
          warmupPrompt: {
            question: 'What fundamental difference separates an Animagus from someone bearing a Maledictus blood curse?',
            answer: 'An Animagus transforms voluntarily at will, whereas a Maledictus carries an inherited curse that eventually traps them permanently in beast form.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Link Protean emblems',
              command: '/me draws two linked glowing coins beneath a serpentine brand rune to illustrate how Protean magic echoes across distance.',
            },
            {
              label: 'Erase Finite shortcut',
              command: '/me strikes a firm red line through "Finite" beside the bloodline diagram to stress why simple counters fail.',
            },
          ],
          points: [
            {
              heading: 'Inherited Maledictus Blood Curses',
              detail:
                'A Maledictus carries a tragic, inherited blood curse passed from mother to daughter. Though the bearer shifts between human and animal shapes early in life, the curse steadily consumes their humanity until one final transformation traps them permanently as a beast.',
            },
            {
              heading: 'Protean-Branded Allegiance Marks',
              detail:
                'Historically seared into the left forearms of dark cabals, summoning brands employ corrupted Protean magic—the same linkage principle seen in enchanted coins—allowing one Dark sorcerer to burn followers’ skin simultaneously and summon them from afar.',
            },
            {
              heading: 'Why Single Spells Fail',
              detail:
                'Neither blood-woven curses nor deep Protean flesh-brands yield to Finite or basic counter-charms. Attempting to rip an inherited or master-tethered curse away with brute force risks catastrophic physical shock to the bearer.',
            },
            {
              heading: 'Severing Through Source Fall',
              detail:
                'Branded obedience marks fade into faint, painless scars only when the Dark master who forged the link dies or loses power completely. Deep blood curses similarly resist quick fixes, demanding rare, centuries-old ritual knowledge or prevention.',
            },
          ],
          pitfall: {
            mistake: 'Trying to blast or finite-cut a blood curse or glowing brand off someone’s arm mid-crisis.',
            correction: 'Stabilize the suffering bearer, isolate active Protean summons where possible, and recognize that only deep source-breaking ends the tether.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lead Brand-Magic discussion',
              command: '/me points between the Protean coin sketch and the serpent emblem to spark upper-year analytical debate.',
            },
            {
              label: 'Track student comparisons',
              command: '/me lists student insights neatly under "Choice vs. Fate" and "Temporary vs. Tethered" along the side slate.',
            },
          ],
          activityTitle: 'Lineage vs. Brand Theory Workshop',
          setup:
            'N.E.W.T. students dissect the mechanics behind Protean branding and inherited blood curses, tracing why origin determines whether a curse fades or holds.',
          steps: [
            'Discuss Prompt 1: "Why do cursed summoning brands fade into dull scars the instant their Dark sorcerer falls, rekindling only if the master regains strength?"',
            'Discuss Prompt 2: "Contrast an Animagus transformation, a Werewolf moon-shift, and a Maledictus curse across choice, lunar timing, and permanence."',
            'Analyze one protective takeaway: why even ingenious student-made Protean charms (like Galleon message coins) demonstrate how small harmless magic mirrors principles twisted by Dark wizards.',
          ],
          stretchChallenge:
            'Ask why remorseful followers can never scrub away a Protean summoning brand with ordinary soap or healing herbs—and how Aurors identify tainted relics.',
        },
        closing: {
          meCommands: [
            {
              label: 'Wipe the forearm sketch',
              command: '/me erases both the serpent-and-skull emblem and the branching bloodline rune clean from the slate board.',
            },
          ],
          reviewQA: [
            {
              question: 'What clearly distinguishes a Maledictus from a trained Animagus?',
              answer: 'An Animagus learns a chosen, reversible skill, whereas a Maledictus suffers an inherited blood curse destined to trap them permanently in beast form.',
            },
            {
              question: 'Why do Dark summoning brands fade into faint scars when their master’s magical hold breaks?',
              answer: 'Because its Protean burn relied directly on the Dark wizard’s living magical tether; when he fell, the active summoning link lost its source.',
            },
          ],
          homework:
            'Write six inches contrasting inherited blood curses with Protean-branded marks, explaining why neither yields to single-spell Finite.',
          takeaway:
            'The deepest Dark magic writes itself into blood or tether—only breaking the source or mastering rare counter-rituals sets a bearer free.',
        },
      },
      {
        id: 'da-57-10',
        title: 'Auror Tactical Awareness & Field Discipline',
        canon: 'Auror Academy Prep · Situational Discipline',
        opening: {
          meCommands: [
            {
              label: 'Inspect doorway frame',
              command: '/me steps silently to the heavy oak classroom door, checks both upper hinges and the corridor reflection, then shuts the latch cleanly.',
            },
            {
              label: 'Unscrew hip flask',
              command: '/me lifts a sealed pewter hip flask briefly to remind upper-years why seasoned Aurors trust solely what they poured themselves.',
            },
          ],
          hook:
            '"Seasoned Aurors live by a quiet, unwavering creed of watchful discipline—yet half of Hogwarts mistakes real readiness for twitchy paranoia. Real Auror vigilance is quiet, calm, and methodical. Before you ever sit down in an inn or pick up a stray parcel, your eyes have already counted the doors, spotted reflective glass, and questioned anything handed over too casually."',
          context:
            'Our final N.E.W.T. capstone unites every defensive skill learned across seven years into calm situational discipline—preparing graduates for Auror Academy, Ministry service, or dangerous times beyond the castle.',
          warmupPrompt: {
            question: 'What cleanly separates true Auror vigilance from exhausting, destructive paranoia?',
            answer: 'Vigilance is calm, observant, and disciplined without assuming every friend is an enemy, whereas paranoia ruins judgment and trust.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Scan room corners',
              command: '/me sweeps one measured glance across both back windows, the wardrobe mirror, and the center exit lane.',
            },
            {
              label: 'Mark three field checks',
              command: '/me chalks "1. Exits & Sightlines — 2. Reflections — 3. Sealed Sources" cleanly across the board.',
            },
          ],
          points: [
            {
              heading: 'Reading Exits & Reflections',
              detail:
                'Whenever you cross an unfamiliar threshold, locate at least two exit routes and solid stone cover within three seconds. Notice polished brass sconces, tall mirrors, and dark windowpanes—they reveal movement behind your back without turning your head suspiciously.',
            },
            {
              heading: 'Guarding Food & Drink',
              detail:
                'Never drink from an unsealed goblet, open punch bowl, or offered flask you did not watch poured cleanly—Veritaserum, poisons, and Love Potions thrive on casual hospitality. Keep your own sealed flask or inspect suspicious gifts cautiously.',
            },
            {
              heading: 'Verifying Portkeys & Mail',
              detail:
                'Unexpected Owl Post parcels, stray trinkets, and unscheduled Portkeys carry fatal ambush risks. Verify official Ministry seals, confirm senders through known passwords or Patronus messages, and never grasp an unfamiliar object before checking.',
            },
            {
              heading: 'Calm Discipline Over Paranoia',
              detail:
                'Vigilance fails the moment it turns into jumpy hostility toward your own allies. True readiness keeps your shoulders relaxed, breath even, and mind friendly—sharp enough to catch real danger, steady enough to trust proven teammates.',
            },
          ],
          pitfall: {
            mistake: 'Hexing startled friends over minor noises—or relaxing completely inside a crowded room with your back facing an unguarded doorway.',
            correction: 'Choose seats with solid wall behind you, keep exit lines clear, verify unfamiliar packages calmly, and keep your temper balanced.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Run ten-second room scan',
              command: '/me taps a silver pocket watch once to start a calm ten-second silent sweep of the Defence classroom.',
            },
            {
              label: 'Verify partner debriefs',
              command: '/me strolls behind desks asking students quietly which corner blind spot and secondary escape route they spotted first.',
            },
          ],
          activityTitle: 'The Ten-Second Auror Room Scan',
          setup:
            'Students run a quiet ten-second situational audit of the classroom itself, identifying real cover points, reflective sightlines, blind spots, and clean escape lanes.',
          steps: [
            'Give the class ten calm seconds without speaking to scan the room from their exact seats—no dramatic head-whipping, just sharp peripheral observation.',
            'Call on pairs to name two solid cover points capable of stopping curses, one reflective surface showing the corridor door, and one secondary exit route besides the main threshold.',
            'Conclude with one rapid hospitality test: ask how they politely refuse an unsealed strange goblet or verify an unexpected owl package without causing panic.',
          ],
          stretchChallenge:
            'Ask what personal security detail you would share solely with trusted friends—like a childhood nickname or odd favorite jam—to verify identity quickly after a Polyjuice rumor.',
        },
        closing: {
          meCommands: [
            {
              label: 'Dismiss seventh-year class',
              command: '/me gives one crisp, proud nod across the room, pockets the silver watch, and holds the oak door clear for graduating students.',
            },
          ],
          reviewQA: [
            {
              question: 'What separates healthy Auror vigilance from crippling paranoia in the field?',
              answer: 'Healthy vigilance stays calm, systematic, and cooperative with allies, while paranoia breeds jumpy panic and breaks teamwork.',
            },
            {
              question: 'Name three immediate checks a vigilant witch or wizard makes upon entering an unfamiliar room.',
              answer: 'Locate two exit routes and solid cover, note reflective surfaces covering blind spots, and refuse unsealed drinks or unverified packages.',
            },
          ],
          homework:
            'Compile a personal one-page Field Safety Checklist uniting your favorite defensive spells, counter-curses, and situational habits from all seven years.',
          takeaway:
            'True Auror vigilance is not fear—it is calm readiness, sharp eyes, and the quiet confidence to protect yourself and everyone beside you.',
        },
      },
    ],
  },
};
