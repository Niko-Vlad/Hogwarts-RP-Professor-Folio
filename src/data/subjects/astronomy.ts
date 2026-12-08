import type { SubjectCurriculum } from '../../types/curriculum';

export const ASTRONOMY_CURRICULUM: SubjectCurriculum = {
  id: 'astronomy',
  name: 'Astronomy',
  shortName: 'Astronomy',
  tagline: 'Brass telescopes, planetary orbits, and midnight star charts atop the Astronomy Tower',
  years: {
    y12: [
      {
        id: 'as-12-1',
        title: 'Brass Telescopes & Jupiter’s Galilean Moons',
        canon: 'Astronomy Tower Year 1 · Io, Europa, Ganymede, Callisto',
        opening: {
          meCommands: [
            {
              label: 'Set Brass Telescope',
              command: '/me sets a gleaming brass telescope gently onto its oak tripod beside a four-moon diagram of Jupiter',
            },
            {
              label: 'Point Toward Horizon',
              command: '/me gestures toward the eastern battlements where Jupiter shines steady and amber above the treetops',
            },
          ],
          hook: 'Picture stepping onto the Astronomy Tower at midnight—a sharp Highland wind whipping your cloak, brass telescopes gleaming along the parapet, and Jupiter burning bright above the horizon. Before you even touch an eyepiece, remember that a wizard who cannot steady a tripod or identify the four specks dancing beside Jupiter will spend half the night charting dust motes on their own lens.',
          context: 'For first- and second-years, mastering brass optics and Jupiter’s four Galilean moons builds the observational habits every later night class demands. Learning to align, focus, and record precise coordinates right now keeps your star charts legible all the way to your O.W.L. practical.',
          warmupPrompt: {
            question: 'Why must you always locate Jupiter through the wide finder scope before looking through the main brass tube?',
            answer: 'High magnification shows only a tiny slice of sky, so the wide finder scope lets you center the planet cleanly before zooming in on its moons.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Adjust Finder Screw',
              command: '/me turns the brass thumbscrews beside the finder scope until Jupiter’s disk rests squarely in the crosshairs',
            },
            {
              label: 'Trace Galilean Moons',
              command: '/me taps four inked pinpoints strung in a neat line across a charcoal sketch of Jupiter’s equatorial bands',
            },
          ],
          points: [
            {
              heading: 'Finder Scope Alignment',
              detail: 'Every Hogwarts brass telescope pairs a narrow high-power barrel with a wide-field finder scope mounted along its spine. Always aim with the finder first using slow tripod adjustments, then tighten the locking collar before peering through the main eyepiece.',
            },
            {
              heading: 'The Four Galilean Moons',
              detail: 'Through steady glass, Jupiter’s four largest moons appear as bright pinpricks lined along its equator: volcanic Io nearest the planet, ice-crusted Europa, giant Ganymede, and heavily cratered Callisto farthest out. Keep that classic Hogwarts exam warning in mind—Europa is covered in ice, never mice.',
            },
            {
              heading: 'Azimuth and Altitude Logging',
              detail: 'An observation counts for nothing if you cannot tell another astronomer where to look. Record both azimuth—the compass bearing measured clockwise from true north—and altitude, the angle in degrees above the dark horizon.',
            },
            {
              heading: 'Tripod Stillness and Focusing',
              detail: 'Even a shiver against the brass barrel sends Jupiter bouncing out of frame at high magnification. Keep hands clear of the tube while your eye settles, twisting only the fine focus wheel until the cloud belts and pinpoint moons sharpen cleanly.',
            },
          ],
          pitfall: {
            mistake: 'Writing "mice" instead of "ice" for Europa, or cranking the main tube around blindly without using the finder scope first.',
            correction: 'Pause to double-check your spelling against the four-moon mnemonic—Io (fire), Europa (ice), Ganymede (giant), Callisto (craters)—and always center Jupiter in the finder crosshairs first.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Demonstrate Focus Wheel',
              command: '/me eases the fine brass focus knob a hair counterclockwise until four crisp pinpoints appear beside Jupiter’s amber disk',
            },
            {
              label: 'Inspect Student Notes',
              command: '/me walks down the parapet row, peering over shoulders to verify moon labels and clean azimuth-altitude columns',
            },
          ],
          activityTitle: 'Galilean Trait Call-and-Sketch',
          setup: 'Students pair up behind a brass telescope or tabletop star-tube model with blank parchment and ink. For three minutes, you will lock onto Jupiter, log its bearing, and match traits to its four Galilean moons.',
          steps: [
            'Center the painted Jupiter target in your finder scope and lock the tripod collar without nudging the barrel.',
            'Respond aloud as the professor calls rapid-fire traits—"ice," "volcanic," "largest," "cratered"—pointing to the matching moon position.',
            'Sketch Jupiter’s two main cloud bands and four lined-up moons on your parchment, labeling azimuth and altitude beside the margin.',
          ],
          stretchChallenge: 'Early finishers may note which side of Jupiter each moon sits on tonight and predict how Io’s position will shift by tomorrow’s midnight bell.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cap Brass Lenses',
              command: '/me slips protective leather caps back over the telescope lenses and unrolls a clean ink-blot sheet',
            },
          ],
          reviewQA: [
            {
              question: 'Which of Jupiter’s Galilean moons is covered in a fractured crust of ice?',
              answer: 'Europa—famously covered in ice, not mice.',
            },
            {
              question: 'Which two coordinates must every Astronomy Tower observation log include?',
              answer: 'Azimuth (compass bearing from north) and altitude (angle above the horizon).',
            },
          ],
          homework: 'Sketch Jupiter and all four Galilean moons in your Astronomy notebook, writing one distinguishing feature beside Io, Europa, Ganymede, and Callisto.',
          takeaway: 'Steady finder-scope alignment, clear azimuth-altitude notes, and sharp recall of Io, Europa, Ganymede, and Callisto turn a cold tower watch into real science.',
        },
      },
      {
        id: 'as-12-2',
        title: 'Lunar Phases & Practical Magic Timing',
        canon: 'Celestial Calendar · Full Moon Potency',
        opening: {
          meCommands: [
            {
              label: 'Rotate Lunar Globe',
              command: '/me rotates a brass lunar-phase globe slowly beside a warm lantern to cast crisp crescent and gibbous shadows',
            },
            {
              label: 'Tap Potion Almanac',
              command: '/me opens a creased Hogwarts celestial calendar where every full moon is ringed in bright silver ink',
            },
          ],
          hook: 'Ask any seventh-year Potioneer what ruins more cauldrons than sloppy chopping, and they will point straight up at the Moon. Without knowing the exact lunar phase, half of Potions and Herbology fails before you ever strike a flint—Fluxweed picked two nights early turns Polyjuice into muddy soup.',
          context: 'First- and second-years quickly discover that Astronomy is the silent partner behind every practical craft at Hogwarts. Mastering the Moon’s 28-day rhythm now saves you from ruined brews, wasted midnight trips to the greenhouses, and miscalculated moonrise schedules.',
          warmupPrompt: {
            question: 'Why does the Moon appear to change shape over a month when the Moon itself stays round?',
            answer: 'As the Moon orbits Earth, sunlight illuminates different portions of the side facing us, creating shifting views from New Moon to Full Moon and back.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Shade Waxing Half',
              command: '/me holds a chalk sphere beside the lantern flame so its right half glows bright silver against the dark blackboard',
            },
          ],
          points: [
            {
              heading: 'Full Moon Potency Peak',
              detail: 'The roughly 28-to-29.5-day lunar cycle governs key magical harvests and maturation windows across the castle. Fluxweed for Polyjuice Potion must be picked under a true Full Moon, while Veritaserum requires a full lunar cycle to mature cleanly.',
            },
            {
              heading: 'Waxing vs. Waning Rhythm',
              detail: 'A waxing Moon grows larger each night from New to Full—illuminated on the right in the northern sky—and pairs traditionally with growth, binding, and restorative work. A waning Moon shrinks from Full back to New, favoring cleansing, banishing, and reduction charms.',
            },
            {
              heading: 'Exact Moonrise Hours',
              detail: 'Moonrise shifts roughly fifty minutes later every single day, meaning a Full Moon rises right around sunset while a Last Quarter Moon waits until midnight. Tracking exact rise and set minutes keeps Potioneers and Werewolf-safety patrols from mistiming curfew.',
            },
            {
              heading: 'Eight Named Phase Steps',
              detail: 'Between the four anchor points—New Moon, First Quarter, Full Moon, and Last Quarter—sit the Waxing Crescent, Waxing Gibbous, Waning Gibbous, and Waning Crescent. Naming both whether the Moon is growing or shrinking prevents costly mix-ups.',
            },
          ],
          pitfall: {
            mistake: 'Confusing a Waxing Gibbous Moon with a Waning Gibbous Moon because both look nearly full at a quick glance.',
            correction: 'Check which side is lit from Hogwarts: in the northern hemisphere, light on the right means waxing toward Full, while light on the left means waning toward New.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Model Orbiting Moon',
              command: '/me walks a small silvered orb in a slow circle around a desk lantern while calling out each shifting lunar phase',
            },
            {
              label: 'Check Phase Slate',
              command: '/me leans over a student’s slate, tapping the lit right edge of a crescent drawing with the tip of a quill',
            },
          ],
          activityTitle: 'Lunar Cycle Relay & Harvest Check',
          setup: 'Students hold small slate boards at their desks with chalk ready. Over three minutes, we will trace the Moon’s cycle in order and test which magical tasks match each phase.',
          steps: [
            'Recite the four primary lunar anchors aloud together in exact order: New Moon, First Quarter, Full Moon, Last Quarter.',
            'Draw the exact shaded shape on your slate when the professor calls out "Waxing Crescent," "Waning Gibbous," or "Last Quarter."',
            'Pair up and decide whether tonight’s Moon calls for harvesting Fluxweed, waiting for maturation, or scheduling a waning cleansing sweep.',
          ],
          stretchChallenge: 'Students who nail every phase sketch may calculate roughly what hour a First Quarter Moon reaches its highest point in the southern sky.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cover Lunar Lantern',
              command: '/me lowers a brass hood over the demonstration lantern and rests the lunar globe back in its velvet cradle',
            },
          ],
          reviewQA: [
            {
              question: 'Which two Hogwarts subjects depend most directly on the lunar calendar?',
              answer: 'Potions and Herbology, which rely on exact lunar phases for harvesting herbs like Fluxweed and maturing brews like Veritaserum.',
            },
            {
              question: 'In the northern sky at Hogwarts, which edge of a waxing Moon is illuminated?',
              answer: 'The right-hand edge grows steadily brighter from New Moon to Full Moon.',
            },
          ],
          homework: 'Step to a castle window after curfew or check the tower board tonight, then sketch and label tonight’s exact lunar phase and whether it is waxing or waning.',
          takeaway: 'Every Potioneer and Herbologist relies on an astronomer who can distinguish waxing from waning and time moonrise to the minute.',
        },
      },
      {
        id: 'as-12-3',
        title: 'Astronomy vs. Divination',
        canon: 'Empirical Science vs. Symbolic Omen-Reading',
        opening: {
          meCommands: [
            {
              label: 'Divide Blackboard Columns',
              command: '/me snaps a piece of white chalk cleanly down the center of the slate, labeling EMPIRICAL CHARTS beside SYMBOLIC OMENS',
            },
            {
              label: 'Set Tea Cup Aside',
              command: '/me places a chipped porcelain teacup beside a gleaming brass astrolabe to contrast two towers at Hogwarts',
            },
          ],
          hook: 'Every year, new students climb to the Astronomy Tower expecting me to read their romantic fortunes in the stars, or confuse our midnight charts with the smoky tea-parlor mysteries of the North Tower. Both towers watch the skies, yet our methods are worlds apart—one measures exact angles down to the second, while the other hunts for omens in the mist.',
          context: 'First- and second-years need this boundary crystal clear before your parchment starts filling with guesswork. Astronomy is compulsory through Year Five precisely because every witch and wizard needs disciplined, repeatable facts before ever weighing symbolic prophecy.',
          warmupPrompt: {
            question: 'Why does Hogwarts make Astronomy compulsory for five years while keeping Divination an optional third-year elective?',
            answer: 'Astronomy teaches verifiable measurement, timekeeping, and orbital mechanics needed across magic, whereas Divination is an imprecise symbolic art.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tap Brass Calipers',
              command: '/me clicks a pair of brass chart dividers against an inked ephemeris table showing exact planetary longitudes',
            },
          ],
          points: [
            {
              heading: 'Empirical Measurement First',
              detail: 'Astronomy is an exact, empirical science built on repeatable observation. Astronomers record planetary coordinates, orbital periods, eclipse timings, and star magnitudes that any other observer with a telescope can verify to the minute.',
            },
            {
              heading: 'Symbolic Omen Tradition',
              detail: 'Divination reads planetary alignments, comets, and conjunctions symbolically as omens of war, misfortune, or destiny—such as viewing bright Mars as a herald of conflict. Even when seers claim a pattern feels ominous, the sky itself obeys strict geometry.',
            },
            {
              heading: 'Verification Over Speculation',
              detail: 'A disciplined wizard always establishes physical facts before interpreting meaning. You cannot claim Mars stands near Saturn unless you first measure their true separation and confirm you are not mistaking Antares for Mars.',
            },
            {
              heading: 'Grading Standard at Hogwarts',
              detail: 'On an Astronomy essay or star chart, poetic warnings about "dark destinies" earn zero credit and a swift Troll grade. Examiners reward clean inkwork, dated coordinates, and accurate explanations of why planets appear where they do.',
            },
          ],
          pitfall: {
            mistake: 'Writing dramatic prophecies like "Mars brings bloodshed this Tuesday" onto a graded Astronomy observation log.',
            correction: 'Replace omen-language with measurable facts—state Mars’s constellation, altitude, brightness, and orbital timing, saving symbolic lore for the North Tower.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Read Sky Statements',
              command: '/me holds up two inked parchment strips—one bearing orbital coordinates, the other a dramatic omen—for the class to sort',
            },
            {
              label: 'Survey Raised Hands',
              command: '/me paces along the lectern, nodding toward students as they defend why each claim belongs to science or symbolism',
            },
          ],
          activityTitle: 'Two Towers Classification Drill',
          setup: 'The blackboard is split into two columns: Astronomy Tower and North Tower. Over three minutes, we will sort real sky statements and rewrite dramatic claims into crisp astronomical notes.',
          steps: [
            'Listen to each statement read aloud—such as "Mars reaches opposition next Tuesday" versus "Mars’s fiery glow foretells a duel"—and call out which tower owns it.',
            'Choose one symbolic claim with your partner and underline the single verifiable physical fact buried inside it.',
            'Rewrite that claim on your parchment as a two-line empirical log entry complete with date, direction, and measurable observation.',
          ],
          stretchChallenge: 'Quick pairs may explain how an ancient eclipse terrified armies symbolically while modern astronomers predict the same shadow to the exact second.',
        },
        closing: {
          meCommands: [
            {
              label: 'Wipe Chalk Column',
              command: '/me wipes the North Tower column clean with a felt duster, leaving only the neat empirical table gleaming in chalk',
            },
          ],
          reviewQA: [
            {
              question: 'What distinguishes an Astronomy observation from a Divination reading?',
              answer: 'Astronomy relies on exact, verifiable measurements like coordinates and orbital timing, whereas Divination interprets celestial patterns symbolically as omens.',
            },
            {
              question: 'What happens if you include vague prophecies on an Astronomy star chart?',
              answer: 'It earns a Troll grade because Astronomy grades depend strictly on empirical accuracy.',
            },
          ],
          homework: 'Create a neat two-column comparison table in your notes contrasting Astronomy and Divination across tools used, type of evidence, and Hogwarts grading standards.',
          takeaway: 'Master the measurable truth of the heavens first—leave guesswork and tea leaves at the foot of the North Tower.',
        },
      },
      {
        id: 'as-12-4',
        title: 'Major Northern Constellations',
        canon: 'Northern Sky Navigation · Ursa Major, Cassiopeia, Draco',
        opening: {
          meCommands: [
            {
              label: 'Point Toward Polaris',
              command: '/me extends a wand straight toward the high northern sky where Polaris glints steady above the castle battlements',
            },
            {
              label: 'Unfurl Highland Chart',
              command: '/me spreads a midnight-blue constellation scroll across the parapet, pinning its corners with brass weights',
            },
          ],
          hook: 'Step onto the tower on a bitter January midnight or a mild June dusk, and most constellations rise, drift, and vanish below the hills—yet three royal shapes above Hogwarts never set at all. High in the Scottish Highlands, Ursa Major, Cassiopeia, and Draco wheel tirelessly around a single steady pivot.',
          context: 'For first- and second-years, these circumpolar constellations are your permanent sky compass. Once you can lock onto Polaris in five seconds, you can orient any unfamiliar star chart and never lose north on a dark broom flight or field trip.',
          warmupPrompt: {
            question: 'What does it mean when an astronomer calls a constellation "circumpolar"?',
            answer: 'It circles so close to the celestial pole that from a given latitude it never dips below the horizon, remaining visible every clear night of the year.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Pointer Stars',
              command: '/me sweeps a faint wand-tip spark from the outer bowl of the Big Dipper straight across to Polaris',
            },
          ],
          points: [
            {
              heading: 'Highland Latitude Advantage',
              detail: 'Because Hogwarts sits far north in the Scottish Highlands, the celestial pole rides high above the northern horizon. That high vantage keeps Ursa Major, Cassiopeia, and Draco circling visibly overhead through every season without ever setting.',
            },
            {
              heading: 'The Pointer Stars Trick',
              detail: 'Within Ursa Major—the Great Bear—seven bright stars form the familiar ladle called the Big Dipper or Plough. Draw an imaginary line upward through the two stars forming the outer edge of the Dipper’s bowl, and five times that gap lands squarely on Polaris.',
            },
            {
              heading: 'Cassiopeia and Draco Shapes',
              detail: 'Opposite Ursa Major across Polaris sits Cassiopeia, an unmistakable zigzag W or M depending on the hour of night. Winding directly between the Great Bear and Little Bear glides Draco the Dragon, its lozenge-shaped head eyeing the northern horizon.',
            },
            {
              heading: 'Polaris Brightness Myth',
              detail: 'Many beginners scan the sky for the single brightest star and wrongly label it Polaris. In truth, Polaris is only moderately bright—nearly fifty stars outshine it, including blazing Sirius—so its gift is steadiness at true north, not sheer brilliance.',
            },
          ],
          pitfall: {
            mistake: 'Pointing at whichever bright star catches your eye first and calling it the North Star.',
            correction: 'Never guess by brightness—always locate the Big Dipper’s bowl first and follow its two Pointer Stars straight across the gap to Polaris.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Trace Air Constellations',
              command: '/me draws a crisp W and a long-handled ladle in the chilly air with a soft blue wand spark',
            },
            {
              label: 'Guide Wand Angles',
              command: '/me walks behind the students along the railing, gently adjusting raised wands toward the true line of the Pointer Stars',
            },
          ],
          activityTitle: 'Wand-Tracing the Northern Wheel',
          setup: 'Students stand facing north along the tower rail—or face the northern sky banner indoors—wands unlit at their sides. In three minutes, we will trace all three circumpolar shapes and snap directly onto Polaris.',
          steps: [
            'Trace the seven stars of the Big Dipper in the air with your wand tip, pausing firmly on the two outer Pointer Stars.',
            'Extend that line five bowl-widths upward to lock onto Polaris, then sweep directly across the pole to trace Cassiopeia’s W.',
            'Thread the winding tail of Draco between Ursa Major and Polaris on your parchment wheel, labeling true north at the center pin.',
          ],
          stretchChallenge: 'Students who finish early may rotate their parchment wheel six hours forward and note whether Cassiopeia now reads like an M or a W.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Highland Scroll',
              command: '/me gathers the brass weights and rolls the constellation scroll smoothly into a leather map tube',
            },
          ],
          reviewQA: [
            {
              question: 'Why do Ursa Major, Cassiopeia, and Draco never set below Hogwarts’s horizon?',
              answer: 'Hogwarts’s far-northern Highland latitude keeps those constellations close enough to Polaris that their daily circles stay entirely above the horizon.',
            },
            {
              question: 'Is Polaris the brightest star in the night sky?',
              answer: 'No—Polaris is only moderately bright; it is prized because it sits directly above true north, while stars like Sirius shine far brighter.',
            },
          ],
          homework: 'Plot Polaris at the center of a blank circular chart and accurately position Ursa Major, Cassiopeia, and Draco around it as they appear tonight.',
          takeaway: 'Follow Ursa Major’s Pointer Stars to steady Polaris, and the northern sky becomes an unfailing compass on any clear night.',
        },
      },
      {
        id: 'as-12-5',
        title: 'Inner Planets: Mercury, Venus & Mars',
        canon: 'Solar System Basics · Twilight & Red Worlds',
        opening: {
          meCommands: [
            {
              label: 'Orbit Copper Sphere',
              command: '/me swings a small copper sphere tightly around a glowing candle flame to model the inner Solar System',
            },
            {
              label: 'Display Rust Sample',
              command: '/me tilts a dish of reddish iron-oxide dust toward the lantern light beside a sketch of Mars',
            },
          ],
          hook: 'Every winter, at least one keen first-year stays awake until midnight squinting through a brass telescope for Venus—and finds nothing but empty stars. That is because Mercury and Venus orbit inside Earth’s path, tethered so tightly to the Sun that they appear only near dawn or dusk, while rusty Mars can blaze high overhead all night long.',
          context: 'First- and second-years must know how inner planetary orbits shape when—and how safely—you can observe our closest neighbors. Mixing up twilight planets with outer worlds wastes clear nights and risks the gravest optical blunder in Hogwarts Astronomy.',
          warmupPrompt: {
            question: 'Why is Venus called both the "Morning Star" and the "Evening Star"?',
            answer: 'Because Venus orbits closer to the Sun than Earth does, we only ever see it glowing brightly just before sunrise or shortly after sunset.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Block Solar Glare',
              command: '/me slides a dark leather cap firmly over a telescope aperture while stepping away from the eastern dawn window',
            },
          ],
          points: [
            {
              heading: 'Inferior Orbit Limits',
              detail: 'Mercury and Venus travel on tighter tracks inside Earth’s orbit, meaning our line of sight to them never wanders far from the Sun. Mercury hugs the horizon so closely in twilight glare that many wizards go years without spotting it cleanly.',
            },
            {
              heading: 'Brilliant Cloud-Wrapped Venus',
              detail: 'Venus shines as the brightest planet in our sky because thick, pale clouds reflect sunlight effortlessly—and through a Hogwarts telescope, it even shows crescent and gibbous phases like the Moon. Still, it sets within a few hours of dusk or rises shortly before dawn.',
            },
            {
              heading: 'Iron-Oxide Red Mars',
              detail: 'Orbiting just outside Earth, Mars climbs high into the midnight sky during opposition and glows an unmistakable rust-red. Fine iron-oxide dust—essentially ancient rust—blankets its deserts, making Mars easy to tell apart from cooler white planets.',
            },
            {
              heading: 'Absolute Solar Safety Rule',
              detail: 'Because Mercury and Venus always lurk near the rising or setting Sun, careless observers risk sweeping a telescope across the solar disk. Pointing brass optics anywhere near the Sun focuses blinding heat onto your eye, causing instant, permanent damage.',
            },
          ],
          pitfall: {
            mistake: 'Trying to chase Mercury or Venus with a telescope as the Sun climbs above the Highland hills.',
            correction: 'Stop all naked-lens viewing the moment dawn brightens the eastern ridge, and cap your scope before sunlight ever touches the objective glass.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Check Twilight Window',
              command: '/me places three brass planet tokens along concentric chalk rings drawn tightly around a central Sun candle',
            },
            {
              label: 'Audit Safety Caps',
              command: '/me moves along the desks checking that every student places their safety line well clear of the chalk dawn horizon',
            },
          ],
          activityTitle: 'Twilight vs. Midnight Orbit Match',
          setup: 'Using the concentric chalk orbit rings on the front table and blank planet cards at your desks, spend three minutes matching each inner planet to its appearance, color, and safe observing window.',
          steps: [
            'Place tokens for Mercury, Venus, and Mars on their correct tracks relative to Earth and the central Sun.',
            'Call out whether each planet can appear at midnight, only near twilight, and whether it shows Moon-like phases or a rust-red disk.',
            'Write one strict telescope safety rule beside Mercury and Venus on your parchment card and underline it twice.',
          ],
          stretchChallenge: 'Fast pairs may explain why Venus looks largest in a telescope when it forms a thin crescent rather than a tiny full disk.',
        },
        closing: {
          meCommands: [
            {
              label: 'Snuff Orbit Candle',
              command: '/me pinches out the central Sun candle cleanly and collects the copper planet models into a velvet pouch',
            },
          ],
          reviewQA: [
            {
              question: 'What gives Mars its unmistakable rust-red glow in the night sky?',
              answer: 'Fine iron-oxide dust covering its desert surface reflects sunlight with a deep reddish hue.',
            },
            {
              question: 'Why can you never spot Mercury or Venus high overhead at midnight?',
              answer: 'Both planets orbit closer to the Sun than Earth does, keeping them visually tethered near the dawn or dusk horizons.',
            },
          ],
          homework: 'Build a three-row inner-planet reference table listing Mercury, Venus, and Mars with columns for color, best viewing hours, and one telescope safety note.',
          takeaway: 'Inner orbits keep Mercury and Venus chained to twilight—respect solar safety, and look to midnight skies for iron-red Mars.',
        },
      },
      {
        id: 'as-12-6',
        title: 'Reading Hogwarts Star Charts',
        canon: 'Star-Charting Fundamentals · Parchment Inkwork',
        opening: {
          meCommands: [
            {
              label: 'Flick Red Lumos',
              command: '/me dims the tower sconces and casts a soft crimson-tinted wand beam across a blank parchment star map',
            },
            {
              label: 'Lift Chart Overhead',
              command: '/me raises a circular star chart overhead facing downward so its compass edges align with the painted ceiling',
            },
          ],
          hook: 'Every October, some poor first-year holds a Hogwarts star chart flat on their knees like a road map of Hogsmeade, sees East on the left, and storms up to my desk insisting the printer made a blunder. A star chart is not broken—you are simply meant to hold it above your head looking up at the dome of stars.',
          context: 'For first- and second-years, legible chartwork is half your practical mark in Astronomy. Learning sky orientation, magnitude dot-scaling, and dim red lighting right now turns messy midnight smudges into crisp parchment worthy of the tower archives.',
          warmupPrompt: {
            question: 'What happens to a star’s clarity at the exact moment it crosses the celestial meridian?',
            answer: 'It reaches its highest altitude of the night, shining through the thinnest layer of hazy horizon air for the sharpest telescopic view.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Dot Magnitude Scale',
              command: '/me dips an eagle quill neatly to ink four descending dot sizes along the chart margin legend',
            },
          ],
          points: [
            {
              heading: 'Inverted East-West Layout',
              detail: 'On a ground map you look down at Earth, so facing north puts West on your left and East on your right. When you tilt a star chart overhead to match the sky above you, North stays ahead while East swings to your left and West to your right.',
            },
            {
              heading: 'Magnitude Dot Sizing',
              detail: 'Astronomers measure star brightness by magnitude, where smaller numbers actually mean brighter stars—first-magnitude Vega far outshines fifth-magnitude faint stars. On parchment, scale your ink dots carefully so bright stars stand bold and faint stars stay tiny pinpricks.',
            },
            {
              heading: 'Red-Tinted Lumos Discipline',
              detail: 'Flashing a stark white Lumos across your parchment blinds your eyes instantly, forcing another twenty minutes in darkness before faint stars return. Always filter your wand tip through red parchment or a dim crimson charm so you can read ink without losing night vision.',
            },
            {
              heading: 'Meridian Peak Timing',
              detail: 'The meridian is the imaginary arc running straight from due north, overhead through the zenith, to due south. A star or planet crosses its sharpest, highest point of the night on the meridian, making that the prime moment to sketch fine detail.',
            },
          ],
          pitfall: {
            mistake: 'Shining bright white Lumos on your parchment mid-observation or holding your star chart flat on the parapet like a ground map.',
            correction: 'Keep a crimson-filtered light gentle on the page and lift the chart above your brow when matching constellations overhead.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Check Chart Orientation',
              command: '/me steps between desks lifting a student’s parchment overhead to show East clicking neatly onto the left side',
            },
            {
              label: 'Compare Dot Sizes',
              command: '/me holds a brass magnitude gauge beside two student charts, pointing out clean contrast between bright and faint stars',
            },
          ],
          activityTitle: 'Overhead Chart & Magnitude Ink Drill',
          setup: 'Each student receives a blank circular chart grid, a fine nib quill, and a dim red-glass desk candle. Over three minutes, we will orient the grid properly and ink a clean four-star magnitude legend.',
          steps: [
            'Label North at the top of your chart, then hold it overhead facing north to verify that East sits on your left and West on your right.',
            'Ink a four-step magnitude key in the lower corner, making Magnitude 1 large and crisp down to a pinprick for Magnitude 4.',
            'Plot three mock stars along the meridian arc using your dot scale, working only under the dim crimson candle glow.',
          ],
          stretchChallenge: 'Students who finish cleanly may add dashed lines linking the three stars into a miniature constellation and record its meridian crossing time.',
        },
        closing: {
          meCommands: [
            {
              label: 'Restore Amber Lanterns',
              command: '/me raises the warm amber wall lanterns gradually and waves a drying charm gently across wet parchment sheets',
            },
          ],
          reviewQA: [
            {
              question: 'Why are East and West swapped on a star chart compared to a map of Scotland?',
              answer: 'Because star charts are designed to be held overhead while looking upward into the sky rather than downward at the ground.',
            },
            {
              question: 'Why do astronomers use dim red light instead of white Lumos on the Astronomy Tower?',
              answer: 'Dim red light lets you read parchment notes without resetting your eyes’ dark-adapted night vision.',
            },
          ],
          homework: 'Complete one clean practice star chart showing North, South, East, West, the meridian line, and a properly scaled magnitude key.',
          takeaway: 'Hold your chart overhead, scale your ink dots to true magnitude, and guard your night vision under a gentle crimson glow.',
        },
      },
      {
        id: 'as-12-7',
        title: 'Solstice & Equinox Basics',
        canon: 'Seasonal Astronomy · Earth’s Axial Tilt',
        opening: {
          meCommands: [
            {
              label: 'Tilt Brass Globe',
              command: '/me tilts a brass Earth globe exactly 23.5 degrees toward a glowing candle flame in the center of the desk',
            },
            {
              label: 'Mark Solstice Dates',
              command: '/me pins four crimson ribbons along a chalk orbit ring to mark June, September, December, and March',
            },
          ],
          hook: 'When frost coats the Hogwarts battlements in January, almost every first-year guesses that Earth must be shivering miles farther from the Sun than it is in July. Yet Earth is actually closest to the Sun in early January—our freezing Highland winters come entirely from the 23.5-degree tilt of Earth’s axis.',
          context: 'Understanding solstices and equinoxes gives first- and second-years the real geometry behind the castle’s seasonal feasts, daylight shifts, and midnight tower schedules. Once you picture that tilted globe circling the candle, seasonal night lengths make instant sense.',
          warmupPrompt: {
            question: 'What single physical feature of Earth creates summer and winter across the hemispheres?',
            answer: 'Earth’s 23.5-degree axial tilt, which leans one hemisphere more directly toward the Sun while angling the opposite hemisphere away.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Orbit Tilted Axis',
              command: '/me carries the tilted brass globe halfway round the candle, keeping its north pole aimed steadily at the same wall',
            },
          ],
          points: [
            {
              heading: 'The 23.5-Degree Tilt',
              detail: 'Earth’s spin axis leans 23.5 degrees away from vertical and stays pointed toward Polaris all year long. When the northern hemisphere leans toward the Sun, sunlight strikes Scotland steeply for long, warm days; six months later it leans away into low, brief winter light.',
            },
            {
              heading: 'Summer and Winter Solstices',
              detail: 'The summer solstice around June 21 marks the longest day and shortest night in the northern sky, when the Sun climbs highest at noon. The winter solstice around December 21 brings the longest night—prized by astronomers for deep-dark observing—and the shortest daylight.',
            },
            {
              heading: 'Spring and Autumn Equinoxes',
              detail: 'Halfway between the solstices arrive the vernal equinox in March and the autumnal equinox in September. On those two dates, neither pole tilts toward the Sun, giving nearly equal hours of day and night across the globe.',
            },
            {
              heading: 'Wizarding Calendar Anchors',
              detail: 'From ancient megalithic circles to Hogwarts’s own protective renewals and seasonal banquets, wizarding traditions lock onto these four solar stations. Knowing when nights lengthen or shrink helps every student plan clear sky hours each term.',
            },
          ],
          pitfall: {
            mistake: 'Writing on an exam that winter freezes Hogwarts because Earth drifts farther from the Sun.',
            correction: 'State clearly that seasons come from Earth’s 23.5-degree axial tilt changing sunlight angle and day length—when Scotland freezes in December, Australia basks in summer.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Hold Solstice Alignment',
              command: '/me pauses the tilted globe at the winter corner so the candle flame grazes Scotland only briefly at a shallow slant',
            },
            {
              label: 'Question Desk Pairs',
              command: '/me circulates around the tables asking pairs to point which hemisphere leans into summer at each corner',
            },
          ],
          activityTitle: 'Four-Station Orbit & Tilt Check',
          setup: 'Using the central Sun candle and four chalk stations around the room, students will act as observers tracking Earth’s fixed tilt through one full year in three minutes.',
          steps: [
            'Stand at your desk and angle a quill at roughly 23.5 degrees toward the north wall—keep that tilt locked without twisting it.',
            'Call out the matching season in Scotland as the professor carries the globe to the June, September, December, and March ribbons.',
            'Quick-check aloud which two dates bring nearly equal day and night worldwide, then sketch the summer and winter tilt angles on parchment.',
          ],
          stretchChallenge: 'Quick students may explain why the North Pole experiences continuous daylight around the June solstice while Hogwarts enjoys twilight near midnight.',
        },
        closing: {
          meCommands: [
            {
              label: 'Park Brass Earth',
              command: '/me sets the tilted brass globe back onto its oak stand and snuffs the central orbit candle neatly',
            },
          ],
          reviewQA: [
            {
              question: 'On which two days of the year are day and night nearly equal across Earth?',
              answer: 'The spring (vernal) equinox in March and the autumn equinox in September.',
            },
            {
              question: 'What actually causes Earth’s seasons—distance from the Sun, or axial tilt?',
              answer: 'Earth’s 23.5-degree axial tilt, which alters both the angle of sunlight and the length of each day.',
            },
          ],
          homework: 'Draw a neat two-position diagram showing Earth’s 23.5-degree tilt on the June solstice and December solstice relative to a central Sun.',
          takeaway: 'Keep Earth’s 23.5-degree tilt aimed steadily at Polaris, and every solstice, equinox, and seasonal shift falls cleanly into place.',
        },
      },
      {
        id: 'as-12-8',
        title: 'Solar vs. Lunar Calendars',
        canon: 'Celestial Timekeeping · 365.25 vs. 29.5 Days',
        opening: {
          meCommands: [
            {
              label: 'Align Twin Calendars',
              command: '/me lays a twelve-month solar almanac flat beside a rotating circular 29.5-day brass lunar wheel',
            },
            {
              label: 'Tap Shifting Dates',
              command: '/me runs a finger down three consecutive years of full-moon dates to show them drifting backward across the page',
            },
          ],
          hook: 'Have you ever noticed why full-moon potion schedules—and even Muggle holidays like Easter—refuse to sit on the same calendar date two years running? Nature never bothered to make the Moon’s orbit divide cleanly into Earth’s trip around the Sun, leaving an awkward gap that has driven timekeepers mad for millennia.',
          context: 'First- and second-years must learn to read both solar and lunar clocks side by side. Whether you are planning a full-moon herb harvest or tracking Hogwarts term dates, juggling those two mismatched cycles prevents missed deadlines.',
          warmupPrompt: {
            question: 'How long does it take the Moon to pass from one Full Moon to the next?',
            answer: 'Roughly 29.5 days—making twelve lunar months slightly shorter than one solar year.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Spin Lunar Dial',
              command: '/me clicks the circular lunar wheel forward twelve notches, revealing an eleven-day gap short of a full solar ring',
            },
          ],
          points: [
            {
              heading: 'Solar Year vs. Lunar Month',
              detail: 'A solar year measures one complete orbit of Earth around the Sun—365.25 days, which is why we add a leap day every fourth year. By contrast, a synodic lunar month measures the 29.5 days between identical Moon phases, from one Full Moon to the next.',
            },
            {
              heading: 'The Eleven-Day Drift',
              detail: 'Multiply twelve lunar months of 29.5 days together and you reach only 354 days. That leaves an eleven-day mismatch against the 365.25-day solar year, causing lunar dates to march roughly eleven days earlier each solar year.',
            },
            {
              heading: 'Why Months Say Thirty Days',
              detail: 'Standard wall calendars stretch months to thirty or thirty-one days so seasons stay anchored to June solstices and December frosts. Because those civil months no longer follow the Moon, a single calendar month can occasionally hold two Full Moons—a "Blue Moon."',
            },
            {
              heading: 'Dual Wizarding Timekeeping',
              detail: 'Wizards rely on dual almanacs so neither tradition breaks: solar dates keep Hogwarts terms, exams, and harvest seasons lined up with the weather, while lunar wheels guarantee Potions Masters never miss an exact Full Moon.',
            },
          ],
          pitfall: {
            mistake: 'Assuming that if the Full Moon fell on the 14th of October this year, it will arrive on the 14th of October next year.',
            correction: 'Subtract roughly eleven days per solar year—or better yet, consult a current dual celestial almanac before scheduling any lunar-dependent magic.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Demonstrate 11-Day Shift',
              command: '/me marks October 14 in red chalk on a solar line and counts eleven days backward for the following year’s Full Moon',
            },
            {
              label: 'Verify Student Sums',
              command: '/me walks down the benches checking parchment arithmetic as students subtract eleven-day lunar drifts across three years',
            },
          ],
          activityTitle: 'Eleven-Day Drift Calculation Drill',
          setup: 'With a solar date strip and a 29.5-day lunar wheel sketch at each desk, spend three minutes calculating how lunar dates slide across solar calendars.',
          steps: [
            'Verify aloud how many days sit in twelve lunar months (354 days) and subtract that total from a 365-day solar year.',
            'Suppose a Full Moon arrives on October 20 this term; estimate roughly what solar date the corresponding Full Moon hits next autumn.',
            'Note on your slate one Hogwarts task that needs the solar calendar and one that strictly requires the lunar wheel.',
          ],
          stretchChallenge: 'Quick students may explain why leap years exist on the solar calendar and what happens if a Potions Master ignores the extra quarter-day over decades.',
        },
        closing: {
          meCommands: [
            {
              label: 'Close Brass Almanac',
              command: '/me clasps the twin solar-and-lunar brass almanac shut and sets it squarely atop the oak lectern',
            },
          ],
          reviewQA: [
            {
              question: 'Roughly how many days make up one complete lunar phase cycle?',
              answer: 'About 29.5 days from one Full Moon to the next.',
            },
            {
              question: 'Why must Potions Masters keep a lunar calendar alongside a standard solar one?',
              answer: 'Because twelve lunar months total only 354 days, drifting 11 days off the solar year and shifting full-moon brewing dates every month.',
            },
          ],
          homework: 'Write a crisp half-page calendar note explaining the 11-day drift between 12 lunar months and a solar year, with one Hogwarts example for each calendar.',
          takeaway: 'Solar calendars anchor the seasons, lunar wheels anchor magic’s tides—keeping both side by side saves you from that 11-day drift.',
        },
      },
      {
        id: 'as-12-9',
        title: 'Observing Saturn’s Rings',
        canon: 'Outer Planet Observation · Ice & Rock Rings',
        opening: {
          meCommands: [
            {
              label: 'Display Ringed Sketch',
              command: '/me props a crisp charcoal-and-gold drawing of tilted Saturn against the brass stand beside the telescope',
            },
            {
              label: 'Pin Titan Marker',
              command: '/me taps a tiny amber pinprick inked just outside Saturn’s ring plane on the demonstration chart',
            },
          ],
          hook: 'No matter how often I teach first-years, I never tire of the quiet gasp someone lets out the very first second Saturn’s golden rings snap into focus inside a brass eyepiece. Unlike flat smudges in old textbooks, Saturn looks like a miniature carved jewel floating in ink-black velvet.',
          context: 'First- and second-years learn Saturn both as a triumph of steady telescope handling and as a lesson in outer-planet structure. Spotting the dark Cassini gap and catching faint amber Titan beside the rings proves your focusing skill has truly matured.',
          warmupPrompt: {
            question: 'What are Saturn’s famous rings actually made of—solid golden hoops, gas, or something else?',
            answer: 'Billions of individual ice crystals, frost-coated stones, and rocky boulders orbiting swiftly around Saturn’s equator.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tilt Ring Model',
              command: '/me tilts a paper-ringed brass globe gently forward and backward to mimic Saturn’s changing view from Earth',
            },
          ],
          points: [
            {
              heading: 'Billions of Ice Particles',
              detail: 'From miles away Saturn’s rings look like solid porcelain plates, yet up close they consist of billions of separate water-ice chunks and rocky fragments ranging from dust grains to house-sized boulders. Bright water ice reflects sunlight so cleanly that even modest Hogwarts scopes catch their sheen.',
            },
            {
              heading: 'Changing Ring Tilt Angle',
              detail: 'Like Earth, Saturn spins on a tilted axis—about 27 degrees—while taking nearly thirty years to orbit the Sun. Some years Earth looks down on wide-open rings, while roughly every fifteen years the razor-thin ring plane turns edge-on and nearly vanishes.',
            },
            {
              heading: 'Golden Pinpoint Moon Titan',
              detail: 'Saturn hosts dozens of moons, yet one outshines the rest in a student brass telescope: Titan. Larger than the planet Mercury and wrapped in thick orange haze, Titan shines as a steady amber pinpoint hovering just outside the rings.',
            },
            {
              heading: 'Delicate High-Power Framing',
              detail: 'Because Saturn lies nearly twice as far away as Jupiter, Earth’s rotation sweeps it rapidly out of a narrow high-power eyepiece. Keep boots clear of the tripod legs and nudge only the slow-motion tracking dial as you sketch.',
            },
          ],
          pitfall: {
            mistake: 'Grabbing the brass telescope barrel with both hands to steady yourself while leaning toward the eyepiece.',
            correction: 'Keep hands lightly poised beside the focus wheel without leaning weight on the tripod, or Saturn’s rings will vault straight out of view.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Center Ring Target',
              command: '/me nudges the slow-motion brass rod until the tilted Saturn target sits cleanly in the center of the scope crosshairs',
            },
            {
              label: 'Review Ring Proportions',
              command: '/me pauses beside students’ parchment desks, checking that drawn rings wrap evenly behind and in front of the globe',
            },
          ],
          activityTitle: 'Hands-Off Tracking & Ring Sketch',
          setup: 'Working in pairs behind the scopes or tilted tabletop ring models, spend three minutes focusing cleanly on Saturn, logging Titan’s offset, and sketching accurate ring proportions.',
          steps: [
            'Peer through the eyepiece with hands completely off the tripod legs and refine focus until the gap between planet and rings reads sharply.',
            'Identify which side of Saturn holds Titan’s amber pinpoint and note its distance relative to the ring width.',
            'Draw Saturn’s globe and oval rings on parchment, shading where the rings pass in front of the planet and vanish behind it.',
          ],
          stretchChallenge: 'Students who finish cleanly may sketch a second miniature view showing how Saturn would look during an edge-on "ring-plane crossing" year.',
        },
        closing: {
          meCommands: [
            {
              label: 'Secure Tracking Rod',
              command: '/me locks the brass telescope’s slow-motion rod and folds the tilted Saturn chart neatly beside the lectern',
            },
          ],
          reviewQA: [
            {
              question: 'What are Saturn’s rings made of?',
              answer: 'Billions of individual ice particles and rocky fragments orbiting Saturn’s equator.',
            },
            {
              question: 'What is the name of Saturn’s largest moon, visible as an amber pinpoint in Hogwarts scopes?',
              answer: 'Titan.',
            },
          ],
          homework: 'Produce a labeled ink sketch of Saturn showing its tilted ice-and-rock rings, ring shadow on the globe, and the position of Titan.',
          takeaway: 'Light hands on the brass focus wheel reveal Saturn’s icy rings and golden Titan in crisp, unforgettable clarity.',
        },
      },
      {
        id: 'as-12-10',
        title: 'Light Pollution & Castle Wards',
        canon: 'Highland Observing · Dark-Sky Preservation',
        opening: {
          meCommands: [
            {
              label: 'Gesture Over Highlands',
              command: '/me steps toward the open tower arch, sweeping a hand across the velvety pitch-black silhouette of the Scottish Highlands',
            },
            {
              label: 'Shield Torch Flame',
              command: '/me cups a brass sconce hood downward so the torch casts warm amber onto the flagstones while leaving the sky dark',
            },
          ],
          hook: 'Step onto a London street at midnight and you might count two dozen stubborn stars drowning in orange haze; step onto this tower above the Black Lake and the Milky Way spills across the sky like crushed silver. Hogwarts owes that miracle to remote Highland hills—and to ancient castle wards that keep stray glare off our glass.',
          context: 'As first- and second-years wrap up your foundational astronomy year, dark-sky discipline protects both your eyesight and everyone else’s charts. Learning how castle wards and pupil adaptation work makes every future night watch effortless.',
          warmupPrompt: {
            question: 'Why can you spot ten times more faint stars from the Astronomy Tower than from a busy city street?',
            answer: 'Highland hills block distant urban skyglow, and Hogwarts’s downward-hooded lights leave the overhead sky ink-black so faint stars stand out.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Time Dark Adaptation',
              command: '/me taps a small brass hourglass beside a diagram comparing a constricted pupil with a wide dark-adapted eye',
            },
          ],
          points: [
            {
              heading: 'Highland Dark-Sky Sanctuary',
              detail: 'City streetlamps scatter upward mist and dust into a glowing veil called light pollution, erasing faint constellations and nebulae. Nestled deep in the Scottish Highlands far from Muggle cities, Hogwarts sits under some of the darkest natural skies in Britain.',
            },
            {
              heading: 'Downward-Charmed Tower Torches',
              detail: 'Look closely at the iron sconces along the Astronomy Tower stairs and battlements: they are charmed and hooded to throw amber light strictly downward onto stone steps. That prevents harsh glare from bouncing off telescope brass or washing out overhead stars.',
            },
            {
              heading: 'Twenty-Minute Pupil Adaptation',
              detail: 'Walking straight out of a blazing Great Hall feast onto the tower leaves you nearly blind to faint stars. Human eyes need roughly twenty minutes in deep darkness for pupils to widen fully and sensitive rod cells to reach peak night vision.',
            },
            {
              heading: 'Protecting Shared Night Vision',
              detail: 'One careless flash of bright white wandlight on the parapet ruins twenty minutes of dark adaptation for every student within thirty paces. Keep hoods down, torches shielded, and any scroll-reading strictly under dim red light.',
            },
          ],
          pitfall: {
            mistake: 'Flicking a bright white Lumos to hunt for a dropped quill on the tower floor mid-observation.',
            correction: 'Wait quietly, feel gently along the stone, or ask a partner for a dim red-filtered beam—never flood a dark observing deck with white light.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lower Sconce Hoods',
              command: '/me taps two front lanterns with a wand so their light dims to a soft floor-level glow across the stone tiles',
            },
            {
              label: 'Observe Pupil Shift',
              command: '/me walks quietly past desks reminding students to rest their eyes in darkness before counting faint test stars',
            },
          ],
          activityTitle: 'Dark-Adaptation & Skyglow Audit',
          setup: 'With the classroom lights dimmed low and only shielded downward glow left on the floor, spend three minutes auditing light hazards and testing how darkness reveals faint details.',
          steps: [
            'Spot and call out three light sources on a castle night walk that could spoil a tower observation unless shielded downward.',
            'Rest your eyes toward the darkened ceiling banner for ninety quiet seconds and notice how previously invisible faint chalk dots begin appearing.',
            'Record the 20-minute adaptation rule and one strict tower-etiquette promise at the bottom of your observing sheet.',
          ],
          stretchChallenge: 'Early finishers may design an improved hooded-lantern charm for the Greenhouse paths that keeps Herbology safe without glowing upward toward the Astronomy Tower.',
        },
        closing: {
          meCommands: [
            {
              label: 'Raise Gentle Light',
              command: '/me lifts the amber room lamps slowly back to full warmth so students can gather their ink and parchment comfortably',
            },
          ],
          reviewQA: [
            {
              question: 'Roughly how many minutes in darkness do human eyes require to reach peak night vision?',
              answer: 'About twenty minutes without bright white light.',
            },
            {
              question: 'Why are Hogwarts’s outdoor torches charmed and hooded to shine strictly downward?',
              answer: 'To illuminate paths safely without creating upward glare or ruining students’ dark-adapted night vision on the Astronomy Tower.',
            },
          ],
          homework: 'Keep a brief night-vision log: sit quietly in a dim room or by a dark window for ten minutes and list how many more faint stars appear at minute ten than minute one.',
          takeaway: 'Downward-shielded wards and twenty patient minutes in darkness unlock the deepest wonders of the Highland sky.',
        },
      },
    ],
    y34: [
      {
        id: 'as-34-1',
        title: 'Planetary Conjunctions & Retrogrades',
        canon: 'Planetary Motion · Mars ("Bringer of War") & Saturn',
        opening: {
          meCommands: [
            {
              label: 'Trace Chalk Loop',
              command: '/me draws a sweeping chalk S-curve across the star board to trace Mars’s apparent backward drift among background stars',
            },
            {
              label: 'Pair Brass Planets',
              command: '/me slides tiny brass tokens of Mars and Saturn close together on the ecliptic rail until they nearly touch',
            },
          ],
          hook: 'Most nights, outer planets creep steadily eastward across the constellations like patient travelers—until suddenly Mars slows down, halts, marches backward for weeks, and loops forward again. Ancient wizards took that backward dance alongside a fiery Mars-Saturn conjunction as a chilling omen of war, yet the true cause is pure geometry.',
          context: 'For third- and fourth-years building toward O.W.L. sky charts, plotting conjunctions and retrograde loops separates careful astronomers from panicking novices. Examiners expect you to explain why retrograde is an optical illusion and label every weekly position cleanly.',
          warmupPrompt: {
            question: 'Why did ancient stargazers nickname Mars the "Bringer of War," and what happens during a planetary conjunction?',
            answer: 'Its blood-red iron glow suggested battlefields to ancient seers, while a conjunction occurs whenever two planets appear visually close together in our sky.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Align Line of Sight',
              command: '/me stretches a taut crimson cord from an inner Earth marker past an outer Mars token to the distant chalk stars',
            },
          ],
          points: [
            {
              heading: 'Visual Planetary Conjunctions',
              detail: 'A conjunction happens whenever two celestial bodies—such as Mars and Saturn, or Jupiter and Venus—share nearly the same sky longitude as seen from Earth. Even though millions of miles separate them in space, they gleam side by side in a single telescope field.',
            },
            {
              heading: 'The Retrograde Overtake Illusion',
              detail: 'Planets never slam on cosmic brakes or reverse direction in space. Retrograde motion occurs naturally whenever faster inner Earth overtakes a slower outer planet like Mars on the inside lane, making Mars appear to drift backward against faraway stars.',
            },
            {
              heading: 'Opposition and Peak Brightness',
              detail: 'Right in the middle of Mars’s retrograde loop comes opposition—when Earth sits directly between the Sun and Mars. At opposition Mars rides highest at midnight and shines brightest and largest of the entire two-year cycle.',
            },
            {
              heading: 'Dated Weekly Charting',
              detail: 'Because a retrograde path doubles back over itself like a ribbon, an undated plot turns into an unreadable tangle within a month. Always ink exact observation dates beside every planetary dot so the forward-stop-backward-forward sequence reads unmistakably.',
            },
          ],
          pitfall: {
            mistake: 'Drawing a retrograde loop on a star chart without writing weekly dates beside each plotted dot, or claiming Mars physically reverses its orbit.',
            correction: 'Explain retrograde clearly as Earth overtaking an outer planet on an inner track, and stamp neat day-month labels beside every dot along the loop.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Walk Concentric Orbits',
              command: '/me invites two volunteers into chalk orbit rings to walk at steady inner and outer paces while holding a sight-line string',
            },
            {
              label: 'Check Loop Labels',
              command: '/me inspects student parchment plots, verifying that every vertex along the backward Mars loop carries an exact date',
            },
          ],
          activityTitle: 'Living Orbit Retrograde Walk',
          setup: 'Two students walk concentric chalk circles at the front of the room while the rest track the sight-line string against numbered wall stars for three minutes.',
          steps: [
            'Watch the inner walker (Earth) overtake the slower outer walker (Mars) and call out the exact second the string’s shadow sweeps backward on the star wall.',
            'Plot five numbered positions on your parchment—two before the overtake, one at opposition, and two after—connecting them in a smooth S-loop.',
            'Label the exact point where Mars reaches closest opposition to Earth and mark a Mars-Saturn visual conjunction along the ecliptic line.',
          ],
          stretchChallenge: 'Quick students may explain why inner planets like Mercury and Venus also show retrograde motion as they overtake Earth from the inside lane.',
        },
        closing: {
          meCommands: [
            {
              label: 'Coil Sight-Line Cord',
              command: '/me winds the crimson sight-line cord smoothly around a wooden spool and sets the brass planet tokens aside',
            },
          ],
          reviewQA: [
            {
              question: 'Does Mars actually reverse its orbital direction around the Sun during retrograde motion?',
              answer: 'No—retrograde is an apparent optical illusion caused by faster Earth overtaking slower Mars on an inner orbit.',
            },
            {
              question: 'What defines a planetary conjunction in Earth’s night sky?',
              answer: 'Two planets appearing close together along the same line of sight from Earth, despite vast real distances between them.',
            },
          ],
          homework: 'Plot a clean seven-week retrograde loop for Mars on graph parchment with dated dots, directional arrows, and a short note explaining the overtake geometry.',
          takeaway: 'Retrograde loops are simply Earth lapping an outer neighbor—date every coordinate cleanly and the sky’s backward dance makes perfect sense.',
        },
      },
      {
        id: 'as-34-2',
        title: 'The Black Family Star-Naming Tradition',
        canon: 'Wizarding Heraldry in the Sky · Sirius, Bellatrix, Regulus, Orion',
        opening: {
          meCommands: [
            {
              label: 'Unroll Gold-Inked Map',
              command: '/me unrolls a parchment sky chart with Sirius, Bellatrix, Regulus, Orion, and Draco circled in gleaming gold ink',
            },
            {
              label: 'Tap Family Crest',
              command: '/me sets a silver-bordered replica of the Black family tapestry border beside the constellation guide',
            },
          ],
          hook: 'Most wizarding families carve their names onto silver goblets or manor gates—the Noble and Most Ancient House of Black wrote their family tree straight across the winter sky. Step out onto the tower in January and you can trace Sirius, Bellatrix, Regulus, Orion, and winding Draco gleaming overhead in a single sweep.',
          context: 'Third- and fourth-years entering O.W.L. constellation drills find these historic wizarding names an unforgettable anchor. Knowing each star’s exact constellation, color, and rank in brightness locks down easy marks on both written papers and tower practicals.',
          warmupPrompt: {
            question: 'Which star in Canis Major holds the title of brightest star in Earth’s entire night sky?',
            answer: 'Sirius, the blazing blue-white "Dog Star" at the heart of Canis Major.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Connect Orion-Sirius Line',
              command: '/me sweeps a brass pointer across the sky map from Orion’s left shoulder straight down to blazing Sirius',
            },
          ],
          points: [
            {
              heading: 'Sirius the Blazing Dog Star',
              detail: 'Anchored in Canis Major—the Great Dog—Sirius shines brighter than any other star in Earth’s night sky at magnitude minus 1.46. Its fierce blue-white twinkle low over the southern Highland ridges makes it unmistakable once you follow Orion’s Belt downward.',
            },
            {
              heading: 'Bellatrix on Orion’s Shoulder',
              detail: 'Named from the Latin for "female warrior," blue-white Bellatrix marks the upper-left shoulder of Orion the Hunter as viewed from Scotland, balancing ruddy Betelgeuse on the opposite shoulder. Together with Orion himself, these names anchor the finest winter figure in the sky.',
            },
            {
              heading: 'Regulus Heart of Leo',
              detail: 'Look eastward in spring for the backward question-mark Sickle of Leo the Lion, and at its base gleams Regulus—literally "Little King." Regulus sits almost squarely upon the ecliptic path, meaning the Moon and bright planets frequently glide right past it.',
            },
            {
              heading: 'Draco Coiled Around North',
              detail: 'Unlike winter stars Sirius and Orion that vanish below the horizon by summer, Draco the Dragon coils endlessly between Ursa Major and Ursa Minor. From the Astronomy Tower, Draco stays visible every clear midnight of the year.',
            },
          ],
          pitfall: {
            mistake: 'Confusing Sirius the Dog Star with the three stars of Orion’s Belt, or placing Regulus inside Orion instead of Leo.',
            correction: 'Trace Orion’s Belt downward to the left to find Sirius inside Canis Major, keep Bellatrix on Orion’s shoulder, and save Regulus for the heart of spring’s Leo.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Call Constellation Cues',
              command: '/me holds up silver constellation cards one by one—Canis Major, Orion, Leo, Draco—waiting for crisp star matches',
            },
            {
              label: 'Audit Star Placements',
              command: '/me leans beside paired students checking that Bellatrix sits on the right shoulder on overhead charts and not the belt',
            },
          ],
          activityTitle: 'Heraldry Constellation Rapid-Match',
          setup: 'Using unlabeled star-field cards for Canis Major, Orion, Leo, and Draco, spend three minutes matching each Black-tradition star to its exact home and position.',
          steps: [
            'Answer aloud as the professor flashes each constellation card, calling out Sirius, Bellatrix, Regulus, or Draco’s head stars.',
            'Mark Bellatrix on Orion’s shoulder, draw the diagonal guide from Orion’s Belt to Sirius in Canis Major, and circle Regulus at Leo’s chest.',
            'Note beside each star whether it is circumpolar from Hogwarts or seasonal to winter and spring.',
          ],
          stretchChallenge: 'Students who finish cleanly may identify two additional Black-family celestial names—such as Andromeda, Cygnus, or Cassiopeia—and locate them on the wall globe.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Heraldry Chart',
              command: '/me secures the gold-inked constellation chart with a black velvet ribbon and stores the silver cards',
            },
          ],
          reviewQA: [
            {
              question: 'Which star in Canis Major outshines every other star in Earth’s night sky?',
              answer: 'Sirius, the bright blue-white Dog Star.',
            },
            {
              question: 'Where do Bellatrix and Regulus sit on the celestial map?',
              answer: 'Bellatrix marks Orion’s shoulder ("Female Warrior"), while Regulus ("Little King") anchors the heart of Leo.',
            },
          ],
          homework: 'Plot Orion, Canis Major, and Leo on a blank seasonal star sheet, boxing Sirius, Bellatrix, and Regulus in gold ink with one Latin meaning beside each.',
          takeaway: 'Link Sirius to Canis Major, Bellatrix to Orion, Regulus to Leo, and Draco to the pole, and four vital O.W.L. constellations stay locked in memory.',
        },
      },
      {
        id: 'as-34-3',
        title: 'Eclipses & Ancient Rituals',
        canon: 'Ancient Celestial Alignments · Solar & Lunar Eclipses',
        opening: {
          meCommands: [
            {
              label: 'Cast Coin Shadow',
              command: '/me passes a small wooden coin between a glowing candle and a brass globe so a crisp shadow creeps across Britain',
            },
            {
              label: 'Place Dark Filter',
              command: '/me sets a pair of dark-charmed eclipse viewing spectacles squarely beside the stone circle diagram',
            },
          ],
          hook: 'Long before brass telescopes arrived at Hogwarts, ancient wizards hauled towering megaliths across windswept moors to align with solstices and track the dreaded shadow of an eclipse. Today we know an eclipse is no dragon swallowing the Sun—yet total alignments still happen so briefly that ritual timing leaves zero margin for error.',
          context: 'Third- and fourth-years must grasp both the exact lunar phases required for solar and lunar eclipses and the ancient observatories built to predict them. O.W.L. questions love testing why eclipses do not happen every single month.',
          warmupPrompt: {
            question: 'Which type of eclipse can only ever occur during a Full Moon—solar or lunar?',
            answer: 'A lunar eclipse, because Earth must sit directly between the Sun and the Moon to cast its shadow across the lunar face.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tilt Lunar Ring',
              command: '/me angles a brass wire lunar-orbit hoop five degrees off the flat table plane to show why shadows miss most months',
            },
          ],
          points: [
            {
              heading: 'Solar vs. Lunar Geometry',
              detail: 'A solar eclipse happens at New Moon when the Moon passes directly between Earth and the Sun, casting a narrow shadow path across Earth’s daytime side. A lunar eclipse occurs at Full Moon when Earth steps directly between the Sun and Moon, plunging the Moon into Earth’s shadow.',
            },
            {
              heading: 'Why Eclipses Are Rare',
              detail: 'If the Moon orbited on the exact same flat plane as Earth around the Sun, we would witness two eclipses every single month. Because the Moon’s track tilts roughly five degrees, its shadow usually passes cleanly above or below Earth except at rare crossing nodes.',
            },
            {
              heading: 'Copper Blood Moon Light',
              detail: 'During a total lunar eclipse, the Moon does not vanish black—it glows deep coppery crimson. Earth’s atmosphere acts like a giant curved lens, scattering away blue wavelengths while bending warm red sunset light straight onto the shadowed lunar surface.',
            },
            {
              heading: 'Fleeting Totality Windows',
              detail: 'While a lunar eclipse can linger in totality for over an hour, a total solar eclipse lasts at most a few breathless minutes along a narrow ribbon of ground. Ancient stone circles helped wizard-astronomers predict those fleeting windows years ahead.',
            },
          ],
          pitfall: {
            mistake: 'Glancing upward at a partial solar eclipse with the naked eye or through an unfiltered brass telescope.',
            correction: 'Never look at an unshielded solar disk—use only Ministry-certified charmed dark-glass filters or project the Sun’s image safely onto white parchment.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Demonstrate Pinhole Cast',
              command: '/me holds a pierced parchment card beneath a bright lamp to cast a crisp, safe disk of light onto a lower slate',
            },
            {
              label: 'Verify Alignment Diagrams',
              command: '/me circulates around the desks checking that students place Moon-between-Earth-Sun for solar and Earth-in-middle for lunar',
            },
          ],
          activityTitle: 'Shadow-Node & Safe Viewing Lab',
          setup: 'Using three desk tokens (Sun, Earth, Moon) and a pierced card for pinhole projection, spend three minutes modeling both eclipses and testing node alignment.',
          steps: [
            'Arrange the three tokens in order for a solar eclipse and verify aloud which lunar phase it requires (New Moon).',
            'Swap the alignment to model a total lunar eclipse and explain to your partner why the Moon glows copper-red instead of pitch black.',
            'Practice casting a crisp bright image through your pierced parchment card onto a white slate—demonstrating zero eye-to-lamp contact.',
          ],
          stretchChallenge: 'Quick pairs may sketch the dark inner umbra and pale outer penumbra cones behind Earth to distinguish a total lunar eclipse from a penumbral graze.',
        },
        closing: {
          meCommands: [
            {
              label: 'Collect Dark Spectacles',
              command: '/me gathers the charmed dark-glass filters into a lined oak box and caps the brass alignment globe',
            },
          ],
          reviewQA: [
            {
              question: 'Why does the Moon turn coppery red during a total lunar eclipse?',
              answer: 'Earth’s atmosphere bends and filters sunlight around our planet’s rim, bathing the shadowed Moon in red sunset light.',
            },
            {
              question: 'Why do solar and lunar eclipses not happen every single month?',
              answer: 'The Moon’s orbit is tilted about five degrees relative to Earth’s orbit around the Sun, so shadows usually miss above or below.',
            },
          ],
          homework: 'Draw a twin side-by-side diagram contrasting Solar Eclipse (New Moon) and Lunar Eclipse (Full Moon), labeling umbra, penumbra, and safe viewing notes.',
          takeaway: 'Five degrees of orbital tilt make eclipses rare jewels—master their alignments, and never meet sunlight with unprotected eyes.',
        },
      },
      {
        id: 'as-34-4',
        title: 'Orion, Canis Major & Draco Lore',
        canon: 'Winter & Circumpolar Myth · Star Lore',
        opening: {
          meCommands: [
            {
              label: 'Trace Winter Belt',
              command: '/me sweeps a soft wand spark across three bright diagonal stars on the winter dome, then drops down-left to Sirius',
            },
            {
              label: 'Contrast Star Lanterns',
              command: '/me places a ruddy amber lantern beside a fierce blue-white lamp to represent Betelgeuse and Rigel',
            },
          ],
          hook: 'Step onto the tower on a crisp December night and one giant hourglass figure seizes the southern sky immediately: Orion the Hunter, belt buckled tight with three brilliant stars, trailed by his faithful hound Canis Major while Draco the Dragon coils guard over the northern pole behind you.',
          context: 'For third- and fourth-years, Orion acts as the winter sky’s master signpost. Once you read star colors and follow Orion’s Belt like an arrow, half a dozen neighboring constellations unlock effortlessly during timed O.W.L. practicals.',
          warmupPrompt: {
            question: 'Which blazing red supergiant marks Orion’s upper shoulder opposite blue-white Rigel?',
            answer: 'Betelgeuse, whose deep orange-red color stands out clearly even without a telescope.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Outline Hunter Hourglass',
              command: '/me links seven chalk stars into Orion’s broad shoulders, narrow three-star waist, and bright twin feet',
            },
          ],
          points: [
            {
              heading: 'Betelgeuse vs. Rigel Contrast',
              detail: 'Orion’s hourglass frame showcases two rival giants of strikingly different color. Upper-left Betelgeuse glows warm rust-red as a cool, swollen red supergiant, while lower-right Rigel blazes fierce blue-white as an extraordinarily hot young supergiant.',
            },
            {
              heading: 'Orion’s Belt Signpost',
              detail: 'Three crisp blue-white stars—Alnitak, Alnilam, and Mintaka—march in a tight, unmistakable diagonal row across Orion’s waist. Follow that line downward and to the left and your eye crashes straight into blazing Sirius at the collar of Canis Major.',
            },
            {
              heading: 'Canis Major and Winter Skies',
              detail: 'Below and east of Orion bounds Canis Major, anchored by Sirius and framed by bright lower stars forming the hound’s forelegs and tail. Because Orion and Canis Major ride southern winter paths, they shine brightest from November through March.',
            },
            {
              heading: 'Draco’s Circumpolar Vigil',
              detail: 'While winter hunters march across the south and vanish by summer, Draco winds patiently between the Big Dipper and Little Dipper all year. Its four-star diamond head inspired medieval wizarding crests long before Hogwarts banners were stitched.',
            },
          ],
          pitfall: {
            mistake: 'Ignoring star color when labeling Orion’s corners, accidentally swapping Betelgeuse and Rigel on dark winter charts.',
            correction: 'Always look for warmth versus ice: rusty-orange Betelgeuse anchors the upper shoulder above the belt, while brilliant blue-white Rigel marks the opposite lower foot.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Guide Wand Trace',
              command: '/me calls out shoulder, belt, and foot cues while sweeping a wand smoothly down from Mintaka to Sirius',
            },
            {
              label: 'Check Color Notes',
              command: '/me steps down the rows verifying students have labeled Betelgeuse red-orange and Rigel blue-white on their winter charts',
            },
          ],
          activityTitle: 'Hunter-to-Hound Sky Hop',
          setup: 'Using unlabeled winter star-field sheets and colored chalk pencils (red and blue), spend three minutes connecting Orion, hopping to Canis Major, and circling Draco’s poleward coils.',
          steps: [
            'Draw Orion’s hourglass, shading Betelgeuse in warm red-orange at the upper shoulder and Rigel in sharp blue at the lower opposite corner.',
            'Ink the three stars of Orion’s Belt and extend a dashed arrow down-left directly onto Sirius in Canis Major.',
            'Trace Draco’s winding spine between the two Dippers on the northern inset map, marking its four-star lozenge head.',
          ],
          stretchChallenge: 'Quick students may extend Orion’s Belt upward and to the right instead of down-left to identify the red giant Aldebaran in Taurus.',
        },
        closing: {
          meCommands: [
            {
              label: 'Dim Colored Lamps',
              command: '/me clicks off the red and blue demonstration lamps and rolls the winter sky banner cleanly onto its rack',
            },
          ],
          reviewQA: [
            {
              question: 'Which bright red supergiant sits at Orion’s upper shoulder?',
              answer: 'Betelgeuse, contrasting sharply with blue-white Rigel at Orion’s opposite foot.',
            },
            {
              question: 'How do you use Orion’s Belt to locate Canis Major in seconds?',
              answer: 'Follow the line of the three belt stars downward and to the left straight to Sirius, Canis Major’s brightest star.',
            },
          ],
          homework: 'Produce a labeled winter-and-pole sketch pairing Orion and Canis Major in the south with circumpolar Draco in the north, noting star colors for Betelgeuse, Rigel, and Sirius.',
          takeaway: 'Color separates Betelgeuse from Rigel, Orion’s Belt points straight to Sirius, and Draco keeps endless watch above the pole.',
        },
      },
      {
        id: 'as-34-5',
        title: 'Comets & Wizarding Omens',
        canon: 'Solar System Visitors · Dirty Snowballs & Solar Wind',
        opening: {
          meCommands: [
            {
              label: 'Sketch Sweeping Comet',
              command: '/me draws a blazing Sun on the left side of the slate and sketches a comet whose glowing tail streams strictly rightward',
            },
            {
              label: 'Hold Ice-Dust Chunk',
              command: '/me lifts a dark, pitted lump of frozen charcoal-dusted ice on a brass tray to illustrate a comet’s solid nucleus',
            },
          ],
          hook: 'When a sudden bright comet slashed across European skies in past centuries, terrified wizards locked their shutters convinced a plague or dark lord was riding a fiery sword. Only patient astronomers proved that comets are not fiery swords at all—they are icy wanderers obeying strict elliptical orbits.',
          context: 'Third- and fourth-years must separate thrilling folklore from physical comet behavior on O.W.L. diagrams. One wrong arrow on a comet’s tail costs immediate marks, because solar wind obeys physics rather than dramatic artist guesses.',
          warmupPrompt: {
            question: 'Which direction does a comet’s glowing tail always point—behind its flight path, or away from the Sun?',
            answer: 'Always away from the Sun, pushed outward by sunlight pressure and solar wind regardless of which way the comet is traveling.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Blow Chalk Ribbon',
              command: '/me blows gently across a silk ribbon from a central candle toward a moving comet bead so the ribbon streams outward',
            },
          ],
          points: [
            {
              heading: 'Icy Dirty-Snowball Structure',
              detail: 'Far out in the freezing outer Solar System, a comet is nothing more than a dark, rugged lump of water ice, frozen gases, dust, and grit—often nicknamed a "dirty snowball." Only when its elongated orbit swings close to the Sun does solar heat wake it up.',
            },
            {
              heading: 'Coma and Twin Tails',
              detail: 'As sunlight warms the frozen nucleus, ice turns straight into gas, wrapping the core in a glowing hazy cloud called a coma. Radiation pressure and charged particles streaming off the Sun—the solar wind—then sweep gas and dust outward into long luminous tails.',
            },
            {
              heading: 'Tail Always Faces Outward',
              detail: 'Even when a comet has already whipped around the Sun and is heading back out toward deep space, its tail still points strictly away from the Sun—meaning the tail actually leads ahead of the retreating nucleus like wind blowing a cloak forward.',
            },
            {
              heading: 'Predictable Periodic Returns',
              detail: 'Periodic comets follow long, stretched elliptical loops that bring them back past Earth on reliable schedules decades apart. Once astronomers measure three clean coordinates of a comet’s arc, prophecy vanishes and mathematics forecasts its return to the week.',
            },
          ],
          pitfall: {
            mistake: 'Drawing a comet’s tail trailing neatly behind its orbital path like smoke from the Hogwarts Express.',
            correction: 'Always draw a straight guide ray from the Sun through the comet’s head and extend the tail directly outward along that anti-solar ray.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Plot Comet Ellipse',
              command: '/me draws a narrow chalk ellipse looping tightly past a central yellow Sun and marks four comet positions along the curve',
            },
            {
              label: 'Check Anti-Solar Tails',
              command: '/me walks past desks laying a straight ruler from students’ Sun circles through each comet head to verify tail direction',
            },
          ],
          activityTitle: 'Solar-Wind Tail Vector Drill',
          setup: 'On a pre-printed elliptical orbit sheet showing the Sun near one end and four comet positions (approaching, perihelion, departing, deep space), spend three minutes sketching accurate tails.',
          steps: [
            'Place a straightedge from the Sun’s center through Comet Position 1 and lightly sketch its tail pointing strictly outward away from the Sun.',
            'Repeat for Positions 2 and 3—noticing carefully that as the comet retreats after perihelion, the tail points ahead of its motion.',
            'Leave Position 4 far out in deep freeze tail-less, writing one sentence explaining why no coma forms far from solar heat.',
          ],
          stretchChallenge: 'Early finishers may add a slight curve to the heavier dust tail alongside the straight blue-tinted ion gas tail.',
        },
        closing: {
          meCommands: [
            {
              label: 'Set Ice Tray Aside',
              command: '/me sets the melting ice-and-dust demonstration tray into a copper basin and wipes chalk dust from the lectern',
            },
          ],
          reviewQA: [
            {
              question: 'What causes a comet to grow a glowing coma and sweeping tail as it approaches the inner Solar System?',
              answer: 'Solar heat vaporizes the comet’s surface ices into a hazy coma, which sunlight and solar wind sweep outward into bright tails.',
            },
            {
              question: 'Does a departing comet’s tail trail behind it or point ahead away from the Sun?',
              answer: 'It points away from the Sun—meaning on the outbound leg it actually streams ahead of the comet.',
            },
          ],
          homework: 'Draw a complete six-position elliptical comet diagram around the Sun showing correct tail directions at every stage and contrasting periodic comets with ancient superstitions.',
          takeaway: 'Solar heat wakes the icy nucleus, and solar wind rules the tail—pointing it strictly away from the Sun every step of the orbit.',
        },
      },
      {
        id: 'as-34-6',
        title: 'Asteroid Belt & Minor Bodies',
        canon: 'Between Mars & Jupiter · Ceres & Meteoroids',
        opening: {
          meCommands: [
            {
              label: 'Present Iron Meteorite',
              command: '/me sets a dense, thumb-dented dark iron meteorite gently onto a velvet pad at the front of the lectern',
            },
            {
              label: 'Mark Mars-Jupiter Gap',
              command: '/me chalks a dotted ring of rocky pebbles circling smoothly between the tracks of Mars and giant Jupiter',
            },
          ],
          hook: 'Reach out and heft this cold lump of metal—it feels twice as heavy as ordinary Highland granite because it fell straight out of the sky as solid space iron. Between Mars and Jupiter spins an entire scattered ring of rocky remnants that Jupiter’s immense gravity never let grow into a full fifth planet.',
          context: 'Third- and fourth-years routinely trip over three deceptively similar words on O.W.L. papers: meteoroid, meteor, and meteorite. Mastering both the Asteroid Belt’s location and those three exact terms clears up one of the exam’s favorite vocabulary traps.',
          warmupPrompt: {
            question: 'Which two planets border the main Asteroid Belt, and what is the largest body orbiting inside it?',
            answer: 'Mars and Jupiter border the main Asteroid Belt, led by the dwarf planet Ceres.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tap Three Vocabulary Cards',
              command: '/me lines up three slate placards reading IN SPACE, IN SKY, and ON GROUND beside the iron meteorite specimen',
            },
          ],
          points: [
            {
              heading: 'The Mars-Jupiter Belt',
              detail: 'Orbiting between rusty Mars and massive Jupiter lies the main Asteroid Belt—millions of rocky and metallic leftovers from the Solar System’s birth. Contrary to wild adventure tales, those asteroids sit thousands of miles apart rather than packed wall to wall.',
            },
            {
              heading: 'Dwarf Planet Ceres',
              detail: 'The undisputed giant of the Asteroid Belt is Ceres, spherical enough under its own gravity to be classified as a dwarf planet. Bright asteroids like Vesta and Pallas also drift along this rocky band, occasionally nudged inward by Jupiter’s gravitational tugs.',
            },
            {
              heading: 'Meteoroid, Meteor, Meteorite',
              detail: 'Precision in naming matters: a meteoroid is a small rocky or metallic fragment hurtling silently through space. The instant it streaks and burns white-hot through Earth’s upper air, that flash of light is a meteor ("shooting star"); if a piece survives to strike Earth, the stone you pick up is a meteorite.',
            },
            {
              heading: 'Meteorites in Wizarding Craft',
              detail: 'Unlike fleeting meteors that vaporize miles overhead, recovered nickel-iron meteorites and tektites hold rare purity prized by alchemists and experimental wandmakers. Even so, never confuse sudden shooting-star flashes with slow-drifting comets.',
            },
          ],
          pitfall: {
            mistake: 'Calling a bright shooting star streaking across the tower roof a "meteorite," or mixing up fast meteors with slow-moving comets.',
            correction: 'Lock the location rule in place: meteoroid stays in space, meteor flashes in the sky, meteorite lands on the ground—and comets linger for weeks rather than vanishing in a heartbeat.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Inspect Meteorite Grain',
              command: '/me passes the small iron meteorite slowly along the front desks so students feel its dense metallic weight',
            },
            {
              label: 'Quiz Three Locations',
              command: '/me points briskly to IN SPACE, IN SKY, and ON GROUND cards while calling out rocky fragments at varied stages',
            },
          ],
          activityTitle: 'Space-Sky-Ground Naming Sprint',
          setup: 'Using three-column index cards (Space / Sky / Ground) at your desks, spend three minutes sorting real scenarios and distinguishing asteroids, meteors, and comets.',
          steps: [
            'Call out the exact term—meteoroid, meteor, or meteorite—as the professor describes a grain floating past Mars, blazing over Loch Ness, or resting in a meadow crater.',
            'Draw the Solar System track from Mars to Jupiter on the back of your card, placing Ceres inside the Asteroid Belt gap.',
            'Write two crisp contrasts separating a one-second meteor flash from a month-long comet visit.',
          ],
          stretchChallenge: 'Fast finishers may explain why annual meteor showers—like August’s Perseids—occur on the same calendar dates each year as Earth sweeps through old comet dust trails.',
        },
        closing: {
          meCommands: [
            {
              label: 'Return Specimen Safely',
              command: '/me lifts the iron meteorite back onto its velvet cushion and locks it neatly inside a brass specimen case',
            },
          ],
          reviewQA: [
            {
              question: 'Which two planets border the main Asteroid Belt?',
              answer: 'Mars on the inner edge and Jupiter on the outer edge.',
            },
            {
              question: 'What is the exact difference between a meteoroid, a meteor, and a meteorite?',
              answer: 'A meteoroid travels through space, a meteor is the bright streak burning in Earth’s atmosphere, and a meteorite is the solid fragment that hits the ground.',
            },
          ],
          homework: 'Prepare a pocket terminology card defining Asteroid Belt, Ceres, meteoroid, meteor, and meteorite with a neat two-line comparison against comets.',
          takeaway: 'Remember where the rock sits—space, sky, or ground—and minor-body terminology becomes effortless.',
        },
      },
      {
        id: 'as-34-7',
        title: 'Lunar Eclipses & Herbology',
        canon: 'Cross-Disciplinary Astronomy · Shadowed Full Moons',
        opening: {
          meCommands: [
            {
              label: 'Circle Eclipsed Full Moon',
              command: '/me inks a red warning ring around a Full Moon symbol on a Greenhouse Three Fluxweed harvesting schedule',
            },
            {
              label: 'Set Dried Fluxweed Stem',
              command: '/me places a pressed sprig of silver-green Fluxweed beside a brass lunar eclipse ephemeris table',
            },
          ],
          hook: 'Imagine spending twenty-eight patient days preparing a cauldron of Polyjuice, slipping into Greenhouse Three at midnight on the Full Moon to snip fresh Fluxweed—and watching Earth’s shadow swallow the Moon copper-black ten minutes before you reach the bench. A total lunar eclipse interrupts direct moonlight right when careless harvesters expect peak potency.',
          context: 'Third- and fourth-years juggle heavier cross-subject work in Potions and Herbology, where celestial timing ceases to be optional trivia. Checking eclipse tables alongside lunar calendars stops wasted harvests and rescues weeks of careful brewing.',
          warmupPrompt: {
            question: 'If a total lunar eclipse strikes squarely at midnight on a Full Moon, when should a Herbologist pick lunar-sensitive Fluxweed?',
            answer: 'Either safely before Earth’s shadow engulfs the Moon or once totality clears and full bright moonlight returns.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Eclipse Timeline',
              command: '/me chalks a four-hour timeline across the board marking First Contact, Totality Start, Mid-Eclipse, and Shadow Exit',
            },
          ],
          points: [
            {
              heading: 'Interruption During Totality',
              detail: 'A total lunar eclipse only ever strikes on a Full Moon, cutting off bright direct sunlight reflecting off the lunar face. Depending on how deeply the Moon crosses Earth’s umbra, totality can last roughly thirty minutes to over an hour.',
            },
            {
              heading: 'Botanical Sap Flow Pause',
              detail: 'Lunar-sensitive plants such as Full-Moon Fluxweed and Moondew respond directly to crisp silver lunar irradiance. During eclipse totality, sap flow stalls and petals droop slightly, recovering full magical vigor only once bright moonlight breaks free of the shadow.',
            },
            {
              heading: 'Pre- and Post-Eclipse Windows',
              detail: 'Unlike a swift solar eclipse, a lunar eclipse leaves bright full-moon hours both before penumbral darkening begins and after the Moon exits Earth’s shadow before dawn. Smart Herbologists simply shift their greenhouse trip two hours earlier or later.',
            },
            {
              heading: 'Cross-Checking Almanac Tables',
              detail: 'Standard wall calendars merely print a hollow white circle for "Full Moon" without flagging whether an eclipse crosses Scottish skies that night. Consulting an astronomical ephemeris table months ahead protects multi-stage potion schedules from sudden failure.',
            },
          ],
          pitfall: {
            mistake: 'Assuming every Full Moon date on a kitchen calendar guarantees uninterrupted full-moon harvesting from dusk till dawn.',
            correction: 'Cross-check every scheduled midnight harvest against the Astronomy Tower eclipse table at the start of term and note exact totality hours in red ink.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Read Mock Ephemeris',
              command: '/me pins a mock November eclipse schedule beside a three-stage Polyjuice harvest plan on the blackboard',
            },
            {
              label: 'Review Harvest Logs',
              command: '/me walks between desks inspecting student harvest timetables to confirm safe margins outside the totality window',
            },
          ],
          activityTitle: 'Midnight Harvest Rescheduling Drill',
          setup: 'Each pair receives a mock November Full Moon notice showing totality running from 23:30 to 00:45 over Hogwarts. Spend three minutes revising a Greenhouse Three harvest plan cleanly.',
          steps: [
            'Mark First Contact, Totality Start (23:30), Totality End (00:45), and Full Exit on your timeline strip.',
            'Cross out the unsafe midnight clipping slot and schedule two valid Fluxweed harvest windows that leave generous recovery buffer.',
            'Draft a crisp two-line warning memo for a third-year Herbology partner explaining why red eclipse light is no substitute for full silver moonlight.',
          ],
          stretchChallenge: 'Quick pairs may note whether a penumbral-only lunar eclipse—where dimming is barely noticeable to the eye—still calls for shifting critical potion harvests.',
        },
        closing: {
          meCommands: [
            {
              label: 'Fold Harvest Timetable',
              command: '/me folds the Greenhouse Three timetable neatly inside the lunar ephemeris ledger and sets the Fluxweed sprig aside',
            },
          ],
          reviewQA: [
            {
              question: 'Roughly how long can totality last during a deep total lunar eclipse?',
              answer: 'Up to roughly an hour (or slightly over an hour for a central crossing).',
            },
            {
              question: 'Why must Potioneers and Herbologists check astronomical eclipse tables before a Full Moon harvest?',
              answer: 'Because a lunar eclipse cuts off direct moonlight during totality, pausing sap flow in lunar-sensitive herbs like Fluxweed.',
            },
          ],
          homework: 'Write a short cross-disciplinary harvest note detailing how to spot a lunar eclipse on an ephemeris chart and safely reschedule a Full Moon gathering.',
          takeaway: 'A minute spent checking the eclipse table saves an entire month of careful Herbology and Potions craft.',
        },
      },
      {
        id: 'as-34-8',
        title: 'Plotting Planetary Orbits',
        canon: 'O.W.L. Practical Prep · Elliptical Paths',
        opening: {
          meCommands: [
            {
              label: 'Trace Twine Ellipse',
              command: '/me hooks a loop of waxed twine around two brass tacks on a wooden board and sweeps a piece of chalk into a crisp oval',
            },
            {
              label: 'Mark Sun Focus',
              command: '/me places a golden tack squarely onto one of the two off-center foci rather than the middle of the oval',
            },
          ],
          hook: 'For over a thousand years, stubborn scholars insisted planets must glide in perfect circles at steady speeds—and their predictions kept missing the real sky by whole degrees. Truth is, every planet traces an ellipse with the Sun sitting slightly off-center, speeding up as it swoops inward and slowing down out in the cold.',
          context: 'Third- and fourth-years preparing for O.W.L. charting practicals are judged relentlessly on neatness and orbital accuracy. Knowing how elliptical speed works—and logging clean weekly coordinates against background stars—turns rough guessing into Outstanding chartwork.',
          warmupPrompt: {
            question: 'Does a planet travel faster when it swings closer to the Sun or when it glides farther away?',
            answer: 'Faster when closer to the Sun (at perihelion), and noticeably slower when farther away (at aphelion).',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Label Perihelion Speed',
              command: '/me inks tight short spacing between outer aphelion dots and wide generous leaps along the inner perihelion arc',
            },
          ],
          points: [
            {
              heading: 'Ellipses and Two Foci',
              detail: 'Unlike a circle centered on a single point, an ellipse is built around two focal points called foci. The Sun occupies one focus—never the geometric center—meaning every planet’s distance from the Sun gently rises and falls each orbit.',
            },
            {
              heading: 'Perihelion vs. Aphelion Speed',
              detail: 'As gravity pulls a planet closer toward the Sun at perihelion, the planet accelerates smoothly to its fastest pace of the year. Out near its farthest turn at aphelion, orbital speed eases noticeably before curving back inward.',
            },
            {
              heading: 'Equal-Time Spacing on Charts',
              detail: 'When plotting weekly positions of a planet or comet against fixed background stars, watch how consecutive dots stretch farther apart near perihelion and bunch closer together near aphelion. Those changing gaps visibly reveal orbital speed right on your parchment.',
            },
            {
              heading: 'O.W.L. Inkwork Precision',
              detail: 'Practical examiners look for razor-sharp star anchors, uniform coordinate scales, legible date stamps, and smooth curved arcs connecting your plotted observations. Smudged ink, crooked labels, or jagged ruler-straight lines between dots instantly drop top grades.',
            },
          ],
          pitfall: {
            mistake: 'Drawing planets circling the Sun in dead-even compass circles at uniform spacing on fourth-year orbital diagrams.',
            correction: 'Use off-center foci for an authentic ellipse and reflect Keplerian speed shifts by widening dot intervals at perihelion.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Demonstrate Focus Shift',
              command: '/me slides the two brass tacks closer together and farther apart to show eccentricity flattening or rounding the oval',
            },
            {
              label: 'Check Ink Arcs',
              command: '/me walks past desks checking that students connect four weekly coordinate dots with a smooth curve rather than stiff segments',
            },
          ],
          activityTitle: 'Twine-Ellipse & Weekly Coordinate Plot',
          setup: 'Using graph parchment, a fine nib quill, and a tabletop tack-and-twine ellipse board shared per pair, spend three minutes plotting an elliptical path and marking perihelion speed.',
          steps: [
            'Draw a mild ellipse on your graph sheet, placing a bright golden Sun dot slightly off-center at one focus.',
            'Mark and label Perihelion (closest, fastest) and Aphelion (farthest, slowest) at opposite ends of the long axis.',
            'Plot four mock weekly positions on a mini star grid and join them with a smooth, dated ink arc.',
          ],
          stretchChallenge: 'Quick students may explain why Earth’s northern winter—occurring near Earth’s January perihelion—is actually a few days shorter than northern summer.',
        },
        closing: {
          meCommands: [
            {
              label: 'Pull Brass Tacks',
              command: '/me eases the two brass tacks out of the oak board and winds the waxed twine around a quill case',
            },
          ],
          reviewQA: [
            {
              question: 'What geometric shape do all planetary orbits follow?',
              answer: 'Ellipses, with the Sun positioned at one of the two foci.',
            },
            {
              question: 'Where along its orbit does a planet move fastest—perihelion or aphelion?',
              answer: 'At perihelion, when it passes closest to the Sun.',
            },
          ],
          homework: 'Complete a four-week planetary plot across a background star grid, dating every coordinate neatly and writing one caption explaining perihelion acceleration.',
          takeaway: 'Orbits are ellipses with the Sun off-center—respect perihelion speed and clean dated inkwork, and your O.W.L. charts will shine.',
        },
      },
      {
        id: 'as-34-9',
        title: 'Astrolabes & Brass Orreries',
        canon: 'Wizarding Instruments · Mechanical Sky Models',
        opening: {
          meCommands: [
            {
              label: 'Wind Brass Orrery',
              command: '/me winds a gleaming miniature brass orrery on the oak lectern until tiny painted planets glide smoothly around a lit gold sun',
            },
            {
              label: 'Tilt Brass Astrolabe',
              command: '/me holds a circular engraved brass astrolabe up by its thumb-ring, sighting along the pivoting alidade arm',
            },
          ],
          hook: 'Anyone can stare at clear Highland stars on a crisp October night, yet Scotland serves up rainclouds and blizzard squalls three weeks out of five. When sleet lashes the Astronomy Tower shutters, an astronomer relies on precision brass instruments—measuring angles with an astrolabe when a single gap opens, or checking alignments indoors on an enchanted orrery.',
          context: 'Third- and fourth-years graduate from naked-eye peering to serious wizarding instrumentation. Knowing how to calibrate and read both mechanical astrolabes and gear-driven orreries keeps your logs unbroken through foul Scottish weather.',
          warmupPrompt: {
            question: 'What is the greatest practical advantage of an enchanted brass orrery during a rainy Highland week?',
            answer: 'It tracks real-time planetary positions mechanically indoors, allowing you to verify alignments even when thick clouds hide the sky.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Align Rete Overlay',
              command: '/me rotates the pierced brass star-plate of the astrolabe over its engraved altitude grid until Polaris clicks into place',
            },
          ],
          points: [
            {
              heading: 'Astrolabes Measure Star Altitude',
              detail: 'An astrolabe hangs vertically from a thumb-ring while the observer rotates its straight sighting bar, the alidade, until a target star gleams through both pinhole sights. Reading the degree scale tells you exact altitude above the horizon—from which wizards compute local midnight hours and geographic latitude.',
            },
            {
              heading: 'Parts of a Classic Astrolabe',
              detail: 'Three components make an astrolabe work: the solid engraved base plate (tympan) cut specifically for Hogwarts’s northern latitude, the pierced openwork star map (rete) spinning above it, and the pivoting sighting rule (alidade) on the back.',
            },
            {
              heading: 'Enchanted Brass Orreries',
              detail: 'An orrery is a geared clockwork model of the Solar System where tiny ivory, copper, and silver planets circle a central sun at true relative orbital speeds. Wizarding versions carry gentle perpetual-motion charms so they match real-time sky alignments on any date.',
            },
            {
              heading: 'Annual Gear Calibration',
              detail: 'Even charmed gears gather Highland dust and lose fractions of a degree across months of turning. Every autumn before term practicals, a careful astronomer checks the orrery against actual telescopic Mars and Jupiter coordinates and recalibrates any drift.',
            },
          ],
          pitfall: {
            mistake: 'Reading an enchanted orrery blindly for years without ever checking its brass hands against actual stars outside, or using an astrolabe plate etched for London instead of Hogwarts.',
            correction: 'Verify your astrolabe latitude plate matches the Scottish Highlands and calibrate your orrery annually against live tower observations.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Sight Ceiling Star',
              command: '/me hangs the brass astrolabe lightly from one finger and tilts the sighting arm toward a chalk lantern star overhead',
            },
            {
              label: 'Inspect Orrery Settings',
              command: '/me steps between pairs checking that students read planet angles along the brass ecliptic ring without forcing delicate gears',
            },
          ],
          activityTitle: 'Astrolabe Sighting & Orrery Alignment',
          setup: 'Working in small groups around an astrolabe card model and the central brass orrery, spend three minutes taking an altitude reading and checking current planetary positions.',
          steps: [
            'Hold the astrolabe model freely by its top ring so gravity levels it, then aim the alidade arm at the designated high ceiling marker and read its altitude in degrees.',
            'Inspect the central brass orrery without touching its arms and record which two planets currently stand closest to conjunction.',
            'Sketch and label the three primary parts of an astrolabe—tympan (latitude plate), rete (star wheel), and alidade (sighting arm)—on your parchment.',
          ],
          stretchChallenge: 'Quick students may explain why an astrolabe’s altitude measurement of Polaris directly reveals your latitude north of the equator.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock Orrery Gear',
              command: '/me engages the small brass brake beneath the orrery and hangs the engraved astrolabe neatly on its oak peg',
            },
          ],
          reviewQA: [
            {
              question: 'What primary measurement does an astronomer take using an astrolabe’s sighting bar?',
              answer: 'The altitude (angle in degrees above the horizon) of a star or planet, used to determine time and latitude.',
            },
            {
              question: 'Why must even an enchanted brass orrery be calibrated once a year against real observations?',
              answer: 'Tiny mechanical and charm drifts accumulate over time, shifting indoor planet positions slightly off true sky alignments.',
            },
          ],
          homework: 'Draw a detailed diagram of an astrolabe labeling the thumb-ring, tympan, rete, and alidade, plus two sentences on when an orrery outperforms a telescope.',
          takeaway: 'Astrolabes capture true star angles outdoors while calibrated orreries keep planetary geometry alive through any Scottish storm.',
        },
      },
      {
        id: 'as-34-10',
        title: 'Southern Hemisphere Skies',
        canon: 'Global Astronomy · Crux (Southern Cross)',
        opening: {
          meCommands: [
            {
              label: 'Flip Celestial Globe',
              command: '/me unlocks the brass meridian ring and swings a celestial globe upside down to spotlight the southern constellations',
            },
            {
              label: 'Trace Kite-Shaped Cross',
              command: '/me taps four bright stars forming the compact diamond kite of Crux above a map of South America and Australia',
            },
          ],
          hook: 'Master every star above Hogwarts, board a Portkey to visit Castelobruxo in Brazil or spend a summer studying dragons in Australia—and on your very first midnight step outside, Polaris has vanished completely below the northern sea. Below the equator, the entire canopy wheels around unfamiliar stars anchored by the Southern Cross.',
          context: 'As third- and fourth-years complete your O.W.L.-prep cycle, global sky literacy prepares you for Ministry travel, international broom navigation, and multi-hemisphere exam problems. What rises at Hogwarts hides entire southern wonders—and vice versa.',
          warmupPrompt: {
            question: 'Which compact, famous constellation replaces Polaris as the key directional signpost of the southern sky?',
            answer: 'Crux—widely known as the Southern Cross.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Extend Cross Axis',
              command: '/me lays a straight brass ruler down the long spine of Crux on the globe to point toward the blank South Celestial Pole',
            },
          ],
          points: [
            {
              heading: 'Crux the Southern Signpost',
              detail: 'Unlike the north, the south celestial pole has no bright steady star sitting right on top of it like Polaris. Instead, travelers locate the compact, bright kite of Crux—the Southern Cross—and extend its long axis roughly four and a half times to pinpoint true south.',
            },
            {
              heading: 'Centaurus and Alpha Centauri',
              detail: 'Right beside Crux gleam two brilliant "Pointer Stars" within the large constellation Centaurus. The brighter outer pointer is Alpha Centauri—actually a triple-star system that sits closer to our Sun than any other star in the universe, just over four light-years away.',
            },
            {
              heading: 'Why Hogwarts Misses Crux',
              detail: 'Earth’s solid curved body blocks our view southward below a certain latitude. At Hogwarts’s far-northern Highland latitude around 57 degrees north, stars deep in the southern celestial dome never rise above the hills for a single second all year.',
            },
            {
              heading: 'Inverted Moon and Paths',
              detail: 'Travel south of the equator and even familiar sky habits flip upside down: the Sun arcs across the northern sky at noon instead of the southern sky, Orion stands on his head, and a waxing Moon lights up on the left side rather than the right.',
            },
          ],
          pitfall: {
            mistake: 'Trying to navigate a night broom flight in Brazil or Australia by hunting for the Big Dipper and Polaris, or mistaking the larger False Cross for Crux.',
            correction: 'Always switch to southern hemisphere charts before crossing the equator, and verify Crux by the two bright Pointer Stars of Centaurus riding right beside it.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Compare Pole Globes',
              command: '/me sets a Highland horizon collar across the celestial globe to show which southern stars stay hidden beneath Scotland',
            },
            {
              label: 'Audit Cross Vectors',
              command: '/me moves between desks checking that students extend Crux’s long kite bar rather than its short crossbeam toward the south pole',
            },
          ],
          activityTitle: 'Northern vs. Southern Sky Switch',
          setup: 'Using an inverted southern-sky inset chart beside your familiar Hogwarts northern wheel, spend three minutes locating true south via Crux and spotting what flips across the equator.',
          steps: [
            'Circle the four main stars of Crux and its two neighboring Centaurus Pointer Stars—labeling Alpha Centauri clearly.',
            'Draw a dashed line down the long axis of the Southern Cross four-and-a-half lengths to mark the South Celestial Pole.',
            'List two sky sights visible from Castelobruxo that Hogwarts students can never see, and one northern sight Castelobruxo misses.',
          ],
          stretchChallenge: 'Quick students may explain why astronomers near Earth’s equator—like travelers in Kenya or Singapore—can glimpse both Polaris low in the north and Crux low in the south.',
        },
        closing: {
          meCommands: [
            {
              label: 'Reset Meridian Ring',
              command: '/me spins the celestial globe back upright to Hogwarts’s Highland latitude and latches the brass meridian clamp',
            },
          ],
          reviewQA: [
            {
              question: 'Why is Crux (the Southern Cross) impossible to observe from the Astronomy Tower at Hogwarts?',
              answer: 'Hogwarts lies too far north in Scotland; Earth itself blocks stars near the southern celestial pole from ever rising above our horizon.',
            },
            {
              question: 'Which bright star system beside Crux is the closest star system to our Sun?',
              answer: 'Alpha Centauri, located in the constellation Centaurus.',
            },
          ],
          homework: 'Create a two-column Hemisphere Comparison sheet contrasting Scotland and Castelobruxo across pole signpost, brightest neighbor star, noon sun direction, and waxing moon lit side.',
          takeaway: 'Cross the equator and the sky turns upside down—trade Polaris for Crux and Centaurus, and you will never fly off course.',
        },
      },
    ],
    y57: [
      {
        id: 'as-57-1',
        title: 'Centaur Stargazing vs. Hogwarts Astronomy',
        canon: 'Comparative Celestial Traditions · Forbidden Forest',
        opening: {
          meCommands: [
            {
              label: 'Set Mallowsweet Sprig',
              command: '/me lays a dried sprig of pale mallowsweet and smoked sage beside a polished brass astrolabe on the oak lectern',
            },
            {
              label: 'Glance Toward Forest',
              command: '/me gazes out past the tower parapet toward the dark canopy of the Forbidden Forest where fires occasionally flicker',
            },
          ],
          hook: 'Ask a Forbidden Forest Centaur what they make of human Astronomy charts, and they will smile grimly at our impatience—saying we judge an entire epic by staring at a single comma. While Hogwarts astronomers compute planetary conjunctions to the arcsecond, Centaurs track outer planets across decades, burning mallowsweet and sage to read the broad tide of whole eras.',
          context: 'For fifth- through seventh-years on the N.E.W.T. track, true scholarly maturity means respecting two rival ways of reading the sky without muddling their strengths. Comparative essay questions test both Centaur methodology and why empirical human charts remain indispensable.',
          warmupPrompt: {
            question: 'Why do Centaurs almost never answer a human’s urgent question about the future with a crisp "yes" or "no"?',
            answer: 'Because Centaurs interpret vast multi-decade cycles of outer planets rather than narrow human timelines, believing even clear omens unfold unpredictably across years.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chart Long Outer Cycles',
              command: '/me traces two sweeping overlapping arcs on the board for Jupiter’s twelve-year orbit and Saturn’s thirty-year trek',
            },
          ],
          points: [
            {
              heading: 'Multi-Decade Outer Horizons',
              detail: 'Human astronomers track fast daily Moon phases and yearly solar cycles, whereas Centaur stargazers concentrate heavily on slow outer planets—principally Mars, Jupiter, and Saturn. Watching how those heavy worlds pass across decades reveals broad historical currents rather than Tuesday’s weather.',
            },
            {
              heading: 'Mallowsweet and Sage Discipline',
              detail: 'In the Forbidden Forest, Centaurs burn bundles of mallowsweet and sage on quiet clearings before sky-watching, reading patterns in rising smoke alongside planetary alignments. That meditative ritual blends physical observation with intuition in ways Hogwarts brass instruments never attempt.',
            },
            {
              heading: 'Precision vs. Perspective',
              detail: 'Hogwarts Astronomy excels at exact mathematical forecasting: predicting eclipses to the second, plotting comets, and calibrating potion calendars. Centaur stargazing trades numeric precision for immense historical patience—resisting the arrogance of assuming every flicker concerns one individual.',
            },
            {
              heading: 'Mutual Respect Without Muddle',
              detail: 'Forbidden Forest observers have long proved that Centaur lore holds genuine cosmic depth even when Ministry officials dismiss it as forest superstition. Still, N.E.W.T. candidates must never substitute smoky generalities for calibrated coordinates on an empirical chart.',
            },
          ],
          pitfall: {
            mistake: 'Dismissing Centaur stargazing as "wild forest guesswork," or conversely presenting poetic Centaur phrasing in place of exact numerical calculations on an Astronomy exam.',
            correction: 'Honor Centaur patience and multi-decade outer-planet perspective in comparative essays while keeping your practical star charts strictly mathematical and empirical.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Distribute Tradition Cards',
              command: '/me hands out parchment scenario prompts contrasting a one-night comet plot against a twenty-year Jupiter-Saturn cycle',
            },
            {
              label: 'Moderate Scholarly Debate',
              command: '/me strolls slowly between paired benches, prompting students to support claims with specific planets and time scales',
            },
          ],
          activityTitle: 'Two Traditions Colloquium',
          setup: 'In pairs—one arguing from the Astronomy Tower bench and one from Centaur tradition—spend three minutes evaluating a sudden triple conjunction of Mars, Jupiter, and Saturn.',
          steps: [
            'List two exact empirical questions a Hogwarts astronomer immediately asks about the alignment (angular separation, timing, altitude).',
            'Formulate two Centaur-tradition questions focusing on multi-year consequences, patience, and outer-planet symbolism.',
            'Draft one unified synthesis sentence explaining what human astronomers gain by adopting Centaur long-horizon perspective.',
          ],
          stretchChallenge: 'Advanced pairs may examine why Centaurs consider Mars—"the Bringer of War"—especially weighty when bright beside a waning moon or eclipsed planet.',
        },
        closing: {
          meCommands: [
            {
              label: 'Store Mallowsweet Bundle',
              command: '/me places the dried mallowsweet gently back inside a cedar box beside the gleaming brass astrolabe',
            },
          ],
          reviewQA: [
            {
              question: 'Why do Centaurs scorn short-term human sky predictions?',
              answer: 'They track vast outer-planet shifts across decades, viewing frantic day-to-day forecasting as shortsighted and arrogant.',
            },
            {
              question: 'What can disciplined human astronomers learn from Centaur sky-watching?',
              answer: 'Patience, humility before long celestial timescales, and attentiveness to broad multi-decade planetary patterns.',
            },
          ],
          homework: 'Write a structured comparative essay outline contrasting Hogwarts empirical Astronomy and Centaur stargazing across instruments, timescales, herbs/ritual, and practical strengths.',
          takeaway: 'Human charts master the exact minute while Centaur eyes read the sweeping era—true wisdom respects both without confusing their tools.',
        },
      },
      {
        id: 'as-57-2',
        title: 'Enchanted Astronomical Clocks',
        canon: 'Horological Magic · Planetary Pocket-Watches',
        opening: {
          meCommands: [
            {
              label: 'Sketch Twelve-Hand Dial',
              command: '/me draws a large circular pocket-watch dial on the slate, replacing numerals with twelve tiny orbiting planetary sigils',
            },
            {
              label: 'Hold Charmed Chronometer',
              command: '/me opens a heavy silver multi-dial chronometer whose hairline golden needles tick at three distinct celestial paces',
            },
          ],
          hook: 'Master wizarding horologists craft legendary twelve-hand gold pocket watches with no numbers at all—just tiny planets circling smoothly around the rim. Building an enchanted watch that keeps terrestrial hours, lunar phases, ocean tides, and planetary transits synchronized demands the finest marriage of N.E.W.T. Astronomy and horological charmwork.',
          context: 'Fifth- through seventh-years studying advanced celestial mechanics discover how messy real orbital ratios actually are. Because days, lunar months, and years refuse to share neat whole-number multiples, wizards rely on clever compensating charms to keep precision instruments true.',
          warmupPrompt: {
            question: 'Why is syncing a lunar-phase hand permanently to a standard solar-year dial so mechanically difficult?',
            answer: 'Because a 29.53-day lunar month does not divide evenly into a 365.25-day solar year, leaving an 11-day annual remainder that drifts unless compensated.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Click Escapement Gear',
              command: '/me taps a brass gear-train schematic showing how a tiny enchanted lever nudges the lunar ring backward every leap cycle',
            },
          ],
          points: [
            {
              heading: 'Multi-Cycle Dial Design',
              detail: 'Ordinary Muggle clocks track only sixty-minute solar hours, whereas an enchanted astronomical watch tracks mismatched cosmic rhythms at once: Earth’s 24-hour spin, the Moon’s 29.53-day phase cycle, local High Tide intervals, and outer planetary longitudes.',
            },
            {
              heading: 'Incommensurable Orbital Ratios',
              detail: 'No clean whole gear ratio converts 29.5306 days into 365.2422 days without accumulating drift. Even great medieval clockmakers had to pack dials with complex epicyclic gear trains—or weave compensating charms—to stop the lunar hand sliding off true Full Moon.',
            },
            {
              heading: 'Compensating Horological Charms',
              detail: 'Wizarding horologists stabilize planetary hands with subtle reference charms anchored to Greenwich meridian tables and lunar nodes, automatically trimming the quarter-day leap shift every four years so hands never miss an eclipse window.',
            },
            {
              heading: 'Master Potion & Ward Timing',
              detail: 'Multi-month draughts such as Felix Felicis and rare moon-steeped infusions demand exact synchronization across consecutive lunations. A reliable planetary pocket-watch lets a brewer step down to the cellar and verify phase, tide, and planetary hour in one glance.',
            },
          ],
          pitfall: {
            mistake: 'Assuming an enchanted watch runs flawlessly forever without recalibrating after leap years or neglected charm decay.',
            correction: 'Log a quick calibration check every February 29th (and each equinox) against live Astronomy Tower observations to catch tiny gear or charm drift early.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Trace Custom Watch Hands',
              command: '/me circles four empty concentric tracks on a master watch blueprint waiting for students’ custom horological designs',
            },
            {
              label: 'Inspect Dial Blueprints',
              command: '/me walks down the benches reviewing students’ watch schematics, checking gear-ratio notes and calibration triggers',
            },
          ],
          activityTitle: 'Custom Wizarding Watch Blueprint',
          setup: 'Using compasses and blank circular dial templates, spend three minutes designing a specialized four-hand astronomical pocket watch tailored to a wizarding profession.',
          steps: [
            'Choose three celestial cycles for your main hands—for example: exact Lunar Phase, Solstice/Equinox Solar Arc, and Mars-Jupiter Conjunction Alert.',
            'Design one custom fourth hand—such as a Full-Moon Fluxweed window indicator or Coastal Tide marker—and label its exact cycle length in days.',
            'Write a one-sentence calibration protocol beside the crown explaining how the wearer corrects for leap-day and 11-day lunar drift.',
          ],
          stretchChallenge: 'Quick students may calculate the Metonic cycle—how many solar years pass (19 years, or 235 lunar months) before lunar phases land back on nearly identical calendar dates.',
        },
        closing: {
          meCommands: [
            {
              label: 'Snap Watch Case Shut',
              command: '/me clicks the silver chronometer lid closed smoothly and lays it neatly beside the watch blueprint chalk',
            },
          ],
          reviewQA: [
            {
              question: 'Why is synchronizing a lunar hand and a solar year hand on one clock face mathematically tricky?',
              answer: 'A 29.5-day lunar month does not divide evenly into a 365.25-day solar year, creating an 11-day annual drift without compensating gears or charms.',
            },
            {
              question: 'What routine check keeps an enchanted astronomical watch accurate over many years?',
              answer: 'Recalibrating the dial around leap years and equinoxes against live tower star-and-moon observations.',
            },
          ],
          homework: 'Ink a finished four-hand astronomical pocket-watch dial with labeled sigils, cycle durations, and a brief note on leap-year recalibration.',
          takeaway: 'Nature’s clocks never share neat whole numbers—great magical horology bridges the mismatch with precision gears, charms, and regular calibration.',
        },
      },
      {
        id: 'as-57-3',
        title: 'Deep-Sky Anomalies & Nebulae',
        canon: 'N.E.W.T. Deep-Sky Studies · Orion Nebula & Andromeda',
        opening: {
          meCommands: [
            {
              label: 'Pin Nebula Charcoal Study',
              command: '/me dims the tower sconces almost completely and pins a velvety charcoal drawing of the Orion Nebula beside the window',
            },
            {
              label: 'Point Below Orion Belt',
              command: '/me taps the faint misty patch hanging in Orion’s Sword beneath his three bright belt stars on the winter dome',
            },
          ],
          hook: 'Most novices peer through a brass telescope, spot a pale grey smudge near Orion’s Sword, and reach for a handkerchief thinking dew fogged their glass. Wipe the lens all night and that smudge never leaves—because you are staring into an immense glowing cloud birthing newborn stars, or even an entire distant galaxy two and a half million light-years away.',
          context: 'For N.E.W.T. students in Years Five through Seven, deep-sky observing tests patience, optical mastery, and physiology. Knowing how to coax invisible nebulae out of the blackness using averted vision separates true astronomers from casual star-counters.',
          warmupPrompt: {
            question: 'Why does looking slightly beside a faint nebula in a telescope make it suddenly glow clearer than staring straight at it?',
            answer: 'Averted vision directs faint light onto the eye’s outer rod cells, which are far more sensitive to dim light than the color-focused center.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare Eye Receptors',
              command: '/me draws a cross-section of a human eye showing dense color cones at center and sensitive grey-light rods ringing the side',
            },
          ],
          points: [
            {
              heading: 'Stellar Nurseries and Nebulae',
              detail: 'Emission nebulae such as Messier 42—the Great Orion Nebula visible even as a misty patch inside Orion’s Sword—are colossal clouds of hydrogen gas and cosmic dust spanning dozens of light-years. Radiation from hot newborn stars inside heats the gas until it glows soft pearly green-silver through brass glass.',
            },
            {
              heading: 'Beyond Milky Way: Andromeda',
              detail: 'Farther north in the autumn sky lies Messier 31, the Andromeda Galaxy—an entire island universe of a trillion stars sitting 2.5 million light-years away. Under Hogwarts’s ink-black Highland skies, Andromeda stands as the most distant object visible to the unaided human eye.',
            },
            {
              heading: 'Mastering Averted Vision',
              detail: 'The very center of your retina (the fovea) packs color cones built for sharp reading in bright daylight, leaving a blind dim-light gap straight ahead at midnight. Looking slightly off-center—roughly ten degrees toward your nose—throws faint starlight onto ultra-sensitive rod cells so ghostly nebula wisps snap into sight.',
            },
            {
              heading: 'Wide Eyepiece Discipline',
              detail: 'Unlike tiny bright planets such as Saturn, sprawling deep-sky objects crumble under excessive magnification that dims light across too wide an area. Switch to a lower-power wide-field eyepiece, wait twenty minutes in complete darkness, and sketch faint wisps gently in charcoal.',
            },
          ],
          pitfall: {
            mistake: 'Cranking up maximum planetary magnification and staring dead-center at Andromeda or the Orion Nebula until they vanish completely.',
            correction: 'Drop to a wide low-power eyepiece, shift your gaze slightly toward the edge of the field using averted vision, and let rod cells gather the faint glow.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Dim Room to Candle',
              command: '/me snuffs every desk lamp except a single shielded candle faint as a distant nebula at the far end of the hall',
            },
            {
              label: 'Coach Averted Gaze',
              command: '/me murmurs quietly beside students reminding them to shift their gaze two thumb-widths beside the dim chalk patch',
            },
          ],
          activityTitle: 'Averted Vision & Deep-Sky Sketch',
          setup: 'With the classroom steeped in deep shadow and faint chalk-wash nebulae pinned across the dark board, spend three minutes testing averted vision and charcoal sketching.',
          steps: [
            'Fix your eyes dead-center on the faintest chalk smudge on the far wall and note how flat or invisible its outer wisps appear.',
            'Shift your gaze gently ten degrees to the side—toward the bridge of your nose—without turning your head, watching faint wisps brighten in your peripheral view.',
            'Sketch the glowing Trapezium core and curling wings of the Orion Nebula softly with charcoal on dark-toned paper, avoiding harsh ink outlines.',
          ],
          stretchChallenge: 'Quick observers may note the key visual difference between an open star cluster (like the Pleiades), an emission nebula (Orion), and an elliptical galaxy core (Andromeda).',
        },
        closing: {
          meCommands: [
            {
              label: 'Restore Warm Glow',
              command: '/me raises the warm wall lanterns slowly and stores the charcoal Orion Nebula sheet inside a black portfolio',
            },
          ],
          reviewQA: [
            {
              question: 'Why does averted vision reveal fainter nebulae and galaxies inside an eyepiece?',
              answer: 'Looking slightly beside a dim target places its light onto outer retinal rod cells, which detect faint light far better than central cones.',
            },
            {
              question: 'What makes the Andromeda Galaxy extraordinary among naked-eye objects at Hogwarts?',
              answer: 'At roughly 2.5 million light-years away, it is an entire neighbor galaxy and the farthest object visible without a telescope.',
            },
          ],
          homework: 'Log two deep-sky targets (Orion Nebula and Andromeda Galaxy) in your observation journal, contrasting low-power averted viewing with direct central viewing.',
          takeaway: 'Look slightly aside with patient dark-adapted eyes, and ghostly smudges blossom into stellar nurseries and distant galaxies.',
        },
      },
      {
        id: 'as-57-4',
        title: 'Precession of the Equinoxes',
        canon: 'N.E.W.T. Celestial Mechanics · 26,000-Year Wobble',
        opening: {
          meCommands: [
            {
              label: 'Spin Tilted Top',
              command: '/me spins a heavy brass gyroscope top slightly off-vertical on the oak lectern so its tip traces a slow majestic circle',
            },
            {
              label: 'Open 990 AD Grimoire',
              command: '/me opens a facsimile of a tenth-century Hogwarts founding star table beside a crisp modern sky atlas',
            },
          ],
          hook: 'We teach first-years that Polaris sits unmoving above true north—yet if Rowena Ravenclaw stepped onto this tower in 990 AD, her brass astrolabe would not point to Polaris at all. Like a child’s slowing spinning top, Earth’s tilted axis wobbles in a slow, grand circle every 26,000 years, drifting our North Star and shifting every chart across centuries.',
          context: 'Fifth- through seventh-years working with ancient wizarding grimoires hit a wall if they forget axial precession. N.E.W.T. celestial mechanics requires adjusting historical coordinates—and understanding why spring’s "First Point of Aries" now actually sits in Pisces.',
          warmupPrompt: {
            question: 'Why would copying star coordinates straight out of a 1,000-year-old grimoire aim your modern telescope slightly off-target tonight?',
            answer: 'Because Earth’s axial precession slowly shifts the entire celestial coordinate grid relative to background stars over a 26,000-year wobble.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Pole Circle',
              command: '/me draws a wide circle on the northern dome linking Polaris, Vega, and ancient Thuban along a 26,000-year wobble track',
            },
          ],
          points: [
            {
              heading: 'The 26,000-Year Axial Wobble',
              detail: 'Gravitational tugs from the Sun and Moon on Earth’s slightly bulging equator cause our tilted 23.5-degree spin axis to trace a slow conical circle, much like a tilted spinning top. One complete wobble—known as the Great Year or axial precession—takes roughly 25,770 (commonly rounded to 26,000) years.',
            },
            {
              heading: 'Changing Pole Stars Over Ages',
              detail: 'As Earth’s north pole sweeps around that wide celestial circle, different stars take turns wearing the crown of North Star. Around 2600 BCE when Egyptian pyramids rose, Draco’s Thuban marked north; today Polaris holds the post, and in twelve thousand years brilliant blue Vega will reign.',
            },
            {
              heading: 'Precession of the Equinoxes',
              detail: 'Because celestial coordinates (Right Ascension and Declination) are anchored to Earth’s equator and the March equinox point, that slow wobble slides the entire coordinate grid westward by roughly 50 arcseconds per year—about one full degree every seventy-two years.',
            },
            {
              heading: 'Correcting Medieval Grimoires',
              detail: 'Since Hogwarts’s founding around 990 AD, just over a thousand years have slipped by—shifting medieval star coordinates by nearly fourteen degrees, almost thirty full-moon widths! Any wizard aiming a scope by an uncorrected tenth-century parchment misses their target entirely.',
            },
          ],
          pitfall: {
            mistake: 'Entering raw Right Ascension and Declination figures from medieval manuscripts directly onto modern N.E.W.T. star charts without epoch correction.',
            correction: 'Always check the reference epoch of any historical chart (such as 990 AD versus J2000) and apply roughly 1 degree per 72 years of precession shift.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Calculate Century Drift',
              command: '/me writes "1 degree every 72 years" in crisp white chalk beside a tenth-century coordinate excerpt for Sirius',
            },
            {
              label: 'Check Precession Math',
              command: '/me walks along the rows checking students’ epoch math as they convert medieval sky bearings to modern tower coordinates',
            },
          ],
          activityTitle: 'Medieval Grimoire Epoch Adjustment',
          setup: 'Using the 72-years-per-degree precession rule and a replica circle showing Thuban, Polaris, and Vega, spend three minutes adjusting a 990 AD grimoire entry for modern Hogwarts.',
          steps: [
            'Divide roughly 1,000 years (from 990 AD to modern term) by 72 years per degree to estimate how many degrees the equinox coordinate grid has shifted.',
            'Locate Thuban (in Draco), Polaris, and Vega along the 26,000-year pole circle and label their approximate eras as North Star.',
            'Write a two-line curator’s warning label for the Restricted Section explaining why ancient star tables need epoch conversion before telescope use.',
          ],
          stretchChallenge: 'Quick students may explain why the vernal equinox is still traditionally called the "First Point of Aries" even though precession moved the Sun’s March crossing into Pisces.',
        },
        closing: {
          meCommands: [
            {
              label: 'Catch Spinning Top',
              command: '/me catches the brass gyroscope cleanly in one palm and closes the tenth-century grimoire facsimile',
            },
          ],
          reviewQA: [
            {
              question: 'Roughly how many years does one complete cycle of Earth’s axial precession take?',
              answer: 'About 26,000 years (more precisely around 25,770 years).',
            },
            {
              question: 'Why must N.E.W.T. astronomers adjust coordinates copied from medieval grimoires before setting their scopes?',
              answer: 'Earth’s axial wobble shifts the coordinate grid by roughly one degree every 72 years—totaling nearly 14 degrees since Hogwarts’s founding.',
            },
          ],
          homework: 'Write a precession briefing note listing Thuban, Polaris, and Vega on the pole-wobble cycle and showing the calculation of angular drift over 1,000 years.',
          takeaway: 'Even the North Star is temporary—apply the 26,000-year wobble whenever ancient charts meet modern glass.',
        },
      },
      {
        id: 'as-57-5',
        title: 'Alignments of Mars & Jupiter',
        canon: 'N.E.W.T. Planetary Dynamics · Outer Conjunctions',
        opening: {
          meCommands: [
            {
              label: 'Slide Ecliptic Markers',
              command: '/me slides brass markers for Mars and Jupiter together along an engraved ecliptic band until scarcely an arcminute separates them',
            },
            {
              label: 'Fit Crosshair Reticle',
              command: '/me screws a precision illuminated-reticle eyepiece onto the brass telescope beside a Hogwarts N.E.W.T. calibration slate',
            },
          ],
          hook: 'Every two years and a sliver, rusty Mars races past ponderous Jupiter across our night sky in a pairing so striking that both Forbidden Forest Centaurs and Tower archivists clear their calendars to watch. For N.E.W.T. astronomers, a tight Mars-Jupiter conjunction is the ultimate proving ground for your reticle calibration and angular math.',
          context: 'Fifth- through seventh-years leave broad descriptive sketches behind for rigorous angular measurement. Examiners judge how accurately you compute synodic intervals and measure tiny separations in arcminutes without guessing by eye.',
          warmupPrompt: {
            question: 'Roughly how many Earth years does giant Jupiter require to complete a single orbit around the Sun?',
            answer: 'Nearly 12 Earth years (more precisely 11.86 years), compared to roughly 1.88 years for Mars.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Divide Degree Arc',
              command: '/me draws a one-degree chalk wedge and splits it neatly into sixty tiny tick marks representing arcminutes',
            },
          ],
          points: [
            {
              heading: 'Two-Year vs. Twelve-Year Tracks',
              detail: 'Mars speeds around the Sun in roughly 1.88 Earth years (almost two years), while heavy Jupiter glides slowly around its huge outer track once every 11.86 (roughly 12) Earth years. Because Mars laps Jupiter continuously, Earth sees the two align in visual conjunction roughly every 2.2 years.',
            },
            {
              heading: 'Arcminutes and Arcseconds',
              detail: 'Full degrees are far too clumsy when two planets gleam side by side in one eyepiece. Astronomers divide one degree into 60 arcminutes (60′), and each arcminute into 60 arcseconds (60″)—for perspective, the Full Moon spans about 30 arcminutes across the sky.',
            },
            {
              heading: 'Calibrating the Reticle Scale',
              detail: 'A calibrated reticle eyepiece etches crisp hairlines or tiny scale ticks inside your telescope view. Before logging any conjunction, you verify how many arcminutes lie between tick marks by timing how long an equatorial star takes to drift cleanly across the grid.',
            },
            {
              heading: 'Archival and Centaur Significance',
              detail: 'Hogwarts archives hold centuries of Mars-Jupiter separation tables alongside Forbidden Forest accounts noting bright pairings in Scorpius or Leo. Comparing historical records tests whether ancient observers recorded true close passes or rough approximations.',
            },
          ],
          pitfall: {
            mistake: 'Eyeballing planetary separation ("about a finger-width apart") instead of measuring with a calibrated reticle, or mixing up degrees with arcminutes.',
            correction: 'Always cite separations using calibrated reticle ticks in arcminutes (′) or arcseconds (″), remembering that one Full Moon equals roughly 30 arcminutes.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Measure Reticle Ticks',
              command: '/me peers through the reticle scope at twin chalk dots on the far wall and counts out exact tick marks aloud',
            },
            {
              label: 'Verify Student Angles',
              command: '/me moves between pairs inspecting reticle conversion arithmetic and confirming proper arcminute notation (′)',
            },
          ],
          activityTitle: 'Reticle Calibration & Separation Calc',
          setup: 'Using a calibrated reticle scale card (where 1 grid division equals 5 arcminutes) and mock Mars-Jupiter field views, spend three minutes measuring conjunctions and checking synodic timing.',
          steps: [
            'Count exact grid divisions between the red Mars disk and banded Jupiter disk in Field A and Field B, converting divisions cleanly into arcminutes.',
            'Compare both conjunction gaps against the 30-arcminute width of the Full Moon to judge whether they fit together in one medium-power eyepiece.',
            'Verify why Mars (~2 years) overtakes Jupiter (~12 years) slightly slower than every two years—roughly 2.2 years—because Jupiter keeps creeping forward too.',
          ],
          stretchChallenge: 'Quick students may compute the exact synodic period between Mars (1.88 yr) and Jupiter (11.86 yr) using 1/S = 1/1.88 − 1/11.86.',
        },
        closing: {
          meCommands: [
            {
              label: 'Uncouple Reticle Eyepiece',
              command: '/me unscrews the illuminated reticle eyepiece carefully and seals it inside its velvet-lined brass cylinder',
            },
          ],
          reviewQA: [
            {
              question: 'Roughly how many Earth years does Jupiter take to orbit the Sun once?',
              answer: 'About 12 Earth years (11.86 years), causing Mars to lap it roughly every 2.2 years.',
            },
            {
              question: 'Which angular units do N.E.W.T. astronomers use to measure tiny separations between planets?',
              answer: 'Arcminutes (1/60th of a degree) and arcseconds (1/60th of an arcminute).',
            },
          ],
          homework: 'Complete a three-problem conjunction calculation sheet converting telescope reticle divisions into arcminutes and comparing Mars-Jupiter passes across a twelve-year Jupiter cycle.',
          takeaway: 'Leave finger-width guesses behind—a calibrated reticle and sharp arcminute arithmetic turn planetary alignments into exact science.',
        },
      },
      {
        id: 'as-57-6',
        title: 'Ancient Stonehenge Wizard-Astronomers',
        canon: 'Archaeoastronomy · Megalithic Alignments',
        opening: {
          meCommands: [
            {
              label: 'Pin Stonehenge Plan',
              command: '/me pins a crisp architectural survey of Stonehenge onto the board with a crimson sunrise ray threading the Heel Stone',
            },
            {
              label: 'Trace Ley Resonance',
              command: '/me taps a carved miniature sarsen arch resting beside a brass surveyor’s compass on the lectern',
            },
          ],
          hook: 'Long before Hogwarts’s first tower stone was lifted, ancient British wizard-astronomers hauled thirty-ton sarsen monoliths across Salisbury Plain to frame one blinding moment: the midsummer solstice sunrise rising dead-center over the Heel Stone. Far from primitive temple art, those stone rings functioned as permanent, weatherproof celestial computers.',
          context: 'Fifth- through seventh-years studying archaeoastronomy examine how early wizarding communities preserved calendar science without parchment or brass gears. Understanding stone alignments—and the modern wards concealing their magical acoustics—rounds out N.E.W.T. historical theory.',
          warmupPrompt: {
            question: 'Why did ancient British wizards invest enormous effort carving stone circles instead of relying solely on parchment calendars?',
            answer: 'Stone alignments could neither rot in damp British winters nor drift with ink mistakes, locking solstice and lunar markers permanently to the horizon.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Align Heel Sightline',
              command: '/me lays a straight brass rule from the central altar stone straight outward over the Heel Stone tip toward northeast dawn',
            },
          ],
          points: [
            {
              heading: 'Heel Stone Solstice Axis',
              detail: 'Stand at the center of Stonehenge facing northeast on June 21, and the midsummer Sun climbs directly above the towering Heel Stone along the avenue axis. Flip around to face southwest, and the exact opposite sightline frames the midwinter sunset through the Great Trilithon.',
            },
            {
              heading: 'Weatherproof Megalithic Calendars',
              detail: 'In wet, wind-lashed Britain long before waterproof parchment charms, paper scrolls rotted within decades. Aligning massive sarsen uprights and Welsh bluestones created an immortal horizon calendar that tracked solstices, planting seasons, and ritual dates for centuries.',
            },
            {
              heading: 'Aubrey Holes and Lunar Nodes',
              detail: 'Ringing the outer earthwork sit fifty-six chalk pits known as the Aubrey Holes. Many wizard-archaeologists note how moving markers around a fifty-six-pit ring tracks the 18.6-year lunar standstill cycle—helping ancient observers anticipate eclipse seasons decades in advance.',
            },
            {
              heading: 'Preservation Wards Amid Muggles',
              detail: 'Today Salisbury Plain draws thousands of Muggle visitors daily, yet ancient concealment and preservation wards quietly shield residual ley-line acoustics beneath the turf. Ministry Obliviators and Unspeakables ensure Muggle surveys admire the geometry without triggering dormant magical resonances.',
            },
          ],
          pitfall: {
            mistake: 'Treating Stonehenge as purely decorative monument-building or ignoring its dual summer-sunrise and winter-sunset axis.',
            correction: 'Analyze stone circles as precision horizon instruments—always pairing the northeast Heel Stone summer solstice axis with its southwest midwinter counterpart.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Check Axis Bearings',
              command: '/me places a transparent compass rose over the tabletop Stonehenge survey so students can read exact solstice azimuths',
            },
            {
              label: 'Review Sightline Notes',
              command: '/me steps between desks checking students’ solstice sightline arrows and Aubrey Hole lunar-cycle annotations',
            },
          ],
          activityTitle: 'Megalithic Sightline Survey',
          setup: 'Using scaled tabletop plan sheets of Stonehenge and brass protractors, spend three minutes mapping its two primary solstice sightlines and assessing preservation wards.',
          steps: [
            'Draw the northeast solstice axis from the circle center across the Heel Stone and measure its rough azimuth bearing with your protractor.',
            'Extend the exact opposite southwest axis and label which seasonal event aligns along that winter horizon.',
            'Draft a two-line Department of Mysteries preservation memo explaining why Muggle barriers must stay clear of the inner bluestone resonance ring.',
          ],
          stretchChallenge: 'Quick students may explain why the rising azimuth of the midsummer Sun shifts minutely over four thousand years due to tiny changes in Earth’s axial tilt.',
        },
        closing: {
          meCommands: [
            {
              label: 'Pack Survey Protractors',
              command: '/me gathers the brass protractors and rolls the Stonehenge architectural survey neatly beside the carved sarsen model',
            },
          ],
          reviewQA: [
            {
              question: 'Which annual celestial event aligns directly over Stonehenge’s Heel Stone from the circle center?',
              answer: 'The midsummer (summer solstice) sunrise along the northeast avenue axis.',
            },
            {
              question: 'What practical advantage did stone circles hold over parchment records for ancient British wizards?',
              answer: 'Megalithic horizon alignments could not rot, burn, or drift, serving as permanent weatherproof calendars and eclipse trackers.',
            },
          ],
          homework: 'Write an archaeoastronomy brief detailing Stonehenge’s summer-sunrise and winter-sunset axes plus a hypothesis on how the 56 Aubrey Holes aided lunar tracking.',
          takeaway: 'Long before brass telescopes, wizard-engineers carved exact celestial geometry into thirty-ton stones that still greet the solstice dawn.',
        },
      },
      {
        id: 'as-57-7',
        title: 'Stellar Luminosity & Magical Resonance',
        canon: 'N.E.W.T. Starlight Theory · Spectral Classes',
        opening: {
          meCommands: [
            {
              label: 'Line Colored Lanterns',
              command: '/me arranges three charmed glass lanterns—fierce blue-white, warm golden-yellow, and deep ember-red—across the front desk',
            },
            {
              label: 'Hold Star-Glass Prism',
              command: '/me lifts a faceted star-glass crystal prism toward the blue lantern, splitting its glare into crisp violet-edged bands',
            },
          ],
          hook: 'Step onto the tower and really look at the stars instead of treating them all as identical white dots: Rigel burns icy blue, our Sun glows golden-yellow, and Betelgeuse smolders deep ember-red. Those colors are no cosmetic trick—they broadcast surface temperature, stellar lifespan, and how starlight reacts inside N.E.W.T. enchanted lenses.',
          context: 'Fifth- through seventh-years master the crucial divide between how bright a star merely looks from Scotland and how fiercely it actually shines. Spectral color theory also underpins specialized star-glass optics and precision astronomical wards.',
          warmupPrompt: {
            question: 'Which star burns with a far hotter surface temperature—blue-white Rigel or red Betelgeuse?',
            answer: 'Blue-white Rigel, burning tens of thousands of degrees hotter than cooler red supergiant Betelgeuse.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Label Spectral Ladder',
              command: '/me chalks the spectral sequence O-B-A-F-G-K-M beside temperature brackets descending from scorching blue to cool red',
            },
          ],
          points: [
            {
              heading: 'Color Reveals Surface Heat',
              detail: 'Contrary to kitchen habits where red stove coils feel "hot," stellar physics runs hotter as wavelengths grow bluer. Blue-white O and B giants like Rigel blaze above 10,000–30,000 Kelvin, yellow G stars like our Sun burn around 5,800 Kelvin, and cool red M stars like Betelgeuse hover near 3,500 Kelvin.',
            },
            {
              heading: 'Apparent vs. Absolute Magnitude',
              detail: 'Apparent magnitude records how bright a star looks in Earth’s sky—where nearness can make a modest star like Alpha Centauri outshine distant monsters. Absolute magnitude strips distance away by placing every star at a standard 10 parsecs (32.6 light-years), revealing true intrinsic power.',
            },
            {
              heading: 'Giants vs. Red Dwarfs',
              detail: 'A red star can glow either dim or dazzling depending on sheer surface size. Tiny cool red dwarfs are invisible without telescopes, whereas swollen Betelgeuse stretches wider than Mars’s orbit—pouring out immense total luminosity despite its cooler red skin.',
            },
            {
              heading: 'Star-Glass Lens Resonance',
              detail: 'Specialized N.E.W.T. star-glass lenses and starlight-reactive charms respond selectively to photon energy. High-energy blue-white starlight excites violet resonance coatings cleanly, whereas red-giant light passes straight through cool-tuned filters without glare.',
            },
          ],
          pitfall: {
            mistake: 'Claiming red stars are the hottest because fire embers look red, or treating apparent sky brightness as proof of true stellar energy.',
            correction: 'Memorize the blue-hot to red-cool ladder (O-B-A-F-G-K-M) and always separate apparent brightness from distance-corrected absolute magnitude.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Sort Star Cards',
              command: '/me deals four star data cards—Rigel, Sirius, Sun, Betelgeuse—onto the desk beside the three colored glass lanterns',
            },
            {
              label: 'Audit Magnitude Logic',
              command: '/me moves along the desks checking students’ reasoning as they rank stars first by temperature, then by true absolute output',
            },
          ],
          activityTitle: 'Spectral Temperature & Magnitude Sort',
          setup: 'Using star-property cards listing surface color, distance, and apparent magnitude for Rigel, Sirius, the Sun, and Betelgeuse, spend three minutes ranking them accurately.',
          steps: [
            'Arrange the four stars cleanly from hottest surface temperature to coolest beside the blue, white, yellow, and red reference scale.',
            'Compare Sirius (close and bright) against Rigel (far brighter intrinsically, yet much farther away) to distinguish apparent from absolute magnitude.',
            'Select which star-glass filter coating—high-energy blue-tuned or red-pass—matches focusing clearly on Betelgeuse without flare.',
          ],
          stretchChallenge: 'Quick students may explain why our Sun—blinding in daytime—drops to a modest, barely visible speck if moved out to 10 parsecs distance.',
        },
        closing: {
          meCommands: [
            {
              label: 'Hood Colored Lanterns',
              command: '/me slides brass shutters smoothly over the blue, gold, and red lanterns and sets the star-glass prism away',
            },
          ],
          reviewQA: [
            {
              question: 'What is the fundamental difference between apparent magnitude and absolute magnitude?',
              answer: 'Apparent magnitude measures how bright a star looks from Earth, while absolute magnitude measures true intrinsic brightness at a standard distance of 10 parsecs.',
            },
            {
              question: 'Why does blue-white Rigel burn far hotter than red Betelgeuse?',
              answer: 'Hotter stars radiate shorter, higher-energy blue wavelengths, while cooler stars glow in longer red wavelengths.',
            },
          ],
          homework: 'Construct a color-temperature-luminosity chart covering spectral classes O through M with one famous star example and apparent-versus-absolute note for each band.',
          takeaway: 'Blue shouts fierce heat and red whispers cool—strip distance away with absolute magnitude, and every star’s true power stands revealed.',
        },
      },
      {
        id: 'as-57-8',
        title: 'Tracking Halley’s Comet in Wizarding Records',
        canon: 'Historical Astronomy · 76-Year Orbit',
        opening: {
          meCommands: [
            {
              label: 'Unroll Halley Timeline',
              command: '/me unrolls a long parchment chronicle linking ink comet sketches dated 1066, 1682, 1759, and 1835 across the desk',
            },
            {
              label: 'Tap Bayeux Sketch',
              command: '/me points to a medieval tapestry copy showing wide-eyed figures pointing skyward beneath a fiery bearded star',
            },
          ],
          hook: 'In 1066, terrified kings and medieval wizards alike stared up at a blazing broom-star streaking across English skies and whispered of fallen crowns. Nearly eight centuries later in 1835, Hogwarts seventh-years stepped out onto this very tower with brass telescopes at the exact predicted month to greet the same icy traveler: Halley’s Comet.',
          context: 'Fifth- through seventh-years bridge historical Hogwarts records with orbital dynamics. Checking centuries of archival comet drawings against modern return math proves how periodic comets evolve—and teaches you to spot subtle orbital drift.',
          warmupPrompt: {
            question: 'If Halley’s Comet last swept through the inner Solar System in 1835 on a ~75-year orbit, roughly how many years from 1890 will it return next?',
            answer: 'Around twenty years hence (roughly 75 years after its November 1835 perihelion).',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace 76-Year Loop',
              command: '/me sweeps a chalk pointer from a tight inner pass near the Sun out past Neptune’s distant ring on the orbit map',
            },
          ],
          points: [
            {
              heading: 'Every Seventy-Six Years',
              detail: 'Halley’s Comet is the premier short-period naked-eye comet, completing one steep retrograde elliptical loop from inside Venus’s orbit out beyond Neptune roughly every 75 to 76 years. Because human lifespans match that rhythm, witnessing Halley twice marks a rare privilege.',
            },
            {
              heading: 'From 1066 to 1835',
              detail: 'Medieval European chronicles—and Hogwarts’s own early tower ledgers—logged Halley’s blinding 1066 passage beside the Norman Conquest as an ominous "hairy star." Subsequent apparitions in 1682, 1759, and 1835 transformed superstition into triumphant orbital verification.',
            },
            {
              heading: 'Measuring Subtle Orbital Drift',
              detail: 'Notice that Halley’s interval wobbles slightly between 74 and 79 years rather than hitting exactly 76.0 every time. Gravitational tugs from Jupiter and Saturn—plus tiny rocket-like jets of vaporizing gas spurting off the sun-warmed nucleus—nudge its arrival date by months.',
            },
            {
              heading: 'Periodic vs. One-Time Visitors',
              detail: 'N.E.W.T. examiners distinguish strictly between periodic comets bound in closed ellipses (like Halley) and long-period or parabolic visitors arriving from the deep outer cloud once in ten thousand years—or once forever.',
            },
          ],
          pitfall: {
            mistake: 'Treating all bright comets as reliable 76-year repeaters or assuming Halley arrives on an exact clockwork 76.00-year schedule without planetary perturbation.',
            correction: 'Separate bound periodic comets from parabolic one-time visitors, and cite outer-planet gravity plus gas-jet outgassing for Halley’s ~75–79 year variance.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Compare Sighting Dates',
              command: '/me writes 1066, 1378, 1456, 1531, 1607, 1682, 1759, and 1835 down the slate to compare actual return gaps',
            },
            {
              label: 'Verify Interval Sums',
              command: '/me walks between desks checking subtraction totals as students calculate exact year spans between historical apparitions',
            },
          ],
          activityTitle: 'Eight-Century Halley Archive Audit',
          setup: 'Examining the historical return dates from 1378 through 1835 alongside 1835 Hogwarts tower sketches, spend three minutes computing real orbital variance.',
          steps: [
            'Subtract consecutive pairs (such as 1531−1456, 1607−1531, 1682−1607, 1835−1759) to find the exact gap in years for each orbit.',
            'Identify why two returns differ by a full year or more, naming one gravitational cause (Jupiter/Saturn tug) and one comet-surface cause (gas-jet outgassing).',
            'Predict the year of Halley’s next return and note how old a current Hogwarts fifth-year will be when stepping onto the tower to greet it.',
          ],
          stretchChallenge: 'Fast finishers may also note which famous annual meteor showers—the Eta Aquariids and Orionids—are actually Earth sweeping through ancient dust shed by Halley’s Comet.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Chronicle Scroll',
              command: '/me ties the 1066-to-1835 Halley chronicle with twine and rests it back inside the wooden archive case',
            },
          ],
          reviewQA: [
            {
              question: 'Roughly how often does Halley’s Comet return to the inner Solar System?',
              answer: 'Approximately every 75 to 76 years along its elongated elliptical orbit.',
            },
            {
              question: 'Why does Halley’s return interval vary slightly from orbit to orbit instead of hitting an exact number?',
              answer: 'Gravitational nudges from giant planets like Jupiter and Saturn, combined with gas jets venting from its sunlit icy nucleus, shift its timing.',
            },
          ],
          homework: 'Draft a brief 1835 archival review note comparing one medieval description of Halley’s Comet with Halley’s orbital mechanics and your twenty-year return forecast.',
          takeaway: 'Every ~76 years Halley’s Comet stitches medieval dread to modern orbital math—proving that even subtle planetary tugs leave readable signatures.',
        },
      },
      {
        id: 'as-57-9',
        title: 'Supernovae in Medieval Grimoires',
        canon: 'N.E.W.T. Stellar Evolution · The 1054 "Guest Star"',
        opening: {
          meCommands: [
            {
              label: 'Display Crab Nebula',
              command: '/me props a luminous ink-and-chalk study of the tangled Crab Nebula beside a translated 1054 AD scroll excerpt',
            },
            {
              label: 'Ignite Brief Flare',
              command: '/me taps a pinch of magnesium-bright spark dust onto a flame dish, flashing briefly brighter than every lantern in the hall',
            },
          ],
          hook: 'In July of 1054 AD, stargazers across the northern hemisphere looked toward the horns of Taurus and gasped at a brand-new "Guest Star" blazing so fiercely it stayed visible in broad blue daylight for twenty-three straight days. That blaze was no new birth—it was the violent death explosion of a massive star, whose tangled glowing wreckage still expands today as the Crab Nebula.',
          context: 'Fifth- through seventh-years step beyond static star charts into true stellar evolution. Recognizing supernovae in medieval texts—and knowing why every coin of gold in Gringotts was forged inside one—grounds high-level N.E.W.T. astrophysics.',
          warmupPrompt: {
            question: 'Which famous glowing nebula visible in Taurus is the expanding remnant of the 1054 AD supernova?',
            answer: 'The Crab Nebula (Messier 1), still expanding outward nearly a thousand years after the explosion.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Core Collapse',
              command: '/me sketches concentric shell rings inside a giant star—hydrogen down to dense iron—ending in an outward shockwave burst',
            },
          ],
          points: [
            {
              heading: 'Death of Massive Stars',
              detail: 'Stars far heavier than our Sun spend millions of years fusing light elements into heavier layers until an inert core of iron builds up inside. When fusion can no longer prop up the star’s crushing weight, the core collapses in a fraction of a second and rebounds in a cataclysmic supernova.',
            },
            {
              heading: 'The 1054 "Guest Star"',
              detail: 'For weeks in 1054 AD, that single exploding star outshone every planet save Venus, casting faint shadows at night and gleaming through midday sunshine. Medieval Chinese court astronomers—and attentive European wizards—logged it carefully as a fixed "Guest Star" before it faded slowly over two years.',
            },
            {
              heading: 'Cosmic Forge of Heavy Elements',
              detail: 'Ordinary stellar fusion stops at iron; only the unimaginable heat and shockwaves of a supernova (and colliding neutron remnants) weld together elements heavier than iron—gold, silver, platinum, and lead. Every Galleon in your pocket and iron nail in Hogwarts timber was forged inside ancient exploding stars.',
            },
            {
              heading: 'Fixed Star vs. Moving Comet',
              detail: 'Medieval writers sometimes lumped sudden bright sky apparitions together, yet trained astronomers spot the crucial clue immediately: a comet drifts noticeably against background constellations night after night, whereas a distant supernova stays pinned to one fixed spot in Taurus.',
            },
          ],
          pitfall: {
            mistake: 'Confusing a bright historic "Guest Star" supernova in medieval grimoires with a passing comet or a brand-new star being born.',
            correction: 'Check whether the object kept fixed celestial coordinates night after night (supernova) rather than drifting across constellations (comet), and remember it marks stellar death, not birth.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Compare Scroll Logs',
              command: '/me sets two medieval log excerpts side by side—one stationary in Taurus for three weeks, one racing across three constellations',
            },
            {
              label: 'Check Lifecycle Notes',
              command: '/me circulates around desks verifying students’ massive-star lifecycle diagrams from blue supergiant through supernova remnant',
            },
          ],
          activityTitle: 'Guest-Star vs. Comet Forensic Sort',
          setup: 'Examining two translated medieval sky-log fragments and an evolutionary sequence card, spend three minutes diagnosing which chronicle describes a supernova and tracing the element forge.',
          steps: [
            'Inspect Log A (fixed inside Taurus, daylight-bright for 23 days, no tail) versus Log B (drifting 4 degrees nightly through Leo with a tail) and classify each.',
            'Sketch a four-stage massive-star lifecycle: Blue Supergiant → Iron-Core Collapse → Supernova Explosion → Expanding Nebula (Crab Nebula).',
            'Note beside the final stage two heavy elements (such as gold and iron) seeded into future nebulae by that blast.',
          ],
          stretchChallenge: 'Quick students may identify one nearby modern candidate—such as swollen red supergiant Betelgeuse in Orion—expected to end as a dazzling supernova in the astronomical future.',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal Spark Dish',
              command: '/me slides a brass lid snugly over the spark dish and returns the Crab Nebula study to its archive folder',
            },
          ],
          reviewQA: [
            {
              question: 'Why did medieval chronicles refer to historical supernovae as "Guest Stars"?',
              answer: 'Because a seemingly faint or invisible star suddenly blazed brilliantly in a fixed spot for weeks before fading away like a temporary visitor.',
            },
            {
              question: 'Beyond creating nebulae like the Crab Nebula, what vital gift do supernovae leave future solar systems?',
              answer: 'They forge and scatter heavy elements—such as iron, silver, and gold—into cosmic gas clouds that form future planets.',
            },
          ],
          homework: 'Draw a complete stellar-lifecycle comparison contrasting a quiet Sun-like star ending as a planetary nebula against a massive star ending in a 1054-style supernova.',
          takeaway: 'Fixed in Taurus yet blinding at noon, the 1054 Guest Star taught wizards that stellar death forges the gold and iron beneath our feet.',
        },
      },
      {
        id: 'as-57-10',
        title: 'Advanced Celestial Cartography',
        canon: 'N.E.W.T. Practical Exam · Right Ascension & Declination',
        opening: {
          meCommands: [
            {
              label: 'Draw Equatorial Grid',
              command: '/me sweeps chalk meridians and parallels across a translucent dome model labeled RA (0h–24h) and Dec (+90° to −90°)',
            },
            {
              label: 'Set N.E.W.T. Brass Dials',
              command: '/me taps the gleaming engraved Right Ascension and Declination setting circles mounted around the main tower telescope',
            },
          ],
          hook: 'When your N.E.W.T. practical examiner hands you a slip of parchment reading "RA 05h 55m, Dec +07° 24′" at midnight and walks away with a stopwatch, waving at random bright stars will not rescue you. Mastering Right Ascension and Declination turns the entire starry sky into an exact address grid—latitude and longitude projected straight onto heaven.',
          context: 'As fifth- through seventh-years reach the summit of Hogwarts Astronomy, equatorial coordinates replace simple "above the eastern ridge" guesses. Unlike altitude and azimuth, which shift every minute as Earth spins, Right Ascension and Declination stay locked to the stars all night long.',
          warmupPrompt: {
            question: 'Which of the two equatorial coordinates corresponds directly to Earth’s north-south latitude?',
            answer: 'Declination (Dec), measured in degrees north (+) or south (−) from the celestial equator.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Dial Polaris +90',
              command: '/me rotates the telescope’s brass Declination ring cleanly up to +89 degrees near Polaris while checking the hour ring',
            },
          ],
          points: [
            {
              heading: 'Declination Mirrors Latitude',
              detail: 'Project Earth’s equator straight outward onto the sky and you get the Celestial Equator at 0° Declination. Angles northward climb positively up to +90° right beside Polaris, while southward angles drop negatively toward −90° near the unseen southern pole.',
            },
            {
              heading: 'Right Ascension in Hours',
              detail: 'Instead of degrees, Right Ascension (RA) measures east-west position around the sky in hours, minutes, and seconds from 0h to 24h—because Earth completes one full 360-degree spin every 24 hours, sweeping exactly 15 degrees of sky overhead per hour.',
            },
            {
              heading: 'Permanent Sky Addresses',
              detail: 'Horizon bearings (azimuth and altitude) change every five minutes as stars rise, cross the meridian, and set. Equatorial RA and Dec coordinates stay pinned directly to the star field, meaning Betelgeuse sits near RA 05h 55m, Dec +07° 24′ from London, Cairo, or Hogwarts alike.',
            },
            {
              heading: 'N.E.W.T. Exam Calibration',
              detail: 'To earn an Outstanding (O) practical grade, first level your equatorial tripod mount squarely toward Polaris, verify the local sidereal time on the brass hour ring, dial RA and Dec smoothly, and confirm your target centered in clean ink on your chart.',
            },
          ],
          pitfall: {
            mistake: 'Mixing up positive (+) north and negative (−) south Declination signs—sending your brass telescope barrel plunging straight toward the flagstones.',
            correction: 'Double-check every plus and minus sign before unlocking the Dec clamp, and verify mentally whether the target sits north (+) or south (−) of the Celestial Equator.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Dial Betelgeuse Coordinates',
              command: '/me locks the demonstration telescope’s Dec ring at +07° 24′ and turns the RA ring smoothly to 05h 55m',
            },
            {
              label: 'Audit Coordinate Slips',
              command: '/me circulates down the row of telescopes checking students’ RA-hour readings and verifying every Declination sign',
            },
          ],
          activityTitle: 'N.E.W.T. Equatorial Dial-In Drill',
          setup: 'Working in pairs with tabletop equatorial grid sheets and brass setting-circle dials, spend three minutes dialing three secret N.E.W.T. star addresses and checking hour-to-degree conversions.',
          steps: [
            'Plot Sirius (RA 06h 45m, Dec −16° 43′), Betelgeuse (RA 05h 55m, Dec +07° 24′), and Vega (RA 18h 37m, Dec +38° 47′) onto your equatorial grid.',
            'Convert the one-hour RA gap (15 degrees per hour) mentally to verify roughly how many hours after Betelgeuse crosses the meridian Sirius reaches its own peak.',
            'Call out which plotted star would disappear permanently below Hogwarts’s southern horizon if its Declination dropped below −33 degrees.',
          ],
          stretchChallenge: 'Top finishers may compute the maximum southerly Declination visible from Hogwarts (roughly −33° at latitude 57° N) using 90° minus latitude.',
        },
        closing: {
          meCommands: [
            {
              label: 'Park Equatorial Mount',
              command: '/me returns the brass setting circles smoothly to zero, caps the main objective lens, and taps the N.E.W.T. ledger shut',
            },
          ],
          reviewQA: [
            {
              question: 'Why is Right Ascension measured in hours (0h to 24h) instead of simple compass degrees?',
              answer: 'Because Earth spins once every 24 hours, making each hour of Right Ascension equal 15 degrees of sky rotation—directly linking position to transit time.',
            },
            {
              question: 'What happens if you accidentally enter a negative Declination as positive on a tower telescope?',
              answer: 'It mirrors the target across the Celestial Equator into the wrong hemisphere, aiming the scope wildly off-target.',
            },
          ],
          homework: 'Complete a five-object N.E.W.T. coordinate drill plotting Polaris, Vega, Betelgeuse, Sirius, and the Orion Nebula by exact RA and Dec, converting each RA hour into degrees.',
          takeaway: 'Master Declination’s degrees and Right Ascension’s twenty-four hours, and the entire celestial dome opens cleanly to your brass dial.',
        },
      },
    ],
  },
};
