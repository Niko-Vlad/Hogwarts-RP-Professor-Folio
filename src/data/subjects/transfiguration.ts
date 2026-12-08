import type { SubjectCurriculum } from '../../types/curriculum';

export const TRANSFIGURATION_CURRICULUM: SubjectCurriculum = {
  id: 'transfiguration',
  name: 'Transfiguration',
  shortName: 'Transfig',
  tagline: 'Disciplined visualization, Gamp’s laws, and molecular reshaping',
  years: {
    y12: [
      {
        id: 'tr-12-1',
        title: 'The Transfiguration Formula',
        canon: 'A Beginner’s Guide to Transfiguration · t = (w × c) / (v × a) × Z',
        opening: {
          meCommands: [
            {
              label: 'Chalk the formula',
              command: '/me chalks "t = (w x c) / (v x a) x Z" in tall, crisp strokes across the slate board as the classroom settles.',
            },
            {
              label: 'Set contrast targets',
              command: '/me places a sleeping black beetle beside a small brass figurine of a snarling kneazle on the front lectern.',
            },
          ],
          hook: 'Before you raise a wand in this classroom, look closely at the five letters chalked across the board. Transfiguration is the most exact, scientific, and unforgiving branch of magic taught at Hogwarts. Wishing hard will never turn oak into silver—only mastering every variable in this equation will.',
          context: 'In Years 1 and 2, this foundational formula explains why first-year spells begin with tiny, calm subjects before ever approaching larger or fiercer targets.',
          warmupPrompt: {
            question: 'Looking at the formula t = (w × c) / (v × a) × Z, why do we start first-years on wooden matches instead of badger cubs?',
            answer: 'A matchstick has tiny weight (a) and zero viciousness (v), keeping the denominator small while students build steady concentration (c).',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Underline numerator',
              command: '/me taps the chalk beside "w" and "c" twice, letting dust drift down over the oak lectern.',
            },
            {
              label: 'Tap target weights',
              command: '/me weighs a lead paperweight in one palm and a matchstick in the other to show the stark gap in mass.',
            },
          ],
          points: [
            {
              heading: 'Numerator: Wand and Concentration',
              detail: 'In the numerator, wand power (w) reflects the natural compatibility and resonance of your wand wood and core, while concentration (c) measures your mental clarity. You cannot swap your wand mid-lesson, so sharpening your concentration is the fastest way to raise your transformation output.',
            },
            {
              heading: 'Denominator: Weight and Viciousness',
              detail: 'Body weight (a) and viciousness (v) sit in the denominator, meaning heavier or more aggressive targets actively drag down your result. Doubling a creature’s mass or ferocity demands twice the focus just to hold the transformation steady.',
            },
            {
              heading: 'The Unpredictable Z Factor',
              detail: 'Z accounts for unknown human and environmental variables—drafty corridors, noisy neighbors, stray frustration, or damp wand handles. Even an accomplished caster can watch a straightforward spell unravel when Z spikes unexpectedly.',
            },
            {
              heading: 'Precision Over Raw Force',
              detail: 'Emeric Switch’s A Beginner’s Guide to Transfiguration emphasizes that Transfiguration alters physical reality rather than projecting mere force. Calm breath, clean geometry, and exact mental blueprints outweigh loud incantations every single time.',
            },
          ],
          pitfall: {
            mistake: 'Ignoring the formula and shouting harder when a spell stalls, which spikes anxiety and lets Z overwhelm concentration.',
            correction: 'Lower your wand, clear your mind of stray chatter, and rebuild the mental blueprint calmly before attempting the cast again.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present comparison pairs',
              command: '/me holds up two parchment cards—one sketching a drowsy garden snail, the other a hissing Cornish pixie.',
            },
            {
              label: 'Circulate during estimates',
              command: '/me strolls between the wooden benches, listening closely as pairs debate which variable rises sharpest for each target.',
            },
          ],
          activityTitle: 'Variable Diagnostic Drill',
          setup: 'Without drawing wands yet, pairs evaluate three hypothetical classroom targets using the Transfiguration Formula to predict where failures will strike.',
          steps: [
            'The professor names two contrasting targets—a sleeping beetle versus a snarling kneazle—and asks pairs to identify which denominator variable spikes most.',
            'Students list three real classroom distractions (chatter, cold hands, crooked posture) that belong under Z and propose one fix for each.',
            'Each pair reports one adjustment to raise concentration (c) before a mock wand-hold over a wooden matchstick.',
          ],
          stretchChallenge: 'Predict how the formula behaves if a student tries to transfigure a heavy iron cauldron during a thunderstorm with noisy upper-years outside.',
        },
        closing: {
          meCommands: [
            {
              label: 'Wipe slate cleanly',
              command: '/me sweeps a felt eraser across the chalk board, leaving only the neat formula framed at the top for next class.',
            },
          ],
          reviewQA: [
            {
              question: 'Which variable in the Transfiguration Formula do you directly control during today’s lesson?',
              answer: 'Concentration (c)—along with minimizing personal distractions that feed into Z.',
            },
            {
              question: 'What happens mathematically when both target weight (a) and viciousness (v) increase?',
              answer: 'The denominator grows larger, sharply reducing transformation effectiveness unless wand power and concentration rise proportionally.',
            },
          ],
          homework: 'Copy the Transfiguration Formula onto fresh parchment, label all five variables in your own words, and circle the one you find hardest to control.',
          takeaway: 'Transfiguration rewards disciplined mental geometry over brute magical force, because every ounce of weight, spirit, and distraction enters the equation.',
        },
      },
      {
        id: 'tr-12-2',
        title: 'Switching Spells & Mass Conservation',
        canon: 'Transfiguration Grade 1 · Dual-Target Focus',
        opening: {
          meCommands: [
            {
              label: 'Space twin objects',
              command: '/me places a glass inkwell and a goose-feather quill six inches apart on the dark green felt mat.',
            },
          ],
          hook: 'Most beginners think holding one clear image in their mind is difficult enough. Today we double the demand: a Switching Spell asks your mind to hold two separate objects in sharp focus at the exact same instant. Lose track of either half, and neither object finishes where it belongs.',
          context: 'Mastering dual-target balance in Years 1 and 2 prepares young witches and wizards for far trickier Cross-Species Switches in their O.W.L. years.',
          warmupPrompt: {
            question: 'Why must you start Switching Spells with two objects of roughly similar size and weight?',
            answer: 'Comparable mass keeps the simultaneous exchange stable, whereas severe mismatches tear the spell apart mid-transfer.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace twin arcs',
              command: '/me sweeps a wand in a clean figure-eight above the quill and inkwell to illustrate simultaneous exchange.',
            },
            {
              label: 'Display mismatched pair',
              command: '/me holds up a tiny silver thimble beside a heavy oak bookend to demonstrate reckless mass imbalance.',
            },
          ],
          points: [
            {
              heading: 'Simultaneous Property Exchange',
              detail: 'Unlike linear transformations that turn Object A into Object B, Switching Spells exchange physical forms or specific traits between two distinct targets at once. Both targets must react in unison rather than sequentially.',
            },
            {
              heading: 'Conservation of Comparable Mass',
              detail: 'Selecting objects of matching volume and density keeps the magical transfer balanced across both endpoints. Attempting to swap a teacup with a grandfather clock creates violent instability and fractured remnants.',
            },
            {
              heading: 'Dangers of One-Sided Focus',
              detail: 'If your attention lingers solely on the left target, the right target stalls midway through reshaping. In living switches later on, that lapse yields notorious mishaps like guinea fowl sprouting rabbit ears.',
            },
            {
              heading: 'Balanced Spatial Framing',
              detail: 'Positioning both items within a comfortable, unobstructed field of view helps your eyes anchor the mental swap. Clear six inches between targets so neither shadow overlaps the other.',
            },
          ],
          pitfall: {
            mistake: 'Letting your gaze and concentration favor the larger object, leaving the smaller target stuck halfway through the exchange.',
            correction: 'Keep both targets centered in your peripheral vision and count three slow breaths while picturing the completed swap.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lead silent visualization',
              command: '/me taps a brass sand-timer over so students can hold a steady fifteen-second mental picture of both objects.',
            },
            {
              label: 'Observe wand alignment',
              command: '/me walks down the center aisle, nudging crooked inkwells into neat six-inch spacing beside each student’s quill.',
            },
          ],
          activityTitle: 'Fifteen-Second Dual-Image Hold',
          setup: 'Students align an inkwell and a quill six inches apart and train their minds to picture both swapped positions simultaneously before attempting a dry wand arc.',
          steps: [
            'Students stare steadily at the midpoint between their quill and inkwell for fifteen seconds without blinking away from the gap.',
            'With eyes closed, students trace the swapped textures—glass coolness on the right, feather barbules on the left—for ten full seconds.',
            'On the professor’s cue, students execute a crisp linking gesture between the two items while naming both final forms clearly.',
          ],
          stretchChallenge: 'Try swapping only a single shared trait mentally—such as exchanging the brass cap of an inkwell with the nib color of a quill—while keeping both shapes intact.',
        },
        closing: {
          meCommands: [
            {
              label: 'Gather demo props',
              command: '/me lifts the quill and inkwell simultaneously off the felt mat and sets them back into the cedar supply box.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is a Switching Spell mentally harder than turning a match into a needle?',
              answer: 'It requires holding two distinct spatial blueprints and mass balances in sharp focus at the exact same moment.',
            },
            {
              question: 'What visual clue tells you a student favored one object over the other during a switch?',
              answer: 'One target completes its change cleanly while the second stalls half-formed or retains traits of its old form.',
            },
          ],
          homework: 'Spend five quiet minutes tonight staring between two matched household items—such as two spoons or two parchment rolls—and mentally trading their positions without drifting.',
          takeaway: 'A true Switching Spell never picks a favorite: both targets must share equal clarity, equal mass, and equal command.',
        },
      },
      {
        id: 'tr-12-3',
        title: 'Inanimate-to-Animate & Half-Transfiguration',
        canon: 'Beginner’s Guide · Living vs. Non-Living Targets',
        opening: {
          meCommands: [
            {
              label: 'Reveal flawed model',
              command: '/me sets a polished horn coat button on the lectern—only for six tiny brass beetle legs to twitch awkwardly along its rim.',
            },
            {
              label: 'Contrast inert block',
              command: '/me taps an ordinary pine block beside the mock button, noting its total stillness against the buzzing clockwork replica.',
            },
          ],
          hook: 'Look closely at this demonstration model on the desk. From three paces away it resembles an ordinary horn button, yet tiny jointed legs still fidget beneath its rim. Crossing the boundary between inert wood and living biology is the sharpest hurdle you will face as young casters.',
          context: 'Understanding living resistance in Years 1 and 2 prevents panic and builds the ethical instincts required whenever you cast on living creatures.',
          warmupPrompt: {
            question: 'Why does a living beetle resist Transfiguration far more stubbornly than a pine matchstick?',
            answer: 'Living creatures possess active biology, instinct, and a spark of will that push back against imposed structural change.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Freeze clockwork legs',
              command: '/me touches the mock button lightly with a wand tip, stilling the tiny legs to show clean completion.',
            },
          ],
          points: [
            {
              heading: 'Active Biological Resistance',
              detail: 'Wood, brass, and stone remain passive under your wand, holding whatever geometry you impose. Living creatures possess circulation, nervous impulses, and natural survival instincts that actively resist alteration.',
            },
            {
              heading: 'How Half-Transfiguration Occurs',
              detail: 'Half-transfiguration happens when a caster drops visualization a fraction of a second before the final shimmer settles. The outer shell may change while legs, whiskers, or tails remain stubbornly anchored in the original creature.',
            },
            {
              heading: 'Ethical Duty of Immediate Reversal',
              detail: 'A creature caught midway between forms experiences acute disorientation and physical distress. Hogwarts standards require reversing botched living transformations immediately rather than attempting sloppy patch-up casts.',
            },
            {
              heading: 'Holding Through the Sparkle',
              detail: 'Never lower your wand the instant the target begins to shift. Keep your mental blueprint locked tight until the final silver spark vanishes and the new texture settles cleanly.',
            },
          ],
          pitfall: {
            mistake: 'Lowering your wand early to celebrate as soon as the object starts changing color, trapping the target in distressing half-transfiguration.',
            correction: 'Hold your stance, breath, and mental image steady for two full beats after the visible shimmer finishes.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Display three specimens',
              command: '/me lays out three glass-domed clay mockups showing partial, over-rushed, and cleanly finished button shapes.',
            },
            {
              label: 'Coach diagnostic eyes',
              command: '/me leans near each desk cluster, asking students to point out the exact anatomical flaw in the flawed mockup.',
            },
          ],
          activityTitle: 'Half-Transfiguration Inspection & Triage',
          setup: 'Students examine three harmless clay-and-clockwork mockups under glass bells to diagnose where focus failed and rehearse immediate calm reversal.',
          steps: [
            'Pairs inspect the first flawed mockup—a shiny button with twitching antennae—and identify whether focus dropped early or skipped surface detail.',
            'Students rehearse raising a calm hand and calling for professorial oversight if a living target ever stalls in distress.',
            'Pairs practice holding a silent five-second visualization over an inert pebble before lifting their wands to simulate full follow-through.',
          ],
          stretchChallenge: 'Explain why turning a motionless statue into a bird feels different mentally from turning a live beetle into an inanimate button.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cover display bells',
              command: '/me lowers velvet cloths gently over the three inspection domes and clicks the brass latches shut.',
            },
          ],
          reviewQA: [
            {
              question: 'What is the single most common cause of half-transfiguration in lower-year classes?',
              answer: 'Dropping concentration a split-second too early before the final magical shimmer has fully settled.',
            },
            {
              question: 'What must you do immediately if a living target ends up half-transformed?',
              answer: 'Halt further reshaping attempts, reverse the spell cleanly (or summon the professor), and confirm the creature is calm and unharmed.',
            },
          ],
          homework: 'Write a three-step classroom safety checklist titled "Before, During, and After a Living Target Cast" in your Transfiguration notebook.',
          takeaway: 'Every living target deserves full focus until the final spark dies—and immediate, compassionate reversal if anything goes awry.',
        },
      },
      {
        id: 'tr-12-4',
        title: 'Porcupine to Pin Cushion',
        canon: 'Transfiguration Grade 1–2 · Managing Defensive Quills',
        opening: {
          meCommands: [
            {
              label: 'Test velvet softness',
              command: '/me presses a silver sewing pin gently into a plump crimson velvet pin cushion, watching it sink silently without a twitch.',
            },
            {
              label: 'Set calm enclosure',
              command: '/me slides a willow basket lined with soft straw onto the demonstration table, keeping the small porcupine calm and drowsy.',
            },
          ],
          hook: 'Every second-year remembers the humiliation of poking a freshly transfigured pin cushion—only for the entire cushion to curl into a panicked ball and roll off the desk. A nervous porcupine brings its defensive instincts straight into your velvet unless you calm it first. Precision begins before your wand ever moves.',
          context: 'In Years 1 and 2, this classic exercise teaches young casters to read animal temperament alongside crisp wandwork.',
          warmupPrompt: {
            question: 'Why does a rushed or nervous cast often leave stiff quills poking out through the crimson fabric?',
            answer: 'Hesitation lets the porcupine’s defensive quill-raising instinct overpower the incomplete textile visualization.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Model gentle tap',
              command: '/me demonstrates a light, decisive downward wand tap onto a folded linen pad, stopping cleanly on impact.',
            },
          ],
          points: [
            {
              heading: 'Soothing Defensive Instincts First',
              detail: 'Porcupines bristle and curl the moment they sense loud voices or jerky shadows. Lowering your tone and keeping hands steady lowers viciousness (v) before the incantation ever begins.',
            },
            {
              heading: 'Visualizing Softness Over Spines',
              detail: 'Do not merely picture a red dome; visualize tightly woven crimson velvet stuffed evenly with clean wool batting. Every sharp quill must be mentally replaced from tip to follicle.',
            },
            {
              heading: 'Light, Decisive Wand Tap',
              detail: 'Poking nervously invites defensive flinching, while jabbing harshly startles the animal. One light, confident tap delivers clean intent without bruising or agitating the target.',
            },
            {
              heading: 'The Silver Pin Verification',
              detail: 'A successful cushion remains completely motionless and plush when tested lightly with a silver dressmaker’s pin. Any flinch, curl, or prickling stiffness means the transformation remains incomplete.',
            },
          ],
          pitfall: {
            mistake: 'Hovering indecisively above the porcupine and tapping timidly, resulting in a prickly cushion that curls up whenever approached with a pin.',
            correction: 'Wait until the porcupine uncurls calmly, picture plush crimson velvet completely, and deliver one crisp downward tap.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Distribute practice cushions',
              command: '/me floats padded practice bundles down each row so students can rehearse calm posture and tap timing safely.',
            },
            {
              label: 'Check student posture',
              command: '/me pauses beside a crooked elbow, guiding the student’s wrist into a relaxed, controlled downward tap.',
            },
          ],
          activityTitle: 'Velvet Tap & Pin-Test Drill',
          setup: 'Students practice lowering ambient noise, soothing their posture, and executing the light downward tap on practice bundles before approaching live porcupines.',
          steps: [
            'Students place both feet flat, quiet their benches, and spend ten seconds picturing crimson velvet texture replacing every quill.',
            'Each student delivers one smooth, unhesitant downward wand tap onto their padded bundle without jabbing.',
            'Partners lightly press a blunted silver pin onto the target while checking for complete stillness and smooth, quill-free sides.',
          ],
          stretchChallenge: 'Visualize adding neat piped seams and a braided gold border around the pin cushion without letting the inner stuffing lose even density.',
        },
        closing: {
          meCommands: [
            {
              label: 'Return sleepy porcupine',
              command: '/me settles a piece of sliced apple inside the willow basket and draws the latch gently shut.',
            },
          ],
          reviewQA: [
            {
              question: 'Why does an incomplete pin cushion still curl into a ball when you press a pin into it?',
              answer: 'Residual animal instinct remains active whenever the caster failed to transform the creature’s nervous system and quills completely.',
            },
            {
              question: 'How does calm classroom voice directly improve your chance of success on this cast?',
              answer: 'Keeping the porcupine relaxed reduces defensive resistance, making the velvet transformation smoother and cleaner.',
            },
          ],
          homework: 'Sketch a cross-section of an ideal pin cushion—velvet exterior, stitched seam, and wool stuffing—labeling how each replaces part of the porcupine.',
          takeaway: 'Calm hands calm the creature, and clear visualization turns defensive spines into flawless crimson velvet.',
        },
      },
      {
        id: 'tr-12-5',
        title: 'Beetle to Button & Glossy Finish',
        canon: 'Transfiguration Grade 2 · Insect-to-Inanimate',
        opening: {
          meCommands: [
            {
              label: 'Lift horn button',
              command: '/me holds a gleaming black four-hole horn button beneath the brass desk lamp so light catches its beveled rim.',
            },
            {
              label: 'Release shiny beetle',
              command: '/me tips a small brass box open onto a chalked ring, letting a glossy black scarab beetle scuttle in tight circles.',
            },
          ],
          hook: 'There is no sight quite so embarrassing in second-year Transfiguration as sewing your winter cloak shut—only for half your buttons to sprout legs and scuttle down your sleeves. Today’s beetle is small, swift, and determined to wander out of range. Catch its stillness in your mind before you tap.',
          context: 'In Year 2, Beetle-to-Button bridges the gap between simple wooden matchsticks and fast-moving living creatures.',
          warmupPrompt: {
            question: 'What small anatomical feature of a button do hurried students most often forget to visualize?',
            answer: 'The four symmetrical thread-holes—forgetting them turns the beetle into a smooth, unusable black pebble.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Sketch button geometry',
              command: '/me draws an enlarged circle on the slate with a beveled edge and four crisp dots arranged in a neat square.',
            },
          ],
          points: [
            {
              heading: 'Tracking a Moving Target',
              detail: 'Unlike stationary matches, beetles scurry rapidly across smooth desks. Wait for a natural pause inside a chalked boundary ring rather than chasing the insect wildly with your wand tip.',
            },
            {
              heading: 'Carapace to Polished Horn',
              detail: 'The beetle’s shiny chitinous wing-cases naturally lend themselves to polished black horn or lacquered tortoiseshell sheen. Lean into that glossy texture while smoothing away every leg joint and wing seam.',
            },
            {
              heading: 'Micro-Precision of Thread-Holes',
              detail: 'A true coat button requires a slightly raised lip and four clean perforations passing straight through the disk. Leaving the center solid yields a decorative stone instead of a functional button.',
            },
            {
              heading: 'Inspecting for Twitching Antennae',
              detail: 'Always inspect the underside and rim once the sheen settles. Even a tiny twitching feeler indicates incomplete reshaping that requires immediate reversal.',
            },
          ],
          pitfall: {
            mistake: 'Swiping at a scurrying beetle mid-stride and forgetting the thread-holes, producing either a lopsided pebble or a button with wriggling legs.',
            correction: 'Gently corral the beetle inside a three-inch chalk circle, wait for it to pause, picture all four holes sharply, and tap once.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Draw chalk rings',
              command: '/me taps a chalk stub at each desk to mark tidy three-inch containment rings for the practice beetles.',
            },
            {
              label: 'Inspect finished buttons',
              command: '/me peers through a brass magnifying loupe at student desks, checking edges and thread-holes for stray movement.',
            },
          ],
          activityTitle: 'Chalk-Ring Focus & Four-Hole Drill',
          setup: 'Students corral practice targets within chalk circles, lock in the four-hole silhouette for ten silent seconds, and practice crisp single-tap precision.',
          steps: [
            'Students draw a neat three-inch chalk boundary on their slate mat to keep their target calmly centered.',
            'Holding wands motionless, students visualize the raised rim, glossy horn sheen, and four symmetrical holes for ten full seconds.',
            'Students execute one clean tap when the beetle pauses, then inspect top and underside with a partner before safely reversing.',
          ],
          stretchChallenge: 'Attempt to give your finished horn button a subtle engraved crescent motif around its outer rim without losing clean thread-hole alignment.',
        },
        closing: {
          meCommands: [
            {
              label: 'Collect scarab beetles',
              command: '/me scoops each reversed beetle gently onto a stiff index card and returns them to the ventilated brass terrarium.',
            },
          ],
          reviewQA: [
            {
              question: 'What happens to your finished result if you forget to picture the four thread-holes?',
              answer: 'You produce a smooth, solid black pebble rather than a functional coat button.',
            },
            {
              question: 'Why should you wait for a beetle to pause inside a chalk ring instead of chasing it with your wand?',
              answer: 'Chasing breaks visual framing and increases Z, leading to clipped casts and half-transformed insects.',
            },
          ],
          homework: 'Practice visualizing small everyday fasteners—coat buttons, brass snaps, and buckles—for two minutes while noticing every groove, rim, and hole.',
          takeaway: 'Tiny details define true Transfiguration: a glossy disk without thread-holes is only a stone, and a button that twitches is still a beetle.',
        },
      },
      {
        id: 'tr-12-6',
        title: 'Match to Needle & Silver Gleam',
        canon: 'Transfiguration Grade 1 · First-Year Milestone',
        opening: {
          meCommands: [
            {
              label: 'Center wooden match',
              command: '/me places a single unlit pine matchstick dead-center on a square of dark navy velvet at the front of the room.',
            },
            {
              label: 'Display steel needle',
              command: '/me sets a gleaming darning needle beside the matchstick, letting sunlight glint off its razor-thin eye.',
            },
          ],
          hook: 'Every witch and wizard who ever walked these stone corridors remembers this humble pine matchstick. Turning porous wood and red sulfur into cold, forged steel is the true rite of passage for a Hogwarts first-year. Do not expect perfection on your first try—expect patience, sharp focus, and incremental progress.',
          context: 'As the signature Year 1 milestone, Match-to-Needle builds the exact mental discipline every subsequent Transfiguration spell relies upon.',
          warmupPrompt: {
            question: 'Why do most first-years notice their match turning silvery long before it actually becomes sharp steel?',
            answer: 'Surface color is easiest to visualize, whereas altering internal cellular density and forming the tiny needle eye require far sharper focus.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Point to sulfur tip',
              command: '/me taps the matchstick’s red sulfur head lightly with a brass pointer, highlighting where wood grain stubbornly lingers.',
            },
          ],
          points: [
            {
              heading: 'Wood Grain to Steel Density',
              detail: 'Changing a match into a needle alters both shape and elemental composition—collapsing soft pine fibers into dense, rigid metal. True success feels cold, heavy, and unyielding between thumb and forefinger.',
            },
            {
              heading: 'Three Stages of Progress',
              detail: 'Beginners characteristically reach silver coloring first, followed by a sleek tapered shaft, and finally genuine metallic rigidity. Recognizing each stage prevents discouragement when early attempts merely look shiny.',
            },
            {
              heading: 'Forming the Needle’s Eye',
              detail: 'The narrow oval eye at the blunt end demands the sharpest micro-visualization in the entire cast. If your attention blurs there, the shaft stays solid or swells into a clumsy nail head.',
            },
            {
              heading: 'Quiet Clarity Beats Volume',
              detail: 'Shouting or jabbing aggressively scatters the delicate image of that needle eye. A quiet, measured tone paired with unwavering mental steel yields clean results far sooner.',
            },
          ],
          pitfall: {
            mistake: 'Thinking loud shouting forces wood into steel faster, producing splintered silver-plated wood with no eye.',
            correction: 'Breathe out slowly, picture the cold weight and hollow eye of the needle in complete silence, and cast with steady poise.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass velvet squares',
              command: '/me distributes dark velvet squares and fresh pine matchsticks along each desk row so every tip stands out clearly.',
            },
            {
              label: 'Examine silvery matches',
              command: '/me bends down beside a student’s bench, testing a silvery match lightly between fingers to check for true steel stiffness.',
            },
          ],
          activityTitle: 'Three-Stage Needle Milestone Drill',
          setup: 'Students work over dark velvet squares to contrast light wood against steel, checking partners’ results step-by-step for silver sheen, taper, density, and eye.',
          steps: [
            'Students inspect a real steel needle up close for ten seconds, noting the crisp taper and clean oval eye.',
            'Each student attempts three calm casts on their matchstick, pausing five seconds between tries to reset their visualization.',
            'Partners inspect each outcome aloud for four criteria: metallic luster, smooth shaft, cold weight, and an open, unblocked eye.',
          ],
          stretchChallenge: 'Once your needle achieves full steel density and a clean eye, refine the point enough to catch a single strand of silk thread without snagging.',
        },
        closing: {
          meCommands: [
            {
              label: 'Pin display sample',
              command: '/me slides the demonstration steel needle cleanly through a strip of linen and lays it beside the spare matches.',
            },
          ],
          reviewQA: [
            {
              question: 'Which part of the needle is hardest for first-years to form cleanly?',
              answer: 'The tiny, open eye at the blunt end, because it requires exact hollow negative space in dense steel.',
            },
            {
              question: 'If your match looks bright silver yet still snaps like pine when pressed, what stage have you reached?',
              answer: 'Stage one—surface coloring—meaning your mental picture needs deeper focus on metallic density and weight.',
            },
          ],
          homework: 'Practice holding the mental blueprint of a steel needle—cold weight, tapered tip, and open eye—for five quiet minutes before tomorrow’s study hour.',
          takeaway: 'Turning a match into a needle proves that quiet, exact visualization can rewrite ordinary matter down to its finest thread-hole.',
        },
      },
      {
        id: 'tr-12-7',
        title: 'Vera Verto (Animal to Water Goblet)',
        canon: 'Transfiguration Grade 2 · Incantation: Vera Verto',
        opening: {
          meCommands: [
            {
              label: 'Tap goblet cadence',
              command: '/me taps the oak lectern three crisp times with a wand—"tap, tap, tap"—then lifts a clear crystal water goblet into the light.',
            },
            {
              label: 'Set furry warning',
              command: '/me pours water into a comical ceramic prop goblet still sporting a tufted tail and whiskers, splashing onto a tray.',
            },
          ],
          hook: 'Listen to that three-tap rhythm: tap, tap, tap, Vera Verto. Every second-year knows the misery of rushing that cadence—or casting with a damaged wand—and ending up with a furry goblet that wags its tail and spills pumpkin juice down your robes. Today we master rhythm, clarity, and clean glass geometry.',
          context: 'Vera Verto is Year 2’s flagship spoken animal-to-vessel spell, uniting physical wand rhythm with full structural transformation.',
          warmupPrompt: {
            question: 'Why do rushed casts or cracked wands produce furry, tail-wagging goblets instead of clean glass?',
            answer: 'Broken rhythm or unstable wand output fragments the spell midway, leaving animal hair and reflexes embedded in the glass.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace goblet base',
              command: '/me circles a fingertip around the flat foot and smooth rim of a glass goblet to emphasize clean structural seals.',
            },
          ],
          points: [
            {
              heading: 'The Three-Tap Cadence',
              detail: 'Vera Verto demands three firm, evenly spaced wand taps directly onto the creature before speaking the incantation. Those three beats settle the animal’s outline and lock your physical target before the shift begins.',
            },
            {
              heading: 'Clear Diction and Wand Health',
              detail: 'Speak "VEH-rah VER-toh" crisply as you draw back slightly from the third tap. A splintered wand or garbled syllables disrupts magic flow, notorious for leaving whiskered rims and squeaking stems.',
            },
            {
              heading: 'Glass Thickness and Flat Base',
              detail: 'Visualize a balanced stem, wide sturdy foot, and smooth rounded lip capable of holding cool water without cracking. Forgetting the base produces tippy, rounded chalices that topple immediately.',
            },
            {
              heading: 'The Water-Pour Inspection',
              detail: 'Never declare a goblet finished until it passes a practical water check. Pouring a splash from a pitcher instantly exposes porous glass, lingering fur, or wobbly stems.',
            },
          ],
          pitfall: {
            mistake: 'Smacking the desk in a panicked flurry ("tap-tap-tap!" all jumbled together) while shouting before picturing the glass stem.',
            correction: 'Count "one, two, three" at a calm heartbeat pace, picture clear crystal from foot to rim, and then speak Vera Verto smoothly.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lead rhythmic chorus',
              command: '/me raises one hand like a conductor, setting a slow, even three-tap tempo across the entire classroom.',
            },
            {
              label: 'Test finished goblets',
              command: '/me carries a small pewter water pitcher down the aisle, pouring a measured splash to verify watertight rims and flat bases.',
            },
          ],
          activityTitle: 'Three-Tap Cadence & Watertight Check',
          setup: 'Students synchronize the three-tap rhythm on wooden blocks first, then practice forming clean glass geometry ready for a real water pour.',
          steps: [
            'The whole class rehearses the spaced three-tap rhythm ("tap... tap... tap... Vera Verto!") together until every desk clicks in unison.',
            'Students picture a complete crystal goblet—flat foot, slender stem, smooth bowl—over their practice model for eight quiet seconds.',
            'Partners inspect the finished base stability and rim smoothness before requesting a tiny water-pour check from the pitcher.',
          ],
          stretchChallenge: 'Picture subtle fluted ridges along the goblet’s bowl while keeping the inner surface glass-smooth and watertight.',
        },
        closing: {
          meCommands: [
            {
              label: 'Dry pewter tray',
              command: '/me wipes stray water droplets off the oak tray with a linen cloth and sets the crystal goblet inside its felt case.',
            },
          ],
          reviewQA: [
            {
              question: 'Why do rushed Vera Verto casts often leave fur, whiskers, or tails attached to the goblet?',
              answer: 'Hurry breaks the stabilizing three-tap cadence and blurs visualization before animal biology is fully reshaped into glass.',
            },
            {
              question: 'What two structural checks must every transfigured goblet pass before you pour pumpkin juice?',
              answer: 'A flat, stable base that stands upright and a smooth, non-porous rim free of cracks or animal texture.',
            },
          ],
          homework: 'Sketch a crystal water goblet with labeled proportions—foot, stem, bowl, and rim—and practice the three-beat rhythm silently on your desk.',
          takeaway: 'Clean rhythm anchors the target, crisp diction seals the form, and only watertight glass earns a seat at the table.',
        },
      },
      {
        id: 'tr-12-8',
        title: 'Avifors & Lapifors (Small-Object Conjuration)',
        canon: 'Beginner’s Guide · Object-to-Bird & Object-to-Rabbit',
        opening: {
          meCommands: [
            {
              label: 'Shift pebble to bluebird',
              command: '/me taps a smooth grey river pebble into a fluttering little bluebird that circles the lectern once, then reverses it back to stone.',
            },
            {
              label: 'Display wooden block',
              command: '/me sets a plain beechwood cube beside a brass figurine of a crouching hare to preview both spell paths.',
            },
          ],
          hook: 'Watch that river pebble closely: in a single breath it sprouted feathers, took wing, and returned neatly to cold stone in my palm. Avifors turns small objects into birds, while Lapifors turns them into rabbits—both flipping our earlier lessons on their head by pouring lively motion into inert matter.',
          context: 'In Years 1 and 2, Avifors and Lapifors teach students how simulated animation drains focus faster than static objects—and why every classroom cast must be reversed.',
          warmupPrompt: {
            question: 'How does turning a pebble into a bird with Avifors differ from conjuring birds with Avis?',
            answer: 'Avifors transforms an existing physical object into a bird, whereas Avis conjures birds directly out of thin air.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Cup imaginary wings',
              command: '/me traces gentle wingbeats in the air above the wooden cube to show how sustained motion pulls on mental focus.',
            },
          ],
          points: [
            {
              heading: 'Transforming Into Animated Forms',
              detail: 'Avifors reshapes small inanimate props—pebbles, blocks, or miniature statues—into flapping birds, while Lapifors reshapes them into twitching rabbits. Unlike Beetle-to-Button, you are building movement rather than stillness.',
            },
            {
              heading: 'Mental Drain of Sustained Motion',
              detail: 'Simulating hopping paws or beating wings consumes concentration steadily while the spell lasts. Keep transformed creatures confined to open tabletops or clear classroom airspace so you never lose track of them.',
            },
            {
              heading: 'Matching Proportions to Target',
              detail: 'Choose small, compact starting objects—smooth river stones or palm-sized blocks—that match a sparrow or young rabbit’s volume. Overly heavy stones produce sluggish, earthbound birds.',
            },
            {
              heading: 'Mandatory End-of-Class Reversal',
              detail: 'Leaving unreversed practice birds or rabbits loose invites chaos in the rafters and corridors. Always restore every transformed object to inert stone or wood before packing your bag.',
            },
          ],
          pitfall: {
            mistake: 'Casting Avifors near open windows or forgetting to reverse practice casts, leaving half-wood sparrows fluttering into the rafters.',
            correction: 'Keep tall windows latched during drills, limit motion to a calm hover or hop, and reverse cleanly back to the starting object.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Place wooden cubes',
              command: '/me sets smooth beechwood cubes onto padded mats at every pair’s station while checking that high casement windows stay latched.',
            },
            {
              label: 'Guide calm reversal',
              command: '/me walks past a hopping stone-eared rabbit and nods smoothly as the student reverses it cleanly back to beechwood.',
            },
          ],
          activityTitle: 'Motion-Picture & Clean Reversal Lab',
          setup: 'Students practice visualizing lifelike posture—feathered wings for Avifors, soft ears for Lapifors—over beechwood cubes and rehearsing prompt reversal.',
          steps: [
            'Pairs choose one path (Avifors bluebird or Lapifors rabbit) and describe three specific movements—wingbeat, head tilt, or ear twitch—before raising wands.',
            'Students practice the crisp cast onto their beechwood block, keeping the animated creature calmly within a two-foot tabletop boundary.',
            'After five seconds of steady observation, students reverse the transformation completely back to clean, grain-intact beechwood.',
          ],
          stretchChallenge: 'Describe aloud how your mental picture shifts when moving from a hopping Lapifors rabbit back to silent, rigid beechwood.',
        },
        closing: {
          meCommands: [
            {
              label: 'Count returned cubes',
              command: '/me taps each returned beechwood cube back into a neat cedar tray, verifying zero stray feathers remain on the desks.',
            },
          ],
          reviewQA: [
            {
              question: 'Why does Avifors drain concentration faster than turning a match into a needle?',
              answer: 'Sustaining lifelike motion—beating wings or hopping legs—continually taxes focus compared to a static metal object.',
            },
            {
              question: 'Why is it essential to reverse every Avifors and Lapifors cast before leaving class?',
              answer: 'Unreversed animated targets wander into rafters or hallways and risk erratic decay once your focus leaves the room.',
            },
          ],
          homework: 'Write a short two-column comparison chart contrasting Avifors (transformation from an object) against Avis (conjuration from empty air).',
          takeaway: 'Animating inanimate matter takes keen imagination—and knowing when to return that spark cleanly back to stone.',
        },
      },
      {
        id: 'tr-12-9',
        title: 'Transfiguration Safety & Early Reversal',
        canon: 'Classroom Protocol · Preventing Magical Backlash',
        opening: {
          meCommands: [
            {
              label: 'Clear cluttered desk',
              command: '/me sweeps stray parchment scrolls, loose inkwells, and spare quills cleanly aside to model an unobstructed workspace.',
            },
            {
              label: 'Display scorched slate',
              command: '/me props a scarred stone practice tile on the easel—etched with bruised sparks from an old, careless ricochet.',
            },
          ],
          hook: 'Generations of Hogwarts Transfiguration Masters have warned every incoming class that Transfiguration is some of the most complex and dangerous magic taught under castle roofs. Unlike a stray Lumos flicker, a botched Transfiguration rewrites solid matter right in front of your fingertips. Before we tackle larger targets, we drill the habits that keep every finger, eyebrow, and partner safe.',
          context: 'In Years 1 and 2, non-negotiable workspace discipline protects beginners whose aim and focus are still maturing.',
          warmupPrompt: {
            question: 'Why is a cluttered bench far more dangerous in Transfiguration than in History of Magic?',
            answer: 'Stray inkwells and quills split visual focus and risk catching stray wand sparks, reshaping unintended objects or splashing ink.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Indicate safety zone',
              command: '/me steps two paces back from the edge of the front bench, raising both hands to show clean sightlines.',
            },
          ],
          points: [
            {
              heading: 'Strict Wand-Muzzle Discipline',
              detail: 'Never allow your wand tip to sweep across a classmate’s face, hands, robes, or wand—even during casual conversation between casts. Point strictly downward toward the bench target or keep your wand tucked safely.',
            },
            {
              heading: 'Clutter-Free Workbenches',
              detail: 'Only your single active target and a velvet mat belong within arm’s reach during live drills. Extra quills, open inkpots, and stacked books fracture peripheral focus and invite accidental double-hits.',
            },
            {
              heading: 'Recognizing Warning Signs Early',
              detail: 'Sizzling smoke, jagged purple sparks, vibrating wood, or high-pitched squeaks signal structural instability. Never try to "power through" a warping spell with a second frantic tap.',
            },
            {
              heading: 'Drop Tip and Call Oversight',
              detail: 'The instant a target behaves unpredictably, lower your wand tip immediately, step back half a pace, and summon the professor. Calm containment prevents minor misfires from escalating into backlash.',
            },
          ],
          pitfall: {
            mistake: 'Panicking when a target starts smoking or warping and firing blind counter-taps at it without clearing the bench.',
            correction: 'Stop casting at once, lower your wand toward the floor, step back, and signal clearly for professorial intervention.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Stage deliberate clutter',
              command: '/me places deliberate clutter—stray feathers, tilted jars, and rolled notes—onto three test stations for students to audit.',
            },
            {
              label: 'Call hazard scenario',
              command: '/me taps a smoking test prop on the front slate, watching how fast each pair freezes wands and steps back cleanly.',
            },
          ],
          activityTitle: 'Clean-Bench Audit & Freeze Drill',
          setup: 'Students audit cluttered workstations and rehearse the immediate freeze-and-signal response when a simulated spell begins to misfire.',
          steps: [
            'Pairs scan their own desks and remove every unnecessary scroll, quill, and inkpot until only one centered target remains.',
            'Students inspect a partner’s wand grip and stance to confirm no wand tip points toward neighboring benches or faces.',
            'On the professor’s sudden "Warping target!" cue, every student drops their wand tip cleanly, steps back one pace, and keeps eyes calm.',
          ],
          stretchChallenge: 'Draft a quick verbal warning phrase your pair can use instantly if one partner notices bruised sparks before the caster does.',
        },
        closing: {
          meCommands: [
            {
              label: 'Stack safety slate',
              command: '/me sets the scarred practice slate neatly back behind the lectern, tapping the clean surface once in approval.',
            },
          ],
          reviewQA: [
            {
              question: 'What are the exact three actions you take the instant a Transfiguration target begins smoking or warping unpredictably?',
              answer: 'Stop casting immediately, lower your wand tip safely downward, step back half a pace, and call for the professor.',
            },
            {
              question: 'Why must stray quills and inkwells stay off your bench during live spells?',
              answer: 'Clutter divides your concentration and risks catching stray spell energy on unintended objects.',
            },
          ],
          homework: 'Memorize the three core Hogwarts Transfiguration safety rules and write a brief explanation of why reckless "fix-it" taps worsen backlash.',
          takeaway: 'True magical skill begins with restraint: a clear desk, safe aim, and the wisdom to stop before a misfire escalates.',
        },
      },
      {
        id: 'tr-12-10',
        title: 'Ferret-to-Teapot & Size/Mass Limits',
        canon: 'Transfiguration Principles · Mass Scaling',
        opening: {
          meCommands: [
            {
              label: 'Pair brass ferret',
              command: '/me sets a sleek brass model ferret beside a rounded silver teapot of nearly identical length and weight on the felt runner.',
            },
            {
              label: 'Hold tiny mouse',
              command: '/me places a small pewter snuffbox next to a toy velvet mouse, highlighting their matching palm-sized proportions.',
            },
          ],
          hook: 'Students often ask why Hogwarts teaches mouse-to-snuffbox and ferret-to-teapot rather than turning a feather quill into a full-grown hippopotamus. The answer lies straight inside the Transfiguration Formula we learned on day one. Massive leaps in weight do not add difficulty—they multiply it exponentially until the spell snaps back in your face.',
          context: 'Closing out Years 1 and 2, Mass Scaling ties together every beginner spell and sets strict physical boundaries before Intermediate O.W.L. coursework.',
          warmupPrompt: {
            question: 'Why is a ferret a sound match for a teapot, while a beetle is a poor match for a four-poster bed?',
            answer: 'A ferret and a teapot share comparable mass and rounded volume, whereas a beetle-to-bed leap requires massive impossible mass generation.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Draw steep curve',
              command: '/me chalks a sharply rising curve across the slate board labeled "Mass Difference vs. Focus Required" to show exponential cost.',
            },
          ],
          points: [
            {
              heading: 'Exponential Mass Scaling',
              detail: 'Under the Transfiguration Formula, doubling target weight (a) or demanding vast new bulk stretches magical output sharply. Small discrepancies feel sluggish; extreme leaps demand more sustained power than young witches or wizards possess.',
            },
            {
              heading: 'Volume and Silhouette Pairing',
              detail: 'Classic pairings—mouse to snuffbox, ferret to teapot, beetle to button—work because both forms share matching volume and balanced centers of gravity. Even curled paws tuck cleanly into a teapot’s base and spout.',
            },
            {
              heading: 'Snapback and Fizzle Risks',
              detail: 'Attempting an oversized leap starves the transformation midway, causing the spell to fizzle out in bruised sparks or snap violently back toward its starting mass. Fractured ceramics and startled animals are the inevitable price.',
            },
            {
              heading: 'Planning Gradual Transitions',
              detail: 'When seasoned casters must bridge unequal forms, they choose intermediate proportions or pair transformations with controlled enlargement afterward rather than forcing everything at once.',
            },
          ],
          pitfall: {
            mistake: 'Assuming sheer enthusiasm can stretch a tiny wooden quill into an elephant or heavy armchair in one cast.',
            correction: 'Always weigh both starting target and end product mentally first; keep size and mass within close, realistic parity.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Call pairing flashcards',
              command: '/me flips through painted parchment cards showing matched and absurd object pairs across the front lectern.',
            },
            {
              label: 'Poll student verdicts',
              command: '/me points briskly around the rows, challenging pairs to justify why a badger-to-footstool pairing holds or fails.',
            },
          ],
          activityTitle: 'Mass-Match Rapid Judgment Call',
          setup: 'The professor calls out rapid-fire transformation pairs while students judge stability instantly and explain how mass and geometry align.',
          steps: [
            'As the professor reads pairs aloud—such as "beetle to button", "quill to elephant", and "ferret to teapot"—students call out "Stable!" or "Unstable!" together.',
            'For every unstable pair, a nominated student proposes a realistic size-matched replacement target instead.',
            'Pairs sketch one original matched pair (similar volume, different material) and map how the starting curves tuck into the new shape.',
          ],
          stretchChallenge: 'Trace how a curled ferret’s spine, tail, and muzzle naturally correspond to a teapot’s dome, handle, and curved spout.',
        },
        closing: {
          meCommands: [
            {
              label: 'Align matched props',
              command: '/me places the brass ferret and silver teapot side by side inside the display cabinet, locking the glass door cleanly.',
            },
          ],
          reviewQA: [
            {
              question: 'Why do lower-year syllabi pair mice with snuffboxes and ferrets with teapots?',
              answer: 'Matching volume and mass keeps transformations stable and avoids exponential energy spikes.',
            },
            {
              question: 'What happens if a student ignores mass limits and tries turning a quill into a hippopotamus?',
              answer: 'The spell collapses under excessive mass demand, fizzling in bruised sparks or snapping back erratically.',
            },
          ],
          homework: 'Compile a list of five realistic, size-matched transformation pairs of your own invention—each noting approximate weight and silhouette match.',
          takeaway: 'Smart Transfiguration respects proportion: match mass before you cast, and matter bends smoothly to your will.',
        },
      },
    ],
    y34: [
      {
        id: 'tr-34-1',
        title: 'Vanishing Spells (Evanesco) & "Into Non-Being"',
        canon: 'Intermediate Transfiguration · Incantation: Evanesco',
        opening: {
          meCommands: [
            {
              label: 'Vanish paper crane',
              command: '/me flicks a wand downward and back in one crisp arc, vanishing a folded parchment crane cleanly without a wisp of ash.',
            },
            {
              label: 'Unroll riddle scroll',
              command: '/me pins a calligraphic Ravenclaw riddle banner above the lectern asking simply: "Where do vanished objects go?"',
            },
          ],
          hook: 'One moment a folded crane sits squarely on my palm; the next, not even a speck of dust lingers in the light. Before you dismiss Evanesco as simple magical tidying, consider the famous Ravenclaw Tower riddle: where do vanished objects go? They enter non-being—which is to say, everything.',
          context: 'In Years 3 and 4, Evanesco introduces O.W.L.-track students to true ontological deletion, scaling from inert paper all the way to wary mice.',
          warmupPrompt: {
            question: 'Why does vanishing a live mouse demand vastly more effort than vanishing a garden snail or a scrap of parchment?',
            answer: 'Higher vertebrates possess complex nervous systems and survival instincts that resist dissolution into non-being far more strongly than snails or paper.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Line complexity scale',
              command: '/me chalks a rising stair-step diagram—parchment, snail, mouse, kitten—showing how biological complexity escalates resistance.',
            },
          ],
          points: [
            {
              heading: 'Returning Into Non-Being',
              detail: 'Unlike Banishing or Summoning charms that merely move physical objects across distance, Evanesco dissolves matter out of local physical existence entirely. Vanished items cannot be retrieved from a hidden cupboard; they dissolve into non-being.',
            },
            {
              heading: 'The Biological Complexity Ladder',
              detail: 'Resistance climbs steeply up the nervous system ladder: inert parchment yields readily, slow snails offer mild resistance, agile mice fight back harder, and higher mammals remain N.E.W.T. territory.',
            },
            {
              heading: 'Crisp Downward-and-Back Flick',
              detail: 'Speak "eh-vah-NES-koh" cleanly while sweeping your wand tip in a sharp downward snap followed by a subtle pull-back. Lazy, drifting arcs leave half-faded ghosts shimmering across the desk.',
            },
            {
              heading: 'Zero Room for Doubt',
              detail: 'Because Vanishment erases structure rather than reshaping it, wavering mid-cast traps an object in eerie translucence. Commit wholly to absence the instant your wrist snaps.',
            },
          ],
          pitfall: {
            mistake: 'Hesitating halfway through Evanesco and leaving translucent, half-faded scraps or frightened semi-visible snails shimmering on the slate.',
            correction: 'Commit fully to clean empty space before lifting your wand, execute one decisive downward-and-back flick, and finish the syllable sharply.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Distribute origami scraps',
              command: '/me passes crisp squares of red parchment down each bench row so every student has three practice targets ready.',
            },
            {
              label: 'Correct wrist angle',
              command: '/me steadies a student’s wrist midway down the aisle, refining their sluggish sweep into a crisp downward-and-back flick.',
            },
          ],
          activityTitle: 'Clean-Erasure Parchment & Progression Drill',
          setup: 'Students drill the crisp Evanesco wand movement on folded parchment targets, checking for clean, instantaneous disappearance without lingering shimmer.',
          steps: [
            'Students fold three parchment scraps into tidy squares and practice the silent downward-and-back flick three times before vocalizing.',
            'Each student casts Evanesco onto their first square, checking the felt mat closely for stray fibers or ghostly outlines.',
            'Pairs compare outcomes and adjust breath timing before attempting clean deletion on their remaining squares.',
          ],
          stretchChallenge: 'Predict how your mental visualization shifts when moving from inanimate parchment to a slow-moving snail without losing clean erasure.',
        },
        closing: {
          meCommands: [
            {
              label: 'Check empty felt',
              command: '/me brushes a gloved palm smoothly across the empty lectern mat, confirming not a shred of parchment remains behind.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is vanishing a live mouse substantially harder than vanishing a garden snail?',
              answer: 'Mice possess far more intricate nervous systems and active instincts, generating stronger resistance against non-being.',
            },
            {
              question: 'Where do vanished objects go according to magical theory?',
              answer: 'Into non-being—which is to say, everything—ceasing to exist as discrete local physical matter.',
            },
          ],
          homework: 'Write four inches of parchment reflecting on the phrase "into non-being, which is to say, everything" and why Evanesco is not a Banishing Charm.',
          takeaway: 'Vanishment asks for fearless decisiveness: commit cleanly to empty space, and matter returns effortlessly into everything.',
        },
      },
      {
        id: 'tr-34-2',
        title: 'Conjuration Basics (Avis & Orchideous)',
        canon: 'Intermediate Transfiguration · Impermanence of Conjured Matter',
        opening: {
          meCommands: [
            {
              label: 'Conjure lily spray',
              command: '/me points a wand neatly skyward and conjures a bright spray of white lilies from its tip, tucking them into a dry crystal vase.',
            },
            {
              label: 'Flick yellow canary',
              command: '/me snaps a soft swirl from the wand tip with "Avis!", releasing three tiny golden birds that wheel cleanly overhead.',
            },
          ],
          hook: 'Look how effortlessly those white lilies bloomed out of empty air—yet I would advise you not to press them into your scrapbooks expecting them to last until winter. Conjuration is the mirror twin of Vanishment, pulling ordered form straight from nothingness. What arrives from thin air, however, remembers thin air—and fades in time.',
          context: 'In Years 3 and 4, Conjuration introduces the creative half of O.W.L.-level Transfiguration while teaching strict realism about conjured permanence.',
          warmupPrompt: {
            question: 'Why can you not construct a permanent stone manor house using conjured bricks?',
            answer: 'All conjured objects are inherently temporary constructs that gradually lose cohesion and decay back into nothingness.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Catch fading petal',
              command: '/me holds out a palm as a single conjured petal dissolves quietly into faint silver mist above the vase.',
            },
          ],
          points: [
            {
              heading: 'Inverse of Vanishment',
              detail: 'If Evanesco returns matter into everything, Conjuration draws structured matter back out of apparent emptiness. Because nothing pre-exists on the bench to guide you, your mental blueprint must supply every petal, feather, and joint.',
            },
            {
              heading: 'Inherent Impermanence of Conjured Forms',
              detail: 'Unlike transfigured stone that stays reshaped permanently unless reversed, conjured constructs are temporary by nature. Sooner or later, every conjured flower wilts into mist and every conjured rope frays back to air.',
            },
            {
              heading: 'Orchideous: Botanical Geometry',
              detail: 'Orchideous conjures a bouquet of fresh blossoms straight from your wand tip. Picturing a specific bloom—petal count, stem curve, and scent—produces crisp flowers rather than limp, colorless weeds.',
            },
            {
              heading: 'Avis: Dynamic Bird Conjuration',
              detail: 'Avis manifests a small flock of chattering birds accompanied by a crisp puff of smoke and crack. Because living movement compounds complexity, Avis demands far sharper focus than Orchideous.',
            },
          ],
          pitfall: {
            mistake: 'Trusting conjured props—such as climbing ropes or makeshift shields—to hold permanent weight hours after casting.',
            correction: 'Treat conjured forms strictly as short-term tools or signals, never as load-bearing or permanent architecture.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Set empty vases',
              command: '/me arranges tall glass cylinders down the center benches so every pair has a dry vessel waiting for conjured blooms.',
            },
            {
              label: 'Inspect petal detail',
              command: '/me pauses beside a vase of bright bluebells, examining stamen sharpness and asking which exact flower the caster pictured.',
            },
          ],
          activityTitle: 'Precision Bloom & Bird Blueprint Lab',
          setup: 'Students practice defining exact sensory details beforehand to cast Orchideous cleanly into dry vases, then compare mental load against Avis.',
          steps: [
            'Before lifting wands, each student writes down one exact flower species, color, and petal count they intend to manifest.',
            'Students cast Orchideous into their station’s dry vase and critique whether their real bloom matches their written blueprint.',
            'Volunteers describe the mental shift needed to conjure three flying sparrows with Avis instead of stationary flowers.',
          ],
          stretchChallenge: 'Conjure a three-flower bouquet containing two distinct species—say, one white lily flanked by two red poppies—without muddling their petals.',
        },
        closing: {
          meCommands: [
            {
              label: 'Vanish demo lilies',
              command: '/me waves smoothly over the dry crystal vase, returning the demonstration lilies cleanly into non-being before dismissal.',
            },
          ],
          reviewQA: [
            {
              question: 'Why are conjured bridges or brick walls unsuitable for long-term construction?',
              answer: 'Conjured matter is inherently temporary and eventually decays back into nothingness.',
            },
            {
              question: 'How does pre-visualizing petal count and species improve an Orchideous cast?',
              answer: 'Because conjuration builds form from empty air, vivid specific details prevent blurred or stunted blooms.',
            },
          ],
          homework: 'Draw a side-by-side comparison diagram contrasting Vanishment (Evanesco) and Conjuration (Avis/Orchideous) across energy direction, wand motion, and permanence.',
          takeaway: 'Conjuration spins crisp form out of thin air—yet wisdom remembers that everything born of emptiness eventually returns there.',
        },
      },
      {
        id: 'tr-34-3',
        title: 'Cross-Species Switches & Residual Traits',
        canon: 'Intermediate Transfiguration · Dual-Biology Hazards',
        opening: {
          meCommands: [
            {
              label: 'Draw overlapping rings',
              command: '/me chalks two intersecting circles on the slate board, labeling one "Tortoise Physiology" and the other "Canary Physiology".',
            },
            {
              label: 'Set baffled tortoise',
              command: '/me places a harmless painted clay model on the lectern—a stout green tortoise sporting a bright yellow canary beak.',
            },
          ],
          hook: 'Every intermediate student dreads the moment a Cross-Species Switch goes sideways—and suddenly you are holding a tortoise that opens a yellow beak and tries to whistle. Swapping physical traits between two distinct living creatures doubles the biological resistance you balanced back in first year. Precision without empathy has no place at this bench.',
          context: 'In Years 3 and 4, Cross-Species Switches are a staple O.W.L. challenge, testing whether students can honor two living blueprints simultaneously.',
          warmupPrompt: {
            question: 'Why is compassion and alert observation just as vital as wand discipline during a Cross-Species Switch?',
            answer: 'Botched switches trap living creatures in uncomfortable, disorienting anatomy that must be noticed and reversed immediately.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Point to beak seam',
              command: '/me taps the clay seam behind the mock tortoise’s beak to show where divided attention fractured the transfer.',
            },
          ],
          points: [
            {
              heading: 'Balancing Twin Living Blueprints',
              detail: 'A Cross-Species Switch transfers features or entire forms between two living species in one coordinated pulse. Holding both organisms’ skeletons, breathing rhythms, and skin textures at once strains concentration sharply.',
            },
            {
              heading: 'Lingering Residual Instincts',
              detail: 'Whenever focus drifts slightly late in the cast, habits of the donor creature bleed into the recipient’s behavior. A switched guinea pig may attempt to hop like a toad or croak softly until properly corrected.',
            },
            {
              heading: 'Anatomy First, Surface Second',
              detail: 'Swapping colors or fur patterns without adjusting underlying bone and jaw structure leaves awkward mismatches. Always anchor posture and joint alignment before finishing surface textures.',
            },
            {
              heading: 'Immediate Welfare Inspection',
              detail: 'Examine breathing rate, balance, and eye alertness the moment the shimmer clears. Any wheezing, trembling, or awkward limb angle demands instant calm reversal.',
            },
          ],
          pitfall: {
            mistake: 'Laughing at a canary-beaked tortoise or croaking rodent instead of noticing its confusion and reversing the botched switch at once.',
            correction: 'Perform an immediate posture and breathing check after every cast, and reverse any incomplete trait transfer without delay.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass diagnostic models',
              command: '/me sets painted ceramic models of comical botched switches—a frog with rabbit ears and a tortoise with a beak—onto three tables.',
            },
            {
              label: 'Coach diagnostic teams',
              command: '/me listens at each table as students trace whether focus slipped on the donor side, recipient side, or final seam.',
            },
          ],
          activityTitle: 'Botched-Switch Diagnostic & Welfare Triage',
          setup: 'Teams inspect painted diagnostic models showing famous intermediate cross-species mishaps, identify the exact mental lapse, and drill welfare checks.',
          steps: [
            'Teams examine the canary-beaked tortoise and rabbit-eared frog models to diagnose which half of the dual focus broke first.',
            'Students list three visible welfare cues (steady breathing, balanced stance, calm eyes) every caster must verify within three seconds.',
            'Pairs practice holding two distinct animal silhouettes side-by-side mentally for fifteen quiet seconds without letting features bleed together.',
          ],
          stretchChallenge: 'Propose how you would safely isolate and switch only fur color between a white rabbit and a brown hare without touching ears or skeletons.',
        },
        closing: {
          meCommands: [
            {
              label: 'Box ceramic models',
              command: '/me nestles the painted ceramic models gently into velvet-lined compartments inside the storage crate.',
            },
          ],
          reviewQA: [
            {
              question: 'What causes a switched animal to exhibit baffling habits like croaking or pecking?',
              answer: 'Slipping focus leaves residual instincts and partial neural habits lingering across the incomplete switch.',
            },
            {
              question: 'What must you inspect within three seconds of completing any Cross-Species Switch?',
              answer: 'Calm breathing, balanced posture, and clean anatomical completion—reversing immediately if the creature shows discomfort.',
            },
          ],
          homework: 'Draft a four-point Ethical Living-Target Checklist covering pre-cast calming, dual focus, welfare inspection, and rapid reversal.',
          takeaway: 'Cross-Species Switches test both mind and conscience: never sacrifice a living creature’s comfort for a rushed wand flick.',
        },
      },
      {
        id: 'tr-34-4',
        title: 'Inanimatus Conjurus & Structural Geometry',
        canon: 'Intermediate Transfiguration · Conjuring Furniture & Tools',
        opening: {
          meCommands: [
            {
              label: 'Conjure oak stool',
              command: '/me waves cleanly at an empty patch of stone floor, conjuring a sturdy three-legged oak stool that thuds solidly down.',
            },
            {
              label: 'Test seat weight',
              command: '/me presses both palms forcefully downward onto the oak stool seat, proving its mortise-and-tenon joints hold firm without a creak.',
            },
          ],
          hook: 'Conjuring a handsome wooden chair looks impressive—right until your guest sits down and the legs splinter like dry kindling beneath them. Inanimatus Conjurus builds tools, ropes, and furniture out of thin air, yet beauty on the surface cannot hide hollow timber inside. Real craftsmanship in Conjuration demands knowing how weight travels from seat to floor.',
          context: 'In Years 3 and 4, structural conjuration moves students beyond delicate flowers into functional tools tested rigorously on O.W.L. practicals.',
          warmupPrompt: {
            question: 'Why do poorly conjured wooden chairs collapse the instant someone actually sits on them?',
            answer: 'The caster pictured only the outer silhouette rather than solid internal timber grain, peg joints, and load-bearing angles.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Sketch joinery pegs',
              command: '/me chalks an exploded diagram of a three-legged stool on the slate, circling the angled leg sockets and wooden cross-stretchers.',
            },
          ],
          points: [
            {
              heading: 'Internal Joinery Over Silhouette',
              detail: 'When casting Inanimatus Conjurus, picturing only polished varnish leaves hollow shells that buckle under strain. You must visualize dense wood grain, firm pegged sockets, and solid bracing inside every leg.',
            },
            {
              heading: 'Why Three Legs Beat Four',
              detail: 'A three-legged stool settles flat on uneven flagstones without rocking, distributing weight cleanly across three sturdy points. Beginners who attempt ornate four-legged armchairs often misalign one leg by an inch.',
            },
            {
              heading: 'Simplicity Extends Stability',
              detail: 'Simple geometric shapes—wooden stools, thick hemp ropes, brass bowls, or iron buckets—hold cohesive structure far longer than intricate hinges, locks, or ticking clockwork.',
            },
            {
              heading: 'Always Stress-Test Before Trust',
              detail: 'Never trust a freshly conjured prop with body weight or hot liquid immediately. Press firmly with both hands first to confirm solid joints and dense material.',
            },
          ],
          pitfall: {
            mistake: 'Showing off by conjuring an ornate cushioned armchair with scrolled legs that instantly collapses into splinters under light weight.',
            correction: 'Master plain, honest joinery—three splayed legs, thick seat plank, firm wooden pegs—before adding decorative carving.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass wooden joinery',
              command: '/me distributes disassembled miniature wooden stool kits along the benches so students can feel real mortise-and-tenon fits.',
            },
            {
              label: 'Test joint firmness',
              command: '/me taps each group’s assembled wooden model lightly, pointing out where loose pegs would doom a conjured equivalent.',
            },
          ],
          activityTitle: 'Load-Bearing Blueprint & Joinery Study',
          setup: 'Students assemble real miniature wooden stool joints by hand to imprint exact internal geometry before practicing Inanimatus Conjurus visualization.',
          steps: [
            'Pairs fit the splayed legs and cross-pegs of a miniature wooden stool together, noting how angles lock tightly under downward pressure.',
            'Students close their eyes for fifteen seconds and mentally build the stool from the inside out—grain, sockets, pegs, then seat.',
            'Each pair performs a dry wand arc and explains aloud which joint bears the greatest strain when a full-grown wizard sits down.',
          ],
          stretchChallenge: 'Design a mental blueprint for a functional step-ladder or heavy iron cauldron tripod, identifying every load-bearing pin.',
        },
        closing: {
          meCommands: [
            {
              label: 'Vanish demo stool',
              command: '/me taps the conjured oak stool lightly with a wand, returning it silently to empty air before students pack their kits.',
            },
          ],
          reviewQA: [
            {
              question: 'Why do three-legged stools serve as the ideal starting exercise for Inanimatus Conjurus?',
              answer: 'Three legs stabilize naturally on stone floors, and simple pegged joinery holds focus far better than ornate curves or hinges.',
            },
            {
              question: 'What visual oversight makes a conjured chair snap the moment weight touches it?',
              answer: 'Visualizing only the outer decorative shell while neglecting solid internal wood grain and reinforced joints.',
            },
          ],
          homework: 'Sketch an exploded structural blueprint of a simple wooden stool or brass basin, labeling every joint, thickness, and stress point.',
          takeaway: 'Good magic stands on good engineering: picture the hidden pegs inside the oak, and your conjured stool will never betray you.',
        },
      },
      {
        id: 'tr-34-5',
        title: 'Aguamenti vs. Conjured Water',
        canon: 'Cross-Disciplinary Theory · Charms vs. Transfiguration',
        opening: {
          meCommands: [
            {
              label: 'Compare twin texts',
              command: '/me sets the N.E.W.T. Charms Compendium beside Intermediate Transfiguration on the lectern to frame a famous Hogwarts debate.',
            },
            {
              label: 'Fill crystal carafe',
              command: '/me points a wand neatly at an empty glass carafe—"Aguamenti!"—filling it with a clear, sparkling stream without spilling a drop.',
            },
          ],
          hook: 'Ask a Charms professor where Aguamenti belongs, and they claim it as a quintessential water-making charm; ask a Transfiguration master, and they point straight to elemental Conjuration. Even stranger—under Gamp’s Law, you cannot conjure a roast dinner from nothing, yet crystal-clear drinking water pours cleanly from your wand tip. Why does water obey different rules?',
          context: 'In Years 3 and 4, understanding cross-disciplinary boundaries deepens theoretical mastery ahead of advanced O.W.L. essays and Gamp’s Law in Year 5.',
          warmupPrompt: {
            question: 'Which two Hogwarts departments both teach and lay theoretical claim to Aguamenti?',
            answer: 'Charms and Transfiguration—because it behaves like a localized charm yet manifests physical water like Conjuration.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Pour crisp sample',
              command: '/me tips a splash of conjured water into a saucer and touches one finger to its cool, clear surface.',
            },
          ],
          points: [
            {
              heading: 'Straddling Charms and Conjuration',
              detail: 'Aguamenti sits uniquely on the border between disciplines: it draws or condenses moisture cleanly into potable water while behaving with the crisp directional control of a charm. Both departments test its mastery.',
            },
            {
              heading: 'Compliance With Gamp’s Law',
              detail: 'Although food cannot be conjured from empty air, plain water sits outside the food exception because it provides hydration rather than caloric nutrition. Wizards stranded in dry terrain rely on Aguamenti ethically and legally.',
            },
            {
              heading: 'Natural Integration Unlike Solids',
              detail: 'Where conjured oak stools or ropes eventually fade back into nothingness, water conjured via Aguamenti behaves naturally when drunk, absorbed by roots, or evaporated into steam. It blends seamlessly into the physical cycle.',
            },
            {
              heading: 'Precision Pressure Regulation',
              detail: 'Modulating wand pressure distinguishes a gentle trickle into a teacup from a fire-dousing jet. Sloppy wrist control splashes ink across adjacent parchment and turns study benches into puddles.',
            },
          ],
          pitfall: {
            mistake: 'Casting Aguamenti at full blast into a shallow goblet, ricocheting icy water across classmates and ruining notes.',
            correction: 'Keep your wand angle gentle, visualize a quiet ribbon of water rather than a hosepipe, and lower output before the glass fills.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Line pewter cups',
              command: '/me places three graduated pewter measures—thimble, teacup, and wide pitcher—along the front bench for scale control.',
            },
            {
              label: 'Critique stream control',
              command: '/me watches carefully as pairs practice moderating breath and wrist angle to halt an imaginary stream cleanly at the brim.',
            },
          ],
          activityTitle: 'Cross-Departmental Debate & Volume Drill',
          setup: 'Pairs debate whether Aguamenti belongs primarily under Charms or Transfiguration before drilling controlled stream-halting across three vessel sizes.',
          steps: [
            'One partner argues the Charms classification (directional flow and moisture drawing) while the other argues Transfiguration (elemental manifestation).',
            'Students trace slow, gentle wand control toward three graduated vessels—thimble, goblet, and bucket—matching imaginary pressure to each rim.',
            'Each pair summarizes why plain water refreshes a traveler even though conjured bread violates Gamp’s Law.',
          ],
          stretchChallenge: 'Consider how Aguamenti performs in combat against ordinary fire versus cursed Fiendfyre—and why regular water fails against the latter.',
        },
        closing: {
          meCommands: [
            {
              label: 'Evanesco spill tray',
              command: '/me flicks a crisp Evanesco over the catch-tray, vanishing stray droplets cleanly in a single instant.',
            },
          ],
          reviewQA: [
            {
              question: 'Why does Aguamenti hydrate a thirsty caster cleanly even though food cannot be conjured?',
              answer: 'Plain water is exempt from the food restriction under Gamp’s Law and integrates naturally rather than behaving like illusionary nourishment.',
            },
            {
              question: 'How does conjured water differ from a conjured wooden chair over time?',
              answer: 'Solid conjured objects eventually decay back to nothingness, whereas conjured water hydrates, extinguishes fire, and evaporates naturally.',
            },
          ],
          homework: 'Write a four-inch comparison essay titled "Charm or Conjuration? Placing Aguamenti at the Crossroads of Magic."',
          takeaway: 'Magic rarely fits inside tidy boxes—and controlling pressure matters every bit as much as knowing which department claims the spell.',
        },
      },
      {
        id: 'tr-34-6',
        title: 'Teapot to Tortoise & Steam Residue',
        canon: 'Intermediate Transfiguration · Grade 3 Classic',
        opening: {
          meCommands: [
            {
              label: 'Set porcelain teapot',
              command: '/me places a round glazed porcelain teapot on a folded linen runner beside an anatomical sketch of a speckled land tortoise.',
            },
            {
              label: 'Mime whistling spout',
              command: '/me taps the curved porcelain spout lightly twice, grinning faintly as a puff of imaginary kettle steam rises.',
            },
          ],
          hook: 'Every third-year class laughs at the tale of a student whose newly transfigured tortoise marched across the desk whistling shrilly and puffing tea-scented steam out of its nose. Yet that comical sight reveals a real technical snag: ceramic memory. Today we learn how to map rounded porcelain smoothly into living shell and bone without leaving handles on the tortoise’s back.',
          context: 'A cornerstone Grade 3 exercise, Teapot-to-Tortoise bridges simple lower-year shape shifts and full intermediate inanimate-to-living mastery.',
          warmupPrompt: {
            question: 'Why is a tortoise such an astute target match for an ordinary round teapot?',
            answer: 'Their mass, low center of gravity, and rounded dome silhouette align naturally with a teapot’s body, lid, and spout.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace dome curvature',
              command: '/me runs a palm smoothly over the teapot’s domed lid, tracing how ceramic glaze translates into patterned keratin scutes.',
            },
          ],
          points: [
            {
              heading: 'Dome-to-Carapace Mass Mapping',
              detail: 'The rounded porcelain belly corresponds directly to the tortoise’s protective carapace, while the broad flat base becomes the sturdy plastron underneath. Mapping curves cleanly prevents lopsided or flattened shells.',
            },
            {
              heading: 'Dissolving Spout and Handle',
              detail: 'Porcelain handles and curved spouts are the stubbornest leftovers in third-year attempts. Redistribute the handle’s mass inward toward the rear legs and fold the spout neatly into a blunt, calm head.',
            },
            {
              heading: 'Clearing Thermal Ceramic Memory',
              detail: 'Warm or recently boiled teapots carry residual heat and whistle instincts into sloppy casts. Let porcelain cool to room temperature and banish all kettle imagery from your mind.',
            },
            {
              heading: 'Verifying All Four Limbs',
              detail: 'Before relaxing focus, confirm four sturdy, scaly legs emerge cleanly at equal length and that the shell sits smoothly without porcelain glaze streaks or hollow clinking.',
            },
          ],
          pitfall: {
            mistake: 'Transforming only the teapot’s central body while forgetting the handle and spout, producing a whistling tortoise with a porcelain loop on its shell.',
            correction: 'Mentally fold the handle into hind-limb bulk and reshape the spout into a tucked head before completing the cast.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Display flawed specimen',
              command: '/me sets a glazed ceramic prop tortoise with a tiny porcelain loop handle on its back at the center table.',
            },
            {
              label: 'Guide shell sketches',
              command: '/me leans over student diagrams, checking that curved handles are cleanly routed into rear limbs rather than erased awkwardly.',
            },
          ],
          activityTitle: 'Porcelain-to-Tortoise Redistribution Lab',
          setup: 'Students diagnose a classic flawed ceramic tortoise prop and map out clean geometric redistribution from spout, handle, and lid to living reptile.',
          steps: [
            'Pairs inspect the loop-handled prop tortoise and pinpoint exactly which portion of the teapot the caster forgot to dissolve.',
            'Students trace lines on a diagram mapping teapot lid → upper shell, base → belly plate, spout → head, and handle → rear bulk.',
            'With cool ceramic cups in front of them, pairs rehearse releasing heat and glaze sheen in favor of matte, patterned tortoise scutes.',
          ],
          stretchChallenge: 'Explain how a metal pewter teapot differs from brittle porcelain when visualizing shell texture and weight distribution.',
        },
        closing: {
          meCommands: [
            {
              label: 'Wrap cool porcelain',
              command: '/me drapes the linen cloth neatly over the glazed porcelain teapot and tucks the anatomy chart beneath the lectern.',
            },
          ],
          reviewQA: [
            {
              question: 'Why do rushed Teapot-to-Tortoise casts sometimes whistle or puff steam?',
              answer: 'Residual mental association with a kettle—plus incomplete transformation of the spout—leaves teapot traits lingering in the head.',
            },
            {
              question: 'Where should a caster mentally route the teapot’s curved handle?',
              answer: 'Dissolve it inward into the rear shell curvature and sturdy hind legs rather than leaving a loop behind.',
            },
          ],
          homework: 'Draw a clean anatomical shell diagram showing how each part of a teapot—lid, rim, spout, handle, and base—transforms into a tortoise.',
          takeaway: 'Successful Transfiguration leaves zero stray handles behind: account for every curve of the ceramic before awakening the shell.',
        },
      },
      {
        id: 'tr-34-7',
        title: 'Guinea Fowl to Guinea Pig',
        canon: 'Intermediate Transfiguration · Avian-to-Mammal',
        opening: {
          meCommands: [
            {
              label: 'Hang bone charts',
              command: '/me unrolls two side-by-side parchment diagrams showing a hollow bird skeleton beside a compact, solid-boned rodent frame.',
            },
            {
              label: 'Contrast feather and fur',
              command: '/me lays a speckled guinea-fowl feather next to a swatch of soft tortoiseshell fleece across the lectern.',
            },
          ],
          hook: 'Do not let the shared word "guinea" fool you for a single heartbeat. Between a speckled guinea fowl and a furry guinea pig lies one of the widest anatomical leaps in intermediate magic—replacing hollow avian bones, scales, and a sharp beak with solid mammalian ribs, whiskered snouts, and soft fur. Wordplay never eases the wandwork.',
          context: 'In Years 3 and 4, this classic avian-to-mammal shift tests whether students understand internal skeletal transformation rather than superficial disguise.',
          warmupPrompt: {
            question: 'Why is shifting a guinea fowl into a guinea pig far harder than shifting a mouse into a rat?',
            answer: 'Mouse-to-rat stays within similar mammalian bone and fur structures, whereas bird-to-mammal crosses completely different skeletal, respiratory, and surface classes.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tap bird keel',
              command: '/me taps the sharp breastbone keel on the avian chart, contrasting it with the rounded ribcage of the guinea pig diagram.',
            },
          ],
          points: [
            {
              heading: 'Hollow Bones to Solid Frame',
              detail: 'Birds carry lightweight, air-filled bones built for flight or quick hopping, along with a deep keel bone. Mammals rely on dense, marrow-filled skeletons and four weight-bearing paws, requiring steady structural thickening.',
            },
            {
              heading: 'Feathers Into Smooth Fur',
              detail: 'Plucking feathers mentally is not enough; quill shafts must soften and multiply into dense, warm fur across the spine. Stopping halfway leaves stiff speckled plumage bristling down the rodent’s back.',
            },
            {
              heading: 'Beak-to-Snout Reshaping',
              detail: 'Hard keratin beaks must relax into flexible upper lips, blunt incisors, sensitive nostrils, and fine whiskers. Leaving a tiny pointed beak attached to a furry body is the classic third-year giveaway.',
            },
            {
              heading: 'Settling Breathing and Gait',
              detail: 'Birds breathe rapidly through air sacs; guinea pigs settle into calm diaphragmatic breaths on four short legs. Hold your focus until the new rodent sits peacefully without fluttering.',
            },
          ],
          pitfall: {
            mistake: 'Treating the spell as a surface makeover—covering wings in fur while leaving hollow bones, claws, or a speckled beak underneath.',
            correction: 'Visualize internal ribcage, four sturdy legs, and rounded snout first; only then let soft fur coat the completed mammal.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass tactile swatches',
              command: '/me sends small baskets containing speckled feathers and soft fleece swatches down the rows for sensory comparison.',
            },
            {
              label: 'Probe anatomical focus',
              command: '/me pauses beside each pair, asking which transition—beak to snout, wings to forepaws, or feathers to fur—needs sharpest focus.',
            },
          ],
          activityTitle: 'Class-Jump Anatomy Comparison Drill',
          setup: 'Students compare tactile bird and mammal materials while mapping the four sharpest biological jumps required to shift avian anatomy cleanly into mammalian form.',
          steps: [
            'Students hold a speckled feather in one hand and fleece in the other, noting texture, stiffness, and spacing differences.',
            'Pairs rank three structural transitions from hardest to easiest: hollow-to-solid bones, beak-to-snout, and wings-to-forelegs.',
            'Each student practices a steady, unbroken ten-second visualization sequence moving from inner skeleton outward to whiskered fur.',
          ],
          stretchChallenge: 'Explain how a guinea fowl’s scaly two-toed gait must reorganize neurologically so the guinea pig stands stably on four paws.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll anatomy scrolls',
              command: '/me rolls both skeletal parchment charts neatly together and slips a braided leather strap around them.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is avian-to-mammal Transfiguration harder than rodent-to-rodent Transfiguration?',
              answer: 'It requires rewriting hollow bones, beaks, wings, and feathers across two completely different biological classes.',
            },
            {
              question: 'Which surface flaws most commonly betray an unfinished Guinea Fowl to Guinea Pig cast?',
              answer: 'Tufted feathers poking along the spine or a tiny pointed beak remaining on a furry face.',
            },
          ],
          homework: 'Write concise anatomy notes detailing three structural differences between birds and mammals that a Transfiguration caster must bridge.',
          takeaway: 'Names never bridge biology—only visualizing new bone, breath, and fur from the inside out turns a bird cleanly into a mammal.',
        },
      },
      {
        id: 'tr-34-8',
        title: 'Draconifors & Pullus',
        canon: 'Intermediate Transfiguration · Miniature Dragons & Chickens',
        opening: {
          meCommands: [
            {
              label: 'Clear flammable paper',
              command: '/me sweeps every scrap of parchment off the front slate and places a thick iron fire-tray squarely in the center.',
            },
            {
              label: 'Awaken tiny dragon',
              command: '/me taps a carved soapstone gargoyle with "Draconifors!", sending a palm-sized green dragon hopping onto the iron plate with a tiny puff of soot.',
            },
          ],
          hook: 'Look how spirited that tiny stone-born dragon is—and notice why every single parchment scroll was cleared off my desk before I lifted my wand. Draconifors transforms small figurines into miniature fire-breathing dragons, while Pullus transforms targets into plump, clucking chickens. Both test how cleanly you control lively, unpredictable energy.',
          context: 'In Years 3 and 4, Draconifors and Pullus push O.W.L.-track students to manage spirited animated forms safely inside crowded rooms.',
          warmupPrompt: {
            question: 'What crucial desk preparation must happen before anyone even considers casting Draconifors indoors?',
            answer: 'Clear away all parchment, dry cloth, and loose ink bottles, and place a fireproof slate or iron tray beneath the target.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Shield scorched spark',
              command: '/me holds up a brass snuffer cap over a fizzing ember from the mini-dragon, restoring it smoothly back to cool soapstone.',
            },
          ],
          points: [
            {
              heading: 'Draconifors: Miniature Fire-Breathers',
              detail: 'Cast upon small stone or metal figurines, Draconifors sparks temporary winged drakes capable of short, scorching flame puffs. Though palm-sized, their embers can still blister fingertips or ignite winter scarves instantly.',
            },
            {
              heading: 'Pullus: Animated Avian Targets',
              detail: 'Pullus turns small objects or targets into bustling, squawking chickens that flap, peck, and scatter inkpots if left uncontained. Sustaining lively flapping tests focus steadiness just like Avifors on a bolder scale.',
            },
            {
              heading: 'Simulated Flame vs. True Beasts',
              detail: 'A Draconifors dragon does not possess the XXXXX magical resilience, hide armor, or ancient cunning of a Hungarian Horntail. It remains a temporary magical construct fueled by your own cast.',
            },
            {
              heading: 'Containment and Prompt Reversal',
              detail: 'Never leave an animated Draconifors drake or Pullus hen unattended for even ten seconds. Use fireproof trays, keep classmates’ sleeves clear, and reverse promptly before sparks wander.',
            },
          ],
          pitfall: {
            mistake: 'Casting Draconifors near open notebooks or forgetting to reverse it while chatting, roasting precious class essays in seconds.',
            correction: 'Prep an iron tray first, keep wand tips ready to reverse at a blink, and extinguish stray embers with a prompt return to stone.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Set fireproof slates',
              command: '/me distributes thick black fireproof slates and small soapstone figurines onto cleared desks across the room.',
            },
            {
              label: 'Monitor containment discipline',
              command: '/me patrols the rows with a brass extinguisher cup ready, nodding firmly whenever pairs double-check clear sleeves before mock casting.',
            },
          ],
          activityTitle: 'Fireproof Prep & Animated Control Drill',
          setup: 'Students prepare safe, paper-free fireproof stations around soapstone figurines and rehearse rapid containment and reversal protocols.',
          steps: [
            'Pairs clear a two-foot perimeter around their station, removing loose sleeves, quills, and parchment completely.',
            'Students compare the behavioral risks of a Draconifors drake (scorch hazard) versus a Pullus chicken (scattering and flapping hazard).',
            'On cue, students execute a crisp visual focus over their figurine and immediately demonstrate the one-beat reversal posture.',
          ],
          stretchChallenge: 'Contrast how you would contain a rebellious Draconifors mini-dragon versus a fluttering Pullus chicken if a partner lost focus mid-drill.',
        },
        closing: {
          meCommands: [
            {
              label: 'Tap soapstone still',
              command: '/me taps the soapstone figurine twice to confirm complete stillness and sets it back inside the fireproof box.',
            },
          ],
          reviewQA: [
            {
              question: 'Does a dragon conjured with Draconifors possess the true XXXXX power and magic-resistant hide of a real dragon?',
              answer: 'No—it is a temporary animated construct lacking true dragon intelligence and heavy magic resistance, though its sparks still burn.',
            },
            {
              question: 'Why must fireproof slates and cleared desks always precede Draconifors practice?',
              answer: 'Even miniature flame puffs ignite stray parchment, dry robes, and wooden desks within seconds.',
            },
          ],
          homework: 'Write a concise safety protocol note contrasting indoor precautions for fire-producing animated casts (Draconifors) against fast-scattering avian casts (Pullus).',
          takeaway: 'Lively magic requires lively vigilance: clear your slate, respect the spark, and never lose control of what you wake.',
        },
      },
      {
        id: 'tr-34-9',
        title: 'Partial Transfiguration Hazards',
        canon: 'O.W.L. Prep · Cosmetic & Localized Changes',
        opening: {
          meCommands: [
            {
              label: 'Tap eyebrow ridge',
              command: '/me raises one dry eyebrow and taps a fingertip lightly beside it, eyeing the upper-year benches with wry amusement.',
            },
            {
              label: 'Hold hand mirror',
              command: '/me tilts a small silver hand mirror toward the front row, reflecting a perfectly ordinary, un-caterpillared pair of eyebrows.',
            },
          ],
          hook: 'Every spring before the House Quidditch Cup, at least two fourth-years try turning their eyebrows bright canary yellow or scarlet in the dormitories—and wind up trudging to the Hospital Wing with fuzzy green caterpillars wriggling above their eyes. Localized Transfiguration looks deceptively small, yet living human tissue resists magic far more stubbornly than oak or stone.',
          context: 'In Years 3 and 4, this O.W.L.-prep warning draws the bright ethical and physical boundary before full Human Transfiguration in Year 6.',
          warmupPrompt: {
            question: 'Why does human hair or eyebrow tissue resist small cosmetic spells far more stubbornly than wood or ceramic?',
            answer: 'Living human biology carries active vital magic and cellular self-preservation that fight back against localized rewriting.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace facial nerve',
              command: '/me points gently to a charted medical sketch showing sensitive nerves and follicles clustered closely around the eyes and brow.',
            },
          ],
          points: [
            {
              heading: 'Resilience of Living Human Tissue',
              detail: 'Even a tiny tuft of eyebrow hair connects directly to living follicles, sensitive nerves, and personal magical resistance. Spells tuned for inert wood either bounce off harmlessly or twist tissue unpredictably.',
            },
            {
              heading: 'Delicate Restraint Over Force',
              detail: 'Safe cosmetic shifts—such as subtle hair-tint adjustments or minor length tweaks—require feather-light restraint rather than heavy wand force. Pushing harder to overcome resistance causes painful swelling or rigid bristles.',
            },
            {
              heading: 'Stubborn Self-Cast Repercussions',
              detail: 'Mirror-aimed spells easily suffer parallax errors, sending misfires straight toward eyelids, nose bridges, or teeth. Botched self-transfigurations frequently lock stubbornly in place, requiring the Hospital Wing Matron’s specialized intervention.',
            },
            {
              heading: 'Clear Year-4 Safety Limits',
              detail: 'No O.W.L. candidate may attempt bone, cartilage, or sensory-organ alteration on themselves or classmates. Cosmetic drills stay strictly separated from true Human Transfiguration reserved for N.E.W.T. supervision.',
            },
          ],
          pitfall: {
            mistake: 'Trying to force stubborn eyebrows into bright team colors by repeating heavy casts in a dorm mirror.',
            correction: 'Leave cosmetic whims to harmless enchanted dyes or Charms, and never repeat forced Transfiguration near eyes or skin.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass safety charts',
              command: '/me places laminated Hospital Wing case cards—featuring comical sketches of horned ears and caterpillar brows—onto each desk.',
            },
            {
              label: 'Facilitate boundary debate',
              command: '/me moves thoughtfully between groups, pressing students to justify exactly where safe cosmetic tint ends and reckless tissue alteration begins.',
            },
          ],
          activityTitle: 'Hospital Wing Case Triage & Red-Line Audit',
          setup: 'Students review anonymized Hospital Wing case cards to separate harmless cosmetic tweaks from reckless human-tissue hazards.',
          steps: [
            'Pairs examine three comical case cards—yellow-tinted hair tips, furry caterpillar eyebrows, and swollen rabbit teeth—and rank severity.',
            'Students name one harmless cosmetic adjustment (non-invasive hair-tip tinting) and one strict red line they must never cross in Year 4.',
            'Each pair drafts a one-sentence warning explaining why brute wand power worsens injuries near facial nerves.',
          ],
          stretchChallenge: 'Explain why a skilled Metamorphmagus shifts nose shapes effortlessly without pain, whereas a fourth-year casting at a mirror risks permanent scarring.',
        },
        closing: {
          meCommands: [
            {
              label: 'Latch silver mirror',
              command: '/me folds the silver hand mirror neatly shut and sets it beside the stacked Hospital Wing case cards.',
            },
          ],
          reviewQA: [
            {
              question: 'Why does living human tissue push back harder against Transfiguration than stone or parchment?',
              answer: 'Active human physiology and innate personal magic resist outside structural rewriting, making heavy force hazardous.',
            },
            {
              question: 'Why are dorm-mirror self-casts especially prone to comical or painful mishaps?',
              answer: 'Reversed reflection angles distort aim, while frustrated double-casting locks partial deformities near sensitive facial nerves.',
            },
          ],
          homework: 'Write a short Year 4 safety charter listing three strict boundaries for localized human Transfiguration and what requires the Hospital Wing Matron’s care.',
          takeaway: 'Small targets near living faces leave zero margin for vanity or force—respect the resilience of human skin and bone.',
        },
      },
      {
        id: 'tr-34-10',
        title: 'Reparifarge Basics (Classroom Reversal)',
        canon: 'Intermediate Transfiguration · Incantation: Reparifarge',
        opening: {
          meCommands: [
            {
              label: 'Display whiskered teacup',
              command: '/me sets a porcelain teacup sporting twitching grey mouse whiskers and a pink tail handle right at the center of the oak desk.',
            },
            {
              label: 'Restore intact mouse',
              command: '/me points cleanly with "Reparifarge!"—unwinding the porcelain smoothly until a calm, whole grey field mouse sits neatly on the cloth.',
            },
          ],
          hook: 'Anyone can start a transformation; the true mark of a responsible witch or wizard is knowing how to undo a botched spell cleanly without shattering what lies beneath. Look at that whiskered teacup before—and the unharmed mouse sitting there now. Reparifarge unwinds incomplete classroom misfires back to their true origin.',
          context: 'Closing out Years 3 and 4, Reparifarge gives O.W.L. candidates the indispensable rescue tool needed before advanced practical exams.',
          warmupPrompt: {
            question: 'Why must you always know or clearly visualize an object’s original form before casting Reparifarge?',
            answer: 'Reparifarge steers warped matter back toward a specific original blueprint; blind reversal without knowing the source can fracture it further.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace backward unwind',
              command: '/me circles a wand smoothly counterclockwise over a cracked practice block to depict unwinding layered magic back to source.',
            },
          ],
          points: [
            {
              heading: 'Unwinding Incomplete Classroom Casts',
              detail: 'Reparifarge serves specifically to cancel unfinished or distorted transformations—whiskered goblets, furry cushions, or half-metal matchsticks. It acts as an essential safety brake rather than an offensive hex.',
            },
            {
              heading: 'Clarity of the Original Blueprint',
              detail: 'Just as forward Transfiguration demands a sharp picture of the target, Reparifarge demands a crisp image of what the object used to be. Reversing a strange lump without knowing its origin invites structural cracks.',
            },
            {
              heading: 'Assessing Living Stress First',
              detail: 'When a half-transformed animal sits shivering on your bench, keep your voice soothing and steady your breath before casting Reparifarge. Gentle unwinding prevents panic-induced jarring.',
            },
            {
              heading: 'Zero Unreversed Clutter Left Behind',
              detail: 'No Hogwarts student leaves the workbench with a squeaking inkwell or bristled pincushion abandoned behind. Checking and reversing stray misfires is mandatory closing etiquette.',
            },
          ],
          pitfall: {
            mistake: 'Firing Reparifarge blindly at an unfamiliar distorted lump across the room without verifying what it originally was.',
            correction: 'Ask what the starting item was, picture that intact original form sharply, and then unwind the botched magic cleanly.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Set mock misfires',
              command: '/me places three harmless wood-and-clay mockups—a feathered wooden block, a silver-tipped twig, and a scaly teacup—on front stations.',
            },
            {
              label: 'Verify clean blueprints',
              command: '/me circulates among the rows, asking each caster to describe the exact original object aloud before mimicking the Reparifarge unwind.',
            },
          ],
          activityTitle: 'Misfire Identification & Clean Reversal Lab',
          setup: 'Students inspect harmless mockups of common classroom misfires, confirm original identities aloud, and rehearse composed Reparifarge execution.',
          steps: [
            'Pairs inspect each mock misfire and identify the true starting material (beechwood block, pine match, or porcelain cup) before touching wands.',
            'Students hold a clear five-second mental picture of the intact original object free of feathers, scales, or silver blotches.',
            'Each student practices clear diction ("reh-PAH-rih-far-jeh") and a controlled unwinding flick while partners verify calm follow-through.',
          ],
          stretchChallenge: 'Consider what happens if two different students cast conflicting transformations on the same object—how would you untangle which original form Reparifarge restores?',
        },
        closing: {
          meCommands: [
            {
              label: 'Set calm mouse',
              command: '/me slips the restored grey field mouse gently into a moss-lined travel box and fastens the brass catch cleanly.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is blind Reparifarge casting dangerous on an unknown warped object?',
              answer: 'Without a crisp image of the true original form, unwinding magic lacks an anchor and can fracture or further distort the target.',
            },
            {
              question: 'What responsibility does every caster hold before leaving a Transfiguration bench?',
              answer: 'Inspecting all targets and cleanly reversing every incomplete or botched transformation with Reparifarge.',
            },
          ],
          homework: 'Practice describing intact original blueprints aloud for five common classroom objects—match, quill, stone, teapot, and goblet—to sharpen Reparifarge recall.',
          takeaway: 'Mastery is measured by recovery as much as creation: know what you began with, and you can always bring it safely home.',
        },
      },
    ],
    y57: [
      {
        id: 'tr-57-1',
        title: 'Gamp’s Law & the Five Principal Exceptions',
        canon: 'A Guide to Advanced Transfiguration · Gamp’s Law',
        opening: {
          meCommands: [
            {
              label: 'Chalk five lines',
              command: '/me chalks "GAMP’S LAW OF ELEMENTAL TRANSFIGURATION" across the slate and draws five bold numbered blanks beneath it.',
            },
            {
              label: 'Set empty trencher',
              command: '/me places an ornate silver banquet platter dead-center on the oak lectern—gleaming, spotless, and completely empty.',
            },
          ],
          hook: 'Consider a simple question that has baffled plenty of hungry travelers: if Hogwarts wizards can conjure crystal goblets, oak stools, and singing birds out of empty air, why does the castle employ scores of house-elves in the kitchens below us? Because Gamp’s Law draws five iron walls around Conjuration—and the foremost of those Principal Exceptions is food.',
          context: 'At N.E.W.T. level in Years 5 through 7, Gamp’s Law anchors every advanced ethical, practical, and survival problem in magical theory.',
          warmupPrompt: {
            question: 'If you cannot conjure real food from thin air, what legal magical methods let you feed five travelers starting from a single loaf of bread?',
            answer: 'You can summon existing food if you know where it is, transform other matter into edible form (with limits), or multiply/enlarge existing food.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Duplicate dinner roll',
              command: '/me taps a single crusty bread roll with "Geminio!"—producing a neat twin loaf beside it while leaving the silver platter uncluttered.',
            },
          ],
          points: [
            {
              heading: 'The Five Principal Exceptions',
              detail: 'Gamp’s Law of Elemental Transfiguration codifies five fundamental categories immune to conjuration from nothingness. While advanced scholars debate the subtler exceptions, every N.E.W.T. candidate must know that true, nourishing food heads the list.',
            },
            {
              heading: 'Three Legal Workarounds for Food',
              detail: 'Although you cannot conjure a roast pheasant out of emptiness, you may summon known food with Accio, multiply an existing portion with Geminio, or enlarge a genuine morsel with Engorgio. Notice that every valid workaround starts from real existing substance.',
            },
            {
              heading: 'Illusionary vs. Nourishing Matter',
              detail: 'Conjuring something that merely looks, smells, and chews like stew yields zero genuine sustenance. Such hollow matter evaporates before the stomach can draw strength, leaving travelers starving behind full plates.',
            },
            {
              heading: 'Why Potions and Gold Resist',
              detail: 'Alongside food, genuinely enchanted potions, precious legal tender, and complex life cannot simply be conjured cleanly without violating structural laws or collapsing into fleeting fakes.',
            },
          ],
          pitfall: {
            mistake: 'Confusing simple size multiplication or Summoning with true Conjuration, or assuming conjured look-alike food actually nourishes.',
            correction: 'Always anchor culinary magic in real existing food—summon, multiply, or enlarge, never conjure from empty air.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Place ration card',
              command: '/me drops a single dry bread crust onto a wooden trencher and challenges pairs to solve a five-person winter ration crisis.',
            },
            {
              label: 'Probe survival logic',
              command: '/me moves thoughtfully down the rows, pressing N.E.W.T. candidates on how nutritional density holds up under repeated multiplication.',
            },
          ],
          activityTitle: 'Gamp’s Law Survival Ration Workshop',
          setup: 'Teams tackle a winter field-ration dilemma under Gamp’s Law, distinguishing valid food magic from useless conjured illusions.',
          steps: [
            'Given a single loaf of real bread, one cup of fresh water, and an empty cauldron, teams draft a three-step meal plan compliant with Gamp’s Law.',
            'Students explain aloud why multiplying real stew (Geminio) or pulling water (Aguamenti) succeeds where conjuring raw beef fails.',
            'Teams examine one flawed shortcut—such as conjuring silver Galleons to buy dinner—and identify why Gamp’s principles and anti-counterfeit law block it.',
          ],
          stretchChallenge: 'Debate the exact difference in nourishment between multiplying one genuine apple five times versus enlarging a single apple to five times its size.',
        },
        closing: {
          meCommands: [
            {
              label: 'Vanish duplicate roll',
              command: '/me clears the duplicated bread roll neatly into non-being and wipes chalk dust cleanly from the silver platter.',
            },
          ],
          reviewQA: [
            {
              question: 'Why does multiplying an existing loaf obey Gamp’s Law while conjuring one from empty air breaks it?',
              answer: 'Multiplication replicates genuine pre-existing edible substance, whereas pure Conjuration cannot generate real nutritional matter from nothing.',
            },
            {
              question: 'What happens if a desperate wizard tries to survive on purely conjured "food"?',
              answer: 'The conjured facsimile carries zero true nourishment and dissolves before sustaining the body, leaving the caster starving.',
            },
          ],
          homework: 'Write six inches of N.E.W.T. parchment analyzing Gamp’s Law, its food exception, and why Summoning, Enlarging, and Multiplying remain valid alternatives.',
          takeaway: 'Magic bends reality, yet even Transfiguration bows to Gamp’s Law—true nourishment must begin with something real.',
        },
      },
      {
        id: 'tr-57-2',
        title: 'Animagi: Ritual, Storm Timing & Ministry Registry',
        canon: 'N.E.W.T. Human Transfiguration · Amato Animo Animato Animagus',
        opening: {
          meCommands: [
            {
              label: 'Display crystal phial',
              command: '/me sets a stoppered crystal phial beside a single preserved Mandrake leaf and an ink-stamped Ministry registry ledger.',
            },
            {
              label: 'Point to storm chart',
              command: '/me taps a silver-inked lunar and lightning chart pinned beside the casement window to underscore exact timing.',
            },
          ],
          hook: 'Dispel any romantic notion right now: becoming an Animagus is not a brisk afternoon spell you cram before N.E.W.T.s. It is an unforgiving, month-long ritual demanding unbroken endurance, rare reagents, and the patience to wait upon a true electrical storm. Botch a single step and you wear half-animal deformities for life; skip registration and Azkaban awaits.',
          context: 'In Years 5 through 7, Animagus theory anchors N.E.W.T. Human Transfiguration—studied thoroughly in theory, never attempted lightly outside Ministry oversight.',
          warmupPrompt: {
            question: 'Why does the Ministry of Magic insist on logging every registered Animagus’s exact physical markings—such as spectacles around the eyes?',
            answer: 'Distinctive markings allow Aurors and Watchwizards to identify transformed wizards reliably and prevent unregistered espionage or crime.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace full-moon cycle',
              command: '/me traces one slow circle around the lunar phases chalked on the slate, tapping the twin full moons on opposite edges.',
            },
          ],
          points: [
            {
              heading: 'The Month-Long Mandrake Trial',
              detail: 'The candidate must hold a single undamaged Mandrake leaf inside their mouth continuously from one full moon to the next. Swallowing, spitting, or removing it—even for a single second—breaks the charm and forces starting over.',
            },
            {
              heading: 'Preparing the Storm Phial',
              detail: 'At the second full moon, the saliva-soaked leaf goes into a tiny crystal phial bathed in pure moonlight, joined by one of the wizard’s own hairs, a silver teaspoon of untouched dew, and a Death’s-head Hawk Moth chrysalis. Keep the mixture tucked away in absolute darkness.',
            },
            {
              heading: 'Electrical Storm and Incantation',
              detail: 'Every sunrise and sunset, place your wand over your heart and speak "Amato Animo Animato Animagus" until a genuine electrical storm breaks overhead. Only then may you drink the blood-red potion during lightning flashes and summon your inner beast.',
            },
            {
              heading: 'No Choice and Strict Registry',
              detail: 'An Animagus never picks their animal form—it mirrors their innate temperament and traits, complete with telltale markings. Under British magical law, all Animagi must register immediately with the Improper Use of Magic Office or face Azkaban.',
            },
          ],
          pitfall: {
            mistake: 'Treating the Animagus transformation as a clever secret shortcut without registering, or rushing the potion before an authentic electrical storm arrives.',
            correction: 'Respect every strict phase of the lunar ritual, wait patiently in silence for true lightning, and fulfill Ministry registration promptly.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Circulate sample registry',
              command: '/me hands out mock Ministry Animagus Registry forms containing blank boxes for species, coat markings, and distinguishing scars.',
            },
            {
              label: 'Question candidate instincts',
              command: '/me walks behind the upper-year desks, asking students what persistent personality flaw or physical trait might carry into an animal form.',
            },
          ],
          activityTitle: 'Ritual Timeline Audit & Registry Profiling',
          setup: 'N.E.W.T. students audit the exact sequential dependencies of the Animagus ritual and analyze why Ministry markings logs matter.',
          steps: [
            'Students arrange five jumbled ritual steps—Mandrake leaf, Death’s-head chrysalis, sunrise incantations, dew harvesting, and electrical storm—into exact chronological order.',
            'Pairs discuss what happens if sunlight touches the incubating phial early or if the Mandrake leaf tears on day twenty-nine.',
            'Each student fills out a mock Ministry registry card explaining why an identifying marking (like ring-shaped fur around eyes) prevents impersonation.',
          ],
          stretchChallenge: 'Analyze why becoming a true Animagus lets a wizard retain full human intellect inside an animal brain, unlike risky spell-based self-transfiguration.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock reagent case',
              command: '/me turns a tiny brass key in the velvet display case, sealing the crystal phial and pressed Mandrake leaf safely away.',
            },
          ],
          reviewQA: [
            {
              question: 'Why must the Ministry record exact physical markings alongside an Animagus’s animal species?',
              answer: 'Markings distinguish an individual transformed wizard from ordinary wild animals and prevent undetected criminal concealment.',
            },
            {
              question: 'What ruins the initial thirty-day Mandrake leaf stage instantly?',
              answer: 'Swallowing, removing, or losing the leaf from your mouth for even a moment between full moons forces a complete restart.',
            },
          ],
          homework: 'Construct a complete, annotated timeline of the Animagus ritual from first full moon to post-storm Ministry registration, noting failure risks at each stage.',
          takeaway: 'True Animagus mastery demands monk-like patience, storm-born precision, and full accountability under magical law.',
        },
      },
      {
        id: 'tr-57-3',
        title: 'Advanced Untransfiguration & Cursed Forms',
        canon: 'N.E.W.T. Transfiguration · Reversing Hostile Magic',
        opening: {
          meCommands: [
            {
              label: 'Draw curse rings',
              command: '/me chalks a heavy wingback armchair silhouette surrounded by three jagged concentric rings labeled "Caster Intent", "Structural Lock", and "Shock Barrier".',
            },
            {
              label: 'Lay Auror dossier',
              command: '/me opens a worn parchment field report from the Magical Law Enforcement archives across the oak lectern.',
            },
          ],
          hook: 'Undoing a third-year classmate’s whiskered teacup takes one calm Reparifarge. Unwinding a Dark wizard’s hostile transfiguration—where a living colleague has been forced into a velvet armchair that actively fights back—is an entirely different battlefield. Rip away a cursed form recklessly, and the victim can die of magical shock before hitting the rug.',
          context: 'In Years 5 through 7, Advanced Untransfiguration prepares prospective Aurors and Healers for hostile, layered reversals on the N.E.W.T. syllabus.',
          warmupPrompt: {
            question: 'Why must a rescuer diagnose the exact nature and layers of a hostile transformation before casting any reversal spell?',
            answer: 'Hostile spells weave defensive locks that actively resist standard Reparifarge; blind force risks fracturing the victim or triggering lethal shock.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Peel diagram ring',
              command: '/me wipes the outermost jagged ring off the slate first, demonstrating methodical layer-by-layer dismantling rather than brute smashing.',
            },
          ],
          points: [
            {
              heading: 'Why Routine Reparifarge Stalls',
              detail: 'Hostile transfigurations often embed dark binding charms or caster-specific anchors designed to repel casual reversal. Firing standard Reparifarge blindly rebounds off the outer shell or deepens the distortion.',
            },
            {
              heading: 'Reading the Caster’s Anchors',
              detail: 'Skilled untransfigurers inspect shimmer hue, residual warmth, and joint seams to deduce how the attacker mapped limbs into furniture or stone. Understanding where head and chest sit prevents clumsy alignment damage.',
            },
            {
              heading: 'Stabilizing Before Unwinding',
              detail: 'A human mind trapped inside an inanimate form suffers acute disorientation and fragile vitality. Cast calming, stabilizing measures first—and pair specialized counter-curses with gradual untransfiguration.',
            },
            {
              heading: 'Controlled Multi-Stage Recovery',
              detail: 'Peel back outer defensive enchantments cleanly before inviting original anatomy to resume. Forcing an instant snapback sends violent shockwaves through both nervous system and heart.',
            },
          ],
          pitfall: {
            mistake: 'Blasting a suspected transfigured victim immediately with repeated, forceful Reparifarge casts without checking for curse locks.',
            correction: 'Scan for defensive dark traces first, strip counter-bindings methodically, stabilize vitals, and unwind the core transformation smoothly.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present Auror scenario',
              command: '/me sets a miniature velvet armchair prop on a brass stand, briefing the class as a simulated Auror response team.',
            },
            {
              label: 'Challenge rescue order',
              command: '/me questions each squad briskly, demanding they justify why step two comes before step three in their triage sequence.',
            },
          ],
          activityTitle: 'Auror Field Untransfiguration Triage',
          setup: 'N.E.W.T. students act as an emergency response unit encountering a fellow wizard transformed by hostile magic into a parlor armchair.',
          steps: [
            'Squads identify their immediate Step One upon entering the parlor (sweeping for traps, testing magical residue, and avoiding reckless Reparifarge).',
            'Students map where the victim’s torso, legs, and vital breathing rhythm likely hide inside the chair’s cushions and timber frame.',
            'Squads sequence a calm four-step recovery plan: trap sweep, anchor diagnosis, stabilizing charm, and layered counter-reversal.',
          ],
          stretchChallenge: 'What extra safeguard applies if the armchair sits in an enemy safehouse where a sudden transformation back to human form could trigger tripwire hexes?',
        },
        closing: {
          meCommands: [
            {
              label: 'Close archive folio',
              command: '/me ties the faded leather ribbons cleanly across the Auror field dossier and slides it back inside the cabinet.',
            },
          ],
          reviewQA: [
            {
              question: 'Why does forcing an abrupt reversal on a cursed living victim carry grave danger?',
              answer: 'Sudden violent snapping through cursed anchors triggers severe magical and physiological shock.',
            },
            {
              question: 'What happens when routine classroom Reparifarge meets a Dark wizard’s locked transfiguration?',
              answer: 'Hostile anchors repel or twist the standard spell until counter-curses peel back the outer binding layers.',
            },
          ],
          homework: 'Write a detailed case-study response outlining the triage steps, diagnostic checks, and stabilization sequence for rescuing a cursed transfiguration victim.',
          takeaway: 'Reversing dark Transfiguration is surgery, not demolition: diagnose the anchor, steady the life inside, and unwind one careful layer at a time.',
        },
      },
      {
        id: 'tr-57-4',
        title: 'Human Transfiguration: Partial vs. Full Risks',
        canon: 'N.E.W.T. Human Transfiguration · Self-Transfiguration Hazards',
        opening: {
          meCommands: [
            {
              label: 'Sketch Black Lake',
              command: '/me draws a swift chalk outline of a swimmer beneath dark waves—broad human shoulders crowned by a jagged shark head.',
            },
            {
              label: 'Set twin hourglasses',
              command: '/me places two brass sand-timers side by side on the lectern to measure the brief window of safe partial self-shifts.',
            },
          ],
          hook: 'Classic eighteenth-century dueling chronicles record desperate witches and wizards transforming heads into sharks or falcons mid-crisis to cross deep water or fierce cliffs. Even when hasty Partial Human Transfiguration spares a swimmer, it gambles perilously with mismatched organs—while full self-transfiguration risks eclipsing your human mind altogether.',
          context: 'In Years 5 through 7, Human Transfiguration marks the steep peak of N.E.W.T. mastery—exploring severe anatomical and cognitive perils.',
          warmupPrompt: {
            question: 'What is the gravest psychological danger of casting full Human Transfiguration on yourself rather than training as an Animagus?',
            answer: 'Without Animagus anchoring, taking a full animal brain risks losing your human memory and intellect entirely—forgetting you were ever a wizard.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Circle gill junction',
              command: '/me taps the chalk line across the swimmer’s throat where shark gills meet human lungs—highlighting the perilous seam.',
            },
          ],
          points: [
            {
              heading: 'Partial Shifts and Organ Mismatch',
              detail: 'Altering only one region—such as lungs or gills for brief underwater transit—preserves human intellect and wand grip while creating brutal plumbing dilemmas at the seam. Gills must feed human bloodstreams cleanly, or the caster suffocates mid-dive.',
            },
            {
              heading: 'Cognitive Erosion in Full Shifts',
              detail: 'Turning your entire body into a wolf, hawk, or stag via standard spells shrinks or reshapes the brain itself. Unless trained as a true Animagus, your wizard identity can dissolve into pure beast instinct.',
            },
            {
              heading: 'Why Animagi Keep Human Minds',
              detail: 'The arduous Animagus ritual safeguards human consciousness inside an innate animal shape, letting you transform back effortlessly without a wand. Standard Human Transfiguration offers no such mental tether.',
            },
            {
              heading: 'Mandatory Spotter Oversight',
              detail: 'Never attempt any self-transfiguration solo behind closed doors. A skilled spotter armed with clear reversal protocols must stand watch the entire time in case panic or speechlessness strikes.',
            },
          ],
          pitfall: {
            mistake: 'Testing self-transfiguration alone in a dormitory—especially altering jaws or vocal cords so you can no longer speak a reversal incantation.',
            correction: 'Keep self-shifts strictly under N.E.W.T. laboratory supervision with a trained spotter holding a clear reversal anchor.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Compare spell paths',
              command: '/me writes "Triwizard Task Two: Bubble-Head Charm vs. Gillyweed vs. Partial Shark Shift" across the slate board.',
            },
            {
              label: 'Moderate risk debate',
              command: '/me folds arms calmly behind the lectern, challenging upper-years to pinpoint every point of failure in the diver’s daring cast.',
            },
          ],
          activityTitle: 'Triwizard Self-Shift Risk Assessment',
          setup: 'N.E.W.T. candidates dissect a risky partial shark-head transformation case study and establish ironclad spotter protocols for Human Transfiguration.',
          steps: [
            'Teams compare a Partial Shark Shift against Gillyweed and the Bubble-Head Charm across breath efficiency, visibility, and reversal risk.',
            'Students identify why altering one’s own jaw into a shark’s creates an immediate vocal crisis if reversal is suddenly needed.',
            'Pairs draft a mandatory two-person Spotter Contract specifying hand signals if the shifted caster cannot speak.',
          ],
          stretchChallenge: 'Evaluate why turning another wizard into a ferret by force differs ethically and structurally from transfiguring oneself voluntarily.',
        },
        closing: {
          meCommands: [
            {
              label: 'Stop sand timers',
              command: '/me lays both brass hourglasses gently on their sides, halting the falling sand as the seminar draws to a close.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is becoming an Animagus far safer long-term than casting full Human Transfiguration?',
              answer: 'The Animagus ritual preserves full human consciousness and allows wandless return, whereas full spell-transfiguration risks erasing human identity.',
            },
            {
              question: 'What fatal practical snag occurs if a solo caster transforms their own mouth or throat?',
              answer: 'They lose spoken diction needed for vocal reversal—and without nonverbal mastery or a spotter, remain trapped.',
            },
          ],
          homework: 'Write a structured comparison contrasting Animagus transformation, Partial Human Transfiguration, and Full Spell-Shift across safety, control, and mind retention.',
          takeaway: 'Changing your own flesh is the sharpest edge of magic: never step across that border without a tether—and someone holding the blade steady.',
        },
      },
      {
        id: 'tr-57-5',
        title: 'Conjuring Complex Objects (Incarcerous & Serpensortia)',
        canon: 'N.E.W.T. Conjuration · Tactical Constructs',
        opening: {
          meCommands: [
            {
              label: 'Conjure hemp coils',
              command: '/me flicks a wand decisively at an empty wooden mannequin, conjuring thick hemp ropes that snap neatly around its wrists, then vanishes them cleanly.',
            },
            {
              label: 'Clear dueling mat',
              command: '/me gestures toward the wide central stone strip where two practice wooden mannequins face one another across twelve paces.',
            },
          ],
          hook: 'Tactical magic is not limited to flashing red Stunning Spells. Watch how quickly thick hemp ropes spring from thin air to bind a fleeing opponent—and how swiftly they vanish once neutralized. Yet conjuring animated traps carries fierce responsibility: Incarcerous binds cleanly in tight spaces, while Serpensortia unleashes a live, striking serpent that has no place in crowded Hogwarts corridors.',
          context: 'In Years 5 through 7, tactical Conjuration merges rapid battlefield visualization with disciplined collateral restraint.',
          warmupPrompt: {
            question: 'When is Incarcerous a smarter defensive choice than Stupefy against an elusive or armored adversary?',
            answer: 'Incarcerous restrains a target physically without risking concussive head injuries—and remains effective even if a foe rebounds off rough stone or needs live questioning.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Hold rope strand',
              command: '/me lets a length of conjured twisted hemp slide smoothly across gloved fingers before dissolving it back into mist.',
            },
          ],
          points: [
            {
              heading: 'Incarcerous: Precision Physical Binding',
              detail: 'Incarcerous conjures thick, tightening cords straight out of thin air to pin arms, legs, or throats instantly. Visualizing dense twisted hemp and tight tension loops prevents weak twine that snaps at the first tug.',
            },
            {
              heading: 'Serpensortia: Volatile Living Construct',
              detail: 'Serpensortia blasts a live, hissing serpent from the wand tip, snapping violently at whatever moves nearby. Because snakes act on erratic reptile instinct rather than loyalty, bystanders face immediate danger of bites.',
            },
            {
              heading: 'Impermanence Under Counter-Magic',
              detail: 'Like all conjured matter, both ropes and conjured serpents dissolve cleanly under skilled Vanishing (Evanesco) or Finite counter-spells. Never treat conjured restraints as permanent shackles without backup.',
            },
            {
              heading: 'Hallway Bans and Restraint',
              detail: 'Casting Serpensortia inside enclosed corridors or dueling clubs invites reckless panic and injury. N.E.W.T. training prioritizes clean, non-lethal restraint over showy venom.',
            },
          ],
          pitfall: {
            mistake: 'Reaching for Serpensortia during a crowded hallway skirmish, releasing an aggressive snake that ignores your target and lunges at bystanders.',
            correction: 'Reserve Serpensortia strictly for controlled open-field tactical study; rely on clean Stupefy or precise Incarcerous in enclosed spaces.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Position twin mannequins',
              command: '/me angles the oak practice mannequins at varied distances along the mat to simulate moving threats in tight corridors.',
            },
            {
              label: 'Critique tactical judgment',
              command: '/me pauses beside each pair’s tactical board, challenging their choice between physical binding ropes and quick stun spells.',
            },
          ],
          activityTitle: 'Tactical Construct Choice & Restraint Drill',
          setup: 'Students analyze live dueling scenarios to weigh Incarcerous, Stupefy, and Serpensortia against bystander safety and follow-up Vanishment.',
          steps: [
            'Pairs evaluate three scenarios: a fleeing thief in a crowded alley, a stone corridor ambush, and an open courtyard duel.',
            'Students map exact knot placement for Incarcerous—pinning wand arm and knees cleanly—while rehearsing prompt post-capture Evanesco.',
            'Each pair presents one clear legal and ethical argument explaining why Serpensortia stays banned in Hogwarts halls.',
          ],
          stretchChallenge: 'Consider how a skilled opponent counters Incarcerous in under two seconds—and what secondary charm backs up temporary ropes.',
        },
        closing: {
          meCommands: [
            {
              label: 'Check clean mat',
              command: '/me walks the length of the stone dueling mat, returning both wooden mannequins to the alcove free of stray hemp fibers.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is Serpensortia banned in Hogwarts corridors despite being a valid tactical spell?',
              answer: 'A conjured serpent strikes unpredictably at anyone nearby, putting crowded bystanders at grave risk of venomous injury.',
            },
            {
              question: 'Why must guards never rely on Incarcerous ropes for long-term prisoner holding?',
              answer: 'Conjured ropes eventually decay into nothingness and can be cleanly vanished by an accomplice.',
            },
          ],
          homework: 'Prepare concise tactical notes comparing Incarcerous and Serpensortia across casting focus, collateral risk, and counter-spell vulnerability.',
          takeaway: 'Tactical Conjuration demands foresight as sharp as aim—bind threats cleanly, never unleash fangs where innocents stand.',
        },
      },
      {
        id: 'tr-57-6',
        title: 'Metamorphmagi vs. Self-Transfiguration',
        canon: 'Innate Magical Bloodline · Born Shape-Shifters',
        opening: {
          meCommands: [
            {
              label: 'Pin contrast poster',
              command: '/me unrolls two side-by-side parchment diagrams: a complex wand-guided human blueprint beside a simple starburst marked "Innate Will".',
            },
            {
              label: 'Tap silent metronome',
              command: '/me sets a small brass metronome ticking softly, underscoring how swiftly a Metamorphmagus shifts features in a single blink.',
            },
          ],
          hook: 'Upper-years spend entire semesters sweating over tiny cosmetic wandwork and N.E.W.T. self-transfiguration charts—only to watch a rare Metamorphmagus shift hair from chestnut to bubblegum pink, widen a nose into a beak, and change height in the span of one blink without touching a wand. Today we study why innate magic defies classroom imitation.',
          context: 'In Years 5 through 7, contrasting Metamorphmagi with learned Transfiguration illuminates the boundary between magical heredity and disciplined spellcraft.',
          warmupPrompt: {
            question: 'Can an ambitious witch or wizard train themselves through N.E.W.T. study to become a Metamorphmagus?',
            answer: 'No—Metamorphmagi are born with a rare hereditary magical gift; it cannot be learned, brewed, or conferred by spells.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Underline emotion tie',
              command: '/me underlines the word "Emotion" twice beneath the Metamorphmagus column on the slate board.',
            },
          ],
          points: [
            {
              heading: 'Born Trait, Never Learned',
              detail: 'Metamorphmagi inherit an extraordinarily rare magical flexibility from birth, allowing effortless, wandless reshaping of hair color, facial bone, skin tone, and stature. No classroom textbook or potion can grant that innate fluidity.',
            },
            {
              heading: 'Tied Directly to Emotion',
              detail: 'Unlike clinical wand Transfiguration, a Metamorphmagus’s gift pulses closely with feeling. Sudden shock, severe grief, or deep heartbreak can temporarily dull or freeze their shifting ability until emotional balance heals.',
            },
            {
              heading: 'Contrast With Animagi and Polyjuice',
              detail: 'An Animagus masters one single fixed animal form through arduous ritual, while Polyjuice Potion borrows another living person’s exact body temporarily. A Metamorphmagus invents endless human appearances at pure whim.',
            },
            {
              heading: 'Value in Auror Stealth',
              detail: 'Because Metamorphmagi pass Concealment and Disguise exams effortlessly without wand traces, the Auror Office prizes their natural versatility—while still requiring them to master disciplined magical theory.',
            },
          ],
          pitfall: {
            mistake: 'Assuming aggressive N.E.W.T. self-transfiguration drills can permanently replicate a Metamorphmagus’s instant, wandless versatility.',
            correction: 'Respect biological limits: use disciplined wandwork or Polyjuice when disguise is lawfully required, never reckless repeated self-casting.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Post four columns',
              command: '/me divides the slate into four neat columns: "Metamorphmagus", "Animagus", "Self-Transfiguration", and "Polyjuice Potion".',
            },
            {
              label: 'Guide trait sorting',
              command: '/me circulates around the seminar tables, challenging students to test each disguise method against wand detection and emotional strain.',
            },
          ],
          activityTitle: 'Four-Way Disguise & Shape Matrix',
          setup: 'N.E.W.T. students construct a comparative matrix contrasting Metamorphmagi against Animagi, spell-based Self-Transfiguration, and Polyjuice.',
          steps: [
            'Teams sort key traits—wand requirement, hereditary versus learned, range of forms, and emotional vulnerability—across the four columns.',
            'Students debate why Auror Office examiners still require Metamorphmagus recruits to pass non-shifting defensive and theoretical tests.',
            'Each pair analyzes one emotional trigger scenario explaining why grief suppresses an innate shifter while leaving an Animagus ritual intact.',
          ],
          stretchChallenge: 'Explain how a Metamorphmagus’s ability differs fundamentally from turning one’s nose into a beak via wand Transfiguration in terms of tissue stress.',
        },
        closing: {
          meCommands: [
            {
              label: 'Halt brass metronome',
              command: '/me catches the ticking brass pendulum cleanly between thumb and forefinger, restoring quiet across the upper-year room.',
            },
          ],
          reviewQA: [
            {
              question: 'Why are Metamorphmagi especially prized by the Auror Office for undercover work?',
              answer: 'They alter height, face, and hair instantly without wand signatures or consumable potions, passing Concealment and Disguise effortlessly.',
            },
            {
              question: 'What factor can temporarily suppress or weaken a Metamorphmagus’s natural gift?',
              answer: 'Severe emotional distress—such as profound grief, trauma, or shock—because their innate shifting links tightly to emotional state.',
            },
          ],
          homework: 'Write a structured comparative essay contrasting Metamorphmagi and Animagi across origin, versatility, wand dependence, and psychological ties.',
          takeaway: 'Heredity grants rare gifts no wand can force—yet even the rarest Metamorphmagus proves that mind and emotion govern all living magic.',
        },
      },
      {
        id: 'tr-57-7',
        title: 'Vanishing Mammals (Kittens & Complex Biology)',
        canon: 'N.E.W.T. Vanishment · Peak Biological Resistance',
        opening: {
          meCommands: [
            {
              label: 'Set practice box',
              command: '/me places a cushioned wicker target box dead-center on the front desk, calm and silent before the N.E.W.T. cohort.',
            },
            {
              label: 'Trace Evanesco arc',
              command: '/me cuts a slow, razor-clean downward-and-back wand path through empty air to demonstrate zero tremor or hesitation.',
            },
          ],
          hook: 'Back in fifth year, vanishing white mice tested your O.W.L. nerves to the limit. Now look ahead to your N.E.W.T. practicals, where examiners set kittens upon the slate—the hardest living vanishment taught inside Hogwarts walls. A higher mammal does not yield quietly to non-being; every heartbeat pushes back against your wand.',
          context: 'In Years 5 through 7, Vanishing Mammals marks the pinnacle of biological Evanesco mastery required for top N.E.W.T. grades.',
          warmupPrompt: {
            question: 'Why is vanishing a kitten exponentially harder than vanishing a snail or even a mouse?',
            answer: 'Kittens possess complex mammalian brains, emotional awareness, and larger vital mass that actively resist erasure into non-being.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tap complexity ladder',
              command: '/me points along the biological ladder chalked earlier—snail, mouse, kitten—marking the sharp exponential jump at the top rung.',
            },
          ],
          points: [
            {
              heading: 'Peak Nervous-System Resistance',
              detail: 'Unlike snails or small rodents, higher mammals register fear, attachment, and surroundings acutely. That rich biological coherence resists Evanesco far more fiercely than simpler organisms.',
            },
            {
              heading: 'Zero Tolerance for Half-States',
              detail: 'In O.W.L.s, a clumsy flick might leave a ghostly mouse tail behind; at N.E.W.T. level, leaving a distressed, semi-transparent kitten constitutes an instant failing hazard. Precision must be total and instantaneous.',
            },
            {
              heading: 'Stillness Before the Flick',
              detail: 'Any tremor in your wrist, rushed breathing, or flickered doubt leaks straight into the cast. Calming the animal gently while quieting your own pulse lowers both v and Z before Evanesco begins.',
            },
            {
              heading: 'Clean Geometry and Decisive End',
              detail: 'Hold the entire animal—whiskers, spine, paws, and breath—unified in one crisp spatial frame, then execute one unwavering downward-and-back arc without glancing away.',
            },
          ],
          pitfall: {
            mistake: 'Flashing a nervous half-flick while worrying about hurting the animal, leaving a terrified, half-invisible kitten shivering on the cushion.',
            correction: 'Wait until breath and mind are wholly calm, hold total spatial unity, and commit cleanly without hesitation—or do not lift your wand.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Distribute weighted cushions',
              command: '/me passes warm, sand-weighted velvet cushions shaped like curled kittens down the benches so students feel realistic target mass.',
            },
            {
              label: 'Check wrist steadiness',
              command: '/me watches closely from the end of each row, noting any tiny trembling in extended wand arms during slow-motion Evanesco drills.',
            },
          ],
          activityTitle: 'Slow-Breath Precision Evanesco Drill',
          setup: 'Students rehearse calm breathing, full-body spatial framing, and tremor-free Evanesco wrist geometry over weighted practice cushions.',
          steps: [
            'Students rest a palm lightly beside their weighted cushion for ten seconds to anchor realistic weight and calm warmth.',
            'Partners watch the caster’s wrist and shoulder closely as the caster executes three ultra-slow silent Evanesco arcs, flagging any tremble.',
            'Casters combine one deep steady exhale with a crisp, unified downward-and-back flick while keeping eyes locked calmly on the cushion center.',
          ],
          stretchChallenge: 'Analyze why trying to vanish an agitated, hissing adult kneazle amplifies both viciousness (v) and emotional Z far beyond a calm kitten.',
        },
        closing: {
          meCommands: [
            {
              label: 'Close wicker lid',
              command: '/me sets the weighted cushions neatly back inside the wicker target crate and fastens the leather straps cleanly.',
            },
          ],
          reviewQA: [
            {
              question: 'Why do N.E.W.T. examiners reject any Evanesco attempt that leaves even a faint translucent outline on a mammal?',
              answer: 'Partial vanishment leaves living creatures trapped in severe disorientation and distress, proving insufficient control.',
            },
            {
              question: 'How does steady breathing before the cast directly aid N.E.W.T.-level Vanishment?',
              answer: 'Calm breath eliminates wrist tremor and quiets distracting inner tension, keeping both target animal and concentration steady.',
            },
          ],
          homework: 'Draw and annotate a Biological Vanishment Complexity Scale comparing snails, mice, kittens, and adult mammals across nervous-system resistance and Z sensitivity.',
          takeaway: 'Peak Vanishment demands peak serenity: only a mind completely at peace can send complex life cleanly into non-being.',
        },
      },
      {
        id: 'tr-57-8',
        title: 'Nonverbal Transfiguration',
        canon: 'N.E.W.T. Mastery · Silent Reshaping',
        opening: {
          meCommands: [
            {
              label: 'Shift quill silently',
              command: '/me raises a wand without parting a lip—turning a silver quill cleanly into a white moth that flutters gently to rest on a palm.',
            },
            {
              label: 'Reverse moth silently',
              command: '/me narrows eyes faintly and returns the white moth silently back into a gleam of silver feather before setting it down.',
            },
          ],
          hook: 'Not a single syllable crossed my lips—yet solid silver feather reshaped itself into beating moth wings and back again. Nonverbal Transfiguration strips away the spoken crutch of an incantation, forcing your mind to project both crystal-clear anatomical blueprints and unyielding silent command simultaneously. In an advanced duel, that split-second of silence is the difference between turning an incoming hex into harmless birds or taking it straight in the chest.',
          context: 'Mandatory across all N.E.W.T. subjects in Years 5 through 7, silent Transfiguration represents the highest tier of disciplined wand focus.',
          warmupPrompt: {
            question: 'Why is nonverbal Transfiguration substantially harder than casting a nonverbal Lumos?',
            answer: 'Lumos projects simple light, whereas nonverbal Transfiguration must hold complete internal geometry, mass conversion, and silent incantation all at once without stray thoughts.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tap temple twice',
              command: '/me taps two fingers lightly against one temple, reminding the N.E.W.T. bench that inner noise breaks silent casts faster than outer sound.',
            },
          ],
          points: [
            {
              heading: 'Uniting Image and Silent Command',
              detail: 'Speaking aloud anchors wandering thoughts into rhythm; removing speech forces total mental discipline. You must pronounce the incantation silently inside your mind at the exact instant every anatomical detail snaps into place.',
            },
            {
              heading: 'Banishing Stray Inner Monologue',
              detail: 'Even a half-second worry—such as wondering whether your lips twitched—fractures the silent blueprint mid-shift. Keep inner mind utterly quiet save for the form and the unspoken word.',
            },
            {
              heading: 'Tactical Advantage in Duels',
              detail: 'True Grandmasters use silent Transfiguration to reshape falling debris into shields, whips into birds, or floor tiles into cover without telegraphing intent to an enemy.',
            },
            {
              heading: 'Progressive Return to Foundations',
              detail: 'Never start nonverbal practice on complex kittens or teapots. Return humbly to match-to-needle and beetle-to-button silently until silent steel forms cleanly every time.',
            },
          ],
          pitfall: {
            mistake: 'Mouthing syllables silently under your breath or forcing your face red with strain, which tightens muscles and scatters concentration.',
            correction: 'Keep jaw relaxed, eyes calm, and tongue completely still; build silence inside a relaxed posture rather than clenched effort.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Deal pine matches',
              command: '/me slides dark velvet mats and fresh pine matchsticks onto each desk without speaking a single unnecessary word.',
            },
            {
              label: 'Watch lip stillness',
              command: '/me strolls quietly down the center aisle, watching closely for twitching lips or muttered whispers during the twenty-second silent drill.',
            },
          ],
          activityTitle: 'Twenty-Second Silent Match-to-Needle Drill',
          setup: 'Returning to foundational matchsticks, N.E.W.T. candidates drill pure nonverbal casting while partners police lip stillness and relaxed posture.',
          steps: [
            'Casters place one matchstick on dark velvet and take ten silent seconds to picture cold steel, tapered tip, and hollow eye.',
            'During a strict twenty-second silent window, casters attempt nonverbal match-to-needle while partners monitor lips and throats for hidden whispering.',
            'Pairs quietly evaluate any metallic sheen or taper gained and reset jaw tension before a second calm attempt.',
          ],
          stretchChallenge: 'Attempt a silent, single-breath transition turning a tin thimble into a glass marble and immediately reversing it without lowering your wand.',
        },
        closing: {
          meCommands: [
            {
              label: 'Set silver quill',
              command: '/me tucks the demonstration silver quill silently into an inkstand and inclines a head toward the door in quiet dismissal.',
            },
          ],
          reviewQA: [
            {
              question: 'Why does muttering or mouthing an incantation under your breath sabotage true nonverbal mastery?',
              answer: 'Half-whispering divides focus between physical speech habits and pure mental command, leaving casts slow and telegraphed.',
            },
            {
              question: 'How does nonverbal Transfiguration transform high-level magical dueling?',
              answer: 'It lets a duelist reshape terrain, debris, or incoming hazards into shields and decoys silently without alerting an opponent.',
            },
          ],
          homework: 'Perform a daily five-minute silent drill turning a wooden matchstick into a needle and reversing it—strictly zero lip movement allowed.',
          takeaway: 'When mind, wand, and silence align completely, matter reshapes itself before an opponent even guesses your intent.',
        },
      },
      {
        id: 'tr-57-9',
        title: 'Transfiguring Magical Substances & Resistance',
        canon: 'N.E.W.T. Theory · Goblin Silver & Dragon Hide',
        opening: {
          meCommands: [
            {
              label: 'Lay rare specimens',
              command: '/me lays a coarse strip of scarred dragon hide beside a gleaming goblin-minted coin and a pale phoenix feather on black felt.',
            },
            {
              label: 'Tap ordinary iron',
              command: '/me strikes an ordinary wrought-iron hinge lightly with a wand, noting its dull ring next to the eerie hum of goblin silver.',
            },
          ],
          hook: 'Students sometimes wonder why a bold wizard cannot simply transfigure a Gringotts vault door into warm butter—or turn an attacking Hungarian Horntail into a harmless porcelain teacup. Look closely at these three materials before you: goblin-wrought silver, dragon hide, and phoenix plume. Inherently magical substances carry dense enchantment in their very grain, and they fight back violently when you try to rewrite them.',
          context: 'In Years 5 through 7, knowing material resistance protects N.E.W.T. duelists and curse-breakers from catastrophic spell rebounds.',
          warmupPrompt: {
            question: 'Why does goblin-wrought silver strongly resist Transfiguration compared to ordinary wizard-forged pewter?',
            answer: 'Goblin-wrought silver is imbued with ancient, proprietary goblin magic that absorbs or repels external structural rewriting.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Draw rebound arrow',
              command: '/me chalks a bold ricochet arrow bouncing sharply off a shaded shield marked "Innate Magic Density" back toward the caster.',
            },
          ],
          points: [
            {
              heading: 'Innate Magical Resilience',
              detail: 'Substances steeped in natural or ancient magic—dragon hide, troll hide, phoenix feathers, unicorn hair, and goblin-wrought silver—carry intense structural authority of their own. Your spell must fight existing magic before touching a single molecule.',
            },
            {
              heading: 'Goblin-Forged Metals and Relics',
              detail: 'Goblin metalwork takes in only what strengthens it and repels tampering charms. Attempting to reshape a goblin sword or Gringotts lock into wood rebounds abruptly off the forged enchantment.',
            },
            {
              heading: 'Hazard of Rebounding Spells',
              detail: 'When a dense magical artifact rejects Transfiguration, the pent-up transformation energy does not simply vanish politely. It frequently snaps backward toward the caster’s wand or fractures nearby mundane cover.',
            },
            {
              heading: 'Smart Tactical Workarounds',
              detail: 'In combat against dragon-hide armor or enchanted barriers, never waste turns trying to transfigure the magical shield directly. Reshape the mundane stone beneath it, the air around it, or non-magical debris nearby.',
            },
          ],
          pitfall: {
            mistake: 'Aiming direct Transfiguration spells at a dragon’s armored scales or a goblin-forged barrier during high-stakes combat.',
            correction: 'Leave magical targets untransfigured and turn your Transfiguration onto surrounding mundane stone, water, or timber instead.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Hold material swatches',
              command: '/me holds up three tagged swatches in sequence: ordinary iron plate, cured dragon hide, and goblin-stamped coin.',
            },
            {
              label: 'Test tactical pivots',
              command: '/me challenges upper-years sharply, asking how they bypass a goblin-silver vault gate without wasting magic on the metal itself.',
            },
          ],
          activityTitle: 'Resistance Rating & Tactical Pivot Seminar',
          setup: 'N.E.W.T. pairs rank materials by magical resistance and devise indirect Transfiguration tactics when facing high-resistance barriers.',
          steps: [
            'Teams rate four materials—ordinary iron, cured dragon hide, goblin-wrought silver, and enchanted stone—from lowest to highest resistance.',
            'Given an enemy shielded behind dragon-hide cloaks and goblin steel, pairs propose two indirect mundane targets in the room to transfigure instead.',
            'Students explain aloud why rebounding Transfiguration poses a worse risk in tight stone corridors than a bounced Stunning Spell.',
          ],
          stretchChallenge: 'Examine how goblin silver’s habit of absorbing what strengthens it (like basilisk venom) creates an opposite dynamic from standard Transfiguration resistance.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock dragon hide',
              command: '/me folds the dragon-hide strip cleanly inside oiled leather and returns the goblin coin to its weighted iron coffer.',
            },
          ],
          reviewQA: [
            {
              question: 'What happens if a duelist stubbornly fires Transfiguration spells directly at a goblin-wrought shield?',
              answer: 'The innate goblin enchantment rejects rewriting and risks rebounding dangerous magical force straight back onto the caster.',
            },
            {
              question: 'How should a skilled N.E.W.T. duelist handle an opponent wearing resistant dragon-hide armor?',
              answer: 'Pivot away from the hide and transfigure mundane surroundings—stone floors, ropes, or loose debris—to outmaneuver or trap the foe.',
            },
          ],
          homework: 'Compile a Resistant Materials Reference Table listing five magical or enchanted substances, their origin of resistance, and safe tactical workarounds.',
          takeaway: 'Know what refuses to bend: wisdom turns ordinary stone to your side rather than shattering your wand against dragon hide.',
        },
      },
      {
        id: 'tr-57-10',
        title: 'Animated Statues (Piertotum Locomotor)',
        canon: 'N.E.W.T. Castle Defense · Ancient Sentinel Armor',
        opening: {
          meCommands: [
            {
              label: 'Gesture toward armor',
              command: '/me sweeps one arm toward the silent stone gargoyles and ancient suits of plate armor standing watch along the high gallery.',
            },
            {
              label: 'Strike crisp cadence',
              command: '/me taps a brass knight figurine once on the oak lectern—"Piertotum Locomotor"—making it march two stiff paces and salute cleanly.',
            },
          ],
          hook: 'In times of siege since the Founders raised these towers, the senior defenders of Hogwarts have stood upon the high battlements and spoken two ancient words—awakening centuries-old suits of armor and stone gargoyles to march in defense of every student inside these walls. Piertotum Locomotor sits at the summit of castle defense Transfiguration.',
          context: 'As the capstone N.E.W.T. lesson in Year 7, Piertotum Locomotor unites animation mastery, stamina conservation, and precise command ethics.',
          warmupPrompt: {
            question: 'If you animated two stone gargoyles to guard a corridor doorway, what exact phrasing must your command use—and why?',
            answer: 'Give crisp, literal defensive orders—such as "Stand before this oak door and bar entry to all armed intruders"—because animated statues interpret vague wording literally.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Halt brass knight',
              command: '/me lifts two steady fingers to arrest the marching brass figurine cleanly at the edge of the felt runner before lifting it still.',
            },
          ],
          points: [
            {
              heading: 'Awakening Stone and Plate',
              detail: 'Piertotum Locomotor breathes coordinated protective animation into full-sized statues, stone gargoyles, and medieval armor. Heavy limbs move smoothly at the caster’s vocal directive, holding post long after the wand lowers.',
            },
            {
              heading: 'Stamina and Castle Resonance',
              detail: 'No lone traveler could animate a hundred-strong stone army in an empty desert without collapsing from exhaustion. Inside Hogwarts, ancient defensive wards and centuries of embedded magic amplify a master’s call to defend the school.',
            },
            {
              heading: 'Literal Command Precision',
              detail: 'Animated statues possess zero improvisational judgment; they execute spoken duties literally. Commanding armor merely to "stop trouble" leaves knights wandering blindly or blocking allies, whereas clear boundary rules hold gates cleanly.',
            },
            {
              heading: 'Duty of Responsible Dismissal',
              detail: 'Once danger passes, lingering animated armor threatens stray students with heavy stone gauntlets. Always restore every construct cleanly to its motionless pedestal before standing down.',
            },
          ],
          pitfall: {
            mistake: 'Issuing emotional or vague battle cries like "Attack anything suspicious!", causing heavy stone knights to march in circles or menace friendly allies.',
            correction: 'Speak calm, explicit territorial commands specifying location, posture, and clear conditions for engagement and halt.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Map castle choke-point',
              command: '/me unrolls an architectural floorplan of the Entrance Hall and Grand Staircase across the wide seminar table.',
            },
            {
              label: 'Test command loopholes',
              command: '/me plays devil’s advocate beside each group’s map, poking literal loopholes into poorly worded defensive statue orders.',
            },
          ],
          activityTitle: 'Castle Defense Command & Stamina Strategy',
          setup: 'N.E.W.T. seniors position limited statue defenders across a castle choke-point map and refine unambiguous vocal commands resistant to literal misinterpretation.',
          steps: [
            'Teams place markers for four stone suits of armor at a stair landing while balancing patrol coverage against caster stamina limits.',
            'Students draft exact two-sentence vocal orders for the statues—specifying exact guard line, friend-versus-foe clarity, and retreat boundaries.',
            'Each team swaps orders with neighbors, who try to find one literal loophole that would send the armor marching into a broom cupboard.',
          ],
          stretchChallenge: 'Evaluate why Hogwarts’s own ancient protective enchantments cooperate with Piertotum Locomotor during castle defense—and how an invader would struggle to turn those same statues inward.',
        },
        closing: {
          meCommands: [
            {
              label: 'Set knight resting',
              command: '/me sets the tiny brass knight figurine squarely onto its velvet plinth and bows briefly to the graduating N.E.W.T. bench.',
            },
          ],
          reviewQA: [
            {
              question: 'What keeps a single wizard from animating an entire city’s worth of stone statues indefinitely?',
              answer: 'Immense magical stamina demands—sustained mass animation drains a solo caster rapidly without ancient site wards like Hogwarts’s.',
            },
            {
              question: 'Why must commands given under Piertotum Locomotor be strictly literal and concrete?',
              answer: 'Animated constructs lack human nuance and follow every word literally, so vague orders result in confused circling or misfired defense.',
            },
          ],
          homework: 'Draft a complete Castle Defense Blueprint mapping statue placement, literal vocal orders, stamina pacing, and post-battle stand-down protocols.',
          takeaway: 'At its highest summit, Transfiguration awakens cold stone to stand watch—proving disciplined will and clear words can defend an entire world.',
        },
      },
    ],
  },
};
