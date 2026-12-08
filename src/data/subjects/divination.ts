import type { SubjectCurriculum } from '../../types/curriculum';

export const DIVINATION_CURRICULUM: SubjectCurriculum = {
  id: 'divination',
  name: 'Divination',
  shortName: 'Divination',
  tagline: 'Tea leaves, crystal gazing, and symbolic discernment in the North Tower',
  years: {
    y12: [
      {
        id: 'di-12-1',
        title: 'Tasseography (Tea-Leaf Reading)',
        canon: 'Classical Tasseography Compendium · Club, Falcon, Grim',
        opening: {
          meCommands: [
            {
              label: 'Swirl China Teacup',
              command: '/me swirls dregs inside a floral china teacup three times left-handed before inverting it onto a saucer',
            },
            {
              label: 'Tap Tea-Leaf Manual',
              command: '/me taps a dog-eared tea-leaf manual beside a steaming copper kettle',
            },
          ],
          hook: 'Most students arrive in the North Tower expecting crystal thunderbolts on day one, yet true foresight often begins at the bottom of an ordinary afternoon cup. When the last drop drains away, damp tea leaves cling to porcelain like ink across parchment—waiting for a quiet eye to read what your logical mind overlooks. Before you claim to glimpse doom in the dregs, learn the difference between a muddy lump and a genuine omen.',
          context: 'For first- and second-years opening their Inner Eye for the first time, Tasseography trains patient symbolic observation without forcing rigid spellwork.',
          warmupPrompt: {
            question: 'Which hand must you use to swirl the remaining dregs three times before inverting the teacup?',
            answer: 'Your left hand, traditionally linked to intuitive reception rather than conscious outward action.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Inspect Cup Rim',
              command: '/me lifts the inverted teacup by its handle and tilts the rim toward a dim brass lamp',
            },
          ],
          points: [
            {
              heading: 'Draining the Porcelain Clean',
              detail: 'Drink nearly to the bottom, leaving just a spoonful of warm liquid to suspend the loose leaves. Swirl the cup three times with your left hand, invert it onto the saucer to drain for seven heartbeats, and lift it gently so crisp silhouettes cling cleanly to the sides.',
            },
            {
              heading: 'Traditional Porcelain Omens',
              detail: 'Traditional Scottish and Continental tea-leaf manuals map core shapes that appear repeatedly in Hogwarts cups. A knotted Club warns of an imminent clash or assault, a sharp-winged Falcon signals a deadly enemy, and a radiant Sun promises great happiness and relief.',
            },
            {
              heading: 'Proximity to the Rim',
              detail: 'Position matters almost as much as shape when reading porcelain topography. Leaves clinging near the rim point toward events arriving within days, mid-wall emblems speak of coming weeks, and dregs settled deep in the base forecast distant turns.',
            },
            {
              heading: 'The Shadow of the Grim',
              detail: 'The Grim—a giant spectral black dog—ranks among the darkest death omens in wizarding lore. Nervous beginners routinely mistake any soggy heap of leaves for its silhouette, forgetting that real omens show stark, unmistakable definition.',
            },
          ],
          pitfall: {
            mistake: 'Panicking over a shapeless wet clump at the bottom of a partner’s cup and shouting that they are marked by the Grim.',
            correction: 'Drain excess water thoroughly first, rotate the cup under soft lamplight, and distinguish stray clumps from clear symbolic silhouettes.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Model Calm Cup Reading',
              command: '/me traces an imaginary acorn shape along the inside of a porcelain cup with one steady finger',
            },
            {
              label: 'Circle Pouffe Tables',
              command: '/me weaves between chintz pouffes, peering over shoulders to verify clean draining and calm tone',
            },
          ],
          activityTitle: 'Paired Teacup Emblem Exchange',
          setup: 'Pair up across the small circular tables with a china cup and saucer between you. Over the next three minutes, drain your cup, trade porcelain with your partner, and deliver a measured symbolic reading.',
          steps: [
            'Swirl your cup three times left-handed, invert it cleanly onto the saucer, and count slowly to seven before lifting.',
            'Trade cups with your partner and locate three distinct leaf shapes near the rim, middle wall, and base.',
            'Deliver one calm, manual-grounded sentence linking those three shapes without resorting to melodrama.',
          ],
          stretchChallenge: 'Advanced pairs may rotate the cup a quarter-turn and explain how two neighboring symbols modify each other—such as a Falcon perched beside a Cross.',
        },
        closing: {
          meCommands: [
            {
              label: 'Stack Porcelain Saucers',
              command: '/me gathers the rinsed teacups onto a brass tray as cinnamon steam drifts toward the trapdoor',
            },
          ],
          reviewQA: [
            {
              question: 'Why should you avoid jumping straight to the darkest interpretation of a messy leaf cluster?',
              answer: 'Undrained clumps imitate ominous shapes easily; panic clouds discernment and harms the person whose cup you are reading.',
            },
            {
              question: 'In classical Tasseography, what do the Club, Falcon, and Sun traditionally signify?',
              answer: 'The Club warns of an attack, the Falcon signifies a deadly enemy, and the Sun promises great happiness.',
            },
          ],
          homework: 'Sketch four distinct tea-leaf symbols in your notebook and write one realistic school-week interpretation beside each.',
          takeaway: 'Tasseography rewards steady hands and unhurried eyes—never mistake wet leaf clutter for true destiny.',
        },
      },
      {
        id: 'di-12-2',
        title: 'Palmistry & the Inner Eye',
        canon: 'Divination Basics · Life, Heart & Head Lines',
        opening: {
          meCommands: [
            {
              label: 'Illuminate Open Palm',
              command: '/me holds an open palm beside a glowing amber lamp so every fine crease casts delicate shadow',
            },
            {
              label: 'Display Parchment Hand',
              command: '/me unrolls an inked anatomical palm chart marked with crimson, silver, and emerald lines',
            },
          ],
          hook: 'Before anyone hands you a crystal ball or a pouch of runes, you already carry an ancient map folded inside your own knuckles. Critics in the Ministry dismiss palmistry as parchment guesswork, yet generations of Seers have noticed how temperament, vitality, and turning points etch themselves across living skin. Tonight we ask whether true Sight can be awakened by study—or whether the skin merely confirms what the Inner Eye senses.',
          context: 'In your early North Tower studies, palmistry builds foundational literacy in natural magical signs and teaches you to observe people with respect rather than superstition.',
          warmupPrompt: {
            question: 'Which three major creases form the foundation of every introductory palm reading?',
            answer: 'The Life Line curving around the thumb, the Heart Line beneath the fingers, and the Head Line crossing the center palm.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Major Creases',
              command: '/me glides a silver pointer along the chart’s curving Life Line from wrist toward thumb-web',
            },
          ],
          points: [
            {
              heading: 'Mapping the Three Primary Lines',
              detail: 'Every basic reading begins with three clear highways across the palm. The Life Line sweeps around the base of the thumb to reflect vitality and stamina, the Heart Line runs beneath the fingers to trace emotional depth, and the Head Line cuts across the center to mark curiosity and focus.',
            },
            {
              heading: 'Depth, Breaks, and Forks',
              detail: 'A deep, unbroken crease suggests steady flow in that sphere of life, whereas gentle forks or branches point toward widening interests and second paths. Tiny islands or faint crossings rarely spell catastrophe; instead they mark seasons of divided attention or difficult choices.',
            },
            {
              heading: 'The Inner Eye Debate',
              detail: 'Hogwarts scholars have argued for centuries whether the Inner Eye is strictly inherited at birth or gently trained through practice. True Seers maintain that textbooks alone cannot conjure prophecy, yet disciplined observation sharpens intuition in almost every witch and wizard.',
            },
            {
              heading: 'Reading Temperament Over Doom',
              detail: 'Even without sudden flashes of prophecy, reading palms trains quiet attention to character and current strain. Knowing whether a friend’s Head Line slopes steeply toward imagination or cuts straight toward logic helps you counsel them wisely.',
            },
          ],
          pitfall: {
            mistake: 'Reading palm creases like rigid railway timetables and insisting a short or faint Life Line guarantees an early grave.',
            correction: 'Explain that crease depth reflects vitality and current temperament—and that living hands subtly shift as choices reshape a life.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Compare Non-Dominant Hand',
              command: '/me turns both hands upward side by side to show subtle differences between left and right palms',
            },
            {
              label: 'Guide Student Tracing',
              command: '/me pauses beside two cushioned stools, checking how students angle their palms toward the lamp',
            },
          ],
          activityTitle: 'Self-Palm Line Comparison',
          setup: 'Tilt your non-dominant palm softly toward the nearest brass lamp so shadows deepen the creases. Over three minutes, trace your own primary lines and compare their depth and curvature with a neighbor.',
          steps: [
            'Trace your Life Line slowly from between thumb and index finger down toward the wrist, noting whether it sweeps wide or hugs close.',
            'Follow your Head Line across the center palm and decide whether it runs straight or slopes downward toward the wrist.',
            'Share one observation about your Heart Line with a partner, focusing solely on temperament and emotional style.',
          ],
          stretchChallenge: 'Compare your left and right palms side by side and propose one way your deliberate habits may have deepened or branched a crease on your wand hand.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Palm Diagram',
              command: '/me ties the inked palmistry scroll with a burgundy ribbon and sets it beside the incense dish',
            },
          ],
          reviewQA: [
            {
              question: 'Can the Inner Eye be trained through study, or is true Sight purely inherited?',
              answer: 'Prophetic Sight is widely believed to be rare and inherited, yet disciplined practice sharpens intuitive observation in any attentive student.',
            },
            {
              question: 'What does a long, uninterrupted Life Line actually indicate in palmistry?',
              answer: 'Strong vitality, resilience, and steady physical energy—never a guaranteed count of years.',
            },
          ],
          homework: 'Press charcoal lightly onto parchment or trace your non-dominant palm carefully, labeling your Life, Heart, and Head Lines with two sentences of character reflection.',
          takeaway: 'Living hands record temperament and shifting choices—read them as thoughtful portraits, never as unbreakable sentences.',
        },
      },
      {
        id: 'di-12-3',
        title: 'Dream Interpretation & Inigo Imago',
        canon: 'The Dream Oracle (Inigo Imago) · Prophetic vs. Mundane',
        opening: {
          meCommands: [
            {
              label: 'Open Dream Oracle',
              command: '/me opens Inigo Imago’s worn Dream Oracle to a gilded page of owls, keys, and stone bridges',
            },
            {
              label: 'Scatter Lavender Smoke',
              command: '/me waves a faint ribbon of soothing lavender smoke above the cushions to settle restless minds',
            },
          ],
          hook: 'Raise your hand if you have ever bolted upright at dawn convinced you forgot your wand before Transfiguration—only to realize your duvet was twisted around your ankles. Half of Hogwarts wakes up terrified that anxious exam dreams are secret prophecies waiting to strike. Inigo Imago spent decades separating ordinary restless sleep from the rare nocturnal visions that actually knock from tomorrow.',
          context: 'First- and second-years encounter dozens of strange dreams during their transition into castle life; learning Imago’s method prevents unnecessary panic while sharpening memory for genuine omens.',
          warmupPrompt: {
            question: 'What is the most common reason students dream of broken wands or missed classes before end-of-term tests?',
            answer: 'Mundane daytime stress and unprocessed anxiety venting during sleep, rather than prophetic foresight.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Bookmark Symbol Index',
              command: '/me slides a brass bookmark beneath an engraved illustration of a shattered wand and a silver key',
            },
          ],
          points: [
            {
              heading: 'Inigo Imago’s Symbolic Lexicon',
              detail: 'Inigo Imago’s The Dream Oracle catalogs hundreds of recurring sleep motifs alongside their traditional meanings. Flying without a broom often reflects a desire for freedom from rigid rules, falling warns of lost footing in a waking obligation, and broken wands mirror self-doubt.',
            },
            {
              heading: 'Mundane Stress vs. True Vision',
              detail: 'Ordinary dreams borrow scraps from yesterday’s dinner, library worries, or Quidditch chatter and jumble them absurdly. Prophetic dreams carry an unmistakable stillness, vivid color, and eerie coherence that refuses to fade after breakfast.',
            },
            {
              heading: 'Emotional Tone as Compass',
              detail: 'When consulting The Dream Oracle, never match a noun blindly without checking how the dreamer felt inside the dream. Dreaming of a locked silver door while feeling calm curiosity means opportunity awaiting patience, whereas frantic terror points to avoidance.',
            },
            {
              heading: 'Patterns Across Weeks',
              detail: 'One odd dream proves very little on its own, no matter how dramatic its scenery appears. Recording symbols over weeks reveals genuine recurring nudges that repeat until the waking witch or wizard pays attention.',
            },
          ],
          pitfall: {
            mistake: 'Treating an ordinary night-before-exams nightmare about falling off a broom as an ironclad warning of bodily doom.',
            correction: 'Filter out recent academic worry, late-night cauldron cakes, and mundane fatigue before assigning prophetic weight to any dream.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present Silver Door Card',
              command: '/me holds up an inked card depicting a locked silver door framed by creeping ivy',
            },
            {
              label: 'Listen Across Cushions',
              command: '/me leans forward from the lectern chair, nodding calmly as students debate symbolic possibilities',
            },
          ],
          activityTitle: 'The Locked Silver Door Workshop',
          setup: 'Imagine waking at dawn from a strikingly vivid dream featuring one clear emblem: a locked silver door humming softly in an unfamiliar corridor. Over three minutes, decode it using Imago’s principles.',
          steps: [
            'Check first whether any recent castle event—like a barred library section or a forgotten password—could explain the door mundanely.',
            'Consult Imago’s logic by pairing the symbol with two contrasting dream moods: quiet determination versus anxious dread.',
            'Offer a balanced two-sentence interpretation explaining what the dream advises the sleeper to notice in waking life.',
          ],
          stretchChallenge: 'Replace the silver door with a flying owl carrying an unsealed blank letter, and contrast how a first-year versus a nervous prefect might interpret it.',
        },
        closing: {
          meCommands: [
            {
              label: 'Close Dream Oracle',
              command: '/me clasps the leather latch of The Dream Oracle shut and places a fresh quill beside the lamp',
            },
          ],
          reviewQA: [
            {
              question: 'What is the very first question you should ask before declaring a vivid dream prophetic?',
              answer: 'Could yesterday’s stress, worries, or ordinary castle memories cleanly explain why this symbol appeared?',
            },
            {
              question: 'How do genuine prophetic dreams typically feel different from everyday stress dreams?',
              answer: 'They feel unusually crisp, coherent, emotionally resonant, and persistent rather than jumbled and easily forgotten.',
            },
          ],
          homework: 'Keep a three-night dream log beside your pillow and mark each entry either "Mundane Echo" or "Worth Watching" with one sentence of reasoning.',
          takeaway: 'Most dreams merely untangle yesterday’s knots; only patient logging reveals when tomorrow is whispering through your sleep.',
        },
      },
      {
        id: 'di-12-4',
        title: 'The Grim & Death Omens',
        canon: 'Wizarding Folklore · Spectral Churchyard Dogs',
        opening: {
          meCommands: [
            {
              label: 'Lower North Tower Lamps',
              command: '/me turns down the brass oil lamps until crimson shadows stretch across the North Tower rafters',
            },
            {
              label: 'Unveil Hound Woodcut',
              command: '/me unveils an antique woodcut showing a towering, hollow-eyed black hound beside crooked headstones',
            },
          ],
          hook: 'Mention a giant black dog haunting a misty churchyard in any British wizarding village, and even seasoned Aurors feel frost creep down their collars. Folklore calls it the Grim—a spectral hound said to pad across graveyards just before tragedy strikes. Yet for every genuine sighting recorded in wizarding history, a hundred panicked travelers have mistaken an ordinary sheepdog or stray straying through fog for the herald of death.',
          context: 'Lower-year students frequently sensationalize dark omens after hearing ghost stories in their common rooms; this lesson grounds folklore in calm, disciplined verification.',
          warmupPrompt: {
            question: 'Why does the Grim carry a far heavier reputation in Britain than ordinary dark-omen symbols like a crossed dagger?',
            answer: 'Centuries of graveyard folklore link its spectral appearance directly to imminent death, amplifying fear whenever darkness falls.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Folklore Map',
              command: '/me taps three inked pins marking historical Grim sightings across misty northern churchyards',
            },
          ],
          points: [
            {
              heading: 'Anatomy of Churchyard Lore',
              detail: 'Across British wizarding folklore, the Grim appears as a towering, shaggy black hound with glowing or hollow eyes, prowling stone walls at twilight. Unlike ordinary beasts, traditional accounts describe it vanishing without pawprints across damp moss.',
            },
            {
              heading: 'Mundane Hounds and Animagi',
              detail: 'Fog, torchlight, and racing adrenaline distort scale almost instantly at night. Ordinary large black dogs, stray Kneazle-crosses, or even unregistered canine Animagi routinely trigger breathless Grim rumors when spotted near hedges or lanes.',
            },
            {
              heading: 'Fear as Self-Sabotage',
              detail: 'Once a witch or wizard believes death is waiting around the next corner, simple clumsiness turns dangerous. Panicked riders pull sharply on broomsticks, potion-brewers drop fragile phials, and terrified students stumble down moving staircases.',
            },
            {
              heading: 'Cross-Checking Dark Omens',
              detail: 'A disciplined Seer never pronounces doom on the strength of a single fleeting glance or blurry tea clump. Calm practitioners always verify an unsettling omen through a second, independent method—such as casting runes or reviewing dreams—before speaking a word of warning.',
            },
          ],
          pitfall: {
            mistake: 'Dramatically announcing a classmate’s imminent death in public based on a single shadowy sighting or dark tea blob.',
            correction: 'Rule out ordinary animals, lighting tricks, and personal anxiety first, then quietly cross-check with a second divinatory tool.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Sketch Foggy Silhouette',
              command: '/me draws a smudged charcoal hound beside a crooked fence post on the slate easel',
            },
            {
              label: 'Test Student Reasoning',
              command: '/me folds arms calmly near the easel, weighing each student’s explanation with an arched eyebrow',
            },
          ],
          activityTitle: 'Foggy Night Omen Audit',
          setup: 'Imagine stepping out toward the Gamekeeper’s edge of the grounds at dusk and catching sight of a huge black canine silhouette watching from the mist. Over three minutes, audit the sighting like a level-headed Seer.',
          steps: [
            'Name two completely mundane explanations you must check before whispering the word "Grim."',
            'Identify one physical clue—such as pawprints in mud, barking, or collar gleam—that separates flesh-and-blood hounds from spectral omens.',
            'Choose a second divinatory method you would consult privately back in the tower before alerting anyone else.',
          ],
          stretchChallenge: 'Draft one calm, reassuring sentence you would say to a terrified first-year who swears they just saw the Grim near the Forbidden Forest border.',
        },
        closing: {
          meCommands: [
            {
              label: 'Restore Warm Lamplight',
              command: '/me turns the brass lamp wicks back up, flooding the patterned rugs with steady golden light',
            },
          ],
          reviewQA: [
            {
              question: 'If you glimpse a giant black dog on a foggy night, what two mundane possibilities should you check first?',
              answer: 'An ordinary large black dog distorted by mist and shadow, or an unregistered canine Animagus.',
            },
            {
              question: 'Why must a Seer verify a dark omen across a second method before delivering a grave warning?',
              answer: 'Single impressions are easily warped by fear or poor light; cross-checking prevents cruel, reckless false alarms.',
            },
          ],
          homework: 'Write a short folklore note comparing one famous British death omen with an ordinary natural creature or weather event often mistaken for it.',
          takeaway: 'Courageous discernment distinguishes genuine spectral warnings from shadows cast by your own fear.',
        },
      },
      {
        id: 'di-12-5',
        title: 'Smoke-Reading & Incense Omens (Capnomancy)',
        canon: 'Classical Divination · Rising & Drifting Smoke',
        opening: {
          meCommands: [
            {
              label: 'Light Sandalwood Cone',
              command: '/me touches a match smoothly to a braided cedar-and-sandalwood cone resting on a brass tripod dish',
            },
            {
              label: 'Shield Draft With Hand',
              command: '/me cups one hand beside the brass burner to trace the pale ribbon of smoke rising straight toward the arched ceiling',
            },
          ],
          hook: 'Before crystal spheres warm under your palms or tea leaves settle on porcelain, look upward at the quiet grey thread climbing from the brazier between us. For three thousand years, temple apprentices watched rising altar smoke bend, split, spiral, or sink toward the flagstones—reading the mood of the hour in a breath of cedarwood. Today we learn Capnomancy: how to read true smoke emblems without mistaking an open window draft for destiny.',
          context: 'First- and second-years build calm visual patience here—learning how subtle atmospheric movement pairs with classical omen interpretation in the North Tower.',
          warmupPrompt: {
            question: 'What is the very first practical check a Seer must perform before interpreting swirling incense smoke?',
            answer: 'Rule out physical drafts from open casements, passing robes, or brisk breathing that blow the smoke artificially.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Sketch Smoke Column Shapes',
              command: '/me draws four clean plumes down the chalkboard: Straight Pillar, Twin Fork, Rising Ring, and Sinking Mantle',
            },
          ],
          points: [
            {
              heading: 'Straight Ascent & Clear Intent',
              detail: 'Classical Capnomancy holds that a tall, unbroken pencil of pale smoke climbing vertically through calm air signals settled harmony, honest undertakings, and unanswered stillness. The higher the unbroken thread climbs before feathering softly outward, the steadier the omen.',
            },
            {
              heading: 'Split Plumes & Forked Paths',
              detail: 'When a single ribbon divides cleanly into two drifting branches mid-air, Seers read impending choice, divided loyalties, or news arriving from two separate quarters. Note which branch swells thicker and holds cohesion longer before judging which course carries weight.',
            },
            {
              heading: 'Curling Rings vs. Sinking Eddies',
              detail: 'Tight spiraling rings drifting lazily upward hint at lingering thoughts, unresolved letters, or circular delays, whereas thick heavy smoke hugging the tabletop instead of rising warns of stubborn stagnation or veiled fatigue. Never strain for dramatic monsters inside wispy grey haze.',
            },
            {
              heading: 'Separating Air Currents from Omens',
              detail: 'A swirling tartan cloak sleeve or unlatched lancet slit ruins an entire Capnomancy sitting in two seconds. Always test stillness with a thread or feather beside the dish first—and never lean your face directly over heated ember ash.',
            },
          ],
          pitfall: {
            mistake: 'Exhaling sharply across the burner dish or fanning your robe sleeve and calling the resulting swirl a tempest omen.',
            correction: 'Sit completely still three hand-breadths back from the tripod, shield nearby drafts, and observe at least thirty calm seconds before speaking.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass Draft-Test Ribbons',
              command: '/me drapes a slim silk indicator thread beside three student burners to verify completely still tower air',
            },
            {
              label: 'Guide Quiet Observation',
              command: '/me glides slowly between pouffes, reminding beginners to whisper notes without blowing across the incense threads',
            },
          ],
          activityTitle: 'Still-Air Incense Plume Study',
          setup: 'Working in calm pairs two paces from a brass sandalwood dish, spend three minutes verifying zero drafts, observing thirty silent seconds of smoke ascent, and matching patterns to calm symbolic notes.',
          steps: [
            'Hold your silk draft thread still for ten seconds to confirm no tower breeze disturbs the dish.',
            'Watch thirty silent seconds of incense ascent without leaning closer, noting height, straightness, split branches, or spirals.',
            'Write one grounded two-sentence interpretation tying the observed plume shape to an ordinary student crossroad—without theatrics.',
          ],
          stretchChallenge: 'Compare how changing botanical incense—sweet sandalwood versus pungent dried mugwort—alters smoke density and clarity during interpretation.',
        },
        closing: {
          meCommands: [
            {
              label: 'Snuff Brass Tripod Dish',
              command: '/me lowers a small brass bell snuffer cleanly over the incense cone, sealing the scent beneath embossed runes',
            },
          ],
          reviewQA: [
            {
              question: 'What does an unbroken, vertical column of pale incense smoke traditionally signify in Capnomancy?',
              answer: 'Steadiness, clarity of purpose, and calm unfolding without sudden opposition.',
            },
            {
              question: 'Why must Capnomancers test room stillness before reading any smoke pattern?',
              answer: 'Because casual drafts, moving sleeves, and breathing currents easily counterfeit forks and eddies.',
            },
          ],
          homework: 'Observe hearth smoke or candle-extinguishing vapor cleanly once at dusk and sketch two distinct forms beside their traditional interpretations.',
          takeaway: 'True smoke-reading begins with quiet stillness—command your own breath before claiming to read the drifting air.',
        },
      },
      {
        id: 'di-12-6',
        title: 'Numerology vs. Arithmancy Intro',
        canon: 'Number Lore · Intuitive vs. Mathematical',
        opening: {
          meCommands: [
            {
              label: 'Chalk Golden Seven',
              command: '/me chalks a bold golden numeral seven beside a neat grid of Arithmantic vowel values',
            },
            {
              label: 'Compare Two Scrolls',
              command: '/me places an ornate rune-numbered scroll beside a crisp roll of parchment equations',
            },
          ],
          hook: 'Ask an Arithmancy student what makes seven remarkable, and they will unroll three feet of neatly calculated character matrices before you finish blinking. Ask a Seer in this tower, and we smile at how seven threads itself through the cosmos—seven years of Hogwarts mastery, seven stars in the Plough, seven players on a Quidditch pitch. Both classrooms revere the hidden weight of numbers, yet one counts with iron rulers while the other listens for repeating echoes.',
          context: 'Before third-year subject selections arrive, first- and second-years benefit from understanding how intuitive divinatory number lore complements formal Arithmancy.',
          warmupPrompt: {
            question: 'Which single number do both Arithmancers and Seers recognize as the most powerfully magical in wizarding lore?',
            answer: 'Seven, revered across ancient spellcraft, planetary lore, and magical tradition.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Circle Repeating Triads',
              command: '/me draws glowing chalk rings around the numerals three, seven, and twelve on the slate',
            },
          ],
          points: [
            {
              heading: 'Arithmancy’s Structured Charts',
              detail: 'Taught down in the lower classrooms, Arithmancy converts names, birthdates, and magical words into strict numerical values using established reduction tables. Its practitioners test compatibility, character traits, and probable cycles through repeatable mathematical arithmetic.',
            },
            {
              heading: 'Intuitive Omen Numerology',
              detail: 'Inside Divination, numerology watches how numbers surface spontaneously in tea-leaf clusters, dream sequences, owl knocks, or cast stones. Seeing the same numeral echo unexpectedly three times in one morning signals an intuitive nudge rather than a classroom calculation.',
            },
            {
              heading: 'Sacred Archetypes: 3, 7, and 12',
              detail: 'Across divinatory traditions, three represents balance, completion, and threefold magic; seven stands as the peak number of hidden magical potency; and twelve anchors celestial cycles, months, and zodiacal houses.',
            },
            {
              heading: 'Respecting Both Lenses',
              detail: 'Mathematicians sometimes tease Seers for skipping equations, while overly dreamy Seers dismiss charts as soulless. In truth, intuitive patterns often point you toward the very questions worth examining carefully later.',
            },
          ],
          pitfall: {
            mistake: 'Claiming your tea-cup counts equal an official Arithmantic Heart’s Desire calculation, or vice versa.',
            correction: 'Keep spontaneous symbolic echoes distinct from calculated name-and-date matrices so each discipline keeps its true strength.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Display Omen Cards',
              command: '/me lays out three parchment slips reading Three Ravens, Seven Steps, and Twelve Chimes',
            },
            {
              label: 'Moderate Group Debate',
              command: '/me gestures thoughtfully between two tables, inviting students to contrast chart logic with omen lore',
            },
          ],
          activityTitle: 'Echo vs. Equation Sort',
          setup: 'Look at the two columns chalked on the slate: Intuitive Number Omens on the left, Arithmantic Chart Work on the right. Over three minutes, sort real Hogwarts scenarios into the right discipline.',
          steps: [
            'Classify dreaming of three locked doors followed by finding three silver Sickles on the stairs as intuitive numerology or Arithmancy, and explain why.',
            'Classify converting your full middle name into a Character Number using vowel charts, explaining what tool it requires.',
            'Choose one number—three, seven, or twelve—and invent a brief North Tower omen featuring it.',
          ],
          stretchChallenge: 'Explain how a fifth-year studying both electives might use intuitive numerology to spot a strange pattern and Arithmancy to verify its timing.',
        },
        closing: {
          meCommands: [
            {
              label: 'Dust Chalk Slate',
              command: '/me wipes the chalk board clean with a velvet cloth, leaving only the golden seven shining faintly',
            },
          ],
          reviewQA: [
            {
              question: 'What is the core difference between Arithmancy and divinatory numerology?',
              answer: 'Arithmancy uses formal mathematical reduction charts, while divinatory numerology interprets spontaneous repeating numbers intuitively.',
            },
            {
              question: 'What traditional resonances do the numbers three and seven carry in Divination?',
              answer: 'Three signifies harmony and balance, while seven embodies peak magical potency.',
            },
          ],
          homework: 'Note three numbers that catch your eye naturally between now and next class, and jot down the context in which each appeared.',
          takeaway: 'Equations measure what already sits on parchment; intuitive numerology notices when fate knocks in repeating beats.',
        },
      },
      {
        id: 'di-12-7',
        title: 'Cloud-Reading (Nephomancy)',
        canon: 'Sky Divination · Reading Drifting Shapes',
        opening: {
          meCommands: [
            {
              label: 'Unlatch Tower Casement',
              command: '/me unlatches a tall North Tower casement so brisk Highland air sweeps across the warm rugs',
            },
            {
              label: 'Point Toward Cloudbank',
              command: '/me gestures toward a towering cumulus column drifting slowly above the Forbidden Forest',
            },
          ],
          hook: 'Step near the open casements and lift your chin toward the Highland sky—the largest scrying surface at Hogwarts costs nothing and stretches from horizon to horizon. Ancient sky-watchers called this art Nephomancy, reading destiny in parting sunbeams, sudden wind-shears, and startled cloud silhouettes. Of course, here in Scotland, learning which clouds whisper an omen and which merely promise wet boots is half the craft.',
          context: 'First- and second-years begin building outdoor observational poise with Nephomancy, training patience and natural discrimination before tackling indoor scrying orbs.',
          warmupPrompt: {
            question: 'What is the classical term for reading shapes and sudden shifts in clouds?',
            answer: 'Nephomancy, from the ancient tradition of interpreting sky-forms and atmospheric breaks.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Sketch Cloud Silhouette',
              command: '/me traces the crisp outline of a leaping stag on dark slate with pale blue chalk',
            },
          ],
          points: [
            {
              heading: 'Reading Crisp Sky Contrast',
              detail: 'Genuine Nephomancy pays closest attention to sudden, unmistakable forms standing out against clear blue or twilight skies. A solitary sharp silhouette holding steady while surrounding wisps shred in the wind carries far more weight than vague gray blankets.',
            },
            {
              heading: 'Sunbreaks and Wind Shifts',
              detail: 'Sky seers never read shape alone; they weigh motion, height, and light together. A sudden lance of golden sunlight piercing heavy cloud toward the east heralds clearing difficulty, whereas an abrupt chill gust flattening a rising shape counsels caution.',
            },
            {
              heading: 'Accounting for Highland Weather',
              detail: 'Hogwarts sits high in the Scottish Highlands where Atlantic rain fronts roll through nearly every week. Treating routine afternoon thunderheads as dark prophecies about impending war makes a laughingstock of any aspiring Seer.',
            },
            {
              heading: 'Keeping the Question Clear',
              detail: 'Traditional Nephomancers step outside with one unspoken question held calmly in mind before looking skyward. Wandering gazes invent dragons and teapots in every puff of vapor, whereas quiet focus notices only the one image that answers.',
            },
          ],
          pitfall: {
            mistake: 'Interpreting every ordinary Scottish storm front rolling over the Black Lake as a personal curse or catastrophe.',
            correction: 'Separate seasonal mountain weather from isolated, sudden silhouettes and crisp atmospheric breaks.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Frame Window View',
              command: '/me stands beside the arched window frame, pointing toward a distant silver-edged cloud bank',
            },
            {
              label: 'Check Observation Notes',
              command: '/me steps along the window bench, asking quiet follow-up questions about wind direction and light',
            },
          ],
          activityTitle: 'The Silver Stag Cloud Reading',
          setup: 'Look out across our imagined clear Highland sky as a solitary white cloud forms swiftly into a leaping silver stag facing the Forbidden Forest, lit by one bright sunbeam. Over three minutes, interpret this Nephomancy sign.',
          steps: [
            'Note the three key sky details: sharp contrast against clear air, eastward facing toward the forest, and the piercing sunbeam.',
            'Rule out ordinary rain-front weather by explaining why this isolated, steady formation qualifies for Nephomancy.',
            'Deliver a grounded two-sentence reading combining the stag (noble swiftness or protection) with the breaking light.',
          ],
          stretchChallenge: 'Imagine a cold crosswind suddenly shredding the stag’s antlers ten seconds later—how does that shift your counsel to the observer?',
        },
        closing: {
          meCommands: [
            {
              label: 'Latch Tower Casement',
              command: '/me pulls the brass-hinged casement shut again, sealing out the brisk Highland breeze',
            },
          ],
          reviewQA: [
            {
              question: 'What distinguishes a worthwhile Nephomancy omen from ordinary Highland rain clouds?',
              answer: 'A sharp, isolated silhouette or sudden sunbreak against otherwise clear sky, paired with a calm focused question.',
            },
            {
              question: 'Why must a Nephomancer watch wind direction and light alongside cloud shape?',
              answer: 'Motion and illumination reveal whether momentum is clearing, strengthening, or scattering.',
            },
          ],
          homework: 'Spend three quiet minutes outdoors between classes, sketch one distinct cloud silhouette in your notebook, and record the wind direction and weather.',
          takeaway: 'The sky speaks in rare contrasts—learn local weather first so you recognize true clarity when it parts the mist.',
        },
      },
      {
        id: 'di-12-8',
        title: 'Bird-Flight Omens (Ornithomancy)',
        canon: 'Classical Divination · Augury & Flocks',
        opening: {
          meCommands: [
            {
              label: 'Gesture Toward Owlery',
              command: '/me points past the frost-rimmed sill toward a dark flock of rooks wheeling above the forest',
            },
            {
              label: 'Display Bronze Augury Staff',
              command: '/me lifts a curved bronze replica of an ancient Roman augur’s staff beside the lectern',
            },
          ],
          hook: 'Long before parchment books reached Europe, ancient Roman augurs stood on stone hilltops watching birds carve invisible runes across the open air. They called it Ornithomancy—reading triumph, warning, or hesitation in altitude, wingbeats, and sudden cries. Yet here at Hogwarts, beginners trip over one hilarious obstacle on day one: mistaking hungry post-owls racing toward breakfast bacon for messengers of fate.',
          context: 'Studying Ornithomancy helps younger students connect magical folklore with classical history while sharpening the habit of filtering out obvious mundane causes.',
          warmupPrompt: {
            question: 'Why are Hogwarts post-owls terrible subjects for classical Ornithomancy?',
            answer: 'Their flight paths and timing are dictated by mail routes and breakfast treats rather than spontaneous wild omens.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Flight Arcs',
              command: '/me sweeps one hand smoothly to the right, then scatters fingertips sharply to show contrasting flocks',
            },
          ],
          points: [
            {
              heading: 'Rightward Sweep vs. Scattering',
              detail: 'Classical augurs divided the sky into sacred quarters before watching wild birds enter. A flock banking cleanly to the right in unison was judged auspicious and steady, whereas birds breaking formation in erratic, squawking clusters warned of sudden discord.',
            },
            {
              heading: 'Altitude, Speed, and Voice',
              detail: 'Every detail of avian behavior added nuance to an augury reading. High, effortless gliding spoke of far-seeing perspective, low skimming flight pointed to immediate earthly concerns, and sharp three-fold cries underscored urgency.',
            },
            {
              heading: 'Wild Birds Over Domestic Flocks',
              detail: 'True Ornithomancy demands wild, unguided birds—rooks, ravens, swans, or wild hawks moving on natural currents. Tame castle owls flying straight from the Owlery to the Great Hall toast rack carry parcels, not prophecies.',
            },
            {
              heading: 'Respecting Natural Triggers',
              detail: 'Before recording a sudden burst of starlings as an omen of betrayal, check whether a sparrowhawk just dived overhead or a groundskeeper dropped a bucket. Real foresight starts only after ordinary ecological explanations fall short.',
            },
          ],
          pitfall: {
            mistake: 'Trying to divine your Charms mark from a sleepy barn owl carrying your aunt’s parcel of fudge toward the Gryffindor table.',
            correction: 'Restrict Ornithomancy strictly to wild, unconditioned birds after checking for obvious predators or food cues.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Describe Lone Raven Arc',
              command: '/me traces three slow clockwise circles in the air above a miniature model of the Astronomy Tower',
            },
            {
              label: 'Prompt Follow-Up Checks',
              command: '/me tilts head toward a student’s bench, asking what natural trigger they ruled out first',
            },
          ],
          activityTitle: 'The Threefold Raven Reading',
          setup: 'Picture standing in the courtyard at twilight as a lone wild raven flies silently from the east, circles the Astronomy Tower pinnacle three crisp times, and glides smoothly rightward toward the mountains. Craft a classical reading in three minutes.',
          steps: [
            'Confirm why this sighting qualifies for Ornithomancy rather than ordinary Owlery traffic.',
            'Break down three symbolic elements: the number three, the clockwise circling of a tower of study, and the clean rightward exit.',
            'Deliver a measured two-sentence augury suited to a student facing an upcoming academic trial.',
          ],
          stretchChallenge: 'Contrast that calm raven with a sudden flock of crows bursting noisily leftward out of the trees—what mundane cause would you check first?',
        },
        closing: {
          meCommands: [
            {
              label: 'Set Augury Staff Down',
              command: '/me rests the curved bronze augury staff gently across two velvet brackets beside the lectern',
            },
          ],
          reviewQA: [
            {
              question: 'In classical Ornithomancy, what did a clean rightward bank traditionally signify compared to erratic scattering?',
              answer: 'A rightward bank signaled favor and steady progress, while erratic scattering warned of confusion or unrest.',
            },
            {
              question: 'What must you rule out before treating a sudden burst of wild birds from the trees as an omen?',
              answer: 'A lurking predator, loud startling noise, or nearby food source driving ordinary survival instincts.',
            },
          ],
          homework: 'Observe wild rooks, gulls, or crows outdoors for two minutes without counting Hogwarts owls, and note direction, altitude, and whether any mundane trigger was nearby.',
          takeaway: 'Wild wings trace ancient patterns across the sky, provided you leave the post-owls to deliver the morning mail in peace.',
        },
      },
      {
        id: 'di-12-9',
        title: 'Candle-Wax Reading (Ceromancy)',
        canon: 'Flame & Wax Divination · Cooling Droplets',
        opening: {
          meCommands: [
            {
              label: 'Drip Golden Beeswax',
              command: '/me tilts a lit beeswax taper above a chilled bronze water bowl so bright droplets harden on impact',
            },
            {
              label: 'Lift Hardened Wax',
              command: '/me lifts a delicate lace-like disc of cooled wax onto a square of dark navy velvet',
            },
          ],
          hook: 'Listen to that soft hiss as molten beeswax kisses cold spring water—in less than a heartbeat, liquid light freezes into intricate golden lace. Wizards have practiced Ceromancy for centuries, coaxing answers from the shapes fire leaves behind once cooled. Keep your fingers well back from the flame today, for a blistered thumb breaks meditative calm faster than a spilled inkpot.',
          context: 'First- and second-years gain hands-on focus through Ceromancy, learning to combine safe hearth discipline with clean silhouette interpretation.',
          warmupPrompt: {
            question: 'Why do Ceromancers drip hot wax into cold water rather than directly onto a parchment sheet?',
            answer: 'Cold water cools droplets instantly in three dimensions, preserving delicate curves and clean edges instead of flat smudges.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Angle Wax Shadow',
              command: '/me shifts a small candle slightly to the side so the hardened wax casts crisp shadows across the velvet',
            },
          ],
          points: [
            {
              heading: 'Water Surface Preparation',
              detail: 'Fill a wide ceramic or bronze basin with cool, settled water and allow ripples to vanish completely before lighting your taper. Disturbed water tears falling wax into meaningless threads, whereas still water preserves recognizable emblems.',
            },
            {
              heading: 'Rings, Bridges, and Splinters',
              detail: 'Cohesion tells half the story before you even name a shape. Smooth rings, cups, or unbroken bridges signal harmony, support, and unified effort, while jagged splinters or scattered pinpricks suggest tension, scattered focus, or approaching choices.',
            },
            {
              heading: 'Reading Shadow on Dark Cloth',
              detail: 'Yellow beeswax can hide fine ridges when viewed straight down under warm lamps. Gently lift the cooled wax with a wooden spoon onto black or navy velvet and tilt a side candle to reveal sharp profile shadows.',
            },
            {
              heading: 'Safe Taper Discipline',
              detail: 'Hold the lit taper angled steadily over the center of the water—never over your own palm or sleeve—and limit pours to seven slow drops. Over-pouring builds a heavy pancake that buries every subtle outline beneath melted clutter.',
            },
          ],
          pitfall: {
            mistake: 'Holding fingertips close to the basin rim to catch drips or pouring half a candle into one thick, unreadable lump.',
            correction: 'Keep hands dry and well clear of molten wax, stop after seven unhurried drops, and inspect the cooled shape against dark cloth.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Demonstrate Seven-Drop Pour',
              command: '/me counts seven unhurried golden drops into a wide water bowl before snuffing the taper calmly',
            },
            {
              label: 'Check Basin Safety',
              command: '/me moves between low tables, gently adjusting elbow height so sleeves stay safely away from flames',
            },
          ],
          activityTitle: 'The Golden Key Wax Study',
          setup: 'With tapers safely snuffed on the shared tray, examine our model wax emblem lifted onto navy velvet: a delicate crescent joined cleanly to a tiny key. Over three minutes, build a concise reading.',
          steps: [
            'Identify whether the emblem’s overall texture shows smooth unity or jagged fragmentation, and what that implies about stability.',
            'Combine the symbolism of a crescent (growing insight or patience) with a tiny key (unlocked opportunity or hidden knowledge).',
            'Deliver one grounded two-sentence counsel for a student deciding whether to join a new club or study group.',
          ],
          stretchChallenge: 'Imagine three tiny detached wax beads sitting just outside the key—explain how those stray beads adjust the timing or cautions of your reading.',
        },
        closing: {
          meCommands: [
            {
              label: 'Collect Beeswax Tapers',
              command: '/me places every extinguished beeswax taper upright into a sand-filled brass tray for safekeeping',
            },
          ],
          reviewQA: [
            {
              question: 'Why do Ceromancers stop after roughly seven drops instead of pouring until the bowl fills?',
              answer: 'Too much wax melts into a thick, featureless lump that hides subtle ridges and symbolic outlines.',
            },
            {
              question: 'How does placing cooled wax onto dark velvet improve an interpretation?',
              answer: 'Side light across dark cloth sharpens ridges and profile shadows so delicate shapes stand out clearly.',
            },
          ],
          homework: 'Sketch two contrasting wax silhouettes—one smooth and unified, one splintered—and write a two-sentence interpretation for each in your notebook.',
          takeaway: 'Still water and patient restraint turn seven quiet drops of wax into crisp counsel rather than melted clutter.',
        },
      },
      {
        id: 'di-12-10',
        title: 'Keeping a Dream Journal',
        canon: 'Practical Divination · Memory Anchoring',
        opening: {
          meCommands: [
            {
              label: 'Place Bedside Journal',
              command: '/me lays a stitched linen dream journal and self-inking quill beside a velvet miniature pillow',
            },
            {
              label: 'Reveal Fading Ink Trick',
              command: '/me taps an hourglass as pale chalk letters slowly smudge away to show how fast dream recall fades',
            },
          ],
          hook: 'Have you ever woken up convinced you held the most brilliant secret in the world, rolled over for ten more minutes of warmth, and watched the whole scene dissolve like morning mist over the Black Lake? Nearly ninety percent of dream details vanish within five minutes of opening your eyes. Without ink waiting right beside your mattress, even a genuine prophetic nudge evaporates before you reach breakfast.',
          context: 'Ending your lower-school year with a reliable dream-logging habit bridges first- and second-year folklore into serious third-year symbolic practice.',
          warmupPrompt: {
            question: 'Roughly how much of a dream’s fine detail evaporates within five minutes of waking up?',
            answer: 'Nearly ninety percent, unless anchored quickly in notes upon waking.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Model Dawn Note-Taking',
              command: '/me scribbles three rapid anchor words—crimson feather, bronze bell, quiet rain—across fresh parchment',
            },
          ],
          points: [
            {
              heading: 'Bedside Readiness Ritual',
              detail: 'Place your parchment journal and a clean self-inking quill within arm’s reach of your bed hangings before blowing out the candle. Having to hunt through your school trunk for ink in the cold dawn practically guarantees the dream will slip through your fingers.',
            },
            {
              heading: 'Colors and Emotions First',
              detail: 'Resist the urge to force sleepy fragments into tidy paragraphs right away. Jot standout colors, dominant emotions, and single vivid objects first—such as "emerald staircase, calm awe, cracked compass"—because emotional tone anchors memory far better than polished grammar.',
            },
            {
              heading: 'Never Invent Missing Bridges',
              detail: 'When a dream breaks off mid-stride, leave an honest blank line instead of guessing how it probably ended. Fabricating neat plot connections pollutes your own archive and tricks your future self into reading fiction as foresight.',
            },
            {
              heading: 'Monthly Pattern Audits',
              detail: 'Once a month, read back over thirty mornings in one quiet sitting with red ink ready to underline repeats. A single owl or silver bell may mean nothing, yet seeing the same bell return across four disconnected weeks deserves serious attention.',
            },
          ],
          pitfall: {
            mistake: 'Waiting until after Charms or lunch to write down a dream, then unconsciously filling forgotten gaps with invented details.',
            correction: 'Capture raw keywords and feelings within two minutes of waking, leaving clear blanks wherever memory breaks off.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Time Rapid Anchor Drill',
              command: '/me turns a small brass sandglass so students have sixty seconds to capture raw dream impressions',
            },
            {
              label: 'Review Keyword Margins',
              command: '/me paces slowly behind the cushions, praising concise sensory anchors over bloated prose',
            },
          ],
          activityTitle: 'Dawn Anchor & Symbol Underline',
          setup: 'Imagine your eyes just snapped open at dawn after a fleeting dream. Over three minutes, practice capturing raw impressions swiftly before memory vanishes.',
          steps: [
            'Write three bare sensory anchor words—one color, one feeling, and one standout object—without writing full sentences yet.',
            'Expand those anchors into two concise sentences describing only what was clearly remembered, marking any gap with a dash.',
            'Underline the single strongest recurring-candidate symbol and note one non-prophetic reason it might simply be daytime echo.',
          ],
          stretchChallenge: 'Trade notebooks with a neighbor and highlight which single word in their entry carries the clearest emotional weight.',
        },
        closing: {
          meCommands: [
            {
              label: 'Tie Journal Ribbon',
              command: '/me ties a pale silver ribbon snugly around the bedside journal beside the resting quill',
            },
          ],
          reviewQA: [
            {
              question: 'Why should you capture colors, emotions, and raw objects before writing full story sentences?',
              answer: 'Sensory anchors preserve genuine memory quickly before the waking mind invents neat plot bridges.',
            },
            {
              question: 'Why do Seers review dream logs monthly instead of treating every single morning entry as urgent?',
              answer: 'Monthly audits separate one-off sleep clutter from persistent symbols that repeat across weeks.',
            },
          ],
          homework: 'Keep a bedside dream journal for five consecutive mornings, logging anchor words immediately upon waking and marking every entry’s dominant emotion.',
          takeaway: 'An unhurried quill beside your pillow saves fleeting night symbols before daylight wipes the slate clean.',
        },
      },
    ],
    y34: [
      {
        id: 'di-34-1',
        title: 'Crystal-Gazing & Swirling Mist',
        canon: 'Divination Grade 3 · Peering Past the White Mist',
        opening: {
          meCommands: [
            {
              label: 'Unveil Crystal Orb',
              command: '/me draws a burgundy silk cloth off a clear crystal sphere resting on a carved brass tripod',
            },
            {
              label: 'Dim Oil Sconces',
              command: '/me lowers every sconce around the loft until soft pearlescent reflections gleam inside the glass',
            },
          ],
          hook: 'Nearly every third-year leans over their velvet cushion convinced that narrowing their eyes and staring ferociously into a crystal orb will bully tomorrow into appearing. Let me spare you an aching brow: the crystal responds to tension the way a shy woodland creature responds to shouting—it vanishes behind thick white fog. Only when your gaze softens past the glass does that pearlescent mist begin to part.',
          context: 'At O.W.L.-track entry, Crystal-Gazing demands steady emotional poise and teaches you how impatient skepticism blinds perception before an image even forms.',
          warmupPrompt: {
            question: 'What happens inside a crystal ball when a student glares impatiently at it with strained, narrowed eyes?',
            answer: 'The sphere remains locked in thick white mist—or shows nothing beyond distorted room reflections.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate Soft Gaze',
              command: '/me rests open palms lightly beside the velvet tripod, letting eyelids relax toward the orb’s center',
            },
          ],
          points: [
            {
              heading: 'Relaxing the Physical Gaze',
              detail: 'Scrying begins in the shoulders and jaw long before it reaches the glass. Unclench your teeth, rest your hands gently beside the orb rather than clutching it, and let your focus drift slightly beyond the sphere’s surface as though gazing through water.',
            },
            {
              heading: 'Parting the Swirling Mist',
              detail: 'Practitioners frequently notice pale, milky clouds begin to drift lazily inside the crystal once focus softens. Do not pounce on the first swirl with eager guesses; simply breathe steadily and wait for shapes or colors to coalesce naturally.',
            },
            {
              heading: 'Fleeting Symbolic Glimpses',
              detail: 'Crystal visions rarely play out like theatrical moving portraits with dialogue. More often, a sudden flash of gold, a shadowed archway, or a turning wheel surfaces for three heartbeats before the mist closes softly once more.',
            },
            {
              heading: 'Reflecting After the Mist Closes',
              detail: 'Never try to cross-examine an image while you are still gazing, because analytical chatter snaps the mist shut instantly. Allow the impression to pass, close your eyes briefly, and only then record what you witnessed.',
            },
          ],
          pitfall: {
            mistake: 'Squinting fiercely two inches from the glass and inventing dramatic monsters inside ordinary chandelier reflections.',
            correction: 'Sit back comfortably, soften your focus through the orb rather than onto its shiny shell, and stay honest if the mist never clears.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lead Soft-Focus Breathing',
              command: '/me raises one palm softly to pace three slow breaths as the loft falls completely silent',
            },
            {
              label: 'Observe Student Posture',
              command: '/me drifts quietly among the crystal tables, tapping tense shoulders gently to remind students to exhale',
            },
          ],
          activityTitle: 'Twenty-Second Mist-Parting Drill',
          setup: 'Settle an arm’s length from your shared crystal sphere with lamps dimmed low. Over the next three minutes, practice true soft-focus gazing without straining or inventing images.',
          steps: [
            'Drop your shoulders, rest hands softly on your knees, and look gently into the heart of the sphere without squinting.',
            'Hold an unstrained gaze for twenty quiet seconds, blinking naturally whenever needed rather than locking your eyelids wide.',
            'Sit back, close your eyes for five seconds, and describe honestly to your partner either the faint color/motion sensed or the calm stillness of blank mist.',
          ],
          stretchChallenge: 'If a partner reports catching a tiny flash—such as a silver key or rising smoke—help them frame one open reflection question rather than forcing a rigid prediction.',
        },
        closing: {
          meCommands: [
            {
              label: 'Drape Silk Over Orb',
              command: '/me drapes dark velvet gently over the central crystal sphere to shield its glass from dust',
            },
          ],
          reviewQA: [
            {
              question: 'Why do rushed, tense, or fiercely skeptical students almost always see blank glass or white fog?',
              answer: 'Mental tension and strained physical focus lock the analytical mind in place, blocking subtle scrying receptivity.',
            },
            {
              question: 'What should you do the instant a fleeting image fades back into the mist?',
              answer: 'Wait calmly, step back from the sphere, and record the exact impression before attempting any interpretation.',
            },
          ],
          homework: 'Complete a three-session focus log this week: gaze softly at a quiet candle flame or dark bowl for thirty seconds each evening and note how posture changed clarity.',
          takeaway: 'You cannot force a crystal ball to speak; you can only become quiet enough to hear it when the mist parts.',
        },
      },
      {
        id: 'di-34-2',
        title: 'Cartomancy & Tarot Archetypes',
        canon: 'Divination Grade 4 · The Lightning-Struck Tower',
        opening: {
          meCommands: [
            {
              label: 'Deal Three Velvet Cards',
              command: '/me turns over three gilded parchment cards across a burgundy cloth—one crowned with lightning',
            },
            {
              label: 'Tap Tower Illustration',
              command: '/me taps the inked card depicting a tall stone spire split cleanly by golden lightning',
            },
          ],
          hook: 'Notice how half the room flinched the instant this tall, burning spire hit the velvet! Every student who opens a Cartomancy deck dreads pulling the Lightning-Struck Tower, convinced it announces ruin before dinner. Yet painted cards never cast curses—they mirror the shifting momentum around you right now, showing where unstable walls are begging to be rebuilt before a storm arrives.',
          context: 'Fourth-year O.W.L. preparation shifts from solitary symbols to structured spreads, teaching you how archetypes interact across past, present, and approaching choices.',
          warmupPrompt: {
            question: 'Does drawing an ominous card like the Lightning-Struck Tower seal an unchangeable doom?',
            answer: 'No—cards illuminate current trajectory and warning signs so the querent can choose wisely, never an ironclad sentence.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Align Three-Card Spread',
              command: '/me aligns three cards left to right—Root, Crossroads, and Horizon—along a silver silk ribbon',
            },
          ],
          points: [
            {
              heading: 'Reading Momentum Across Spreads',
              detail: 'Whether drawn from traditional wizarding Tarot or painted playing decks, single cards gain true meaning only in relationship to their neighbors. A three-card line—Root, Crossroads, and Horizon—maps what shaped the situation, where tension sits today, and where present habits lead.',
            },
            {
              heading: 'The Lightning-Struck Tower',
              detail: 'The Lightning-Struck Tower stands among the heaviest Major archetypes, warning of sudden upheaval, shattered illusions, or pride collapsing overnight. Though startling to draw, it often heralds necessary clarity that sweeps away fragile plans built on shaky ground.',
            },
            {
              heading: 'Suits as Elemental Voices',
              detail: 'Minor cards lend texture and practical timing to grand archetypes. Wands or Clubs pulse with fiery drive and conflict, Cups reflect loyalty and emotion, Swords cut through confusion with truth, and Pentacles or Coins ground matters in steady labor.',
            },
            {
              heading: 'Preserving Free Will',
              detail: 'A card spread acts like a lantern swung down a winding forest path, never like iron chains bolted to your ankles. Once you see a cliff edge three paces ahead, stepping left onto safer moss changes the entire Horizon.',
            },
          ],
          pitfall: {
            mistake: 'Telling a classmate that drawing the Lightning-Struck Tower guarantees disaster they are powerless to prevent.',
            correction: 'Identify which shaky habit or false assumption needs honest clearing now so sudden upheaval never catches them unprepared.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present Model Trio',
              command: '/me lays out three chalked card frames reading Seven of Cups, The Tower, and Ace of Wands',
            },
            {
              label: 'Guide Narrative Threading',
              command: '/me strolls between pairs, prompting students to connect card one cleanly into card three',
            },
          ],
          activityTitle: 'Three-Card Momentum Weave',
          setup: 'Look at our model three-card spread on the velvet cloth: Seven of Cups (Daydreaming Choices) in the Root, Lightning-Struck Tower in the Crossroads, and Ace of Wands (Fresh Spark) on the Horizon. Over three minutes, weave a cohesive reading.',
          steps: [
            'Explain how scattered daydreaming in the Root built the brittle assumptions threatened by the Tower.',
            'Reframe the Lightning-Struck Tower constructively as sudden clarity rather than meaningless doom.',
            'Deliver a calm two-sentence forecast showing how the Ace of Wands invites bold, honest renewal afterward.',
          ],
          stretchChallenge: 'Swap the final card to the Four of Swords (Quiet Rest) and explain how that single change transforms your advice to an overtired fourth-year.',
        },
        closing: {
          meCommands: [
            {
              label: 'Gather Painted Deck',
              command: '/me squares the gilded Tarot deck neatly and slides it back inside a cedar-lined box',
            },
          ],
          reviewQA: [
            {
              question: 'What does the Lightning-Struck Tower traditionally warn of in Cartomancy?',
              answer: 'Sudden upheaval, calamity, or abrupt revelation that shatters shaky structures and false assumptions.',
            },
            {
              question: 'Why must a Cartomancer read cards as a flowing trajectory rather than isolated commands?',
              answer: 'Neighboring cards show cause, choice, and aftermath—preserving the querent’s agency to steer clear of pitfalls.',
            },
          ],
          homework: 'Select three distinct card archetypes from your text and write a two-sentence balanced reading linking them in Past, Present, and Trajectory order.',
          takeaway: 'Cards light the bends in the road ahead so you can steer cleanly—never to convince you the wagon has no reins.',
        },
      },
      {
        id: 'di-34-3',
        title: 'Pyromancy & Xylomancy',
        canon: 'Elemental Divination · Sage, Rosemary & Fallen Twigs',
        opening: {
          meCommands: [
            {
              label: 'Toss Sage on Embers',
              command: '/me tosses dried sage and crushed rosemary onto a small brass brazier so fragrant silver smoke rises',
            },
            {
              label: 'Display Woodland Twigs',
              command: '/me lays three forked ash twigs across a slate board beside the glowing brazier',
            },
          ],
          hook: 'Before wizards built tall glass towers or blew crystal spheres, ancient hedge-seers stepped outside with nothing more than glowing hearth embers and the forest floor beneath their boots. Pyromancy listens to how flame and fragrant smoke behave when sage meets heat, while Xylomancy reads sudden crossroads etched in fallen twigs along a quiet path. Both arts strip away parlor tricks and ask whether your Inner Eye stays sharp under open sky.',
          context: 'Mid-tier students moving toward O.W.L. fluency compare indoor elemental smoke with outdoor woodland observation, noticing how nature frames symbolic contrasts.',
          warmupPrompt: {
            question: 'What distinct materials do Pyromancy and Xylomancy rely on to reveal their omens?',
            answer: 'Pyromancy reads firelight, flame color, and herb smoke, whereas Xylomancy reads the shapes and intersections of fallen twigs.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Watch Smoke Thread',
              command: '/me holds a slate fan motionless behind the brazier so pale sage smoke stands stark against dark stone',
            },
          ],
          points: [
            {
              heading: 'Sage, Rosemary, and Flame Color',
              detail: 'In wizarding Pyromancy, tossing dried sage and rosemary into glowing embers purifies the air while feeding clear, buoyant smoke. Seers watch whether flames leap clean gold or sputter blue-edged sparks, and whether smoke spirals swiftly upward or pools stubbornly low.',
            },
            {
              heading: 'Reading Woodland Twig Crossroads',
              detail: 'Xylomancy asks you to notice sudden, striking twig arrangements fallen naturally across footpaths—never twigs kicked together by boots. Sharp X-intersections signal imminent decisions or blocked routes, while gentle Y-forks trace diverging choices ahead.',
            },
            {
              heading: 'Accounting for Drafts and Gales',
              detail: 'An open casement draft blowing smoke sideways or a herd of Nifflers kicking branches across moss produces motion, not prophecy. Both arts demand shielding your brazier from stray gusts and checking ground tracks before reading.',
            },
            {
              heading: 'Shared Ground with Centaurs',
              detail: 'Like the Centaurs who burn mallowsweet and sage beneath Forbidden Forest branches, elemental diviners honor patience over haste. Neither smoke nor timber rushes to suit an impatient watch.',
            },
          ],
          pitfall: {
            mistake: 'Screaming that flattened smoke foretells doom when someone simply propped open the trapdoor behind the brazier.',
            correction: 'Verify still air around the hearth and natural untouched branches along paths before assigning symbolic weight.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Contrast Two Smoke Paths',
              command: '/me gestures from the steady vertical smoke plume toward a second sketch of low swirling eddies',
            },
            {
              label: 'Audit Student Logic',
              command: '/me circles the central brazier, asking pairs how they distinguish draft noise from meaningful shifts',
            },
          ],
          activityTitle: 'Hearth Smoke & Forest Fork Audit',
          setup: 'Compare two paired observations in the next three minutes: first, calm sage smoke rising in a straight silver pillar before splitting cleanly in two; second, three fallen birch twigs forming a sharp fork across a quiet moss path.',
          steps: [
            'Check and name the mundane environmental condition that must be ruled out for both the smoke and the twigs.',
            'Contrast what straight upward smoke versus low, clinging coils communicates in classical Pyromancy.',
            'Synthesize the split smoke and forked birch twigs into one brief counsel about facing a divided term decision.',
          ],
          stretchChallenge: 'Explain one clear philosophical bond between a wizard reading sage smoke in silence and Centaurs burning herbs beneath the stars.',
        },
        closing: {
          meCommands: [
            {
              label: 'Bank Brazier Embers',
              command: '/me presses a bronze lid gently over the brazier embers until the last silver wisps settle',
            },
          ],
          reviewQA: [
            {
              question: 'If sage smoke rises in a crisp straight column versus hugging the tabletop in heavy coils, how does Pyromancy distinguish them?',
              answer: 'Clear rising smoke suggests unobstructed clarity and favor, while heavy pooling smoke hints at lingering resistance or confusion.',
            },
            {
              question: 'What do traditional Pyromancy and Xylomancy share with Centaur woodland practices?',
              answer: 'Patience, natural stillness, herb-burning preparation, and humble attention to unforced signs.',
            },
          ],
          homework: 'During a quiet walk along the castle grounds, sketch one untouched natural intersection of fallen twigs and note three surrounding weather details.',
          takeaway: 'Fire and timber speak plainly only when you clear away stray drafts and let the woodland floor stay untouched.',
        },
      },
      {
        id: 'di-34-4',
        title: 'Rune-Casting & Elder Futhark',
        canon: 'Divinatory Runes · Wood & Stone Lots',
        opening: {
          meCommands: [
            {
              label: 'Shake Rune Pouch',
              command: '/me shakes a stitched deerskin pouch of carved ash-wood runes and draws three onto dark linen',
            },
            {
              label: 'Align Carved Elder Futhark',
              command: '/me turns the middle carved stone upright to reveal an angular rune stained with red ochre',
            },
          ],
          hook: 'Students taking Ancient Runes spend hours down the corridor translating dusty inscriptions word for word like rigid grammar detectives. Up here in the North Tower, we hold the very same Elder Futhark carved onto warm ash-wood and river pebbles—not to spell out ancient recipes, but to ask living questions about the crossroads under our feet. One rune drawn cleanly with a steady mind can speak louder than three pages of panicked guesswork.',
          context: 'Fourth-years preparing for O.W.L. comparative methods learn how symbolic Rune-Casting differs cleanly from academic Ancient Runes translation.',
          warmupPrompt: {
            question: 'How does Divinatory Rune-Casting differ from the academic Study of Ancient Runes class?',
            answer: 'Ancient Runes translates written magical texts literally, whereas Rune-Casting interprets drawn stone orientations symbolically for personal guidance.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate Merkstave Flip',
              command: '/me rotates a carved wooden tile upside down beside an upright stone to contrast both orientations',
            },
          ],
          points: [
            {
              heading: 'Symbol Over Literal Alphabet',
              detail: 'In the Elder Futhark, each carved stave holds both a phonetic sound and an ancient mythic concept—Fehu for earned wealth and cattle, Ansuz for breath, wisdom, and messages, Raido for disciplined journeying. Diviners meditate on the whole archetype rather than spelling words.',
            },
            {
              heading: 'Upright vs. Merkstave Orientation',
              detail: 'How a carved lot lands on the linen cloth alters its voice. An upright rune channels its clear primary gift, whereas an inverted or merkstave rune signals blocked energy, careless timing, or an overlooked warning within that same theme.',
            },
            {
              heading: 'Framing Open-Ended Questions',
              detail: 'Casting lots punishes lazy yes-or-no demands such as "Will I pass Potions tomorrow?" Frame open, honest inquiries—"What attitude will serve me best through Friday’s brewing practical?"—so the drawn stones yield actionable wisdom.',
            },
            {
              heading: 'Respecting the First Draw',
              detail: 'The moment a cast feels mildly uncomfortable, nervous beginners shove the stones back in the bag and draw again for softer news. Re-drawing until you like the answer breaks trust with your own intuition and reduces sacred lots to parlor dice.',
            },
          ],
          pitfall: {
            mistake: 'Drawing five times in a row until an inverted warning rune finally lands upright.',
            correction: 'Commit to your single honest draw, interpret the merkstave warning calmly, and ask what habit needs steady adjustment.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Draw Ansuz & Raido',
              command: '/me places carved ash tiles for Ansuz upright and Raido reversed side by side on the casting cloth',
            },
            {
              label: 'Check Question Phrasing',
              command: '/me leans near each pair’s linen mat, coaching students to replace yes-no queries with open questions',
            },
          ],
          activityTitle: 'The Exam-Week Rune Counsel',
          setup: 'Examine our two drawn lots on the dark linen: Ansuz (Wisdom, Counsel, Timely Message) upright alongside Raido (Journey, Rhythm, Pace) inverted. Over three minutes, craft counsel for a stressed O.W.L.-track student.',
          steps: [
            'Rewrite a clumsy yes-or-no question ("Will I fail O.W.L.s?") into a clear, open-ended inquiry suited for the rune pouch.',
            'Interpret upright Ansuz as listening closely to mentors, instructions, or clear advice already offered.',
            'Pair that with inverted Raido to warn against rushing ahead chaotically instead of pacing preparation step by step.',
          ],
          stretchChallenge: 'Select a third rune—such as Algiz (Protection) upright—and explain how adding it shifts the closing encouragement of your reading.',
        },
        closing: {
          meCommands: [
            {
              label: 'Tie Deerskin Pouch',
              command: '/me sweeps the ash-wood runes back into the soft deerskin pouch and pulls the leather drawstring tight',
            },
          ],
          reviewQA: [
            {
              question: 'What does an inverted (merkstave) rune typically signal compared to an upright stone?',
              answer: 'A temporary block, neglected lesson, or misplaced pace within that rune’s domain rather than pure catastrophe.',
            },
            {
              question: 'Why does re-drawing runes until you get a cheerful answer ruin a casting?',
              answer: 'Chasing flattering results substitutes wishful thinking for honest symbolic discernment.',
            },
          ],
          homework: 'Sketch three Elder Futhark runes (Fehu, Ansuz, and Raido) in your notebook and write both their upright gift and inverted caution.',
          takeaway: 'Ask an honest question, accept the first stones drawn, and heed warnings before they harden into setbacks.',
        },
      },
      {
        id: 'di-34-5',
        title: 'Mirror Scrying (Catoptromancy)',
        canon: 'Reflective Divination · Darkened Mirrors',
        opening: {
          meCommands: [
            {
              label: 'Tilt Obsidian Mirror',
              command: '/me tilts a polished black obsidian hand-mirror slightly off-axis beside one steady beeswax candle',
            },
            {
              label: 'Cover Gilded Frame',
              command: '/me drapes dark silk over an ornate enchanted vanity mirror in the corner before beginning',
            },
          ],
          hook: 'When beginners hear the word Catoptromancy, they picture staring straight into a bright bathroom mirror until their own eyebrows blur. That is the quickest route to sore eyes and zero foresight—your own face is the loudest distraction in the room! Skilled mirror scryers angle dark glass slightly away from themselves beside a single quiet flame, inviting impressions to rise out of shadowed stillness.',
          context: 'Mid-school students learning Catoptromancy master vital magical-object safety alongside refined visual focus.',
          warmupPrompt: {
            question: 'What is the formal magical name for scrying into dark mirrors or polished reflective stone?',
            answer: 'Catoptromancy.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Set Off-Axis Angle',
              command: '/me adjusts the obsidian disk fifteen degrees left so only dark velvet drapes appear in its reflection',
            },
          ],
          points: [
            {
              heading: 'Angling Away From Your Face',
              detail: 'The golden rule of Catoptromancy is never to stare directly at your own reflection. Tilt your obsidian disk or darkened silver glass slightly off-axis toward a plain dark drape so familiar facial expressions never hijack your Inner Eye.',
            },
            {
              heading: 'Dark Glass and Single Flame',
              detail: 'Polished obsidian, blackened silver, or water-backed slate mirrors work far better than bright household glass because darkness softens harsh glare. Place one steady candle slightly behind and to your side so no blinding pinpoint strikes your pupil.',
            },
            {
              heading: 'Inviting Shadow Impressions',
              detail: 'As your breath slows, peripheral dimness causes the dark surface to mist gently like a slate-gray crystal ball. Wait patiently for subtle tonal shifts or brief outlines rather than squinting aggressively at every flicker of wax light.',
            },
            {
              heading: 'Dangers of Enchanted Mirrors',
              detail: 'Never attempt Catoptromancy with charmed, cursed, or sentient mirrors—most famously relics like the Mirror of Erised or old Dark-charmed vanity glasses. Enchanted glass traps the viewer inside dazzling illusions of desire or malice instead of offering honest foresight.',
            },
          ],
          pitfall: {
            mistake: 'Using a charmed common-room talking mirror or staring squarely at your own nose under bright sconces.',
            correction: 'Choose an unenchanted dark surface, angle it toward plain shadow, and keep a single soft candle behind your shoulder.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Check Candle Placement',
              command: '/me moves a brass candlestick smoothly behind a student’s left shoulder to banish glass glare',
            },
            {
              label: 'Verify Unenchanted Slate',
              command: '/me taps each table’s plain obsidian disk lightly with a wand to confirm zero lingering charms',
            },
          ],
          activityTitle: 'Off-Axis Angle & Safety Check',
          setup: 'Inspect your desk setup with an unenchanted obsidian disk and one unlit taper before beginning any scrying. Over three minutes, align the geometry cleanly and audit every hazard.',
          steps: [
            'Tilt the obsidian disk slightly off-axis until your own face vanishes and only plain shadow fills the dark glass.',
            'Position the imaginary candle behind your shoulder line so no direct glare strikes the mirror face or your eyes.',
            'State aloud why enchanted mirrors like the Mirror of Erised must always be barred from Catoptromancy practice.',
          ],
          stretchChallenge: 'Compare Catoptromancy with crystal-gazing in one concise sentence, naming one shared mental habit and one difference in physical posture.',
        },
        closing: {
          meCommands: [
            {
              label: 'Slip Mirror Into Sleeve',
              command: '/me slides the polished obsidian disk carefully inside a quilted black velvet protective sleeve',
            },
          ],
          reviewQA: [
            {
              question: 'Why must a scrying mirror always be angled slightly away from your own reflection?',
              answer: 'Seeing your own features traps analytical recognition and blocks the detached focus needed for symbolic impressions.',
            },
            {
              question: 'Why are enchanted or cursed mirrors strictly forbidden during Catoptromancy?',
              answer: 'Pre-existing spells project deceptive illusions, emotional traps, or malice rather than clear divinatory impressions.',
            },
          ],
          homework: 'Write a half-page Catoptromancy safety checklist covering mirror material, lighting geometry, angle, and why enchanted glass must never be used.',
          takeaway: 'True mirror scrying begins the instant you step out of your own reflection and verify the glass holds no charms.',
        },
      },
      {
        id: 'di-34-6',
        title: 'Pendulum Divination',
        canon: 'Applied Divination · Locating Lost Objects',
        opening: {
          meCommands: [
            {
              label: 'Suspend Brass Pendulum',
              command: '/me suspends a pointed brass pendulum steadily above a parchment map of Hogwarts grounds',
            },
            {
              label: 'Trace Clockwise Arc',
              command: '/me keeps elbow planted firmly on the oak lectern while the brass bob settles into a crisp circle',
            },
          ],
          hook: 'Lost a silver cauldron lid beneath castle flagstones or misplaced your favorite eagle-feather quill somewhere between the library and the Owlery? Before you tear apart your entire dorm trunk, meet the quietest practical tool in Divination: the weighted pendulum. Yet beware its sneakiest trap—your own eager wrist muscles can steer that brass bob toward whichever answer you secretly want before you notice moving a millimeter.',
          context: 'O.W.L.-track students learn practical applied dowsing here, pairing clear calibration with rigorous awareness of human subconscious bias.',
          warmupPrompt: {
            question: 'What is the greatest psychological hazard when using a pendulum to answer a deeply personal question?',
            answer: 'Ideomotor bias—tiny subconscious muscle nudges in your fingers and wrist steering the bob toward your desired answer.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate Calibration Grid',
              command: '/me holds the brass chain over a chalked compass rose marked Yes, No, and Recalibrate',
            },
          ],
          points: [
            {
              heading: 'Calibrating Your Baseline Swings',
              detail: 'Never trust a cold pendulum straight out of your pocket. Anchor your forearm comfortably on the table, ask a plain factual test question such as "Is it raining?" or "Am I sitting in the North Tower?" and observe your clear "yes" (traditionally clockwise) and "no" (counter-clockwise) swings.',
            },
            {
              heading: 'Dowsing Maps for Lost Items',
              detail: 'Pendulums shine brightest on concrete, emotionally neutral tasks like locating misplaced keys, missing books, or underground water veins. Sweep a steady pointer finger slowly across a parchment floor plan while holding the bob steady until its circle widens noticeably over one sector.',
            },
            {
              heading: 'The Ideomotor Trap',
              detail: 'Even honest witches and wizards possess tiny nerve impulses that translate quiet hopes directly into microscopic wrist twitches. Ask "Will my crush invite me to Hogsmeade?" and your hopeful muscles often coax a proud clockwise spin out of thin air.',
            },
            {
              heading: 'Neutrality and Blind Checks',
              detail: 'Professional dowsers guard against wishful nudging by resting the elbow solidly, keeping eyes softly unfocused on the chain’s middle, or placing hidden target tokens beneath identical opaque cups so the conscious mind cannot cheat.',
            },
          ],
          pitfall: {
            mistake: 'Dangling a pendulum in mid-air with an unsupported arm to ask emotionally loaded gossip questions.',
            correction: 'Brace your elbow firmly, calibrate neutral baseline swings first, and prefer blind or map-based practical searches over personal wish-testing.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Set Four Cup Test',
              command: '/me arranges four identical brass cups upside down across the velvet cloth to hide a silver thimble',
            },
            {
              label: 'Watch Wrist Steadiness',
              command: '/me observes pairs calmly, noticing whose elbows lift off the desk during focused calibration',
            },
          ],
          activityTitle: 'Ideomotor Check & Baseline Calibration',
          setup: 'Loop a weighted necklace or borrowed brass pendulum cleanly between thumb and forefinger, elbow resting solidly on your bench. Over three minutes, test how fast quiet thought nudges an unanchored chain.',
          steps: [
            'Establish steady stillness first, then consciously think "swing front to back" without visibly moving your hand—notice how subtly it responds.',
            'Reset to zero motion, plant your elbow firmly, and run two neutral calibration questions whose true answers you already know cleanly.',
            'Discuss with your partner one practical way—like blind hidden cups—to keep personal bias out of locating a missing object.',
          ],
          stretchChallenge: 'Sweep a steady finger across a rough sketch of your common room and trace how a blindfolded partner could verify your map reading.',
        },
        closing: {
          meCommands: [
            {
              label: 'Coil Brass Chain',
              command: '/me winds the slender brass chain neatly around its pointed bob and lays it across the Hogwarts map',
            },
          ],
          reviewQA: [
            {
              question: 'Why must you calibrate clockwise and counter-clockwise swings with known factual questions first?',
              answer: 'Calibration establishes your clear baseline signal before tackling unfamiliar questions or lost-item maps.',
            },
            {
              question: 'Why are emotionally neutral tasks like locating lost keys better suited to pendulums than personal romance questions?',
              answer: 'Strong personal wishes trigger subconscious ideomotor wrist nudges that easily falsify the swing.',
            },
          ],
          homework: 'Run three neutral calibration tests on a braced elbow at your desk and record whether blind hidden tokens changed your accuracy.',
          takeaway: 'A pendulum measures subtle intuition only when your wrist stays disciplined enough not to whisper its own favorite answer.',
        },
      },
      {
        id: 'di-34-7',
        title: 'Reading Dice & Bones (Astragalomancy)',
        canon: 'Ancient Lots · Casting Patterns',
        opening: {
          meCommands: [
            {
              label: 'Roll Three Ivory Dice',
              command: '/me rolls three carved ivory dice smoothly across a felt-lined brass casting tray',
            },
            {
              label: 'Point to Clustered Pips',
              command: '/me taps two dice resting tightly together while a third ivory cube sits alone near the brass rim',
            },
          ],
          hook: 'Long before parchment decks existed, travelers and Roman soothsayers carried knucklebones or carved ivory dice in leather pouches, tossing fate across bronze trays at crossroads. They called this craft Astragalomancy—reading not merely the face-up numbers, but how tightly or chaotically those lots land together. Yet watch closely today: let even one ivory die hop completely off the tray onto the floor, and traditional rules demand you leave the question unanswered.',
          context: 'O.W.L.-track learners deepen symbolic synthesis by combining numerical value with spatial geometry in Astragalomancy.',
          warmupPrompt: {
            question: 'In traditional Astragalomancy, what does it signify when a cast die bounces completely out of the casting tray?',
            answer: 'The question is either premature, poorly framed, or presently outside the querent’s right to know—do not count the runaway die.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Tray Zones',
              command: '/me sketches a divided brass circle on the board showing tight center clusters versus rim scatters',
            },
          ],
          points: [
            {
              heading: 'Pips, Totals, and Pace',
              detail: 'In three-dice Astragalomancy, totals range from three to eighteen and establish immediate tempo. High totals from thirteen upward favor swift action and bold momentum, middle totals urge steady balance, and low totals under seven counsel patient waiting and quiet preparation.',
            },
            {
              heading: 'Tight Clusters vs. Wide Scatter',
              detail: 'Numbers tell only half the story; spatial clustering reveals cohesion. Dice landing tightly together in the tray’s center point to unified allies and clear focus, whereas widely separated dice hugging opposite rims suggest divided loyalties or scattered effort.',
            },
            {
              heading: 'Reading Pairs and Triples',
              detail: 'Repeating faces—such as double threes or triple sixes—draw sharp emphasis onto that number’s traditional theme. Double ones warn of stubborn solitary pride, while double fives highlight imminent travel or spirited change.',
            },
            {
              heading: 'Boundary Discipline of the Tray',
              detail: 'Every sacred lot requires clean boundaries so random floor bumps never masquerade as omens. Counting a die that tumbled onto the rug or nudging a tilted cube flat breaks casting discipline and invalidates the throw.',
            },
          ],
          pitfall: {
            mistake: 'Chasing a stray die under the pouffe, flipping it right-side-up, and adding its pips into your reading.',
            correction: 'Treat any off-tray bounce as a clear refusal to answer now; wait calmly and frame a clearer question another day.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Set Sample Cast Pattern',
              command: '/me places three ivory dice on the felt tray showing two clustered fours beside an isolated two',
            },
            {
              label: 'Check Spatial Reading',
              command: '/me steps between tables, asking students how tight clustering alters a moderate pip total',
            },
          ],
          activityTitle: 'Spatial & Numerical Cast Synthesis',
          setup: 'Inspect our sample three-dice cast inside the brass tray: total ten (two fours touching cleanly near center, one solitary two sitting near the outer rim). Over three minutes, build a complete reading.',
          steps: [
            'Assess the moderate total of ten: does it demand frantic haste, paralyzed delay, or measured steady progress?',
            'Interpret the spatial clustering—two matching fours united at center while a solitary two stands apart near the edge.',
            'Explain in one crisp rule what you would have done if that solitary two had hopped completely off the brass lip.',
          ],
          stretchChallenge: 'Re-imagine the same total of ten formed by 5-4-1 scattered cleanly into three opposite corners, and explain how the advice changes.',
        },
        closing: {
          meCommands: [
            {
              label: 'Store Ivory Lots',
              command: '/me scoops the three ivory dice cleanly from the felt tray into a velvet drawstring pouch',
            },
          ],
          reviewQA: [
            {
              question: 'What is the formal name for reading cast dice or knucklebones?',
              answer: 'Astragalomancy.',
            },
            {
              question: 'Beyond pip totals, what two spatial patterns do Astragalomancers inspect inside the tray?',
              answer: 'How tightly or loosely the dice cluster together, and whether any matching faces repeat.',
            },
          ],
          homework: 'Draw a quick cast chart showing three contrasting three-dice landings—high-clustered, low-scattered, and boundary-breached—with brief notes for each.',
          takeaway: 'Astragalomancy pairs numbers with geometry, yet its highest rule is respecting when the tray tells you not to force an answer.',
        },
      },
      {
        id: 'di-34-8',
        title: 'Salt & Ash Omens',
        canon: 'Hearth Divination · Reading Cooled Embers',
        opening: {
          meCommands: [
            {
              label: 'Dust Ash Across Slate',
              command: '/me dusts cool gray hearth ash gently across black slate to reveal stark pale ridges',
            },
            {
              label: 'Pinch Salt Over Shoulder',
              command: '/me taps a tiny pinch of coarse sea salt off a wooden spoon toward the left shoulder in quiet tradition',
            },
          ],
          hook: 'Every witch and wizard has heard a grandmother gasp when a salt cellar tips across the breakfast cloth, hastily tossing a pinch over her left shoulder before trouble catches up. Yet far fewer students know the quiet sister art waiting cold inside the morning grate: Tephromancy, reading delicate letters and silhouettes left undisturbed in cooled hearth ash overnight. One careless swipe with an iron poker wipes away an entire night’s quiet message.',
          context: 'O.W.L.-level students explore domestic wizarding folklore here, connecting everyday castle and family hearth customs with disciplined ash-reading.',
          warmupPrompt: {
            question: 'Why must fireplace ash be left completely undisturbed overnight before practicing Tephromancy?',
            answer: 'Even a brief morning poke or sweeping draft smears the delicate ridges and letter-like lines formed as embers cooled.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Outline Pale Ridge',
              command: '/me holds a magnifying lens steady above a thin pale arc resembling an upward crescent in cooled ash',
            },
          ],
          points: [
            {
              heading: 'Tephromancy in Morning Hearths',
              detail: 'Tephromancy reads pale ridges, hollows, and accidental runes left behind after a wood fire cools naturally overnight. Traditional hearth-readers wait until dawn light falls cleanly across the cold grate, never blowing on the dust or disturbing embers with tongs.',
            },
            {
              heading: 'Reading Contrasts on Dark Hearthstone',
              detail: 'Soft pale wood-ash against black soot creates sharp natural contrast similar to chalk on slate. Unbroken rings, upward arcs, and clean letter strokes indicate smooth household accord, while fractured cracks running straight toward the fender counsel caution.',
            },
            {
              heading: 'Salt Lore and Discord',
              detail: 'Because salt preserved food and sealed ancient hospitality pacts, spilling it unguarded across a table symbolized broken trust or looming quarrels. Wizarding custom counters that slip instantly with a light pinch tossed over the left shoulder.',
            },
            {
              heading: 'Separating Floo Soot from Omens',
              detail: 'Modern Hogwarts hearths roar with Floo powder traffic, green sparks, and rushing boots nearly every evening. Never practice Tephromancy in a grate used for Floo travel that night—residue from bustling departures creates chaotic swirls rather than calm ember shapes.',
            },
          ],
          pitfall: {
            mistake: 'Raking morning hearth ash with a fireplace shovel before peering for shapes, or reading chaotic Floo-powder grates.',
            correction: 'Use a clean, quiet wood fire undisturbed by Floo arrivals and inspect cooled ash gently before touching a single poker.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Reveal Slate Ash Motif',
              command: '/me lifts a cloth off a dark slate tray dusted with pale ash showing a crisp crescent beside three dots',
            },
            {
              label: 'Invite Hearth Lore Stories',
              command: '/me listens warmly around the cushions as students connect family hearth sayings to symbolic discipline',
            },
          ],
          activityTitle: 'Hearth Lore & Cold Grate Audit',
          setup: 'Inspect our slate tray of pale cooled ash showing a clean upward crescent beside three fine ash dots. Over three minutes, blend household folklore with disciplined Tephromancy.',
          steps: [
            'Share one traditional household omen—such as spilled salt, crossed knives, or hearth sparks—that your character recognizes from home.',
            'Explain two physical precautions required before trusting an actual fireplace reading (no morning poking, no overnight Floo bursts).',
            'Offer a concise two-sentence reading of the ash crescent and three dots for a household preparing for a busy term.',
          ],
          stretchChallenge: 'Explain politely why tossing salt over the left shoulder comforts worried dinner guests even when a Seer treats it as symbolic etiquette rather than iron magic.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cover Slate Ash Tray',
              command: '/me slides a fitted wooden lid over the ash tray so no stray draft disturbs the pale ridges',
            },
          ],
          reviewQA: [
            {
              question: 'What is the formal name for reading patterns in cooled hearth ash?',
              answer: 'Tephromancy.',
            },
            {
              question: 'Why are active Floo-connected fireplaces poor choices for dawn ash-reading?',
              answer: 'Floo travel scatters soot and chaotic green-flame residue across the grate, burying subtle cooling shapes.',
            },
          ],
          homework: 'Write a short hearth log recording two traditional household omens from wizarding folklore alongside one calm, practical interpretation for each.',
          takeaway: 'Household foresight lives in quiet dawn stillness—never let rushed pokers or careless Floo dust smear what cooled softly overnight.',
        },
      },
      {
        id: 'di-34-9',
        title: 'Aura-Reading Basics',
        canon: 'Perceptive Sight · Emotional Halos',
        opening: {
          meCommands: [
            {
              label: 'Stand Against Stone Wall',
              command: '/me steps calmly against a plain cream stone wall, inviting students to soften gaze past the shoulders',
            },
            {
              label: 'Sketch Halo Color Chart',
              command: '/me unrolls a watercolor chart grading pale gold, cool azure, muted gray, and jagged crimson halos',
            },
          ],
          hook: 'Every witch and wizard carries shifting emotional weather right around their robes—a subtle radiance of vitality, calm, fatigue, or sudden temper that perceptive eyes learn to notice. Yet beginners make one classic mistake the very afternoon they glimpse their first color edge: they stamp a tired, stressed friend with a permanent label. Remember, an aura behaves like Highland cloud cover, not carved marble; it can shift from storm-red to warm amber within the hour.',
          context: 'Fourth-years preparing for O.W.L. perception tasks learn how Aura-Reading blends soft physical focus with humane emotional discernment.',
          warmupPrompt: {
            question: 'What should you always remember before judging someone’s long-term character from a single aura reading?',
            answer: 'Auras shift hourly with fatigue, stress, and mood—they show passing emotional weather, never permanent moral destiny.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate Peripheral Softening',
              command: '/me gestures two inches past a partner mannequin’s shoulder against neutral stone to show gaze placement',
            },
          ],
          points: [
            {
              heading: 'Neutral Background and Soft Gaze',
              detail: 'Bright patterned tapestries overwhelm subtle optical impressions instantly. Position your partner against plain pale stone or neutral linen, dim harsh overhead glare, and gaze softly two inches beyond their shoulder line rather than locking onto their face.',
            },
            {
              heading: 'Traditional Emotional Hues',
              detail: 'While every Seer perceives subtle gradations, broad color families carry steady meaning. Warm gold and clear amber reflect calm vitality, cool azure mirrors thoughtful focus, muted gray suggests sheer exhaustion, and jagged crimson warns of high stress or anger.',
            },
            {
              heading: 'Passing Weather Over Fixed Fate',
              detail: 'A student walking straight out of a grueling Potions detention will naturally throw restless amber-red sparks around their collars, only to glow steady pale blue after dinner and laughter. Treating temporary tension as permanent darkness misreads the whole craft.',
            },
            {
              heading: 'Optical Fatigue vs. Genuine Sight',
              detail: 'Staring too long at any bright robe against white plaster produces natural retinal afterimages—complementary green halos around scarlet Gryffindor trim, for instance. Always test impressions against neutral gray or dark stone so tired eyes do not trick you.',
            },
          ],
          pitfall: {
            mistake: 'Telling a stressed classmate their aura looks "permanently dark and dangerous" after catching optical afterimages from bright robes.',
            correction: 'Verify against neutral stone, blink naturally to clear retinal afterimages, and frame impressions kindly as present fatigue or strain.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pair Against Plain Plaster',
              command: '/me guides pairs to stand quietly three paces from plain plaster walls out of direct lamp glare',
            },
            {
              label: 'Check Eye Strain',
              command: '/me circulates quietly, reminding students to blink softly after fifteen seconds so afterimages clear',
            },
          ],
          activityTitle: 'Fifteen-Second Shoulder-Edge Check',
          setup: 'Stand calmly three paces apart with one partner backed by plain pale stone. Over three minutes, test soft peripheral focus for fifteen seconds, then compare honest observations.',
          steps: [
            'Look gently just past your partner’s shoulder rather than into their eyes, keeping your breath slow and jaw loose.',
            'Blink cleanly after fifteen seconds and test whether any faint hue vanished instantly (retinal glare) or persisted softly.',
            'Offer one constructive, compassionate check-in—treating any perceived tension strictly as current energy rather than fixed character.',
          ],
          stretchChallenge: 'Name one way you could verify whether a faint green fringe around a friend’s scarlet tie was genuine aura or simple optical contrast.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Watercolor Halo Chart',
              command: '/me rolls the watercolor halo guide cleanly and secures it with a bronze scroll clasp',
            },
          ],
          reviewQA: [
            {
              question: 'Why must you test aura impressions against plain stone rather than bright robes or tapestries?',
              answer: 'Bright colors trigger ordinary retinal afterimages that impersonate faint halos.',
            },
            {
              question: 'What does a muted gray or jagged crimson impression usually reflect?',
              answer: 'Passing exhaustion, acute stress, or sudden anger—temporary states that shift once a person rests or calms.',
            },
          ],
          homework: 'Create a four-color aura reference key in your notebook, listing both traditional emotional meanings and one practical optical check to avoid eye strain.',
          takeaway: 'Read auras gently as passing weather reports—never stamp a tired friend with yesterday’s storm.',
        },
      },
      {
        id: 'di-34-10',
        title: 'Interpreting Ambiguous Symbols',
        canon: 'Critical Divination · Avoiding Wishful Thinking',
        opening: {
          meCommands: [
            {
              label: 'Display Symmetrical Inkblot',
              command: '/me holds up an asymmetrical ink-pressed parchment card so three benches see three wildly different shapes',
            },
            {
              label: 'Chalk Dual Lens Questions',
              command: '/me chalks two crisp checks across the board: Simplest Meaning vs. Opposite Possibility',
            },
          ],
          hook: 'Look closely at this simple blot of black quill-ink pressed down the crease—within five seconds, one table swears they see a soaring phoenix, the next sees a bat, and the back row insists it is two owls arguing over a biscuit. That is the quiet humbling truth awaiting every O.W.L. candidate: an ambiguous shape acts like a polished mirror for whatever hope or worry you brought into class. An honest Seer learns when to challenge their own favorite story—and when to admit the mist simply stayed cloudy.',
          context: 'Capping the third- and fourth-year sequence, critical symbol discernment prepares students for demanding O.W.L. scrutiny where theatrical bluffing fails immediately.',
          warmupPrompt: {
            question: 'Why does admitting "this reading remains unclear" prove greater integrity than inventing a flashy prediction?',
            answer: 'Honesty protects the querent from false gossip or needless panic and keeps your Inner Eye free of cheap theatrical ego.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Highlight Bias Mirror',
              command: '/me taps the central inkblot gently to show how identical curves flip meaning when rotated ninety degrees',
            },
          ],
          points: [
            {
              heading: 'The Mirror of Wishful Thinking',
              detail: 'When a leaf cluster, smoke curl, or crystal shadow stays blurred, the human brain hates emptiness and rushes to fill gaps with personal obsessions. A lovestruck student sees wedding rings in mud; an anxious rival sees daggers in harmless crescents.',
            },
            {
              heading: 'The Two-Question Integrity Check',
              detail: 'Whenever an emblem feels uncertain, stop and run two sober tests before speaking aloud. First ask: "What is the simplest, least dramatic interpretation?" Second ask: "What would the exact opposite reading look like?" That cross-check instantly exposes bias.',
            },
            {
              heading: 'Separating Gossip From Counsel',
              detail: 'Projecting Hogwarts hallway rumors onto someone’s teacup turns sacred symbolic craft into parlor cruelty. Never bend an ambiguous mark to fit speculation about who is sneaking out after curfew or losing a Quidditch spot.',
            },
            {
              heading: 'Courage to Leave Mist Cloudy',
              detail: 'Experienced Ministry Seers respect blank readings just as highly as clear ones. Saying calmly, "The image never resolved clearly today—let us check again tomorrow," preserves dignity and stops nonsense before it spreads.',
            },
          ],
          pitfall: {
            mistake: 'Inventing elaborate romantic betrayals or dark conspiracies out of smudged dregs just to sound impressive at the table.',
            correction: 'Run the Simplest-vs.-Opposite check quietly and stay brave enough to declare an unclear reading inconclusive.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present Cracked Hourglass',
              command: '/me sketches a tall hourglass with one hairline fracture down its lower bulb across the chalk easel',
            },
            {
              label: 'Test Opposite Perspectives',
              command: '/me steps between two debating benches, nodding calmly as one table argues caution and the other argues relief',
            },
          ],
          activityTitle: 'The Cracked Hourglass Debate',
          setup: 'Examine our intentionally ambiguous emblem: a cracked hourglass with sand spilling slowly onto stone. Over three minutes, prevent personal bias from hijacking the symbol by arguing both sides cleanly.',
          steps: [
            'Have one partner argue the hopeful, freeing interpretation (breaking free from an oppressive countdown or stale routine).',
            'Have the other partner argue the cautious warning (wasted preparation time slipping silently past unnoticed).',
            'Agree together on two honest questions you would ask the querent—or state why more clarity is required before advising action.',
          ],
          stretchChallenge: 'Draft one calm sentence admitting an inconclusive reading without making the querent feel foolish for asking.',
        },
        closing: {
          meCommands: [
            {
              label: 'Fold Inkblot Card Shut',
              command: '/me folds the dark inkblot parchment cleanly shut and lays the chalk stick along the ledge',
            },
          ],
          reviewQA: [
            {
              question: 'What two critical questions keep wishful thinking out of an ambiguous reading?',
              answer: '"What is the simplest, least dramatic meaning?" and "What would the exact opposite reading suggest?"',
            },
            {
              question: 'Why is admitting when a reading stays cloudy the true mark of an honest Seer?',
              answer: 'Refusing to fabricate drama honors truth and protects listeners from misleading theater.',
            },
          ],
          homework: 'Write a short reflection recalling one moment you jumped to an overly dramatic conclusion—in life or study—and apply the Simplest-vs.-Opposite check to it.',
          takeaway: 'Ambiguous shadows test integrity far more than clarity does—speak only what the symbol truly shows, and leave ego out of the mist.',
        },
      },
    ],
    y57: [
      {
        id: 'di-57-1',
        title: 'True Prophecy & the Hall of Prophecy',
        canon: 'Department of Mysteries · Glass Orbs',
        opening: {
          meCommands: [
            {
              label: 'Cradle Frosted Glass Orb',
              command: '/me cradles a softly glowing frosted glass sphere carefully between both palms above dark velvet',
            },
            {
              label: 'Dim Tower to Starlight',
              command: '/me extinguishes every brass lamp until only the pale silver pulse of the sphere lights the front bench',
            },
          ],
          hook: 'Step far past parlor tea-leaves now into the rarest phenomenon in wizarding Britain: genuine trance prophecy, the kind whispered once in a lifetime and locked silently inside the towering shelves of Level Nine beneath the Ministry. Real Seers rarely feel heroic when true prophecy strikes—most collapse trembling with zero memory of the rasping words that just tore through their own throat. Yet stranger still, dozens of those glowing glass orbs sit quietly on their dusty racks completely unfulfilled, proving that even the deepest Sight bows before human choice.',
          context: 'Opening the N.E.W.T. track, fifth- through seventh-years examine Ministry prophecy mechanics and distinguish rare genuine trance events from classroom exercises.',
          warmupPrompt: {
            question: 'Who alone can safely lift a recorded prophecy orb down from its shelf inside the Hall of Prophecy?',
            answer: 'Only the person or people of whom that prophecy was directly spoken; anyone else who touches it suffers madness.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Place Label Tag Beside Orb',
              command: '/me sets a narrow yellow parchment label beside the glowing orb bearing cryptic initials and a date',
            },
          ],
          points: [
            {
              heading: 'Anatomy of True Trance Prophecy',
              detail: 'Unlike deliberate tea-leaf or tarot interpretation, genuine prophecy erupts involuntarily when true Sight overtakes a gifted Seer. Their eyes glaze, their voice drops into a harsh, unfamiliar cadence, and upon waking they retain zero recollection of what passed their lips.',
            },
            {
              heading: 'Level Nine’s Silent Shelves',
              detail: 'Inside the Department of Mysteries, Unspeakables capture authentic prophecies in pearlescent glass orbs arranged along endless cathedral-high racks. Each shelf carries a modest parchment label listing initials, witnesses, and the Seer’s name—never the full spoken text.',
            },
            {
              heading: 'Protective Madness Wards',
              detail: 'Ancient Ministry enchantments safeguard those glowing spheres from thieves, tyrants, and curious meddlers alike. Anyone whose destiny is not bound directly inside a given prophecy risks shattering their own sanity the instant their fingertips close around its glass.',
            },
            {
              heading: 'Unfulfilled Orbs and Choice',
              detail: 'Perhaps the greatest secret locked in Level Nine is how many prophecy orbs sit dark and unfulfilled across centuries. True foresight maps profound crossroads of probability, yet courageous human choices—or cowardly mistakes—still decide whether those words ever come to pass.',
            },
          ],
          pitfall: {
            mistake: 'Assuming every recorded prophecy in the Hall of Prophecy is an ironclad decree guaranteed to unfold regardless of action.',
            correction: 'Recognize that prophecies gain real power chiefly when listeners react to them—and many sit unfulfilled because paths changed.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Point to Empty Shelf Diagram',
              command: '/me chalks three towering rows of small orb circles on the slate, crossing two out as unfulfilled',
            },
            {
              label: 'Guide Ethical Analysis',
              command: '/me walks slowly among N.E.W.T. desks, pressing students to weigh ambition against Ministry madness wards',
            },
          ],
          activityTitle: 'Obsession vs. Unfulfilled Fate Seminar',
          setup: 'Consider this paradox in small seminar pairs over three minutes: if dozens of prophecy orbs inside the Hall of Prophecy never actually come true, why do Dark wizards still risk death and madness trying to steal them?',
          steps: [
            'Identify the psychological trap—how tyrants crave control over tomorrow and refuse to believe a threat could simply stay unfulfilled.',
            'Explain how partial hearsay or obsession ironically pushes a listener to trigger the very conflict they feared.',
            'Formulate one N.E.W.T.-caliber thesis sentence explaining how free will interacts with Ministry prophecy records.',
          ],
          stretchChallenge: 'Explain why an Unspeakable would refuse to read an orb aloud to a frightened stranger even if the stranger begged for reassurance.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock Frosted Sphere Away',
              command: '/me settles the pale glass sphere into a padded mahogany case and turns the brass key',
            },
          ],
          reviewQA: [
            {
              question: 'Why does a genuine Seer rarely remember speaking a true trance prophecy afterward?',
              answer: 'True prophecy overtakes conscious awareness completely, leaving no waking memory once the trance lifts.',
            },
            {
              question: 'What proves that prophecies inside the Hall of Prophecy are not automatically guaranteed to happen?',
              answer: 'Countless orbs remain unfulfilled on their shelves because human decisions shifted away from the predicted path.',
            },
          ],
          homework: 'Write six inches of parchment analyzing why free will remains decisive even when an authentic prophecy exists in the Department of Mysteries.',
          takeaway: 'The Hall of Prophecy guards echoes of what might be—never iron chains stronger than human choice.',
        },
      },
      {
        id: 'di-57-2',
        title: 'Centaur Astrology: Mars & Jupiter',
        canon: 'N.E.W.T. Divination · Forbidden Forest Centaur Lore',
        opening: {
          meCommands: [
            {
              label: 'Burn Mallowsweet and Sage',
              command: '/me scatters dried mallowsweet and sage across hot hearth coals so sharp woodland smoke curls upward',
            },
            {
              label: 'Point Toward Ruddy Mars',
              command: '/me opens the tall north window toward the forest canopy and points toward Mars glowing ruddy above',
            },
          ],
          hook: 'Centaur stargazers out in the Forbidden Forest have stunned polite parlor Seers for centuries by calling tea-leaf reading and palmistry "self-flattering nonsense." To a Centaur watching beneath the vast Forbidden Forest canopy, peering into porcelain dregs for tomorrow’s test grade looks laughable beside the slow, majestic sweep of Mars and Jupiter across decades. Yet even Centaurs humble themselves before the night sky—admitting openly that mortal minds can misread the grandest heavens.',
          context: 'N.E.W.T. students contrast human parlor methods with Centaur celestial philosophy, learning humility before vast multi-decade cycles.',
          warmupPrompt: {
            question: 'Which two bright planets do Centaur stargazers emphasize when reading eras of war and shifting fate?',
            answer: 'Mars, the bringer of battle and upheaval, and Jupiter, tied to grand shifts in fortune and destiny.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Planetary Ephemeris',
              command: '/me sweeps chalk across a wide dark arc showing Mars crossing slowly beneath Jupiter’s distant path',
            },
          ],
          points: [
            {
              heading: 'Decades Over Afternoon Tea',
              detail: 'Centaurs disdain hurried human obsession with personal next-week fortune because celestial truths unfold across generations. Watching Mars brighten for ten years before conflict erupts teaches patience—never instant answers to daily gossip.',
            },
            {
              heading: 'Mars and Jupiter in Tension',
              detail: 'In Centaur sky-lore, Mars burns red as the herald of battle, bloodshed, and sudden reckoning, while Jupiter rules great cycles of expansion, justice, and turning eras. When their orbits press close across dark constellations, Centaurs brace for turbulent decades.',
            },
            {
              heading: 'Mallowsweet and Sage Smoke',
              detail: 'Centaur traditions burn dried mallowsweet and sage on open ground, reading the shifting clarity of rising smoke alongside starlight. That fragrant ritual clears mortal impatience so subtle celestial alignments stand out sharply.',
            },
            {
              heading: 'Humility Before Celestial Error',
              detail: 'Even proud Centaur elders confess that skies have been misread—famously debating whether ruddy Mars signaled an immediate clash or an era delayed by years. Refusing to guarantee exact calendar dates preserves honest reverence for the heavens.',
            },
          ],
          pitfall: {
            mistake: 'Demanding exact calendar dates from Centaur planetary readings or treating Mars like a clock counting down to Tuesday.',
            correction: 'Read slow planetary arcs strictly for broad atmospheric seasons and vast historical shifts rather than personal appointment schedules.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Compare Cup and Sky',
              command: '/me places a tiny painted teacup right beside a massive brass celestial armillary sphere',
            },
            {
              label: 'Moderate Philosophy Debate',
              command: '/me stands quietly between benches, challenging students to defend both rapid human insight and slow sky-lore',
            },
          ],
          activityTitle: 'Teacup vs. Twenty-Year Orbit Debate',
          setup: 'Weigh two contrasting lenses over three minutes: a five-minute teacup check for an upcoming week versus a twenty-year Centaur watch of Mars and Jupiter. Which is more reliable, and for what kind of truth?',
          steps: [
            'Explain why Centaurs dismiss human palmistry and tea-leaves as self-flattering haste focused on petty desires.',
            'Contrast what a slow twenty-year planetary watch reveals well (broad eras of tension) versus where it stays deliberately vague.',
            'Articulate one respectful defense of human symbolic tools when applied modestly to immediate personal choices rather than grand fate.',
          ],
          stretchChallenge: 'Cite why a Centaur would answer "Wait and watch the stars" rather than giving a nervous seventh-year an exact wedding or battle date.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cover Mallowsweet Brazier',
              command: '/me settles a slate lid softly over the fragrant mallowsweet embers beside the tall window',
            },
          ],
          reviewQA: [
            {
              question: 'Why do Centaurs look down on human tea-leaf reading and palmistry?',
              answer: 'They view parlor methods as impatient, self-centered attempts to force personal answers instead of humbly reading vast sky cycles.',
            },
            {
              question: 'Why do Centaurs refuse to promise exact calendar dates from Mars or Jupiter?',
              answer: 'Planetary shifts unfold across long eras and even seasoned sky-watchers admit mortal eyes can misread timing.',
            },
          ],
          homework: 'Summarize Centaur astrological philosophy in five crisp sentences, explaining how burning mallowsweet and sage supports wide-horizon observation.',
          takeaway: 'Look upward with Centaur patience: the planets mark mighty seasons of history, never petty reminders on a mortal calendar.',
        },
      },
      {
        id: 'di-57-3',
        title: 'Heptomology & Ovomancy',
        canon: 'N.E.W.T. Comparative Divination · The Number Seven',
        opening: {
          meCommands: [
            {
              label: 'Chalk Seven Bright Stars',
              command: '/me chalks seven gleaming white stars in a wide ring around a bowl of warm clear water',
            },
            {
              label: 'Crack Egg Into Bowl',
              command: '/me cracks an egg gently over warm spring water so silky white filaments drift into delicate rings',
            },
          ],
          hook: 'Ask any seventh-year studying for N.E.W.T. papers why Hogwarts spans seven years, why seven players take the Quidditch pitch, and why ancient spell-crafters obsess over sevenfold symmetries—you are stepping straight into Heptomology. Pair that high numerical theory with one of the oldest folk methods ever tested on Ministry comparative exams, Ovomancy, reading silky filaments drifting in warm water from a cracked egg. Today we unite high magic’s favorite number with humble kitchen-born foresight.',
          context: 'N.E.W.T. comparative papers regularly surprise candidates with obscure traditional branches; mastering Heptomology and Ovomancy prevents blind spots on senior exams.',
          warmupPrompt: {
            question: 'Which comparative branch studies the deep magical power of the number seven across spells, history, and prophecy?',
            answer: 'Heptomology.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Lift Glass Bowl Slightly',
              command: '/me lifts the clear glass bowl gently toward lamplight so floating egg-white ribbons cast faint shadows',
            },
          ],
          points: [
            {
              heading: 'Heptomology’s Sacred Seven',
              detail: 'Heptomology investigates why seven acts as the supreme numerical anchor throughout magical reality. From seven years of formal wizarding schooling and seven players per Quidditch side to ancient sevenfold protective wards, spells built around seven resonate with unusual stability and power.',
            },
            {
              heading: 'Mechanics of Ovomancy',
              detail: 'Ovomancy reads the delicate ribbons, bells, and clouds formed when raw egg white—or occasionally unbroken yolk—drops softly into warm, still water. Unlike icy Ceromancy water that shocks wax hard, warm water coaxes albumen into slow, billowing strands.',
            },
            {
              heading: 'Interpreting Floating Filaments',
              detail: 'Once the egg white settles for thirty quiet seconds, examine its vertical towers and surface films. Tall ascending spires signal rising ambition and clean health, rounded domes promise sheltered recovery, and heavy tangled knots clinging to the bottom counsel untangling old burdens.',
            },
            {
              heading: 'N.E.W.T. Comparative Fluency',
              detail: 'Senior examiners rarely expect you to prefer Ovomancy over crystal orbs in daily life, yet they test whether you can identify classical branches cleanly. Knowing water temperature rules and Heptomological theory separates true N.E.W.T. scholars from lucky guessers.',
            },
          ],
          pitfall: {
            mistake: 'Dropping egg white into icy cold water where it clots flatly, or skipping obscure minor branches while revising for N.E.W.T.s.',
            correction: 'Keep Ovomancy water comfortably warm and quiet, and maintain neat comparative notes covering both major and minor branches.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Start Twenty-Second Countdown',
              command: '/me flips a miniature brass sandglass to time a brisk twenty-second wizarding sevens brainstorm',
            },
            {
              label: 'Examine Filament Sketches',
              command: '/me strolls past senior desks, comparing students’ warm-water spire sketches against comparative notes',
            },
          ],
          activityTitle: 'Wizarding Sevens & Warm-Water Sprint',
          setup: 'Divide our three-minute drill into two rapid N.E.W.T. comparative tests: first, crowdsource genuine wizarding "sevens" across history and sport; second, read a rising white spire inside our warm Ovomancy bowl.',
          steps: [
            'Call out and verify at least five authentic wizarding sevens—from Hogwarts years and Quidditch team size to ancient magical locks and planetary metals.',
            'Explain clearly why Ovomancy demands warm water rather than the chilled basin used last year for beeswax Ceromancy.',
            'Deliver a crisp two-sentence interpretation of a delicate white spire rising smoothly from a wide dome in the glass bowl.',
          ],
          stretchChallenge: 'Suggest one way a N.E.W.T. candidate might combine Heptomology with Ovomancy—for example, interpreting seven distinct rising pearls around the yolk.',
        },
        closing: {
          meCommands: [
            {
              label: 'Clear Glass Bowl',
              command: '/me covers the clear glass Ovomancy bowl with a linen cloth and sets the chalk aside',
            },
          ],
          reviewQA: [
            {
              question: 'Which obscure divinatory branch reads shapes formed by egg white suspended in warm water?',
              answer: 'Ovomancy.',
            },
            {
              question: 'Why does ignoring smaller branches like Heptomology hurt N.E.W.T. Divination candidates?',
              answer: 'Comparative theory exams test breadth across numerical lore, folk methods, and classical traditions alike.',
            },
          ],
          homework: 'List five authentic wizarding "sevens" in your study notes and write one concise paragraph comparing warm-water Ovomancy with cold-water Ceromancy.',
          takeaway: 'Mastery at N.E.W.T. level means knowing both the grand numerical architecture of seven and the quiet folk arts waiting in warm water.',
        },
      },
      {
        id: 'di-57-4',
        title: 'Bloodline Seers & the Legacy of Cassandra Trelawney',
        canon: 'Wizarding Lineage · Inherited Sight',
        opening: {
          meCommands: [
            {
              label: 'Unroll Seer Lineage Scroll',
              command: '/me unrolls an ancient parchment family tree tracing Cassandra Trelawney’s ancestral Seer lineage',
            },
            {
              label: 'Place Spectacles Beside Text',
              command: '/me sets a pair of thick brass-rimmed spectacles neatly atop an antique velvet-bound omen ledger',
            },
          ],
          hook: 'When apprentices smile behind their teacups at theatrical Seers draped in shawls, few pause to examine how true prophetic Sight moves across wizarding bloodlines. The celebrated Seer Cassandra Trelawney proved that inherited Sight moves like lightning across generations—skipping whole decades before striking unannounced, while Hogwarts manuals codify daily omen symbols. Studying both teaches one unforgettable N.E.W.T. lesson: never dismiss eccentric theatricality so fast that you miss the rare moment genuine prophecy speaks.',
          context: 'Upper-year students examine historical Seer lineages here, weighing inherited trance gift against scholarly codification and skeptical prejudice.',
          warmupPrompt: {
            question: 'Which celebrated historical Seer of Britain demonstrated that true prophetic Sight can skip entire generations?',
            answer: 'The celebrated ancestral Seer Cassandra Trelawney.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Generational Skips',
              command: '/me taps three silver stars spaced widely along the lineage scroll to mark skipped generations',
            },
          ],
          points: [
            {
              heading: 'Dormant Bloodlines and Sudden Flashes',
              detail: 'Across wizarding genealogy, true prophetic Sight behaves unpredictably—frequently lying dormant across two or three quiet generations before flaring unexpectedly in a descendant. Neither disciplined study nor strict breeding can summon genuine trance Sight on command.',
            },
            {
              heading: 'Cassandra Trelawney’s Legacy',
              detail: 'The renowned British Seer Cassandra Trelawney stood among the most respected genuine Seers of her age. Inherited Sight behaves erratically across family trees, often bypassing earnest scholars for generations before igniting without warning.',
            },
            {
              heading: 'Academic Codification vs. Trance Sight',
              detail: 'While Cassandra Trelawney’s lineage reminds us that spontaneous prophecy cannot be scheduled, scholarly Divination texts build a steady classroom bridge—gathering centuries of cup, palm, and smoke emblems into structured literacy.',
            },
            {
              heading: 'The Skeptic’s Blind Spot',
              detail: 'Because genuine Seers cannot switch prophecy on between breakfast and Charms, many mix authentic intuition with everyday showmanship to fill quiet terms. Brilliant skeptics who jeer at every shawl and incense stick risk tuning out the very instant true Sight speaks.',
            },
          ],
          pitfall: {
            mistake: 'Assuming an eccentric teacher or rambling Seer is an utter fraud—or conversely believing every dramatic classroom sigh is genuine prophecy.',
            correction: 'Separate everyday theatrical habit from involuntary trance hallmarks, judging each utterance calmly on its own merits.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Contrast Two Portraits',
              command: '/me lays a dramatic charcoal portrait beside a plain verbatim transcript slip on the oak lectern',
            },
            {
              label: 'Facilitate Seminar Critique',
              command: '/me leans forward attentively as seventh-years weigh skepticism against historical hindsight',
            },
          ],
          activityTitle: 'The Skeptic’s Blind Spot Seminar',
          setup: 'Debate this historical puzzle in N.E.W.T. pairs over three minutes: why do shrewd Hogwarts scholars often underestimate theatrical parlor Seers despite the genuine reality of hereditary trances?',
          steps: [
            'List two theatrical habits—such as routine grim predictions or misty parlor performance—that masked her rare true gift.',
            'Contrast the hallmarks of everyday classroom drama against the unmistakable signs of an authentic involuntary trance.',
            'Compare structured textbook symbolism with Cassandra Trelawney’s rare bloodline trance Sight.',
          ],
          stretchChallenge: 'Draft one fair criterion a Ministry historian should use when deciding whether an eccentric Seer’s forgotten remark warrants archiving.',
        },
        closing: {
          meCommands: [
            {
              label: 'Re-Roll Lineage Scroll',
              command: '/me rolls the aged Seer lineage scroll carefully back inside its brass protective cylinder',
            },
          ],
          reviewQA: [
            {
              question: 'Why does true hereditary Sight often surprise wizarding families after quiet decades?',
              answer: 'Inherited Sight frequently skips generations before erupting unexpectedly in rare involuntary prophecies.',
            },
            {
              question: 'How does academic Divination study differ from bloodline trance prophecy?',
              answer: 'By codifying shared symbolic lore across cups, palms, and smoke so ordinary learners can study pattern discernment systematically.',
            },
          ],
          homework: 'Write a concise essay contrasting Cassandra Trelawney’s inherited trance Sight with disciplined classroom omen study.',
          takeaway: 'True Sight wears unconventional robes and keeps no bell schedule—wise scholars stay humble enough to recognize it beneath the shawls.',
        },
      },
      {
        id: 'di-57-5',
        title: 'Self-Fulfilling Prophecies & Seer Ethics',
        canon: 'N.E.W.T. Divination Ethics · Burden of Foresight',
        opening: {
          meCommands: [
            {
              label: 'Chalk Haunting Question',
              command: '/me chalks WARNING OR CAUSE across the dark slate in stark, unhurried capital letters',
            },
            {
              label: 'Place Unsealed Note Down',
              command: '/me sets a folded half-torn parchment note on the lectern to represent a partial overheard prophecy',
            },
          ],
          hook: 'Here is the sharpest ethical blade in all of senior Divination: the moment you speak a grim vision aloud to another living soul, do you merely warn them—or do you reach out and push the domino that causes it? Wizarding history overflows with tragedies triggered solely because an ambitious or terrified listener overheard half a prophecy and scrambled blindly to outrun it. True mastery at N.E.W.T. level means knowing when silence serves wisdom better than clever speech.',
          context: 'Fifth- through seventh-years confront the moral weight of foresight here, discovering why restraint marks genuine maturity.',
          warmupPrompt: {
            question: 'How can hearing only half of a dark prophecy ironically cause it to come true?',
            answer: 'Panic or pride drives the listener into rash choices that actively create the very danger they hoped to defeat.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Draw Domino Cascade',
              command: '/me sketches four falling dominoes in white chalk leading straight back to a speaking mouth',
            },
          ],
          points: [
            {
              heading: 'The Trap of Partial Knowledge',
              detail: 'Half-heard prophecies act like lit sparks tossed into dry straw. When a listener catches a grim fragment without its context or condition, fear overrides reason and turns preventive strikes into the very spark that ignites disaster.',
            },
            {
              heading: 'Counseling Without Paralysis',
              detail: 'Before sharing an unsettling reading, ask whether your words equip the listener to act wisely or simply freeze them in dread. Warning a tired friend to double-check cauldron safety empowers them; shouting that fire awaits them this week ruins their nerve.',
            },
            {
              heading: 'The Discipline of Silence',
              detail: 'Beginner Seers feel proud whenever they spot a dark omen and itch to announce it for applause. Senior practitioners shoulder heavy secrets quietly—choosing silence whenever speaking aloud would harm rather than protect.',
            },
            {
              heading: 'Responsibility Over Attention',
              detail: 'Blurting dramatic warnings across common rooms to sound gifted violates the core duty of foresight. A Seer speaks to serve the listener’s wellbeing and clarity, never to harvest gasps from an audience.',
            },
          ],
          pitfall: {
            mistake: 'Telling a nervous classmate half-formed grim fragments right before an exam just to seem perceptive.',
            correction: 'Weigh the listener’s readiness honestly, keep unverified fear to yourself, and speak only actionable counsel.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Frame Exam-Week Dilemma',
              command: '/me sets a miniature broken quill beside a mock O.W.L. examination parchment on the central table',
            },
            {
              label: 'Weigh Both Ethical Sides',
              command: '/me listens thoughtfully between debating sides, prompting students to test consequences three steps ahead',
            },
          ],
          activityTitle: 'The O.W.L. Warning Ethics Debate',
          setup: 'Debate this realistic castle dilemma over three minutes: suppose a private reading strongly suggests your close friend is heading toward failing their Charms O.W.L. Would telling them help them focus—or make them freeze and cause the failure?',
          steps: [
            'Have side one argue for gentle disclosure, specifying exact phrasing that encourages steady practice without dread.',
            'Have side two argue for strategic silence, showing how announcing failure could trigger panic during the practical.',
            'Agree together on one ethical guideline for deciding when to speak an unwelcome warning aloud.',
          ],
          stretchChallenge: 'Rewrite a blunt prophecy—"You will freeze before the examiner"—into a supportive action prompt that never mentions failure at all.',
        },
        closing: {
          meCommands: [
            {
              label: 'Erase Domino Cascade',
              command: '/me wipes the chalk domino cascade away slowly, leaving only the quiet question on the board',
            },
          ],
          reviewQA: [
            {
              question: 'Why does acting frantically on a half-prophecy often guarantee its fulfillment?',
              answer: 'Hasty defensive actions taken in ignorance frequently construct the exact conflict or trap the prophecy described.',
            },
            {
              question: 'What is the highest ethical test before sharing an alarming reading with someone?',
              answer: 'Asking whether speaking the vision empowers constructive action or merely paralyzes the listener with fear.',
            },
          ],
          homework: 'Write a six-inch ethics essay analyzing one historical or fictional self-fulfilling prophecy and proposing how wise silence or framing could have changed its outcome.',
          takeaway: 'Foresight is not a stage spotlight—true mastery knows when holding your tongue saves the very future you glimpsed.',
        },
      },
      {
        id: 'di-57-6',
        title: 'Time-Loops & Foresight Ethics',
        canon: 'Department of Mysteries · Causality & Vision',
        opening: {
          meCommands: [
            {
              label: 'Draw Branching River Forks',
              command: '/me draws branching blue chalk rivers dividing across the slate to represent shifting timelines',
            },
            {
              label: 'Display Brass Hourglass',
              command: '/me sets a tiny gold-chased sandglass carefully inside a velvet ring without touching its frame',
            },
          ],
          hook: 'There is a profound reason the Ministry’s Department of Mysteries studies Time and Prophecy behind adjacent doors on Level Nine: peeking recklessly into tomorrow tangles cause and effect just as swiftly as overturning an enchanted temporal hourglass in broad daylight. Most amateurs assume a pleasant omen means they can lean back or force the prize early—only to watch their meddling snap the quiet chain of choices that would have earned it naturally.',
          context: 'N.E.W.T. candidates examine causality and foresight ethics here, understanding why Ministry Unspeakables treat temporal tampering and prophetic forcing with identical caution.',
          warmupPrompt: {
            question: 'Why does the Department of Mysteries house both Time studies and the Hall of Prophecy on the same secure floor?',
            answer: 'Because peeking forward into probable timelines and moving backward through time both risk tangling fragile cause and effect.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Broken River Loop',
              command: '/me draws a tight red loop doubling back over one chalk river fork to illustrate tangled causality',
            },
          ],
          points: [
            {
              heading: 'Branches of Probable Time',
              detail: 'Authentic foresight illuminates a likely current down a branching river—never a single welded iron track. Tomorrow remains responsive to thousands of quiet choices unfolding every hour across the castle and beyond.',
            },
            {
              heading: 'Forcing Favorable Omens',
              detail: 'Trying to force a pleasant omen to arrive ahead of schedule often destroys it cleanly. A student promised an unexpected academic prize who stops studying in smug confidence breaks the very dedication that would have won the award.',
            },
            {
              heading: 'The Paradox of Self-Peeking',
              detail: 'Using foresight repeatedly on your own immediate decisions creates dizzying feedback loops—choosing left because you saw yourself choose left, until intuition locks into anxiety. Healthy Seers step back and let ordinary living breathe.',
            },
            {
              heading: 'Unspeakable Restraint Standards',
              detail: 'Unspeakables observe strict non-interference laws with both ancient temporal hourglasses and recorded prophecies: observe faithfully, record accurately, and never meddle lightly with unseen threads of consequence.',
            },
          ],
          pitfall: {
            mistake: 'Checking cards or crystals before every minor daily decision or trying to shortcut your way into a lucky omen.',
            correction: 'Treat foresight as wide guidance for pivotal crossroads, then walk the ordinary path honestly without forcing outcomes.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Trace Lucky Omen Scenario',
              command: '/me taps two points along the chalk timeline labeled Honest Effort and Forced Shortcut',
            },
            {
              label: 'Challenge Causality Logic',
              command: '/me moves between senior tables, testing how students trace unintended ripples three turns ahead',
            },
          ],
          activityTitle: 'The Forced Omen Causality Audit',
          setup: 'Trace this causality puzzle in pairs over three minutes: suppose a calm tarot reading hints at a brilliant leadership opportunity next spring, so a sixth-year aggressively tries to force it early this autumn. What breaks?',
          steps: [
            'Identify the natural preparation—patience, trust-building, quiet skill—that the autumn shortcut skips.',
            'Trace two realistic unintended consequences of forcing the opportunity prematurely before peers are ready.',
            'Explain why an Unspeakable would counsel letting the branching river run its natural course.',
          ],
          stretchChallenge: 'Compare forcing a favorable prophecy early with a wizard using forbidden temporal magic to warn himself before an exam—what parallel chaos threatens both?',
        },
        closing: {
          meCommands: [
            {
              label: 'Rest Brass Sandglass',
              command: '/me places the velvet-ringed sandglass inside a locked mahogany drawer beneath the lectern',
            },
          ],
          reviewQA: [
            {
              question: 'What happens when a Seer tries to force a pleasant omen to happen early?',
              answer: 'Impatient meddling breaks the natural chain of effort and timing that would have brought the outcome honestly.',
            },
            {
              question: 'Why must a practicing Seer avoid consulting omens on every trivial daily choice?',
              answer: 'Constant self-peeking breeds causal feedback loops and replaces healthy human judgment with anxious superstition.',
            },
          ],
          homework: 'Write a brief reflection contrasting how an Unspeakable approaches temporal hourglasses versus how a wise Seer approaches favorable omens.',
          takeaway: 'Foresight shows where the river flows naturally—forcing the current early only floods the banks you hoped to cross.',
        },
      },
      {
        id: 'di-57-7',
        title: 'Water Scrying (Hydromancy)',
        canon: 'Elemental Scrying · Dark Bowls & Ripples',
        opening: {
          meCommands: [
            {
              label: 'Pour Rainwater Into Silver',
              command: '/me pours cool rainwater slowly into a matte-black silver bowl beside one steady flickering taper',
            },
            {
              label: 'Drop Single Smooth Pebble',
              command: '/me releases one smooth river pebble into the dark bowl so silver concentric rings shimmer outward',
            },
          ],
          hook: 'Step out of glass orbs and polished obsidian tonight into one of the oldest elemental vessels known to magic: still black water catching moonlight. Hydromancy strips away every rigid frame—no cards to shuffle, no porcelain handle to turn—leaving only a dark silver basin brimming with quiet rainwater. Yet one careless exhale or draft beneath the door shatters the mirror surface instantly, demanding complete stillness of breath and room.',
          context: 'N.E.W.T. practical work tests calm sensory control through Hydromancy, refining quiet endurance far beyond introductory crystal gazing.',
          warmupPrompt: {
            question: 'What is the formal magical term for scrying into dark water or reading concentric ripples?',
            answer: 'Hydromancy.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Check Window Seals',
              command: '/me checks the casement latches tightly so no stray Highland draft wrinkles the dark water surface',
            },
          ],
          points: [
            {
              heading: 'Matte Vessels and Moonlight',
              detail: 'Bright glazed basins scatter distracting glare, so seasoned Hydromancers use matte-black ceramic, darkened silver, or slate bowls filled with pure rainwater. Traditionally practiced outdoors under crescent or full moonlight, indoor work relies on one shaded side taper.',
            },
            {
              heading: 'Two Modes: Stillness and Ripples',
              detail: 'Hydromancy operates through two distinct disciplines. Still-surface scrying gazes softly into mirror-dark water until impressions gather beneath the skin of the bowl, whereas ripple-reading drops a single smooth pebble or three water drops to interpret ring intersections.',
            },
            {
              heading: 'Breath and Draft Control',
              detail: 'Because liquid records every tremor in the room, even a heavy footstep, loud laugh, or sharp sigh across the rim fractures reflection into meaningless shimmer. Steady, shallow nasal breathing keeps the water surface unbroken like black glass.',
            },
            {
              heading: 'Lunar Timing Traditions',
              detail: 'Classical seers prized lunar alignment because tides and water respond naturally to lunar pull. New or crescent moons suit quiet inward questions about new beginnings, whereas full-moon basins sharpen clarity around culmination and truth.',
            },
          ],
          pitfall: {
            mistake: 'Attempting Hydromancy beside an open window, chattering companions, or trembling hands gripping the bowl rim.',
            correction: 'Set the dark vessel firmly on level stone in sealed stillness, keep hands clear of the basin, and steady your breath before looking down.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Signal Fifteen-Second Stillness',
              command: '/me lowers both palms gracefully until every cloak hem and breath in the North Tower falls silent',
            },
            {
              label: 'Inspect Water Surfaces',
              command: '/me glides silently past the dark basins on soft slippers, checking whether any surface shivers from rapid breath',
            },
          ],
          activityTitle: 'Mirror-Water Stillness & Ripple Read',
          setup: 'Sit comfortably back from your table’s matte-black bowl without touching wood or silver. Over three minutes, earn mirror stillness first before interpreting one concentric ripple ring.',
          steps: [
            'Hold total physical and vocal stillness for fifteen measured seconds, softening your nasal breath until the water turns completely glass-flat.',
            'Watch calmly as one imaginary smooth pebble touches the exact center—note whether rings expand evenly or strike the rim asymmetrically.',
            'Deliver one concise interpretation pairing smooth concentric expansion (spreading harmony) with quiet patience.',
          ],
          stretchChallenge: 'Explain how reading moonlight on an outdoor stone font differs physically and symbolically from reading a side-lit indoor bowl.',
        },
        closing: {
          meCommands: [
            {
              label: 'Pour Rainwater Gently Back',
              command: '/me tips the still rainwater quietly into a brass pitcher beside a row of dried river pebbles',
            },
          ],
          reviewQA: [
            {
              question: 'Why must Hydromancers seal drafts and steady their breathing before gazing into the bowl?',
              answer: 'Even a faint air current or sigh wrinkles the water surface and breaks clear mirror reflection.',
            },
            {
              question: 'What are the two main ways Hydromancy gathers symbolic insight from water?',
              answer: 'Quiet still-surface scrying in darkened bowls and reading the concentric ring patterns of dropped pebbles or droplets.',
            },
          ],
          homework: 'Write a short lunar scrying note explaining how crescent-moon versus full-moon timing changes a Hydromancy session and how you prepare a draft-free space.',
          takeaway: 'Dark water mirrors only a quiet room and an unhurried chest—steady your breath before asking the ripples to speak.',
        },
      },
      {
        id: 'di-57-8',
        title: 'Planetary Houses & Natal Charts',
        canon: 'Astrological Divination · Birth-Hour Precision',
        opening: {
          meCommands: [
            {
              label: 'Pin Twelve-House Wheel',
              command: '/me pins a twelve-spoked circular natal chart onto dark cork, bright with brass planetary glyphs',
            },
            {
              label: 'Tap Minute-Hand Dial',
              command: '/me taps an antique brass clock face beside the chart to underscore exact birth-minute accuracy',
            },
          ],
          hook: 'Students often confuse Sun-sign gossip columns in weekly magazines with real astrological Divination. A true natal chart is far more exacting: a precise geometric snapshot of the heavens frozen at the exact minute and latitude of your first breath. Divide that sky into twelve Planetary Houses, and Mars, Jupiter, or Saturn each illuminate distinct arenas of temperament, trial, and resilience—provided you never guess the hour on the clock.',
          context: 'Upper-division students synthesize Astronomy coordinates with symbolic house lore here, preparing for N.E.W.T. natal interpretation questions.',
          warmupPrompt: {
            question: 'Why does knowing your exact birth hour and birthplace matter critically when drawing a natal chart?',
            answer: 'Because Earth’s rotation shifts the rising sign and all twelve planetary house boundaries noticeably every twenty minutes.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Rotate Rising Horizon Line',
              command: '/me slides a slim brass horizon pointer twenty degrees along the wheel to shift every house cusp',
            },
          ],
          points: [
            {
              heading: 'Twelve Houses of Experience',
              detail: 'While planets show what drives a person, the twelve Houses show where that energy plays out across life. The First House frames outward demeanor, the Fourth anchors home and lineage, the Ninth governs higher study and long journeys, and the Tenth crowns public vocation.',
            },
            {
              heading: 'Planetary Voices in Residence',
              detail: 'Each classic planet brings unmistakable character wherever it sits. Mars ignites fierce resolve and battle-spirit, Venus seeks harmony and beauty, Jupiter widens fortune and philosophy, and Saturn insists upon heavy endurance, limits, and hard-won mastery.',
            },
            {
              heading: 'Precision of Minute and Horizon',
              detail: 'The eastern horizon rises steadily through zodiacal degrees every few minutes. Guessing "sometime around midnight" can shove Saturn or Mars across a major house line, turning a careful portrait into complete fiction.',
            },
            {
              heading: 'Tendencies Rather Than Prisons',
              detail: 'Even a demanding placement—like stern Saturn sitting prominently overhead—describes the climb you were handed, never a guaranteed defeat. Skilled chart-readers highlight sturdy strengths alongside testing seasons.',
            },
          ],
          pitfall: {
            mistake: 'Drawing up a classmate’s full twelve-house chart from a wild guess at their birth hour or treating Saturn as pure misfortune.',
            correction: 'Verify exact time and birthplace coordinates before setting house cusps, and frame Saturn as patient mastery rather than doom.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Highlight Four Planetary Glyphs',
              command: '/me circles the brass glyphs for Mars, Jupiter, Venus, and Saturn in glowing chalk on the wheel',
            },
            {
              label: 'Coach Character Placement',
              command: '/me steps between senior tables, helping students connect a planet’s drive with a matching house arena',
            },
          ],
          activityTitle: 'Planetary Drive & House Sketch',
          setup: 'Explore the twelve-house wheel over three minutes by matching one classic planet’s temperament to a specific arena of your character’s Hogwarts life.',
          steps: [
            'Select one planet—Mars (courage/friction), Jupiter (expansion/luck), Venus (harmony/art), or Saturn (discipline/endurance)—that best mirrors your character’s core drive.',
            'Assign it to one fitting house arena (First: personal bearing; Fourth: heritage; Ninth: scholarship; Tenth: ambition) and justify the pairing.',
            'Explain in one crisp sentence why shifting the birth clock by thirty minutes would scramble that house reading.',
          ],
          stretchChallenge: 'Describe constructively how a witch with Saturn in her Tenth House of Ambition earns lasting respect slower—but deeper—than a flashy peer.',
        },
        closing: {
          meCommands: [
            {
              label: 'Unpin Natal Wheel',
              command: '/me lifts the twelve-spoked natal wheel gently off the cork board beside the brass clock',
            },
          ],
          reviewQA: [
            {
              question: 'How does Saturn’s symbolic lesson differ from Mars’s drive inside a natal chart?',
              answer: 'Mars signals fiery initiative and conflict, whereas Saturn demands patient endurance, structure, and earned mastery.',
            },
            {
              question: 'What single missing detail invalidates an entire twelve-house natal layout?',
              answer: 'An inaccurate or guessed birth minute and location, which misplaces the rising horizon and every house boundary.',
            },
          ],
          homework: 'Sketch a clean four-quadrant house summary (Houses 1, 4, 9, and 10) and place one planet thoughtfully in each with two lines of interpretation.',
          takeaway: 'A natal chart reads the exact sky you entered—honoring mathematical precision first before speaking a word about character.',
        },
      },
      {
        id: 'di-57-9',
        title: 'Countering Fatalism in Readings',
        canon: 'Counseling & Sight · Free Will First',
        opening: {
          meCommands: [
            {
              label: 'Chalk Crossroads Contrast',
              command: '/me chalks two stark columns across the board: FATALISM TRAPS beside CROSSROADS CHOICES',
            },
            {
              label: 'Soften Severe Card Spread',
              command: '/me turns a grim dark card slightly inward to frame it beside an open lantern card on the cloth',
            },
          ],
          hook: 'Terrifying a worried listener with speeches about "unavoidable doom" takes zero magical talent—any loud fool in a dark cloak can do that for five Sickles at a fairground. True N.E.W.T.-caliber Divination shoulders a far harder duty: delivering sober warnings honestly without stripping away the human agency needed to survive them. Tonight we practice turning fatalistic panic into steady, empowering counsel.',
          context: 'As seventh-years prepare to leave Hogwarts as independent practitioners, countering fatalism stands at the heart of responsible Seer counseling.',
          warmupPrompt: {
            question: 'Why is fatalistic doom-casting considered the unmistakable mark of an amateur Seer?',
            answer: 'It robs listeners of agency, freezes constructive action, and exaggerates probability into helpless despair.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Underline Conditional Phrase',
              command: '/me underlines the phrase IF CURRENT HABITS HOLD three times across the slate in bright silver chalk',
            },
          ],
          points: [
            {
              heading: 'Crossroads Over Prison Sentences',
              detail: 'Language shapes whether a querent leaves your table stronger or crushed. Frame every difficult reading conditionally—"If you stay on this unchecked course..."—so listeners immediately recognize where deliberate turns still change the road.',
            },
            {
              heading: 'How Fatalism Paralyzes Action',
              detail: 'Convince someone that betrayal, failure, or ruin is locked in stone, and you extinguish the very vigilance that could prevent it. Terrified minds stop preparing, stop checking facts, and surrender to preventable pitfalls.',
            },
            {
              heading: 'Pairing Caution With Strength',
              detail: 'Even the bleakest spread or tea-cup contains supporting indicators alongside the storm—a steady Anchor, an upright Rune of endurance, or an ally waiting nearby. Never close a heavy reading without pointing clearly to one inner strength or practical step.',
            },
            {
              heading: 'Knowing Your Counseling Limits',
              detail: 'A Seer offers symbolic perspective, never medical diagnosis, legal verdicts, or emotional dependency. Encourage querents carrying genuine crises to seek qualified Healers, mentors, or trusted friends rather than leaning solely on weekly readings.',
            },
          ],
          pitfall: {
            mistake: 'Delivering theatrical doom pronouncements ("Betrayal awaits and nothing can save you!") and walking away satisfied.',
            correction: 'State the specific risk cleanly in conditional language and close by anchoring one concrete, constructive action.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Display Harsh Draft Phrase',
              command: '/me chalks a blunt warning—TERRIBLE BETRAYAL WILL RUIN YOU—and hands out spare slate chalk',
            },
            {
              label: 'Coach Constructive Reframing',
              command: '/me circulates around senior tables, sharpening vague comfort into grounded, empowering counsel',
            },
          ],
          activityTitle: 'Reframing Grim Omens Clinic',
          setup: 'Take a classic amateur doom-line off the chalk slate—"You face terrible betrayal and ruin!"—and transform it over three minutes into responsible, dignified N.E.W.T.-level counsel.',
          steps: [
            'Strip away fatalistic absolutes ("will ruin you") and replace them with conditional trajectory language.',
            'Identify one practical vigilance step—such as verifying promises or guarding confidences—suggested by the warning.',
            'Add one closing anchor highlighting resilience or trustworthy support so the listener leaves capable, not paralyzed.',
          ],
          stretchChallenge: 'Apply the same three-step reframe to a bleak health-fatigue aura or an inverted Raido rune ahead of major exams.',
        },
        closing: {
          meCommands: [
            {
              label: 'Wipe Fatalism Column',
              command: '/me wipes the FATALISM TRAPS column cleanly off the board, leaving only CROSSROADS CHOICES standing',
            },
          ],
          reviewQA: [
            {
              question: 'How does conditional phrasing ("if this path continues...") protect a querent’s free will?',
              answer: 'It clarifies that outcomes depend on present choices, inviting timely adjustments rather than helpless surrender.',
            },
            {
              question: 'What essential element must always close a difficult or heavy divinatory reading?',
              answer: 'Highlighting at least one constructive action, inner strength, or practical step forward.',
            },
          ],
          homework: 'Take two grimly worded amateur omens from your notes and rewrite each into calm, constructive, conditional counsel.',
          takeaway: 'Divination earns respect not by frightening people with doom, but by handing them a clear lantern at the crossroads.',
        },
      },
      {
        id: 'di-57-10',
        title: 'Archiving Prophetic Records',
        canon: 'Hall of Prophecy Protocol · Objective Logging',
        opening: {
          meCommands: [
            {
              label: 'Display Official Archive Tag',
              command: '/me holds up a crisp Ministry-style parchment tag marked Date, Hour, Witness, and Verbatim Transcript',
            },
            {
              label: 'Rule Twin Ink Columns',
              command: '/me rules two distinct ink columns down a fresh ledger: RAW SPOKEN WORDS versus LATER COMMENTARY',
            },
          ],
          hook: 'Close your seven-year journey right where authentic prophecy enters permanent history: the quiet desk of a Ministry archivist. Imagine a witness rushing down to Level Nine crying, "She basically warned about a dark winter dragon!"—without realizing they just swapped two vital words and ruined fifty years of scholarship. Unspeakables enforce ruthless clarity for one reason: raw spoken prophecy must sit untouched beside exact time, place, and witnesses, strictly walled off from human guesswork.',
          context: 'In this capstone N.E.W.T. lesson, graduating students learn archival objectivity—the final bridge between classroom craft and serious Ministry or scholarly recordkeeping.',
          warmupPrompt: {
            question: 'Why must a witness’s interpretation always be recorded strictly separate from the raw prophetic transcript?',
            answer: 'So future historians and Seers can re-examine the exact original words without being misled by early guesswork.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Stamp Sample Verbatim Entry',
              command: '/me inks clean quotation marks around a short spoken fragment in the left column, leaving the right blank',
            },
          ],
          points: [
            {
              heading: 'Four Required Metadata Anchors',
              detail: 'Every authentic Hall of Prophecy record begins with four unbreakable facts: exact calendar date, approximate hour, full names of every witness present, and the Seer’s physical state (involuntary trance versus calm waking reflection). Missing context turns reliable history into rumor.',
            },
            {
              heading: 'Sacred Verbatim Quotations',
              detail: 'Single prepositions, pronouns, or verb tenses inside genuine prophecy frequently pivot its entire meaning decades later. Never polish grammar, smooth awkward rhythms, or paraphrase from memory—capture every syllable word for word inside firm quotation marks.',
            },
            {
              heading: 'Quarantining Later Guesswork',
              detail: 'Human witnesses inevitably try to guess whom "a shadow returning east" refers to that very evening. Keep all commentary in a strictly dated, signed separate column or appendix so future scholars see clearly where witness memory ended and speculation began.',
            },
            {
              heading: 'Patterns Emerging Across Decades',
              detail: 'Many true visions make zero sense in the month they are spoken, sitting dusty in drawers until ten or thirty years pass. Clean, uncontaminated archives allow distant scholars to recognize fulfilled patterns with astonishing precision.',
            },
          ],
          pitfall: {
            mistake: 'Summarizing a strange trance utterance from memory over tea the next morning and mixing your own theory right into the quote.',
            correction: 'Log exact spoken syllables immediately in quotation marks with full date, hour, witnesses, and state—keeping commentary cleanly separated.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Distribute Archive Ledgers',
              command: '/me slides twin-column archival ledger slips across every seventh-year table beside black inkpots',
            },
            {
              label: 'Inspect Metadata Rigor',
              command: '/me inspects completed ledger headers, circling any missing witness name or blurred state notation',
            },
          ],
          activityTitle: 'The Level Nine Archivist Audit',
          setup: 'Examine this sloppy witness note left on a desk: "Someone saw a Seer mutter something about silver scales breaking near autumn—definitely means a Slytherin match loss!" Over three minutes, rebuild it to Hall of Prophecy protocol.',
          steps: [
            'List the four essential metadata fields missing from that messy note before any scholar could trust it.',
            'Rewrite the entry cleanly into our twin-column format, isolating the exact remembered words from the witness’s Quidditch guess.',
            'Explain in one sharp sentence why swapping even one word—"silver scales" to "silver shields"—could derail analysis twenty years later.',
          ],
          stretchChallenge: 'Draft a polite two-sentence archival disclaimer explaining why an undated third-hand rumor cannot receive an official Hall of Prophecy shelf tag.',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal Capstone Ledger',
              command: '/me ties the finished archival ledger with burgundy tape and extinguishes the North Tower lamps',
            },
          ],
          reviewQA: [
            {
              question: 'What four pieces of metadata belong on every official prophetic archive record?',
              answer: 'Exact date, hour, named witnesses, and the Seer’s state (involuntary trance versus waking observation).',
            },
            {
              question: 'Why do Unspeakables refuse to paraphrase a prophecy even to tidy clumsy phrasing?',
              answer: 'Altering even a single word risks obscuring subtle double meanings that only become clear decades later.',
            },
          ],
          homework: 'Produce one spotless sample archive log for a fictional North Tower classroom vision using twin columns for Verbatim Record and Separate Commentary.',
          takeaway: 'Every great Seer begins in wonder and ends in precision—honoring truth carefully enough to leave an honest record for tomorrow.',
        },
      },
    ],
  },
};
