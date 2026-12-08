import type { SubjectCurriculum } from '../../types/curriculum';

export const POTIONS_CURRICULUM: SubjectCurriculum = {
  id: 'potions',
  name: 'Potions',
  shortName: 'Potions',
  tagline: 'Subtle cauldron chemistry, ingredient preparation, and exact simmering discipline',
  years: {
    y12: [
      {
        id: 'po-12-1',
        title: 'Cauldron Metallurgy & Stirring Mechanics',
        canon: 'Magical Drafts and Potions · Pewter Size 2 Standard',
        opening: {
          meCommands: [
            {
              label: 'Chime the Cauldrons',
              command: '/me taps a pewter, a brass, and a copper cauldron lightly with a wooden rod so each rings with a distinct pitch across the quiet dungeon',
            },
          ],
          hook: 'Listen closely to those three notes—dull pewter, bright brass, and sharp copper. Hogwarts does not insist on Pewter Size 2 out of dull habit, nor does it forbid impatient first-years from bringing copper just to be cruel. Before you ever chop a root or light a burner, the metal beneath your water and the arc of your wrist decide whether you brew medicine or ruin.',
          context: 'First- and second-years must master heat conductivity and stirring discipline now, because every foundational draught on the Hogwarts syllabus assumes the steady thermal curve of standard pewter.',
          warmupPrompt: {
            question: 'Why do you think the Hogwarts supply list specifies Pewter Size 2 instead of faster-brewing copper?',
            answer: 'Pewter conducts heat slowly and evenly, giving beginners time to catch simmering shifts before delicate ingredients scorch.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate Stir Arcs',
              command: '/me traces three slow counter-clockwise circles in a beaker of tinted water, pauses cleanly, and locks the swirl with one crisp clockwise turn',
            },
          ],
          points: [
            {
              heading: 'Thermal Curves by Metal',
              detail: 'Pewter warms gradually and spreads flame evenly across its base, forgiving slight lapses in wand-flame control. Brass sits in the middle for intermediate brews, while copper conducts heat so rapidly that a moment of distraction chars dried roots against the bottom.',
            },
            {
              heading: 'Cauldron Size Two Standard',
              detail: 'Every recipe in Magical Drafts and Potions is calibrated to the volume and rim diameter of a Size 2 cauldron. Switching to a wider or narrower vessel alters evaporation speed, throwing off infusion strength even when ingredient weights are exact.',
            },
            {
              heading: 'Counter-Clockwise vs Clockwise',
              detail: 'Stirring direction alters how magical essences suspend and link inside the base liquid. Counter-clockwise turns calm volatile reactions and disperse heat, whereas clockwise turns draw dissolved properties together into a stable bond.',
            },
            {
              heading: 'Precision of Stir Counts',
              detail: 'Potion books state exact stir counts because every rotation adds kinetic energy and directional alignment to the brew. Losing track by even a single extra turn can shift the solution hue and turn a soothing tonic sharply caustic.',
            },
          ],
          pitfall: {
            mistake: 'Bringing a flashy copper cauldron for faster brewing or drifting into absent-minded extra stirs while chatting at the bench.',
            correction: 'Keep to Pewter Size 2 until upper-year speed drills, and count every rotation aloud or under your breath before lifting the rod cleanly at the rim.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Model the Rhythm',
              command: '/me raises a glass stirring rod at shoulder height, setting a steady beat as cool mist curls softly off the demonstration cauldron',
            },
            {
              label: 'Circulate the Benches',
              command: '/me paces down the stone aisle, pausing beside each pewter cauldron to watch students’ wrist angles and verify their silent counts',
            },
          ],
          activityTitle: 'Dry-Cauldron Rhythm & Metallurgy Drill',
          setup: 'Students stand behind empty Pewter Size 2 cauldrons with wooden or glass rods in hand, practicing controlled rhythm before any flame is lit.',
          steps: [
            'Inspect the stamped size and metal finish on your bench cauldron, noting the thickness of the base compared with the professor’s copper sample.',
            'On the professor’s beat, perform three smooth counter-clockwise sweeps scraping just above the bottom, followed by one deliberate clockwise lock.',
            'Hold the rod upright at the edge for two seconds to let imaginary drips fall straight back inside rather than flicking across the table.',
          ],
          stretchChallenge: 'Predict how a recipe written for Pewter Size 2 would need to adjust flame height and stir intervals if brewed in a brass Size 2 vessel.',
        },
        closing: {
          meCommands: [
            {
              label: 'Clear the Demonstration',
              command: '/me covers the pewter, brass, and copper demonstration vessels with slate lids and sets the wooden rod back across the lectern',
            },
          ],
          reviewQA: [
            {
              question: 'Why would a first-year deeply regret bringing a copper cauldron to their first practical?',
              answer: 'Copper heats far too rapidly, scorching delicate roots and boiling over mixtures before a beginner can regulate the flame.',
            },
            {
              question: 'In general potioncraft, what happens when you switch from counter-clockwise to clockwise stirring?',
              answer: 'Counter-clockwise stirs calm and disperse volatile reactions, while clockwise stirs bind the magical properties together.',
            },
          ],
          homework: 'Draft a three-column comparison chart of pewter, brass, and copper cauldrons noting heat speed, margin for error, and ideal year level.',
          takeaway: 'A potioneer’s first wand is their stirring rod, and pewter’s steady patience protects every beginner’s brew.',
        },
      },
      {
        id: 'po-12-2',
        title: 'Cure for Boils & the Porcupine Quill Hazard',
        canon: 'Magical Drafts and Potions · Chapter 1',
        opening: {
          meCommands: [
            {
              label: 'Display Ruined Pewter',
              command: '/me hoists a warped, half-melted pewter cauldron scarred with acid-green crust onto the front stone table with a dull thud',
            },
          ],
          hook: 'Observe this lopsided relic from our disaster shelf—once a brand-new Size 2 cauldron, ruined in under four seconds by one skipped line of print. The Cure for Boils is the very first potion you will brew at Hogwarts, and on paper it looks tame enough to lull you into carelessness. Yet one misplaced quill over a live flame turns a gentle pink remedy into melting pewter and blistering spray.',
          context: 'As a Year 1–2 cornerstone from Chapter 1 of Magical Drafts and Potions, this lesson instills the habit of reading fire-removal steps before touching reactive animal ingredients.',
          warmupPrompt: {
            question: 'Looking at the melted bottom and bright green crust on this ruined cauldron, which rule do you suspect the student forgot?',
            answer: 'They dropped the porcupine quills in while the cauldron was still sitting over the live flame.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Lay Out Boil Ingredients',
              command: '/me arranges dried nettles, crushed snake fangs, horned slugs, and two stiff porcupine quills in neat porcelain dishes beside an unlit burner',
            },
          ],
          points: [
            {
              heading: 'Soothing Botanical Foundation',
              detail: 'Six crushed snake fangs, four horned slugs, and dried nettles build the anti-inflammatory base of the Cure for Boils. Crushing the fangs to a uniform powder ensures the venom-derived enzymes dissolve smoothly rather than clumping along the bottom.',
            },
            {
              heading: 'Mandatory Flame Removal',
              detail: 'Porcupine quills carry sharp kinetic magic that reacts violently to direct heat from underneath. You must extinguish the burner and lift the cauldron cleanly off the stand before a single quill touches the surface.',
            },
            {
              heading: 'Diagnostic Smoke Signals',
              detail: 'A balanced Cure for Boils emits soft, curling pink smoke once the quills dissolve off the flame and the potion returns to a gentle wave. That rose-tinted vapor confirms the acidic elements have neutralized into skin-safe balm.',
            },
            {
              heading: 'Acid-Green Failure Cascade',
              detail: 'Adding porcupine quills over active fire triggers an immediate exothermic surge that eats straight through pewter. Acid-green smoke pours from the rim, warning everyone nearby to shield their faces against blistering splashes.',
            },
          ],
          pitfall: {
            mistake: 'Tipping porcupine quills straight into a bubbling cauldron while the wand-flame still licks underneath.',
            correction: 'Snuff the flame completely, shift the cauldron onto a cool stone trivet, wait for boiling ripples to subside, and only then drop in the quills.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Chalk the Sequence',
              command: '/me taps the slate board with a wand tip so the four brewing phases glow in crisp white lettering above the front benches',
            },
            {
              label: 'Test Student Reflexes',
              command: '/me lifts two porcupine quills over a mock simmering pot, watching the class intently to see who catches the missing safety step',
            },
          ],
          activityTitle: 'The "Off the Fire!" Safety Cue Drill',
          setup: 'The professor calls out a rapid-fire Cure for Boils sequence, occasionally slipping in deliberate hazards for the class to interrupt before disaster strikes.',
          steps: [
            'Listen to each step called from the lectern—crushed fangs, simmering nettles, horned slugs, and final stirring.',
            'The instant the professor reaches for the porcupine quills while the burner is still lit, call out "Off the fire!" and mime lifting your cauldron onto its stone mat.',
            'Once the flame is declared out, add the imaginary quills, wait five steady counts, and describe the soft pink smoke rising at completion.',
          ],
          stretchChallenge: 'Explain what emergency steps a pair of students should take first if a neighboring bench spills acid-green boils brew across their robes.',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal the Quills',
              command: '/me returns the porcupine quills to a brass-lidded jar and slides the scarred pewter cauldron back beneath the demonstration bench',
            },
          ],
          reviewQA: [
            {
              question: 'What visual cue confirms that your Cure for Boils has dissolved cleanly and is safe to finish?',
              answer: 'Soft pink smoke rising gently from the cauldron surface.',
            },
            {
              question: 'What happens if porcupine quills enter the cauldron while it is still over the fire?',
              answer: 'They react violently with direct heat, releasing acid-green smoke, melting the pewter cauldron, and splashing blistering liquid.',
            },
          ],
          homework: 'Copy the complete Cure for Boils safety sequence twice in your notebook, underlining the flame-extinguishing step in red ink.',
          takeaway: 'Read the heat line twice before adding animal parts—removing the flame saves both cauldron and skin.',
        },
      },
      {
        id: 'po-12-3',
        title: 'Bezoars & Their Poison Limits',
        canon: 'Magical Drafts and Potions · Emergency Antidotes',
        opening: {
          meCommands: [
            {
              label: 'Present the Bezoar',
              command: '/me rolls a gnarled, kidney-shaped brown stone across an open palm beneath the cool dungeon torchlight',
            },
          ],
          hook: 'It looks like nothing more than a dried-up prune plucked from a dusty shelf, yet in the right ten seconds this goat-stomach stone is worth more than a vault at Gringotts. Every Hogwarts supply cupboard keeps a jar of bezoars within arm’s reach for one reason: poisons kill faster than cauldrons heat. Still, believing a bezoar solves every toxin in the wizarding world is a mistake that can cost a life.',
          context: 'For first- and second-years, recognizing when to reach straight for emergency first aid—and knowing its boundaries—builds lifesaving judgment before complex antidote theory arrives.',
          warmupPrompt: {
            question: 'If a classmate collapses after sipping an unlabeled vial, why would you reach for a bezoar instead of lighting a cauldron?',
            answer: 'A bezoar acts immediately upon ingestion, whereas brewing an antidote takes minutes or hours the victim does not have.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Uncork Cupboard Jar',
              command: '/me sets a labeled apothecary jar filled with rough bezoar stones beside a dark glass bottle marked with a venomous fang emblem',
            },
          ],
          points: [
            {
              heading: 'Origin and Emergency Action',
              detail: 'A bezoar is a calcified stone formed inside the stomach of a goat, rich in natural binding minerals. Shoved promptly down a poisoning victim’s throat, it neutralizes most common ingested toxins before they reach the bloodstream.',
            },
            {
              heading: 'The Ten-Second Window',
              detail: 'In acute dungeon accidents, hesitation while searching textbooks or measuring ingredients wastes fatal seconds. Potioneers keep bezoars near the front of store cupboards specifically so first-aiders can intervene while breath still moves.',
            },
            {
              heading: 'Venoms Beyond Bezoar Reach',
              detail: 'Despite their reputation, bezoars fail against supreme magical toxins such as Basilisk venom, which corrodes tissue far too swiftly for mineral binding. Only Phoenix tears hold the curative power to halt Basilisk poisoning.',
            },
            {
              heading: 'Why Antidotes Still Matter',
              detail: 'A bezoar cannot repair tissue already scarred by caustic draughts, nor can it purge blended or spell-laced compounds cleanly. Trained potioneers still study tailored antidotes so recovery is thorough once immediate crisis passes.',
            },
          ],
          pitfall: {
            mistake: 'Panicking to look up ingredients or brew an antidote while a poisoned classmate turns blue on the dungeon flagstones.',
            correction: 'Send a partner for the Healer immediately while checking the cupboard for a bezoar—never delay emergency stabilization for textbook searching.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Stage the Vial Prop',
              command: '/me places an unmarked green glass phial on the front desk beside a stoppered apothecary jar labeled BEZOARS',
            },
            {
              label: 'Observe Triage Pairs',
              command: '/me steps back with a pocket hourglass, timing each student pair’s emergency callouts as they work through the ten-second drill',
            },
          ],
          activityTitle: 'Ten-Second Poison Triage Roleplay',
          setup: 'Working in pairs, one student acts as an injured drinker slumped beside a spilled phial while the second runs an immediate first-response check.',
          steps: [
            'Clear the bench burner immediately and confirm whether the victim swallowed the substance or only splashed skin.',
            'Locate the cupboard bezoar jar cleanly, announce its administration aloud, and check that the airway remains open.',
            'Call out the exact details a Healer or professor needs on arrival: vial appearance, suspected time of ingestion, and whether a bezoar was given.',
          ],
          stretchChallenge: 'Name two poisons or conditions where a bezoar alone would not suffice and explain what extra care the Hospital Wing would provide.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock the Apothecary Jar',
              command: '/me twists the ground-glass stopper back onto the bezoar jar and returns it to the front shelf at eye level',
            },
          ],
          reviewQA: [
            {
              question: 'Where does a bezoar come from, and how is it used in an acute poisoning emergency?',
              answer: 'It is a stone taken from a goat’s stomach and shoved down the poisoning victim’s throat to neutralize most common toxins.',
            },
            {
              question: 'Why do wizards still study antidotes if bezoars handle so many everyday poisons?',
              answer: 'Extreme venoms like Basilisk venom resist bezoars, and tailored antidotes are needed for blended poisons and lasting tissue recovery.',
            },
          ],
          homework: 'Write a short emergency card listing where bezoars are stored in our classroom and two dangerous venoms a bezoar cannot cure.',
          takeaway: 'A bezoar buys life in seconds, while true potioncraft finishes the cure when emergency stones reach their limit.',
        },
      },
      {
        id: 'po-12-4',
        title: 'Forgetfulness Potion & Lethe River Water',
        canon: 'Magical Drafts and Potions · Memory Brews',
        opening: {
          meCommands: [
            {
              label: 'Uncork Lethe Mist',
              command: '/me pulls the stopper from a slender vial of Lethe River water, releasing a cool, silvered wisp of mist that vanishes inches above the desk',
            },
          ],
          hook: 'Have a close look at this water—chilled, shimmering, and drawn from a mythic current associated with forgetting. Brewed carefully with valerian and mistletoe, it yields a mild Forgetfulness Potion that blurs recent details without lasting harm. Add one careless extra splash, however, and you may spend the afternoon staring blankly at your own name.',
          context: 'First- and second-years learn glass-pipette measurement and color-stage patience here, since mind-affecting brews punish guesswork far more severely than simple herb tonics.',
          warmupPrompt: {
            question: 'Why must Lethe River water be measured drop by drop with a pipette rather than poured straight from the bottle?',
            answer: 'Over-dosing Lethe water causes prolonged confusion and deeper memory gaps than intended.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare Hue Samples',
              command: '/me holds a glowing tangerine phial beside a murky brown failure flask so candlelight highlights the sharp difference in clarity',
            },
          ],
          points: [
            {
              heading: 'Core Memory Ingredients',
              detail: 'Forgetfulness Potion pairs two drops of Lethe River water with two sprigs of valerian and two measures of mistletoe berries. Each component plays a distinct role: Lethe water loosens recall, valerian calms mental resistance, and mistletoe anchors the temporary haze.',
            },
            {
              heading: 'Valerian Timing Discipline',
              detail: 'Valerian sprigs must wait until the Lethe base has warmed and rested for the prescribed interval. Tossing valerian in too early scorches its calming oils, turning the liquid muddy brown instead of vibrant orange.',
            },
            {
              heading: 'Tangerine Completion Glow',
              detail: 'As mistletoe berries fuse smoothly into the base, a successful Forgetfulness Potion shifts from pale amber to a clear, glowing tangerine. That bright hue warns the potioneer to lower the burner immediately.',
            },
            {
              heading: 'Glass Pipette Precision',
              detail: 'Mind-altering ingredients demand drop-level control because excess Lethe water stretches brief forgetfulness into hours of dizzy disorientation. Pinching the pipette bulb gently keeps drops uniform rather than streaming down the glass.',
            },
          ],
          pitfall: {
            mistake: 'Dumping valerian sprigs in too early or squeezing the pipette bulb forcefully over the cauldron.',
            correction: 'Wait for the first heating pause before adding valerian, and rest your elbow on the table while releasing single measured drops from the pipette.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Demonstrate Pipette Grip',
              command: '/me holds a graduated glass pipette vertically above a clean beaker, releasing three distinct single drops at steady one-second intervals',
            },
            {
              label: 'Audit Drop Steadiness',
              command: '/me walks behind the student rows, checking posture and counting aloud as each student practices clean single-drop releases',
            },
          ],
          activityTitle: 'Steady-Hand Pipette Calibration Drill',
          setup: 'Each student receives a glass pipette and a water beaker tinted pale amber, aiming to deliver exact drop counts without double-drips or splashes.',
          steps: [
            'Draw clean water up to the calibration mark without sucking air bubbles into the stem.',
            'Brace your wrist lightly with your free hand and release exactly two drops into the target beaker, pausing cleanly between each drop.',
            'Inspect a partner’s technique for trembling, splashing, or accidental streams before swapping roles.',
          ],
          stretchChallenge: 'Diagnose a cauldron that sits muddy brown and thick: identify which ingredient timing failed and whether it can be salvaged.',
        },
        closing: {
          meCommands: [
            {
              label: 'Stopper the Lethe Vial',
              command: '/me seals the chilled Lethe River water behind a blue velvet-lined box and extinguishes the demonstration flame',
            },
          ],
          reviewQA: [
            {
              question: 'What color tells you that a Forgetfulness Potion has been brewed properly?',
              answer: 'A clear, glowing tangerine orange.',
            },
            {
              question: 'What happens to the brew if valerian sprigs are added too early?',
              answer: 'The valerian over-boils and turns the potion murky brown instead of glowing orange.',
            },
          ],
          homework: 'Sketch the exact ingredient sequence for Forgetfulness Potion with margin notes indicating the two cooling pauses and target color.',
          takeaway: 'With memory brews, a steady pipette thumb protects the drinker’s mind as much as the recipe itself.',
        },
      },
      {
        id: 'po-12-5',
        title: 'Herbicide Potion & Flobberworm Mucus',
        canon: 'Magical Drafts and Potions · Clearing Magical Weeds',
        opening: {
          meCommands: [
            {
              label: 'Display Herbicide Trio',
              command: '/me sets a glowing emerald flask beside dried Lionfish spines, a pale Horklump cap, and a jar of thick Flobberworm mucus',
            },
          ],
          hook: 'One splash of this bright green brew can wither tangled devil’s-snare shoots or choking bindweed around castle stonework in moments—yet it leaves good garden loam unharmed. Notice that not every potion is meant for a goblet or a Hospital Wing tray. Today we study botanical chemistry, and why one famously sluggish creature supplies the secret to keeping this weed-killer on target.',
          context: 'First- and second-years practice safe fume posture and learn how creature thickeners adapt a potion’s physical texture for outdoor work near the greenhouses.',
          warmupPrompt: {
            question: 'Why do potioneers add Flobberworm mucus to a weed-clearing liquid instead of keeping it thin like water?',
            answer: 'Flobberworm mucus thickens the potion so it clings to leaves and stems rather than dripping straight into the soil.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Test Mucus Viscosity',
              command: '/me lifts a glass stirring rod dipped in Flobberworm mucus, showing how slowly the translucent gel stretches and holds onto a leaf',
            },
          ],
          points: [
            {
              heading: 'Core Botanical Formula',
              detail: 'Herbicide Potion combines four Lionfish spines, two measures of standard ingredient, two blobs of Flobberworm mucus, and four drops of Horklump juice. Together, the spines and Horklump juice break down aggressive weed tissue rapidly.',
            },
            {
              heading: 'Adhesion via Mucus Thickening',
              detail: 'A watery herbicide would run straight down waxy vine leaves and soak uselessly into flagstones or roots. Flobberworm mucus acts as a natural binding gel, coating stalks evenly until the active toxins penetrate.',
            },
            {
              heading: 'Selective Garden Safety',
              detail: 'Because the thickened solution stays suspended on targeted foliage, Herbologists can clear creeping weeds off greenhouse walls without poisoning neighboring flowerbeds. Even so, stray splashes on prize magical specimens can burn delicate fronds.',
            },
            {
              heading: 'Strict Non-Ingestion Warning',
              detail: 'Herbicide Potion is strictly external and botanical; neither Horklump vapors nor emerald residue should ever be tasted or inhaled directly. Keep your chin back from rising steam and wash stirring tools immediately afterward.',
            },
          ],
          pitfall: {
            mistake: 'Leaning nose-first over the simmering cauldron to check color while Horklump fumes rise.',
            correction: 'Keep your head well above the rim and waft a faint sample of vapor toward you gently with an open palm if checking scent.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Demonstrate Safe Wafting',
              command: '/me stands upright two steps behind a steaming emerald cauldron and waves one open hand lightly across the vapor rather than leaning down',
            },
            {
              label: 'Check Bench Posture',
              command: '/me inspects the aisles during the practice drill, gently correcting any student leaning too close over their imaginary cauldron rim',
            },
          ],
          activityTitle: 'Herbicide Texture & Fume-Safety Check',
          setup: 'Students compare thin standard-ingredient water against mucus-thickened gel while practicing proper fume distance and Herbology storage rules.',
          steps: [
            'Observe how plain emerald-dyed water slides instantly off a waxy leaf sample, whereas mucus-thickened gel coats the surface evenly.',
            'Practice the correct upright stance and gentle hand-wafting motion for checking fumes over a simmering brew.',
            'Identify where Herbicide Potion may safely be used around Hogwarts grounds and why Greenhouse Three forbids storing it near prize plants.',
          ],
          stretchChallenge: 'What happens if a hurried brewer skips the Flobberworm mucus entirely before spraying castle rampart vines?',
        },
        closing: {
          meCommands: [
            {
              label: 'Cap the Emerald Flask',
              command: '/me wedges a heavy rubber bung into the emerald Herbicide bottle and labels it clearly for external groundskeeping use only',
            },
          ],
          reviewQA: [
            {
              question: 'Which ingredient gives Herbicide Potion its thick, vine-clinging texture?',
              answer: 'Flobberworm mucus.',
            },
            {
              question: 'Why do Herbologists keep Herbicide Potion far away from sensitive greenhouses like Greenhouse Three?',
              answer: 'Even small stray splashes can wither delicate, rare magical plants rather than just weeds, and its fumes are hazardous.',
            },
          ],
          homework: 'List all four ingredients of Herbicide Potion and annotate each with whether it acts as an active toxin, base, or thickener.',
          takeaway: 'Good potioncraft matches texture to purpose—thickening a brew keeps its magic exactly where it belongs.',
        },
      },
      {
        id: 'po-12-6',
        title: 'Sleeping Draught & Lavender Balance',
        canon: 'Magical Drafts and Potions · Sedative Brews',
        opening: {
          meCommands: [
            {
              label: 'Crush Fresh Lavender',
              command: '/me rubs a dried sprig of purple lavender between thumb and forefinger, letting a gentle herbal scent drift toward the front benches',
            },
          ],
          hook: 'One whiff of crushed lavender settles racing thoughts—yet beside it sits Flobberworm mucus, the slime we just watched coat garden weeds. Unlikely partners, perhaps, but together with valerian they weave a mild, velvet-purple Sleeping Draught used across the Hospital Wing. Overdo that mucus by even one extra scoop, though, and your patient will be chewing grey paste instead of resting.',
          context: 'First- and second-years learn how sedative balance separates gentle rest from dangerous overdose, building discipline long before advanced sleep brews appear.',
          warmupPrompt: {
            question: 'What difference separates a gentle Sleeping Draught from the perilous Draught of Living Death?',
            answer: 'Sleeping Draught induces brief, natural dreamless rest without arresting vital signs, whereas the Draught of Living Death puts drinkers into a near-fatal coma.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare Sedative Textures',
              command: '/me tilts a velvety royal-purple phial next to a dull, lumpy grey jar to show the cost of excess thickener',
            },
          ],
          points: [
            {
              heading: 'Soothing Botanical Harmony',
              detail: 'Sleeping Draught blends four sprigs of lavender, two measures of standard ingredient, two blobs of Flobberworm mucus, and four valerian sprigs. Lavender softens nervous tension while valerian guides the drinker smoothly into dreamless slumber.',
            },
            {
              heading: 'Royal Purple Visual Standard',
              detail: 'When the botanicals dissolve at steady low heat, the cauldron turns a deep, shimmering royal purple without streaks or sediment. That rich color signals that sedative oils are evenly suspended throughout the liquid.',
            },
            {
              heading: 'Calibrating the Mucus Thickener',
              detail: 'A small measure of Flobberworm mucus slows absorption just enough for sleep to settle comfortably instead of hitting like a stunning spell. Dumping in excess mucus ruins the suspension, clumping the potion into grey sludge.',
            },
            {
              heading: 'Responsible Sedative Dosage',
              detail: 'Even a first-year sedative slows reaction time and clouds judgment when misused. Sleeping Draught should only ever be bottled in clearly marked phials for authorized healing or supervised instruction.',
            },
          ],
          pitfall: {
            mistake: 'Adding extra Flobberworm mucus to hurry thickening when the cauldron looks too watery at mid-simmer.',
            correction: 'Wait for gentle evaporation over low heat rather than over-thickening; premature extra mucus turns the brew into unswallowable grey paste.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present Mystery Cauldron',
              command: '/me uncovers a chilled pewter pot filled with thick, lumpy grey paste and invites the front row to inspect its texture from a safe distance',
            },
            {
              label: 'Guide Diagnostic Notes',
              command: '/me moves between student benches with a checklist, listening as pairs debate which ingredient error produced the grey sludge',
            },
          ],
          activityTitle: 'Sedative Diagnosis & Ratio Clinic',
          setup: 'Student pairs examine three sample jars—one royal purple, one watery pale lilac, and one clumpy grey—matching each flaw to a brewing mistake.',
          steps: [
            'Inspect the viscosity and color of each sealed sample jar without unstoppering them.',
            'Diagnose which jar suffered from excess Flobberworm mucus, which suffered from insufficient simmering, and which matches the Hogwarts Hospital Wing standard.',
            'Write a two-line correction note telling a flustered partner how to avoid the lumpy grey mistake next time.',
          ],
          stretchChallenge: 'Explain why stirring vigorously at high heat cannot fix a cauldron already ruined by excess Flobberworm mucus.',
        },
        closing: {
          meCommands: [
            {
              label: 'Clear the Lavender Sprigs',
              command: '/me sweeps stray lavender petals into a brass tray and places slate covers over all three diagnostic sample jars',
            },
          ],
          reviewQA: [
            {
              question: 'What specific role does Flobberworm mucus play inside Sleeping Draught?',
              answer: 'It thickens the brew to regulate absorption, though too much turns it into unswallowable grey sludge.',
            },
            {
              question: 'What color tells you a Sleeping Draught is balanced and ready to bottle?',
              answer: 'A deep, velvety royal purple.',
            },
          ],
          homework: 'Write three inches on safe storage, clear labeling, and dosage restraint for mild sedative potions.',
          takeaway: 'Gentle sleep requires restraint—let low heat and exact mucus ratios keep your draught velvet-smooth.',
        },
      },
      {
        id: 'po-12-7',
        title: 'Wiggenweld Potion & Wound Healing',
        canon: 'Magical Drafts and Potions · Restorative Brews',
        opening: {
          meCommands: [
            {
              label: 'Lift Luminous Wiggenweld',
              command: '/me raises a bright green phial of Wiggenweld Potion beside a small tray of iridescent Billywig stings and fresh green dittany leaves',
            },
          ],
          hook: 'Every Quidditch match and clumsy Charms practical keeps the Hospital Wing stocked to the rafters with this exact green potion. Wiggenweld mends torn skin, restores drained stamina, and—most remarkably—serves as the classic antidote to awaken victims trapped in the Draught of Living Death. Yet rush the heat by two minutes, and you end up with bitter grit instead of healing magic.',
          context: 'First- and second-years encounter multi-stage healing chemistry here, learning why delicate regenerative herbs enter only at the close of a creature-based simmer.',
          warmupPrompt: {
            question: 'Why does the Hospital Wing Matron keep crates of Wiggenweld Potion stocked in bulk rather than relying on plain bandages?',
            answer: 'Wiggenweld both heals physical wounds rapidly and reverses magical drowsiness or deep sleeping potions.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Dittany Timing',
              command: '/me suspends a single silver-edged dittany leaf above a cool flask, signaling the final-stage addition rule',
            },
          ],
          points: [
            {
              heading: 'Five-Part Healing Formula',
              detail: 'Wiggenweld draws on Horklump juice, Flobberworm mucus, chizpurfle fangs, Billywig sting slime, and fresh dittany. Each animal byproduct supplies vital kinetic spark, while dittany binds the energy directly into tissue repair.',
            },
            {
              heading: 'Dissolving Billywig Sting Slime',
              detail: 'Billywig slime and chizpurfle fangs demand patient, moderate heat before any herbs are introduced. Cranking the fire too high leaves charred fang grit settled along the cauldron floor.',
            },
            {
              heading: 'Late-Stage Dittany Preservation',
              detail: 'Dittany loses its skin-knitting potency if boiled harshly for long stretches. Adding crushed dittany near the final gentle simmer preserves its fresh green vigor and locks in the potion’s bright emerald glow.',
            },
            {
              heading: 'Dual Restorative Function',
              detail: 'Beyond knitting scrapes, bruises, and minor burns, Wiggenweld revitalizes sluggish nervous pathways. That dual action makes it the standard waking counter against sleeping draughts and even the Draught of Living Death.',
            },
          ],
          pitfall: {
            mistake: 'Tossing dittany in alongside chizpurfle fangs at the start or rushing the simmer before Billywig slime dissolves.',
            correction: 'Confirm the base liquid runs smooth and grit-free before lowering heat to introduce dittany at the finish.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Display Specimen Trays',
              command: '/me sets numbered specimen dishes of Horklump juice, dried Billywig stings, chizpurfle fangs, and dittany along the front bench',
            },
            {
              label: 'Quiz Pairing Benchwork',
              command: '/me strolls past each worktable, asking student pairs to justify why their chosen ingredients belong early or late in the pot',
            },
          ],
          activityTitle: 'Creature Byproduct & Healing Order Audit',
          setup: 'Students sort five ingredient flashcards into early creature-dissolving phase versus late botanical-finish phase, explaining each choice.',
          steps: [
            'Identify the two creatures whose byproducts give Wiggenweld its energizing lift (Billywigs and Chizpurfles, plus Flobberworms and Horklumps).',
            'Sequence the five ingredients from longest dissolve time down to the delicate final addition of dittany.',
            'Inspect a mock vial with gritty sediment at the bottom and explain which simmering step went wrong.',
          ],
          stretchChallenge: 'Why might a Healer pour Wiggenweld gently onto a fresh scrape while keeping a separate phial ready for oral recovery?',
        },
        closing: {
          meCommands: [
            {
              label: 'Rack the Healing Phial',
              command: '/me slots the luminous green Wiggenweld phial neatly into a velvet-padded Hospital Wing transport crate',
            },
          ],
          reviewQA: [
            {
              question: 'Name two magical creatures whose byproducts are essential to Wiggenweld Potion.',
              answer: 'Any two of Flobberworm (mucus), Billywig (sting slime), Chizpurfle (fangs), or Horklump (juice).',
            },
            {
              question: 'What notorious sleeping potion can Wiggenweld counteract?',
              answer: 'The Draught of Living Death.',
            },
          ],
          homework: 'Create a five-part ingredient flashcard set for Wiggenweld Potion noting preparation state and early-versus-late timing.',
          takeaway: 'Healing potions forgive no impatience—dissolve creature components thoroughly before trusting fragile dittany to the heat.',
        },
      },
      {
        id: 'po-12-8',
        title: 'Wideye (Awakening) Potion',
        canon: 'Magical Drafts and Potions · Counter-Sedative',
        opening: {
          meCommands: [
            {
              label: 'Tap Chilled Wideye Glass',
              command: '/me raps a chilled crystal bottle of electric-blue Wideye Potion briskly against the oak lectern with a sharp glass chime',
            },
          ],
          hook: 'Every seventh-year staring down N.E.W.T. week jokes about bathing in a cauldron of this bright blue draught—until they learn what happens when their wand hand refuses to stop shaking. Wideye, or Awakening Potion, snaps a student out of drugged slumber or mild concussion within seconds. Yet its ingredient list carries one deadly herb that punishes sloppy measurement.',
          context: 'First- and second-years learn respect for toxic plants like aconite and recognize why potions cannot substitute for genuine human rest.',
          warmupPrompt: {
            question: 'Why must aconite (monkshood) be handled with extreme care when preparing Wideye Potion?',
            answer: 'Raw aconite is fiercely poisonous, so careless handling or over-measurement can turn an awakening tonic toxic.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Display Aconite Precautions',
              command: '/me lifts two slender sprigs of dried aconite (monkshood) using brass tongs, placing them beside six snake fangs and six Billywig stings',
            },
          ],
          points: [
            {
              heading: 'Exact Awakening Proportions',
              detail: 'Wideye Potion calls for six snake fangs, four measures of standard ingredient, six dried Billywig stings, and two sprigs of dried aconite. Those sharp creature parts shock sluggish nerves awake while standard base tempers the jolt.',
            },
            {
              heading: 'Respecting Raw Aconite',
              detail: 'Dried aconite (monkshood) brings potent stimulant potency in tiny doses, yet raw leaves carry lethal alkaloids. Always handle sprigs with dragon-hide gloves or brass tongs and wash hands before touching robes or quills.',
            },
            {
              heading: 'Clinical Awakening Uses',
              detail: 'Healers reach for Wideye Potion to revive victims dosed with Sleeping Draughts or dazed by mild Bludger concussions. It clears surface grogginess rapidly so a patient can answer diagnostic questions.',
            },
            {
              heading: 'The Stimulant Trap',
              detail: 'Taking Wideye Potion to skip sleep night after night leaves the drinker wired, irritable, and unable to hold a steady wand tip. Trembling hands turn precise Charms and Transfiguration work into dangerous misfires.',
            },
          ],
          pitfall: {
            mistake: 'Using Wideye Potion repeatedly during exam season instead of sleeping, or handling raw aconite sprigs bare-handed.',
            correction: 'Use tongs and gloves for every aconite addition, and limit Wideye to medical waking or single supervised study emergencies.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Demonstrate Brass Tongs',
              command: '/me transfers two measured sprigs of dried aconite across a porcelain tray using fine-tipped brass tongs without touching a single petal',
            },
            {
              label: 'Check Tool Hygiene',
              command: '/me circulates through the dungeon rows, inspecting how students handle mock aconite samples and separate clean from contaminated tools',
            },
          ],
          activityTitle: 'Aconite Handling & Stimulant Safety Briefing',
          setup: 'Student pairs run a clean-bench handling drill with dried herb substitutes representing toxic aconite, followed by a quick diagnostic scenario.',
          steps: [
            'Put on protective gloves or pick up brass tongs before moving the two measured sprigs from jar to preparation dish.',
            'Count out the six fangs and six Billywig stings beside them, keeping raw aconite isolated from clean stirring rods.',
            'Debate a short case: a fourth-year drank three Wideye doses before Charms practicals—describe two symptoms you expect to see.',
          ],
          stretchChallenge: 'Why would a Healer still check a concussion patient thoroughly after Wideye Potion brings them back to alertness?',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock the Aconite Jar',
              command: '/me seals the aconite jar inside the locked toxic-botanicals cabinet and sets the bright blue Wideye bottle upright',
            },
          ],
          reviewQA: [
            {
              question: 'What is the main physical side effect of drinking too much Wideye Potion?',
              answer: 'Severe jitteriness and trembling hands that ruin wand aim and spellwork.',
            },
            {
              question: 'Why must aconite sprigs be measured strictly and handled with tongs or gloves?',
              answer: 'Because raw aconite is highly poisonous and contaminates bare skin or extra ingredients easily.',
            },
          ],
          homework: 'Write a short Potions safety card explaining the toxic risks of monkshood/aconite and why Wideye cannot replace natural sleep.',
          takeaway: 'Awakening magic sharpens the eyes for an hour, never the mind for a week—measure aconite like poison.',
        },
      },
      {
        id: 'po-12-9',
        title: 'Antidote to Common Poisons',
        canon: 'Magical Drafts and Potions · First-Year Standard',
        opening: {
          meCommands: [
            {
              label: 'Arrange Antidote Silver Tray',
              command: '/me lays out a rough bezoar, shimmering powdered unicorn horn, pale mistletoe berries, and standard ingredient on a polished silver tray',
            },
          ],
          hook: 'Earlier this term you learned to shove a whole bezoar down a choking victim’s throat in a panic. Today you learn the craft behind that emergency instinct: how a trained wizard refines crushed bezoar and unicorn horn into a clean, versatile Antidote to Common Poisons. Boil it like soup, however, and you will burn away the very silver magic that makes it work.',
          context: 'First- and second-years unite emergency stone knowledge with gentle simmering control, finishing Year 1–2 poison theory on solid technical footing.',
          warmupPrompt: {
            question: 'Why do potioneers grind a bezoar in a mortar when brewing this antidote instead of tossing the whole stone into the cauldron?',
            answer: 'Powdered bezoar dissolves evenly so its toxin-binding properties blend smoothly with unicorn horn across the entire liquid.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Crush Bezoar Gently',
              command: '/me presses a heavy stone pestle slowly in circular arcs inside a marble mortar, turning rough bezoar shards into fine pale dust',
            },
          ],
          points: [
            {
              heading: 'Four-Part Antidote Formula',
              detail: 'The Antidote to Common Poisons combines one measure of crushed bezoar, two measures of standard ingredient, one pinch of unicorn horn, and two mistletoe berries. Each element supports broad detoxification across everyday household and garden hazards.',
            },
            {
              heading: 'Controlled Mortar Grinding',
              detail: 'Crushing a dry bezoar demands firm downward pressure rather than wild hammering. Pounding violently scatters precious mineral dust onto the flagstones and leaves coarse chips that never dissolve.',
            },
            {
              heading: 'Gentle Teal-Green Simmer',
              detail: 'The potion must simmer just below a rolling boil until it settles into a clear teal-green hue. Aggressive boiling fractures the unicorn horn’s delicate purifying structure, leaving an inert, cloudy soup.',
            },
            {
              heading: 'Everyday Venom Coverage',
              detail: 'Once bottled, this standard remedy neutralizes Billywig stings, common garden spider bites, mild food spoilage, and accidental whiffs of spoiled fumes. It sits on the front shelf of nearly every wizarding household.',
            },
          ],
          pitfall: {
            mistake: 'Hammering the pestle wildly against the bezoar or cranking the flame into a rolling boil once unicorn horn enters.',
            correction: 'Twist the pestle with steady wrist pressure to grind cleanly, and keep the cauldron at a quiet, rippling simmer.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Model Pestle Technique',
              command: '/me demonstrates a smooth grinding twist inside a dry mortar without a single clink against the porcelain rim',
            },
            {
              label: 'Inspect Grinding Motion',
              command: '/me pauses at each student bench, listening for gentle scraping rather than harsh knocking inside the mortars',
            },
          ],
          activityTitle: 'Controlled Mortar Grind & Simmer Check',
          setup: 'Students practice quiet, dust-free grinding using chalk pellets as safe bezoar stand-ins, followed by identifying the target flame level.',
          steps: [
            'Place one chalk pellet inside a dry mortar and press downward slowly, rotating the pestle to crush it into uniform powder without scattering dust.',
            'Sweep the fine powder cleanly onto a folded parchment chute ready for clean cauldron transfer.',
            'Adjust an imaginary wand-flame from high boil down to low simmer and explain how you know unicorn horn is safe at that temperature.',
          ],
          stretchChallenge: 'Explain why a household Antidote to Common Poisons still requires labeling even though it cures multiple mild toxins.',
        },
        closing: {
          meCommands: [
            {
              label: 'Sheathe the Silver Tray',
              command: '/me brushes stray unicorn-horn glitter into a tiny glass phial and covers the polished silver tray with dark linen',
            },
          ],
          reviewQA: [
            {
              question: 'Why must you simmer rather than boil this antidote once powdered unicorn horn is added?',
              answer: 'Hard boiling destroys the unicorn horn’s purifying magic and leaves the antidote ineffective.',
            },
            {
              question: 'Name the four core ingredients in the Antidote to Common Poisons.',
              answer: 'Crushed bezoar, standard ingredient, powdered unicorn horn, and mistletoe berries.',
            },
          ],
          homework: 'Copy the four ingredients and write one sentence beside each describing how it is prepared before entering the cauldron.',
          takeaway: 'Precision in the mortar and restraint at the flame turn raw emergency minerals into clean, reliable healing.',
        },
      },
      {
        id: 'po-12-10',
        title: 'Pompion & Hair-Raising Potions',
        canon: 'Second-Year Potions · Comical & Practical Brews',
        opening: {
          meCommands: [
            {
              label: 'Set Pumpkin Flask Display',
              command: '/me sets a bubbling emerald cauldron of Hair-Raising Potion beside a miniature pumpkin-shaped orange flask on the stone lectern',
            },
          ],
          hook: 'Not every potion in the dungeons smells of gloom or guards against mortal peril—some simply turn your classmate’s head into a pumpkin for an afternoon or shoot their hair straight toward the rafters. Second-years love Pompion and Hair-Raising Potions for their theatrical results, yet professors assign them for a much shrewder reason. When a potion’s success literally sprouts above your eyebrows, you cannot hide sloppy knife work.',
          context: 'Second-years bridge foundational safety into intermediate timing, using playful low-stakes transformations to sharpen preparation discipline.',
          warmupPrompt: {
            question: 'Why do Hogwarts professors assign comical brews like Hair-Raising Potion to second-years instead of jumping straight to advanced antidotes?',
            answer: 'Their obvious, harmless visual results teach exact preparation and timing without risking severe poisoning if a student slips.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare Comical Ingredients',
              command: '/me lines up dried rat tails, clipped porcupine quills, and Billywig stings beside orange pumpkin-peel essence',
            },
          ],
          points: [
            {
              heading: 'Hair-Raising Static Chemistry',
              detail: 'Hair-Raising Potion combines rat tails, porcupine quills, and dried Billywig stings into a bright green liquid. The charged stings and stiff quills release harmless static energy that drives every hair upright.',
            },
            {
              heading: 'Pompion Pumpkin Transformation',
              detail: 'Pompion Potion temporarily transfigures the drinker’s head into an oversized pumpkin, making it a perennial favorite around the Halloween feast. Because the effect fades naturally or reverses cleanly, it serves as a gentle introduction to transformative draughts.',
            },
            {
              heading: 'Clean Knife Preparation',
              detail: 'Sloppy slicing of tough rat tails creates uneven chunks that trap steam pockets inside the simmering brew. Those pockets burst abruptly in sticky green pops capable of splattering the dungeon ceiling.',
            },
            {
              heading: 'Instant Visual Diagnostics',
              detail: 'With comical brews, every mistake announces itself immediately in uneven color, fizzing bursts, or partial fizzle instead of crisp comic lift. Students learn to read cauldron behavior honestly before handling dangerous Year 3–4 reagents.',
            },
          ],
          pitfall: {
            mistake: 'Hacking rat tails into thick, uneven chunks to finish preparation quickly.',
            correction: 'Brace your blade tip lightly on the chopping board and slice rat tails into uniform, paper-thin rings so they dissolve smoothly.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Demonstrate Clean Slicing',
              command: '/me rocks a brass-handled paring knife smoothly across a dried root stand-in, producing even, coin-thin slices',
            },
            {
              label: 'Check Bench Spacing',
              command: '/me walks down the center aisle checking chopping posture and reminding students to curl their fingertips safely away from blades',
            },
          ],
          activityTitle: 'Uniform Knife-Work & Diagnostic Comparison',
          setup: 'Students practice safe claw-grip slicing on soft dried vegetable strips simulating rat tails, then compare the diagnostic cues of both whimsical brews.',
          steps: [
            'Curl the fingertips of your guiding hand inward and rest the flat of the blade lightly against your middle knuckles.',
            'Slice ten uniform, coin-thin discs from your practice strip and inspect them with a partner for matching thickness.',
            'Describe the exact instant visual proof that Hair-Raising Potion worked as intended versus what an uneven brew produces.',
          ],
          stretchChallenge: 'What practical precautions should a student take before volunteering to test a classmate’s Pompion Potion in a crowded corridor?',
        },
        closing: {
          meCommands: [
            {
              label: 'Extinguish Halloween Props',
              command: '/me snuffs the flame beneath the emerald cauldron and sets a glass dome neatly over the glowing orange pumpkin flask',
            },
          ],
          reviewQA: [
            {
              question: 'What immediate visual sign proves that Hair-Raising Potion has been brewed correctly?',
              answer: 'The drinker’s hair stands bolt upright with harmless static energy.',
            },
            {
              question: 'Why do professors assign playful brews like Pompion and Hair-Raising Potions in Year Two?',
              answer: 'They provide immediate, harmless visual feedback that trains accurate slicing and timing before perilous upper-year potions.',
            },
          ],
          homework: 'Write a side-by-side comparison of Pompion Potion and Hair-Raising Potion covering key ingredients, effect duration, and preparation hazards.',
          takeaway: 'Even a prank potion demands clean knife work—discipline shows in every slice before the flame is ever lit.',
        },
      },
    ],
    y34: [
      {
        id: 'po-34-1',
        title: 'Shrinking Solution & Daisy Root Precision',
        canon: 'Potion-Making Grade 3 · Target Color: Acid Green',
        opening: {
          meCommands: [
            {
              label: 'Measure Roots with Ruler',
              command: '/me lays a brass rule beside a neat row of pale daisy roots and shriveled figs, tapping each root precisely at quarter-inch marks',
            },
          ],
          hook: 'Brewed to the exact standard, a Shrinking Solution reverses a toad cleanly into a wriggling tadpole—no scars, no distress, and vivid acid green from rim to base. Brewed with crooked knife cuts or one reckless splash of leech juice, however, that same cauldron turns toxic orange and turns your test creature into a tragic corpse. Welcome to third-year Potions, where sloppy geometry ceases to be cute.',
          context: 'Entering the O.W.L.-prep track in Years 3–4, students transition from forgiving beginner tonics to exacting dimensional preparation and live-creature ethics.',
          warmupPrompt: {
            question: 'Why must every slice of daisy root match its neighbor in thickness rather than simply weighing the right total pile?',
            answer: 'Uniform slices release essence at the exact same rate; thick chunks stay raw inside while thin slivers scorch and turn the brew toxic.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare Acid-Green vs Orange',
              command: '/me holds a vivid acid-green phial next to a murky burnt-orange beaker, letting candlelight expose the muddy sediment below',
            },
          ],
          points: [
            {
              heading: 'Uniform Root Geometry',
              detail: 'Shrinking Solution relies on chopped daisy roots, peeled shriveled figs, sliced caterpillars, rat spleen, and leech juice. When daisy root pieces match in thickness, their shrinking essence dissolves synchronously into the hot base.',
            },
            {
              heading: 'Acid-Green Completion Standard',
              detail: 'A balanced cauldron glows an unmistakable, luminous acid green with crisp steam and zero floating peel fragments. That brightness tells the potioneer that acidic leech juice and soothing fig sugars are locked in equilibrium.',
            },
            {
              heading: 'The Orange Toxicity Trap',
              detail: 'Adding too much rat spleen, overheating leech juice, or leaving thick root chunks pushes the mixture toward murky orange. Orange Shrinking Solution acts as a caustic poison rather than an age-reversing tonic.',
            },
            {
              heading: 'Pre-Test Verification Protocol',
              detail: 'Never spoon an untested potion toward a toad, rat, or classmate until color, vapor, and scent have all been verified. Testing a burnt-orange brew on a live creature is both cruel and an automatic examination failure.',
            },
          ],
          pitfall: {
            mistake: 'Rushing daisy-root chopping with uneven wedges or testing a suspiciously orange cauldron on a live toad.',
            correction: 'Sort root slices by thickness before they enter the pot, and discard or neutralize any off-color batch without touching test creatures.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present Orange Failure Pot',
              command: '/me unveils a small simmering cauldron bubbling dark, burnt orange beneath an acrid curl of thin yellow vapor',
            },
            {
              label: 'Audit Diagnostic Claims',
              command: '/me moves along the benches with a slate notebook, pressing each pair to isolate the exact preparation error in their diagnosis',
            },
          ],
          activityTitle: 'Acid-Green vs Burnt-Orange Failure Clinic',
          setup: 'Students inspect the professor’s burnt-orange demonstration cauldron and examine sample root cuts of varying thickness to trace what went wrong.',
          steps: [
            'Inspect the unevenly chopped daisy roots on the sample board and separate the oversized chunks that delayed dissolution.',
            'List the two ingredient mistakes—excess rat spleen or scorched leech juice—that drive a Shrinking Solution from acid green to burnt orange.',
            'State aloud the three safety checks required before a third-year may ever bring a live toad near the finished cauldron.',
          ],
          stretchChallenge: 'If a classmate’s cauldron turns pale yellow-green rather than full acid green halfway through simmering, should they add extra rat spleen or adjust heat first?',
        },
        closing: {
          meCommands: [
            {
              label: 'Neutralize Sample Cauldron',
              command: '/me sprinkles neutralizer crystals over the orange demonstration brew until it settles harmlessly, then slides the brass ruler into a drawer',
            },
          ],
          reviewQA: [
            {
              question: 'Why does uniform chopping matter so deeply in third-year recipes like Shrinking Solution?',
              answer: 'Identical pieces dissolve at the same speed, preventing thin slivers from scorching while thick chunks stay raw.',
            },
            {
              question: 'What color tells you a Shrinking Solution has turned toxic and must never touch a living creature?',
              answer: 'Dark or burnt orange instead of bright acid green.',
            },
          ],
          homework: 'Practice slicing dried carrot or parsnip strips into ten identical quarter-inch rounds and attach a sketch of your blade alignment.',
          takeaway: 'Precision with the knife governs chemistry in the cauldron—measure the cut before trusting the color.',
        },
      },
      {
        id: 'po-34-2',
        title: 'Pepperup Potion: Linfred to Glover Hipworth',
        canon: 'Wizarding Medical History · Linfred of Stinchcombe (12th c.)',
        opening: {
          meCommands: [
            {
              label: 'Pour Steaming Pepperup',
              command: '/me ladles ruby-red Pepperup Potion into a porcelain mug so faint silver-white steam whistles gently across the rim',
            },
          ],
          hook: 'Raise your hand if you have watched a friend march out of the Hospital Wing in November with twin plumes of steam whistling out of both ears. That comic side effect belongs to Pepperup Potion, the quickest cure for the common cold in wizarding history. Behind that steaming mug stands eight centuries of craft—starting with a quiet twelfth-century village wizard nicknamed "the Potterer."',
          context: 'On the O.W.L. syllabus, medical history links directly to practical craft: understanding how Linfred’s rustic herb infusions evolved into Glover Hipworth’s standardized formula.',
          warmupPrompt: {
            question: 'How did a twelfth-century village potioneer named Linfred of Stinchcombe earn the nickname that founded a famous wizarding family?',
            answer: 'Neighbors saw him constantly tending pots of healing herbs and called him "the Potterer," which shortened over generations to Potter.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Unroll Historical Lineage Scroll',
              command: '/me pins a crisp parchment timeline linking twelfth-century Stinchcombe herb gardens to Glover Hipworth’s modern apothecary ledger',
            },
          ],
          points: [
            {
              heading: 'Linfred of Stinchcombe’s Remedies',
              detail: 'In the twelfth century, Linfred brewed soothing herb potions in quiet West Country sheds, treating Muggle neighbors who thought him merely an eccentric herbalist. His early cold-clearing brews laid the foundation for several enduring medical staples and built the Potter family fortune.',
            },
            {
              heading: 'Glover Hipworth’s Refinement',
              detail: 'Centuries later, apothecary Glover Hipworth standardized Linfred’s rough family notes into the crisp, fast-acting Pepperup Potion stocked today. Hipworth balanced warming spices and bicorne horn essence so congestion clears within heartbeats.',
            },
            {
              heading: 'Instant Symptom Relief',
              detail: 'A single warm cup banishes chills, blocked sinuses, and aching fevers almost immediately upon swallowing. That reliability makes Pepperup indispensable during damp Scottish winters around Hogwarts.',
            },
            {
              heading: 'The Ear-Steaming Side Effect',
              detail: 'Rapidly purged fever heat escapes visibly as silver-white steam billowing from the drinker’s ears for several hours afterward. While entirely harmless, unprepared first-time drinkers often panic in crowded corridors unless warned beforehand.',
            },
          ],
          pitfall: {
            mistake: 'Handing steaming Pepperup Potion to a nervous patient without warning them about hours of ear-steam.',
            correction: 'Always brief the drinker clearly on the harmless ear-vapor effect and advise sipping slowly while the cup is warm.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass the Empty Mug',
              command: '/me hands a warmed ceramic apothecary mug to the front student row to demonstrate proper two-handed bedside serving posture',
            },
            {
              label: 'Listen to Bedside Briefings',
              command: '/me observes student pairs practicing calm patient explanations as though tending a shivering classmate in the Hospital Wing',
            },
          ],
          activityTitle: 'Apothecary History & Patient Briefing Drill',
          setup: 'Student pairs alternate roles between apprentice Healer and sneezing patient, explaining both the cure’s heritage and what to expect after drinking.',
          steps: [
            'Recount the two-step historical bridge from Linfred of Stinchcombe’s twelfth-century cures to Glover Hipworth’s standardized Pepperup.',
            'Deliver a clear 20-second bedside explanation naming two cold symptoms Pepperup clears and warning calmly about the ear-steam side effect.',
            'Critique your partner’s explanation for clarity, calm tone, and historical accuracy.',
          ],
          stretchChallenge: 'Why might a medieval wizard like Linfred keep his true magical identity quiet while curing Muggle neighbors with herb pots?',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Up the Timeline',
              command: '/me rolls the Stinchcombe historical scroll neatly, ties it with scarlet ribbon, and extinguishes the warming spirit lamp beneath the mug',
            },
          ],
          reviewQA: [
            {
              question: 'Who perfected the modern recipe for Pepperup Potion from Linfred of Stinchcombe’s older remedies?',
              answer: 'Glover Hipworth.',
            },
            {
              question: 'What harmless but unmistakable side effect follows drinking Pepperup Potion?',
              answer: 'Silver steam pours steadily from the drinker’s ears for several hours.',
            },
          ],
          homework: 'Write four inches of parchment tracing Linfred of Stinchcombe’s early remedies, his "Potterer" nickname, and Glover Hipworth’s later refinement.',
          takeaway: 'Modern medicine rests on centuries of careful potioneers—and good Healers warn patients before steam leaves their ears.',
        },
      },
      {
        id: 'po-34-3',
        title: 'Doxycide & Swelling Solution Safety',
        canon: 'Volatile Animal Ingredients · Dragon-Hide Protocol',
        opening: {
          meCommands: [
            {
              label: 'Pull On Dragon-Hide Gloves',
              command: '/me tugs heavy scarred dragon-hide gloves firmly past the wrists before lifting a stoppered glass vial of glistening puffer-fish eyes',
            },
          ],
          hook: 'Harvesting a creature’s organs does not erase its temper—puffer-fish eyes still want to puff, and Bundimun ooze still longs to eat through your tabletop. Today we pair two volatile third-year staples: Doxycide, which drops biting fairy-pests safely out of heavy curtains, and Swelling Solution, where one stray drop turns a careless thumb into a purple melon. Before a single match is struck here, you learn what sits uncorked beside your elbow.',
          context: 'O.W.L.-prep students must enforce strict dragon-hide protocols and counter-potion staging whenever handling corrosive or reactive animal reagents.',
          warmupPrompt: {
            question: 'Before you ever light a burner to brew Swelling Solution, which finished potion should already sit uncorked on your workbench?',
            answer: 'Deflating Draught, so any accidental skin splash can be reversed in seconds without waiting to fetch supplies.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Stage Counter-Potion First',
              command: '/me sets a labeled bottle of pale Deflating Draught prominently beside an unlit burner before uncapping any creature jars',
            },
          ],
          points: [
            {
              heading: 'Doxycide Pest Control',
              detail: 'Doxycide combines Bundimun ooze, dragon liver, Tormentil tincture, and hemlock essence to paralyze biting Doxies cleanly. Unlike harsher fumigants, it drops infested pests onto sheets without rotting velvet drapes or oak paneling.',
            },
            {
              heading: 'Dragon-Hide Barrier Standard',
              detail: 'Bundimun secretions corrode ordinary cotton sleeves and blister bare skin rapidly. Dragon-hide gloves provide tough, non-porous shielding whenever weighing ooze, handling dragon liver, or skimming puffer-fish eyes.',
            },
            {
              heading: 'Swelling Solution Volatility',
              detail: 'Swelling Solution blends dried nettles, puffer-fish eyes, and bat spleens into an expansive amber brew. Contact with even a single droplet causes immediate, painful tissue inflation wherever it touches.',
            },
            {
              heading: 'Pre-Staged Counter-Agent Rule',
              detail: 'Professional potioneers stage the counter-potion before the burner is lit, not after someone screams. Keeping Deflating Draught within reach converts a potential Hospital Wing emergency into a five-second cleanup.',
            },
          ],
          pitfall: {
            mistake: 'Lighting the flame bare-handed or keeping Deflating Draught locked away in a distant cupboard while brewing Swelling Solution.',
            correction: 'Don dragon-hide gloves first, stage Deflating Draught at the clean left corner of the bench, and keep elbows clear of the simmering rim.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Call Mock Spill Alarm',
              command: '/me drops a single amber water droplet onto a wax glove model, announcing a mock Swelling Solution splash at the front table',
            },
            {
              label: 'Time Bench Reactions',
              command: '/me watches student pairs execute the emergency sequence, checking who grabs Deflating Draught before attempting to wipe with bare cloth',
            },
          ],
          activityTitle: 'Live-Bench Spill & Counter-Agent Drill',
          setup: 'Student pairs arrange empty safety props on their bench, then respond instantaneously when the professor simulates a Swelling Solution splash.',
          steps: [
            'Check your partner’s dragon-hide cuff seal and place the Deflating Draught bottle at the designated safe corner before touching ingredient jars.',
            'On the professor’s spill call ("Drop on your partner’s hand!"), snuff the burner first, never wipe with bare sleeves, and apply Deflating Draught immediately.',
            'Inspect a sample Doxycide safety card and verify why Bundimun ooze demands separate tongs from nettles.',
          ],
          stretchChallenge: 'Explain why trying to wipe Swelling Solution off bare skin with a dry wool robe can actually spread inflation further.',
        },
        closing: {
          meCommands: [
            {
              label: 'Secure Puffer-Fish Vial',
              command: '/me locks the puffer-fish eyes and Bundimun ooze back inside lead-lined storage jars before peeling off the heavy dragon-hide gloves',
            },
          ],
          reviewQA: [
            {
              question: 'Why must a potioneer stage Deflating Draught on the bench before lighting the flame for Swelling Solution?',
              answer: 'One stray drop causes rapid, painful swelling on skin, so the counter-potion must be ready for instant application.',
            },
            {
              question: 'Which corrosive creature ingredient allows Doxycide to knock out Doxies without ruining household curtains when diluted properly?',
              answer: 'Bundimun ooze, balanced alongside dragon liver and botanical tinctures.',
            },
          ],
          homework: 'Draft a five-point Dragon-Hide & Counter-Agent Safety Checklist for any volatile animal-ingredient practical.',
          takeaway: 'Safety begins before the spark—stage your antidote first and wear dragon-hide whenever creature volatility enters the room.',
        },
      },
      {
        id: 'po-34-4',
        title: 'Confusing Concoction & Sneezewort Timing',
        canon: 'O.W.L. Prep Potions · Scurvy Grass, Lovage & Sneezewort',
        opening: {
          meCommands: [
            {
              label: 'Open Dungeon Ceiling Vents',
              command: '/me points a wand up toward the vaulted ceiling grates, twisting open heavy iron dampers so cool air sweeps through the dungeon',
            },
          ],
          hook: 'Before we touch a single leaf today, listen to those iron vents creak open overhead—and remember why. Confusing Concoction turns clear thought into wandering fog, and its fumes do not wait politely for someone to cork a bottle. Worse yet, one impatient minute of boiling sneezewort kills the entire brew and leaves you breathing dizzy steam for nothing.',
          context: 'O.W.L.-bound students master delicate herbal heat curves and workshop ventilation here, proving they can track cooling windows without self-contamination.',
          warmupPrompt: {
            question: 'If a potioneer forgets to open ventilation dampers and leans low over simmering Confusing Concoction, what happens first?',
            answer: 'They inhale active vapor and become lightheaded or confused mid-brew, risking fatal timing mistakes.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Display Three Herbal Bowls',
              command: '/me sets bowls of bright scurvy grass, aromatic lovage, and pale-flowered sneezewort in order from earliest addition to last',
            },
          ],
          points: [
            {
              heading: 'The Confusion Herb Trio',
              detail: 'Confusing Concoction relies on scurvy grass, lovage, and sneezewort working in layered stages. Scurvy grass and lovage build a heated aromatic base, while sneezewort supplies the disorienting mental twist.',
            },
            {
              heading: 'Sneezewort Simmer Threshold',
              detail: 'Sneezewort loses its delicate mind-clouding oils if dropped into a violently rolling boil. Potioneers must reduce the flame and let surface ripples settle into a slow simmer before introducing sneezewort.',
            },
            {
              heading: 'Thickening Into Hazy Syrup',
              detail: 'When the timing holds true, the watery herbal wash thickens steadily into a hazy, shimmering syrup that clings lightly to the stirring rod. Thin, watery liquid at completion confirms the sneezewort boiled inert.',
            },
            {
              heading: 'Workshop Fume Discipline',
              detail: 'Even small leaks of rising lovage and sneezewort steam impair concentration and muddle simple math—like counting stirs. Keep vents open and stand slightly upwind whenever checking viscosity.',
            },
          ],
          pitfall: {
            mistake: 'Boiling sneezewort vigorously for ten minutes or leaning directly over the rim to watch the syrup thicken.',
            correction: 'Lower heat to a quiet simmer before adding sneezewort, open vents beforehand, and observe viscosity strictly from arm’s length.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Write Bogus Recipe Line',
              command: '/me chalks a flawed instruction—"Boil sneezewort vigorously for ten minutes with vents shut"—boldly across the blackboard',
            },
            {
              label: 'Coach Recipe Corrections',
              command: '/me strolls past student tables as pairs mark up the faulty recipe and test each other on cooling cues',
            },
          ],
          activityTitle: 'Bogus Recipe Audit & Ventilation Check',
          setup: 'Students examine the flawed instruction on the board and inspect two sample syrup flasks—one properly hazy, one thin and watery.',
          steps: [
            'Spot every technical and safety error inside the bogus board recipe—ventilation, boil intensity, and sneezewort timing.',
            'Rewrite the instruction in two crisp, accurate sentences specifying when to drop heat and how to read thickening.',
            'Demonstrate proper arm’s-length rod inspection for syrup viscosity without putting your face above the steam.',
          ],
          stretchChallenge: 'Why is a slightly lightheaded brewer far more likely to ruin a multi-step potion than a calm one?',
        },
        closing: {
          meCommands: [
            {
              label: 'Close the Vents',
              command: '/me clears the three herb bowls from the lectern and leaves the overhead vents cracked slightly until the last vapor disperses',
            },
          ],
          reviewQA: [
            {
              question: 'Which three herbs form the essential base of Confusing Concoction?',
              answer: 'Scurvy grass, lovage, and sneezewort.',
            },
            {
              question: 'What happens if sneezewort is boiled vigorously instead of added at a gentle simmer?',
              answer: 'Its active properties are destroyed, leaving the potion thin and ineffective.',
            },
          ],
          homework: 'Draw a cooling-curve timing diagram marking when scurvy grass, lovage, and sneezewort enter the cauldron.',
          takeaway: 'Respect the cooling curve and keep your head clear of the steam—confusion belongs in the bottle, not the brewer.',
        },
      },
      {
        id: 'po-34-5',
        title: 'Strengthening Solution & Salamander Blood',
        canon: 'O.W.L. Prep Potions · Salamander Blood & Griffin Claw',
        opening: {
          meCommands: [
            {
              label: 'Swirl Turquoise Gold',
              command: '/me tilts a stoppered flask of glowing turquoise Strengthening Solution so fine golden specks drift lazily through torchlight',
            },
          ],
          hook: 'One measured spoonful of this shimmering turquoise liquid lets a witch or wizard lift boulders or bend iron bars for a brief spell—which explains why every Quidditch referee watches the changing rooms like a hawk. Yet Strengthening Solution cannot be whipped up between dinner and curfew like an easy tea. Crank up the heat to skip its patient maturation rest, and salamander blood scorches into useless brown sludge.',
          context: 'On the O.W.L. track, multi-day maturation schedules teach students that time is an ingredient just as real as powdered griffin claw.',
          warmupPrompt: {
            question: 'Why is Strengthening Solution strictly banned across Quidditch leagues and wizarding athletic tournaments?',
            answer: 'It grants artificial physical strength and endurance, destroying fair competition while risking severe post-dose muscle strain.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Display Maturation Ledger',
              command: '/me places a dusty glass flask of fiery salamander blood beside a small brass dish of pale powdered griffin claw and pomegranate juice',
            },
          ],
          points: [
            {
              heading: 'Turquoise Power Trio',
              detail: 'Strengthening Solution unites warm salamander blood, finely powdered griffin claw, and tart pomegranate juice. Properly fused, the mixture turns vivid turquoise speckled with faint golden shimmer.',
            },
            {
              heading: 'Multi-Day Maturation Phase',
              detail: 'Between initial simmering and final bottling, the brew must rest and mature over several days so fiery salamander magic binds smoothly with griffin claw. Skipping or compressing that rest leaves raw magical charge unanchored.',
            },
            {
              heading: 'Heat-Shortcut Scorching',
              detail: 'Impatient brewers sometimes crank burners high to force rapid reduction instead of waiting out maturation. Intense flame cooks the salamander blood proteins instantly, collapsing the turquoise sheen into muddy, inert brown sludge.',
            },
            {
              heading: 'Athletic Ban & Muscle Strain',
              detail: 'Because temporary superhuman strength lets athletes push joints and tendons past natural limits, overuse produces brutal cramping and torn muscle once the draught wears off. Consequently, Ministry sports statutes outlaw it entirely.',
            },
          ],
          pitfall: {
            mistake: 'Trying to replace multi-day resting time with high flame so the brew finishes in a single afternoon.',
            correction: 'Log exact rest intervals in your potion ledger, cover the cooling cauldron cleanly between sessions, and never rush salamander blood.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Compare Finished vs Scorched',
              command: '/me holds a turquoise sample phial alongside a thick brown scorched jar so every bench can contrast clarity against ruined sludge',
            },
            {
              label: 'Review Bench Schedules',
              command: '/me walks through the classroom inspecting student maturation logs and questioning pairs on post-dose physical risks',
            },
          ],
          activityTitle: 'Maturation Schedule & Sports-Ethics Review',
          setup: 'Students examine a three-day brewing timeline alongside two sample jars, mapping where impatience destroys the brew and why competition bans exist.',
          steps: [
            'Mark the initial simmer, the multi-day resting window, and the final pomegranate balancing step on a blank brewing schedule.',
            'Explain in two sentences why turning up the flame cannot substitute for multi-day rest when salamander blood is present.',
            'Discuss one physical hazard faced by a seeker or chaser who secretly doses Strengthening Solution before a three-hour match.',
          ],
          stretchChallenge: 'How might an official Ministry tester distinguish legitimate natural stamina from a player secretly dosing Strengthening Solution?',
        },
        closing: {
          meCommands: [
            {
              label: 'Set Flask in Safe Rack',
              command: '/me returns the glowing turquoise flask to an iron display rack and latches the cabinet holding salamander blood',
            },
          ],
          reviewQA: [
            {
              question: 'What color confirms that Strengthening Solution matured cleanly without scorching?',
              answer: 'A vibrant, shimmering turquoise.',
            },
            {
              question: 'Why does rushing heat ruin salamander blood during Strengthening Solution preparation?',
              answer: 'High heat scorches the blood proteins into inert brown sludge instead of allowing slow magical binding.',
            },
          ],
          homework: 'Draft a clean three-day maturation schedule for Strengthening Solution, marking temperature changes and inspection notes.',
          takeaway: 'True strength in potioncraft comes from patience—time binds salamander fire where high heat only burns it.',
        },
      },
      {
        id: 'po-34-6',
        title: 'Befuddlement Draught & Reckless Impulses',
        canon: 'Grade 4 Potions · Hot-Headed Side Effects',
        opening: {
          meCommands: [
            {
              label: 'Contrast Twin Flasks',
              command: '/me holds a hazy bottle of Confusing Concoction in one hand and a fiery crimson flask of Befuddlement Draught in the other',
            },
          ],
          hook: 'Look closely at these two bottles—they share the exact same three herbs: scurvy grass, lovage, and sneezewort. Yet the pale flask on my left merely makes a wizard miscount his Galleons, while this crimson brew on my right turns a calm duelist into a snarling, reckless hothead. When flame height alone transforms mild confusion into belligerent fury, fourth-years learn just how sharp thermal control really is.',
          context: 'In Year 4 O.W.L. preparation, comparing sibling formulas shows how slight temperature shifts alter psychological effects and tactical hazards.',
          warmupPrompt: {
            question: 'Since Befuddlement Draught uses the same three herbs as Confusing Concoction, what variable pushes its effect toward recklessness?',
            answer: 'Brewing at significantly higher heat alters the herbal balance from foggy confusion into aggressive, hot-headed impulsiveness.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Inspect Crimson Vapor',
              command: '/me checks the ceiling vent chains before tipping a tiny test drop of crimson Befuddlement onto a warm slate dish to show its sharp hiss',
            },
          ],
          points: [
            {
              heading: 'Shared Herbal Lineage',
              detail: 'Befuddlement Draught draws upon the same core trio as Confusing Concoction: scurvy grass, lovage, and sneezewort. Knowing one recipe helps memorize the other, yet confusing their flame instructions produces wildly different results.',
            },
            {
              heading: 'Thermal Shift to Belligerence',
              detail: 'Simmered at higher flame under strict stirring rhythm, the herbal blend shifts from pale haze to fiery crimson. Rather than slowing thought gently, it floods the drinker with impatient, reckless bravado.',
            },
            {
              heading: 'Historical Dueling Sabotage',
              detail: 'Unscrupulous duelists historically slipped drops of Befuddlement Draught into rivals’ goblets before formal bouts. A hot-headed opponent drops defensive wards and charges wildly into predictable counter-curses.',
            },
            {
              heading: 'Ventilation Against Irritability',
              detail: 'Rising crimson fumes carry sharpened lovage vapor that makes nearby brewers snappy and clumsy within minutes. Open vents before lighting burners so temperamental fumes never turn bench partners against each other.',
            },
          ],
          pitfall: {
            mistake: 'Treating Befuddlement Draught as a harmless prank potion or neglecting ventilation while heating lovage at high flame.',
            correction: 'Keep ceiling vents wide open, monitor flame strictly, and treat unauthorized dosing as dangerous sabotage rather than humor.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Draw Duelist Scenario',
              command: '/me sketches two stick-figure duelists on the slate board beside a small crossed-out goblet icon',
            },
            {
              label: 'Moderate Group Analysis',
              command: '/me circulates around the tables as pairs compare Confusing Concoction and Befuddlement symptoms side by side',
            },
          ],
          activityTitle: 'Twin-Brew Contrast & Dueling Sabotage Case',
          setup: 'Student pairs build a quick diagnostic table comparing Confusing Concoction and Befuddlement Draught across heat, color, fumes, and behavior.',
          steps: [
            'Compare the target heat level and finished color of both potions even though both list scurvy grass, lovage, and sneezewort.',
            'Explain how a victim under Befuddlement Draught behaves differently in a duel compared with someone under Confusing Concoction.',
            'Describe two dungeon safety hazards created if a whole row forgets to open vents while brewing Befuddlement simultaneously.',
          ],
          stretchChallenge: 'Why might an experienced Auror or duelist suspect Befuddlement Draught rather than ordinary anger if a disciplined wizard suddenly fights recklessly?',
        },
        closing: {
          meCommands: [
            {
              label: 'Cork the Crimson Flask',
              command: '/me presses a wax-sealed stopper deep into the crimson Befuddlement flask and wipes the warm slate dish clean',
            },
          ],
          reviewQA: [
            {
              question: 'How does Befuddlement Draught differ in effect from Confusing Concoction?',
              answer: 'Confusing Concoction causes foggy disorientation, whereas Befuddlement Draught induces reckless, aggressive, hot-headed behavior.',
            },
            {
              question: 'Why must potioneers open the dungeon vents before heating lovage and sneezewort for Befuddlement Draught?',
              answer: 'Heavy fumes cause irritability and clumsy accidents across nearby benches.',
            },
          ],
          homework: 'Write a two-column comparison chart contrasting Confusing Concoction and Befuddlement Draught by flame level, color, effect, and safety protocol.',
          takeaway: 'Identical herbs obey the fire differently—heat alone decides between harmless fog and reckless fury.',
        },
      },
      {
        id: 'po-34-7',
        title: 'Wit-Sharpening Potion',
        canon: 'Grade 4 Potions · Scarab Beetles, Ginger Roots & Armadillo Bile',
        opening: {
          meCommands: [
            {
              label: 'Grind Scarab Dust',
              command: '/me crushes iridescent dried scarab beetles inside a dark marble mortar until only glittering fine powder remains',
            },
          ],
          hook: 'Every spring before O.W.L.s, half the fourth-year dormitory whispers about brewing a midnight cauldron of Wit-Sharpening Potion to banish exam fog. Half of them end up with either crunchy beetle broth that tastes like gravel or a melted stirring rod courtesy of armadillo bile. Clear thought demands sharp technique first—no shortcuts, no coarse chunks, and no careless bile splashes.',
          context: 'Fourth-year students combine delicate dry-powder pulverizing with high-acid liquid dosing, building fine manual control essential for N.E.W.T. mastery.',
          warmupPrompt: {
            question: 'Why must armadillo bile be dripped in slowly with a glass pipette rather than poured cleanly from a measuring cup?',
            answer: 'Armadillo bile is fiercely caustic; dumping it rapidly sparks violent fizzing and can corrode wooden rods or splash skin.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Measure Bile Dropwise',
              command: '/me suspends a glass pipette above a dish of sliced pale ginger root, letting one clear drop of caustic bile hang cleanly at the tip',
            },
          ],
          points: [
            {
              heading: 'Clarity-Enhancing Formula',
              detail: 'Wit-Sharpening Potion pairs finely ground scarab beetles, freshly cut ginger roots, and measured armadillo bile. Ginger warms mental circulation while scarab dust clears sluggish recall during demanding study.',
            },
            {
              heading: 'Micro-Fine Beetle Powder',
              detail: 'Dried scarab carapaces resist hot water if left in jagged flakes. Grinding them to silky dust in a dry mortar ensures full extraction instead of gritty sediment sinking uselessly to the bottom.',
            },
            {
              heading: 'Caustic Armadillo Bile Control',
              detail: 'Armadillo bile supplies the sharp chemical spark that binds ginger and beetle essence, yet raw bile burns skin and eats soft wood. Drip it steadily from a glass pipette and stir only with a glass rod.',
            },
            {
              heading: 'Balanced Mental Alertness',
              detail: 'Unlike harsh stimulants such as Wideye Potion, a well-brewed Wit-Sharpening Potion fosters calm focus rather than frantic jitters. Even so, it sharpens memory only of facts you actually bothered to study.',
            },
          ],
          pitfall: {
            mistake: 'Leaving coarse shiny beetle chunks in the mortar or stirring armadillo bile with a soft wooden rod.',
            correction: 'Sift or rub beetle powder between clean fingers (gloved if preferred) until silky smooth, and switch to a non-reactive glass rod before adding bile.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass Iridescent Sample',
              command: '/me holds up two small glass dishes—one filled with coarse crushed shells, the other with flour-fine emerald scarab powder',
            },
            {
              label: 'Observe Grinding Rhythm',
              command: '/me circles the workbenches checking mortar posture and verifying every student pairs glass rods with caustic reagents',
            },
          ],
          activityTitle: 'Fine-Dust Grinding & Glass-Rod Protocol',
          setup: 'Students practice steady circular mortar grinding with safe dried shell stand-ins, aiming for zero coarse flakes before testing pipette control.',
          steps: [
            'Inspect the two comparison dishes and identify why coarse shell flakes ruin both taste and potion potency.',
            'Grind your practice sample with even, overlapping circles until no gritty fragments remain beneath the pestle tip.',
            'Swap your wooden stirring rod for a clean glass rod before miming slow drop-by-drop armadillo bile addition.',
          ],
          stretchChallenge: 'Why can a student who crammed zero facts all term still fail an essay exam even after drinking flawless Wit-Sharpening Potion?',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal Caustic Bile',
              command: '/me caps the acid-proof bottle of armadillo bile and wipes the marble mortar rim cleanly with damp linen',
            },
          ],
          reviewQA: [
            {
              question: 'Why must armadillo bile be added slowly with a pipette and stirred with glass?',
              answer: 'Because armadillo bile is fiercely caustic and can corrode wooden rods or trigger violent splashes if poured fast.',
            },
            {
              question: 'Name the three core ingredients of Wit-Sharpening Potion.',
              answer: 'Ground scarab beetles, cut ginger roots, and armadillo bile.',
            },
          ],
          homework: 'List the three core ingredients of Wit-Sharpening Potion and note the exact preparation tool required for each.',
          takeaway: 'Sharp thinking comes from fine dust and steady drops—caustic haste melts rods faster than it clears minds.',
        },
      },
      {
        id: 'po-34-8',
        title: 'Calming Draught & Anxiety Relief',
        canon: 'O.W.L. Standard · Lavender & Crocodile Heart',
        opening: {
          meCommands: [
            {
              label: 'Trace Sky-Blue Vapor',
              command: '/me points calmly toward delicate ribbons of translucent pale-blue vapor curling upward from a quiet pewter cauldron',
            },
          ],
          hook: 'Watch those pale-blue ribbons rise without a single sputter or hiss—that is the signature of a balanced Calming Draught. Inside St Mungo’s wards and outside Hogwarts examination halls, few brews earn more gratitude after panic, shock, or grief. Yet one extra drop of sharp peppermint flips quiet relief into helpless, racking sobs.',
          context: 'As an O.W.L.-standard staple, Calming Draught tests emotional-brewing delicacy: balancing fiery peppermint against soothing crocodile heart and lavender.',
          warmupPrompt: {
            question: 'What distinct visual signal confirms that a Calming Draught has reached proper emotional balance?',
            answer: 'Thin, steady ribbons of pale sky-blue vapor rising gently from the cauldron.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Contrast Mint Dropper',
              command: '/me suspends a slender amber dropper of peppermint oil beside dried lavender buds and preserved crocodile heart slices',
            },
          ],
          points: [
            {
              heading: 'Core Soothing Triad',
              detail: 'Calming Draught blends aromatic lavender, crisp peppermint, and rich crocodile heart into an emotional stabilizer. Crocodile heart anchors racing pulse rates while lavender eases anxious thoughts.',
            },
            {
              heading: 'Pale-Blue Vapor Signature',
              detail: 'When ratios hold true under gentle heat, soft ribbons of translucent sky-blue steam drift steadily off the liquid. Cloudy white froth or sharp green smoke warns of imbalance long before tasting.',
            },
            {
              heading: 'The Peppermint Sobbing Threshold',
              detail: 'Peppermint keeps the draught from dulling awareness into sleep, yet its margin is razor-thin. Even a single extra drop tips emotional release into uncontrollable weeping fits.',
            },
            {
              heading: 'Contraindication with Sleeping Curses',
              detail: 'Healers never administer Calming Draught to someone already trapped under heavy magical slumber or dark sleep curses. Combining sedating calm with cursed sleep can depress breathing dangerously.',
            },
          ],
          pitfall: {
            mistake: 'Adding an extra shake of peppermint to brighten the scent or dosing a victim already hit by a sleeping curse.',
            correction: 'Measure peppermint strictly by single counted drops from a fine glass pipette, and verify full consciousness before administering.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present Diagnostic Case',
              command: '/me sets a tear-streaked handkerchief beside a cloudy mint-scented sample bottle on the demonstration slate',
            },
            {
              label: 'Observe Clinical Debate',
              command: '/me circulates calmly between desks, listening as students rule out ingredients and verify contraindication rules',
            },
          ],
          activityTitle: 'Hospital Wing Diagnosis & Contraindication Check',
          setup: 'Student pairs review a brief patient chart: a shaken student given an improvised Calming Draught burst into tears immediately afterward.',
          steps: [
            'Diagnose which specific ingredient was over-measured to trigger uncontrollable weeping instead of relief.',
            'Describe the exact vapor color and density you expect to observe when a properly brewed cauldron is finished.',
            'Explain why a Healer must check whether an anxious patient was struck by a sleeping hex before pouring a dose.',
          ],
          stretchChallenge: 'How does Calming Draught’s therapeutic goal differ from Sleeping Draught for a student facing an oral exam in twenty minutes?',
        },
        closing: {
          meCommands: [
            {
              label: 'Cover the Sky-Blue Pot',
              command: '/me lowers a cool slate lid softly across the simmering pot, sealing the last pale-blue ribbon inside',
            },
          ],
          reviewQA: [
            {
              question: 'What color vapor confirms a properly balanced Calming Draught?',
              answer: 'Translucent pale sky-blue vapor.',
            },
            {
              question: 'What mistake turns a Calming Draught into a trigger for uncontrollable weeping?',
              answer: 'Adding too much peppermint.',
            },
          ],
          homework: 'Write clean measurement notes for Calming Draught highlighting the peppermint drop threshold and sleeping-curse contraindication.',
          takeaway: 'Soothing magic runs along a knife-edge—respect the drop limit on peppermint so calm never turns to tears.',
        },
      },
      {
        id: 'po-34-9',
        title: 'Ageing Potion & Temporal Appearance Limits',
        canon: 'Grade 4 Potions · Drop-by-Drop Biological Scaling',
        opening: {
          meCommands: [
            {
              label: 'Weigh Golden Dropper',
              command: '/me balances a glowing amber dropper beside a miniature brass apothecary scale and a small jar of preserved newt spleens',
            },
          ],
          hook: 'Across generations at Hogwarts, over-eager apprentices have brewed a quick dose of Ageing Potion thinking a grey beard might bluff past Ministry age wards or suspicious tavern keepers—only to wind up stiff-kneed in the Hospital Wing. An Ageing Potion scales physical years drop by measured drop, yet surface years never rewrite true chronological magic.',
          context: 'Fourth-years learn precision drop-scaling and recognize why bodily potions cannot deceive deeply woven chronological boundary magic.',
          warmupPrompt: {
            question: 'Why does an ancient age-verification ward reject a drinker of Ageing Potion even if they sprout a full grey beard?',
            answer: 'Ageing Potion alters physical appearance temporarily rather than true chronological life-years, which ancient boundary magic reads directly.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Measure Single Drop',
              command: '/me squeezes a single golden bead of demonstration liquid onto a silver spoon, letting candlelight glint through its amber clarity',
            },
          ],
          points: [
            {
              heading: 'Drop-by-Drop Scaling',
              detail: 'Ageing Potion blends newt spleens, mashed bananas, caterpillar slices, and red wine into an amber elixir. Every carefully counted drop adds roughly a few months of outward physical aging to the drinker.',
            },
            {
              heading: 'Biological Mask vs True Years',
              detail: 'The potion stretches posture, deepens voice tone, and greys hair on the surface without rewriting a witch or wizard’s actual magical birth-record. Ancient protective enchantments test true lived time rather than grey whiskers.',
            },
            {
              heading: 'Overdose Beards & Aches',
              detail: 'Chugging unmeasured mouthfuls in hopes of leaping five years at once produces sudden, painful joint stiffness and tangled floor-length beards. Hospital Wing reversal is mandatory once excess doses overshoot.',
            },
            {
              heading: 'Ethical Dosage Accountability',
              detail: 'Beyond failing wards, misrepresenting age with potions carries disciplinary consequences at Hogwarts and Ministry venues alike. Potioneers calibrate drops strictly for controlled research or approved theatrical disguise.',
            },
          ],
          pitfall: {
            mistake: 'Eyeballing a splash straight from the flask instead of counting drops, or assuming surface grey hair deceives protective wards.',
            correction: 'Use a graduated glass dropper on a stable surface, tally every drop on parchment, and recognize ward boundaries as magically distinct.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Chalk Drop-Math Table',
              command: '/me writes a simple drop-to-months conversion table across the slate board beside a glowing hourglass sketch',
            },
            {
              label: 'Audit Dosage Calculations',
              command: '/me checks students’ drop tallies along the benches, testing pairs on what happens when an eager drinker doubles the dose',
            },
          ],
          activityTitle: 'Drop Calibration & Age-Line Case Study',
          setup: 'Students calculate drop counts on paper for hypothetical small age shifts, then analyze why physical aging fails against ward magic.',
          steps: [
            'Using a three-months-per-drop benchmark, calculate how many drops separate a fourteen-year-old from looking fifteen without overshooting.',
            'Explain in two clear sentences why doubling that drop count still fails to alter true chronological birth age.',
            'Describe two unmistakable physical signs that tell the Hospital Wing Matron a student overdosed on Ageing Potion.',
          ],
          stretchChallenge: 'Could a reckless apprentice fool a Gringotts or Ministry age ward using Ageing Potion alongside forged parchment? Explain why magic rejects both.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock the Amber Flask',
              command: '/me seals the amber Ageing Potion inside a brass-clasped cabinet and wipes the miniature apothecary scale clean',
            },
          ],
          reviewQA: [
            {
              question: 'How is Ageing Potion dosage calibrated to avoid sudden white beards and joint aches?',
              answer: 'Strictly drop by measured drop, where each drop adds roughly a few months of outward age.',
            },
            {
              question: 'Why can Ageing Potion never fool deep chronological boundary wards?',
              answer: 'It alters temporary physical appearance rather than true birth age, which enchanted wards detect instantly.',
            },
          ],
          homework: 'Write three inches comparing temporary biological alteration via potions against true chronological age in protective ward magic.',
          takeaway: 'Count every drop with respect—changing your reflection never rewrites the years magic measures.',
        },
      },
      {
        id: 'po-34-10',
        title: 'Babbling Beverage & Uncontrollable Nonsense',
        canon: 'Grade 4 Potions · Valerian, Aconite & Dittany',
        opening: {
          meCommands: [
            {
              label: 'Uncork Fizzing Lilac Bottle',
              command: '/me loosens the cork on a fizzing lilac bottle of Babbling Beverage so tiny bubbles snap brightly beneath the rim',
            },
          ],
          hook: 'One careless gulp of that sparkling lilac fizz turns the sharpest orator in the Great Hall into a fountain of pure, earnest gibberish. While students giggle at its prank reputation, look closer at the ingredient list: valerian, dittany, and deadly aconite. Skip the neutralization step on that aconite, and your funny prank sends someone straight to St Mungo’s.',
          context: 'Rounding out Year 3–4 O.W.L. foundations, Babbling Beverage links tactical spell disruption with strict toxin neutralization and upper-year nonverbal theory.',
          warmupPrompt: {
            question: 'Why would slipping Babbling Beverage into an opponent’s tea work against a fourth-year duelist yet fail miserably against a N.E.W.T. master?',
            answer: 'It scrambles spoken words needed for verbal incantations, whereas N.E.W.T. masters cast complex spells nonverbally.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Pair Dittany with Aconite',
              command: '/me places fresh green dittany leaves directly beside tong-held aconite sprigs to highlight the mandatory neutralization pairing',
            },
          ],
          points: [
            {
              heading: 'Speech-Scrambling Triad',
              detail: 'Babbling Beverage unites valerian sprigs, carefully neutralized aconite, and fresh dittany into a brisk, bubbly purple-lilac liquid. Valerian loosens tongue control while trace aconite disrupts clean syllable formation.',
            },
            {
              heading: 'Mandatory Aconite Neutralization',
              detail: 'Raw aconite acts as a fierce cardiac poison if introduced directly without buffering. Heating dittany alongside the base first binds and neutralizes aconite’s lethal edge while preserving its vocal-scrambling quirk.',
            },
            {
              heading: 'Verbal Incantation Disruption',
              detail: 'Because standard Hogwarts charms and hexes require crisp Latin pronunciation, uncontrollable babbling breaks spell focus instantly. Tactical potioneers note its niche defensive use against aggressive verbal attackers.',
            },
            {
              heading: 'Limit Against Nonverbal Casters',
              detail: 'Once witches and wizards master nonverbal spellcasting in Years 6–7, spoken nonsense no longer stops their wandwork. Relying on speech-disrupting potions against seasoned duelists breeds dangerous overconfidence.',
            },
          ],
          pitfall: {
            mistake: 'Adding aconite before dittany has thoroughly infused, or assuming Babbling Beverage disables every opponent in a duel.',
            correction: 'Verify dittany infusion is complete before tong-adding aconite, and pair tactical potion lore with realistic combat limits.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Signal Nonsense Drill',
              command: '/me taps a brass bell twice to cue a volunteer’s playful attempt at casting while speaking scrambled syllables',
            },
            {
              label: 'Check Neutralization Steps',
              command: '/me circulates around the tables reviewing pairs’ ingredient sequences to ensure dittany always precedes aconite',
            },
          ],
          activityTitle: 'Incantation Disruption & Neutralization Check',
          setup: 'A volunteer attempts to speak a simple verbal charm cleanly while playfully babbling nonsense, illustrating why verbal precision collapses.',
          steps: [
            'Have one student attempt to pronounce "Wingardium Leviosa" cleanly while deliberately slipping silly rhyme words mid-phrase.',
            'Explain in two sentences why verbal magic fails under Babbling Beverage while nonverbal casting bypasses it.',
            'Audit your bench recipe card to verify dittany enters and simmers before aconite ever leaves its locked jar.',
          ],
          stretchChallenge: 'What visible warning signs tell a potioneer that aconite was NOT properly neutralized before bottling Babbling Beverage?',
        },
        closing: {
          meCommands: [
            {
              label: 'Cap the Fizzing Lilac',
              command: '/me presses a wired cork tightly onto the fizzing lilac bottle and locks the aconite jar back inside the iron cupboard',
            },
          ],
          reviewQA: [
            {
              question: 'Why does Babbling Beverage fail to stop an accomplished N.E.W.T. master in a duel?',
              answer: 'Experienced sixth- and seventh-years cast spells nonverbally without needing clear spoken incantations.',
            },
            {
              question: 'Which restorative herb must infuse first to safely neutralize aconite in Babbling Beverage?',
              answer: 'Dittany.',
            },
          ],
          homework: 'Write complete bench notes for Babbling Beverage emphasizing aconite neutralization order and verbal-vs-nonverbal dueling limits.',
          takeaway: 'Never confuse a playful effect with a harmless ingredient—neutralize aconite cleanly and know your magic’s true reach.',
        },
      },
    ],
    y57: [
      {
        id: 'po-57-1',
        title: 'Felix Felicis (Liquid Luck)',
        canon: 'N.E.W.T. Apothecary Compendium · 6-Month Brew · Competition Ban',
        opening: {
          meCommands: [
            {
              label: 'Lift Molten Gold Phial',
              command: '/me raises a tiny stoppered phial of shimmering liquid gold so warm reflections dance across the dungeon ceiling stones',
            },
          ],
          hook: 'Inside this tiny crystal thimble sits six months of flawless, sleepless craft—a single measured sip that turns an ordinary Tuesday into a chain of golden opportunities. Yet notice how small the dose truly is: take one bottle too often, and Liquid Luck turns into reckless arrogance, toxic dizziness, and ruin. Even in N.E.W.T. dungeons, luck has sharp edges.',
          context: 'At the N.E.W.T. level, sixth- and seventh-years examine complex six-month brewing commitments, metaphysical probability boundaries, and strict Ministry competition bans.',
          warmupPrompt: {
            question: 'If you drank one hour’s worth of Felix Felicis before entering the castle library, what realistic goal could it achieve—and what would still fail?',
            answer: 'It could nudge you straight toward an overlooked book or helpful colleague, yet it could not break unbreakable wards or grant impossible magic.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Set Six-Month Ledger',
              command: '/me opens a thick leather-bound brewing log across the lectern, flipping through six months of daily temperature and lunar entries',
            },
          ],
          points: [
            {
              heading: 'Six-Month Brewing Commitment',
              detail: 'Felix Felicis demands an unbroken six-month brewing cycle starting with ashwinder egg and squill bulb through thyme, murtlap, and Occamy eggshell. Even a tiny misstep in temperature or sequence ruins months of work into violent poison.',
            },
            {
              heading: 'Instinctive Path Guidance',
              detail: 'Rather than altering physical laws or conjuring miracles out of thin air, Liquid Luck sharpens intuition toward the best achievable path. The drinker suddenly chooses the right corridor, phrasing, or timing without straining.',
            },
            {
              heading: 'Toxicity and Reckless Overconfidence',
              detail: 'Frequent consumption induces giddiness, dangerous hubris, and acute toxicity as the mind grows addicted to effortless outcomes. A wizard drunk on excess Felix eventually walks blindly into traps assuming nothing can touch them.',
            },
            {
              heading: 'Absolute Competition Ban',
              detail: 'British wizarding law strictly prohibits Felix Felicis in Quidditch matches, Hogwarts examinations, Wizengamot trials, and Ministry elections. Using artificial probability distortion invalidates outcomes and draws severe sanctions.',
            },
          ],
          pitfall: {
            mistake: 'Treating Felix Felicis as omnipotent wish-magic or hoarding large doses for repeated personal gain.',
            correction: 'Reserve Liquid Luck solely for rare, high-stakes endeavors where legitimate paths exist, and respect strict legal and medical limits.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present Probability Scenarios',
              command: '/me writes three test scenarios on the chalkboard—a locked vault, a lost note, and a Quidditch final—tapping each cleanly',
            },
            {
              label: 'Challenge Student Reasoning',
              command: '/me leans against the stone desk, questioning sixth- and seventh-year pairs on why impossible miracles remain out of reach',
            },
          ],
          activityTitle: 'Liquid Luck Limits & Ethics Seminar',
          setup: 'Upper-year pairs evaluate three realistic scenarios under one hour of Felix Felicis, separating clever probabilistic nudges from impossible magic.',
          steps: [
            'Analyze how Felix Felicis guides a student toward recovering a misplaced study note versus why it cannot shatter a Goblin-forged Gringotts vault.',
            'Identify which scenario violates Ministry competition law and state the resulting penalty.',
            'Describe two behavioral symptoms that reveal someone has been over-dosing on Liquid Luck over several weeks.',
          ],
          stretchChallenge: 'Why is a flawed six-month cauldron of Felix Felicis far deadlier than an ordinary failed first-year brew?',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock the Golden Phial',
              command: '/me nestles the tiny molten-gold phial inside a padded velvet case and turns a brass key twice in the lectern lock',
            },
          ],
          reviewQA: [
            {
              question: 'Why is Felix Felicis dangerous even when every drop was brewed without a single mistake?',
              answer: 'Over-consumption causes toxic buildup, giddiness, and reckless overconfidence that blinds the drinker to real peril.',
            },
            {
              question: 'Name three settings where Felix Felicis is strictly outlawed.',
              answer: 'Organized sporting events like Quidditch, academic examinations, and elections.',
            },
          ],
          homework: 'Write six inches on parchment examining the toxicity risks of repeated Felix Felicis use and why probability potions cannot break core laws of magic.',
          takeaway: 'Liquid Luck nudges open real doors for a single day—rely on craft, not golden shortcuts, for everything that lasts.',
        },
      },
      {
        id: 'po-57-2',
        title: 'Polyjuice Potion & 21-Day Lacewing Stewing',
        canon: 'Moste Potente Potions · Restricted Section',
        opening: {
          meCommands: [
            {
              label: 'Display 21-Day Calendar',
              command: '/me pins a moon-phase brewing chart beside jars of dried lacewing flies, shredded boomslang skin, and silver-grey bicorn horn',
            },
          ],
          hook: 'There is a reason Moste Potente Potions sits chained inside the Restricted Section rather than beside beginner remedies. Polyjuice Potion rewrites human bone, vocal cords, and fingerprints down to the last scar for one full hour. Yet hurry the 21-day lacewing stew by one night, or accidentally pluck a cat hair off a cloak, and you will spend weeks begging the Hospital Wing Matron to undo your mistake.',
          context: 'N.E.W.T. scholars study restricted transformational potioncraft, mastering multi-week lunar tracking and human-only biological boundaries.',
          warmupPrompt: {
            question: 'Why does finished Polyjuice Potion turn wildly different colors and flavors depending on whose hair drops into the glass?',
            answer: 'The target’s hair infuses their distinct personal essence into the thick mud-like base, shifting hue and taste uniquely to match them.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Show Boomslang & Bicorn',
              command: '/me separates curled sheets of spotted boomslang skin from finely powdered bicorn horn on dark slate',
            },
          ],
          points: [
            {
              heading: 'Lunar Fluxweed & Lacewings',
              detail: 'Polyjuice requires lacewing flies stewed steadily for twenty-one full days alongside fluxweed harvested strictly under a full moon. Missing the lunar harvest window or cutting the stew short leaves the transformative matrix unstable.',
            },
            {
              heading: 'Animal Hair Catastrophe',
              detail: 'Polyjuice is engineered solely for human-to-human transformation. Introducing hair, fur, or feathers from non-human creatures creates agonizing, semi-permanent hybrid distortions that do not wear off after sixty minutes.',
            },
            {
              heading: 'Sixty-Minute Transformation Limit',
              detail: 'Each clean measure grants roughly one hour in the target’s exact body and voice, regardless of age or build. Long missions require carrying spare flasks and dosing regularly before reversal begins.',
            },
            {
              heading: 'Unique Essence Signature',
              detail: 'Prior to adding the donor piece, Polyjuice sits thick, dark, and mud-like. Once a human hair lands inside, the liquid hisses and shifts color—clear gold for noble essence, murky brown for sour disposition.',
            },
          ],
          pitfall: {
            mistake: 'Shortening the 21-day lacewing stew or failing to verify under bright light that a plucked hair truly came from the target human.',
            correction: 'Track full-moon fluxweed harvests on a fixed calendar, finish the entire 21-day stew, and inspect every donor hair carefully before dropping.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Read Flawed Manuscript',
              command: '/me reads aloud from a smudged counterfeit parchment—"Pick fluxweed at new moon, stew lacewings three days, substitute kneazle whisker if short"—pausing pointedly',
            },
            {
              label: 'Inspect Error Lists',
              command: '/me walks past the sixth- and seventh-year benches checking whether pairs caught all three fatal errors in the bogus text',
            },
          ],
          activityTitle: 'Restricted-Text Error Hunt',
          setup: 'Students audit the professor’s intentionally flawed Polyjuice transcript and spot every timing, lunar, and biological violation.',
          steps: [
            'Flag the wrong lunar phase for fluxweed and replace it with the true full-moon harvest requirement.',
            'Correct the three-day lacewing error to the full 21-day stew and explain why thick base texture depends on that duration.',
            'Explain the medical emergency triggered by substituting a kneazle or cat whisker in place of human hair.',
          ],
          stretchChallenge: 'What practical telltale habits still betray an impostor wearing Polyjuice Potion even when their voice and face match perfectly?',
        },
        closing: {
          meCommands: [
            {
              label: 'Clasp Restricted Ledger',
              command: '/me shuts the heavy brass clasps across the Moste Potente Potions reference volume and packs away the boomslang skin',
            },
          ],
          reviewQA: [
            {
              question: 'Why does Polyjuice Potion taste and look different depending on whose hair is added?',
              answer: 'Adding a human hair infuses that specific person’s essence into the mud-like base, shifting color and flavor uniquely.',
            },
            {
              question: 'What happens if an animal hair accidentally enters a glass of Polyjuice Potion?',
              answer: 'It triggers an agonizing, non-reversing hybrid transformation requiring extended Hospital Wing treatment.',
            },
          ],
          homework: 'Map a complete 28-day Polyjuice preparation timeline marking full-moon fluxweed harvest, 21-day lacewing stewing, and final assembly.',
          takeaway: 'Human transformation tolerates zero shortcuts—honor the moon, the twenty-one days, and the human-only rule.',
        },
      },
      {
        id: 'po-57-3',
        title: 'Veritaserum: Lunar Cycle & Counters',
        canon: 'Ministry Controlled Substance · 28-Day Lunar Brew',
        opening: {
          meCommands: [
            {
              label: 'Display Twin Clear Vials',
              command: '/me places two identical colorless glass vials side by side beneath candlelight—one plain spring water, one potent Veritaserum',
            },
          ],
          hook: 'No glowing gold, no mother-of-pearl steam, no pungent herbal tang—the deadliest truth serum in the wizarding world looks indistinguishable from tap water. Three colorless drops compel anyone off guard to spill their deepest convictions aloud. Yet before you imagine Veritaserum solves every Wizengamot trial cleanly, remember a sharp legal paradox: truth serum reveals what someone believes is true, never guaranteed fact.',
          context: 'N.E.W.T. scholars examine Ministry-regulated potions alongside evidentiary limits, Occlumency countermeasures, and false-memory contamination.',
          warmupPrompt: {
            question: 'If a witness was hit with a Confundus Charm or given a false memory before drinking Veritaserum, what will they say under questioning?',
            answer: 'They will earnestly speak the false memory aloud, because Veritaserum forces out what the drinker genuinely believes to be true.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Lunar Cycle Chart',
              command: '/me taps a 28-day waxing-and-waning moon ring drawn beside strict Ministry Seal registration guidelines',
            },
          ],
          points: [
            {
              heading: 'Full Lunar Maturation',
              detail: 'Veritaserum requires an exact twenty-eight-day lunar cycle to mature into colorless, odorless potency. Once complete, just three measured drops mixed into tea or water dissolve conscious resistance.',
            },
            {
              heading: 'Subjective Truth Limitation',
              detail: 'Veritaserum compels complete honesty about the drinker’s inner beliefs, not omniscient objective truth. A Confunded, obliviated, or honestly mistaken witness speaks sincere falsehoods with unshakeable conviction.',
            },
            {
              heading: 'Antidotes and Mental Defense',
              detail: 'Prepared witches and wizards can neutralize Veritaserum with specific antidotes, seal their throats discreetly, or block extraction through high-level Occlumency. Consequently, cunning suspects resist it far better than panicked innocents.',
            },
            {
              heading: 'Ministry Legal Restrictions',
              detail: 'Because of its potential for abuse and unreliability under mental tampering, the Ministry strictly regulates Veritaserum distribution. Wizengamot courts treat it as corroborative inquiry rather than infallible sole proof.',
            },
          ],
          pitfall: {
            mistake: 'Assuming Veritaserum guarantees objective truth in criminal trials or dispensing drops outside strict Ministry oversight.',
            correction: 'Cross-check any compelled testimony against physical evidence and mind-tampering diagnostics, and keep strict inventory seals on controlled brews.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Stage Trial Inquiry',
              command: '/me sets a miniature Wizengamot witness chair beside the lectern and assigns three legal-limit prompts to the upper-year rows',
            },
            {
              label: 'Probe Legal Counterarguments',
              command: '/me moves slowly between student groups, challenging their trial briefs with Occlumency and Confundus edge cases',
            },
          ],
          activityTitle: 'Wizengamot Evidentiary Limits Seminar',
          setup: 'Upper-year students act as legal potioneers advising a mock Wizengamot panel on why Veritaserum cannot automatically replace trials.',
          steps: [
            'Explain in clear technical terms why a Confunded witness defeats Veritaserum without even trying to lie.',
            'List two deliberate ways a skilled dark wizard can neutralize or resist three drops of Truth Serum.',
            'Draft a two-sentence Ministry policy guideline explaining when Veritaserum may assist an investigation and what corroboration remains mandatory.',
          ],
          stretchChallenge: 'Why is the complete lack of color, odor, or taste both Veritaserum’s greatest tactical strength and its sharpest ethical danger?',
        },
        closing: {
          meCommands: [
            {
              label: 'Secure Controlled Vial',
              command: '/me locks the genuine Veritaserum vial inside a Ministry-sealed iron coffer while leaving the plain spring water sitting on the slate',
            },
          ],
          reviewQA: [
            {
              question: 'Why does the Wizengamot refuse to rely on Veritaserum as sole proof in every criminal trial?',
              answer: 'It reveals only what the drinker believes is true and can be defeated by Confundus charms, antidotes, or skilled Occlumency.',
            },
            {
              question: 'How long is the lunar maturation cycle required to brew true Veritaserum?',
              answer: 'A full 28-day lunar cycle.',
            },
          ],
          homework: 'Write a concise legal-and-potioneering essay detailing three ways Veritaserum testimony can mislead a court.',
          takeaway: 'Colorless truth serum unlocks sincere belief, never guaranteed reality—question every answer with evidence.',
        },
      },
      {
        id: 'po-57-4',
        title: 'Draught of Living Death & Sopophorous Beans',
        canon: 'N.E.W.T. Apothecary Compendium · Crushing vs. Cutting',
        opening: {
          meCommands: [
            {
              label: 'Press Silver Dagger Flat',
              command: '/me presses the broad flat side of a silver dagger down onto a shriveled Sopophorous bean until pale silvery juice wells across the board',
            },
          ],
          hook: 'Most textbook recipes command you to slice a Sopophorous bean cleanly with a sharp blade—and half of every sixth-year class spends forty minutes chasing slippery beans across their desk while losing half the juice. Watch what happens when you turn that silver blade flat instead. Combined with exact clockwise counter-stirs, small craft refinements separate a dull lilac failure from water-clear perfection.',
          context: 'Sixth- and seventh-years tackle one of our N.E.W.T. Apothecary Compendium’s flagship challenges, mastering critical ingredient extraction and alternating stir ratios.',
          warmupPrompt: {
            question: 'Why does crushing a Sopophorous bean under the flat of a silver dagger yield twice as much juice as sawing through it?',
            answer: 'Its tough, oily skin resists slicing and bounces off blades, whereas firm flat crushing ruptures the internal juice sacs cleanly.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare Lilac vs Clear',
              command: '/me sets a pale lilac sample beaker beside a crystal-clear, water-bright flask to mark the final stirring breakthrough',
            },
          ],
          points: [
            {
              heading: 'Lethal-Slumber Core Formula',
              detail: 'The Draught of Living Death pairs powdered root of asphodel with an infusion of wormwood, valerian roots, and Sopophorous bean juice. The resulting sleeping draught is so profound that victims appear indistinguishable from corpses.',
            },
            {
              heading: 'Flat-Blade Bean Extraction',
              detail: 'Sopophorous beans are small, stubborn, and slick inside their dried pods. Pressing firmly with the flat side of a silver dagger crushes the pulp cleanly without flicking beans across the dungeon, releasing far richer silvery juice.',
            },
            {
              heading: 'Seven-to-One Stir Rhythm',
              detail: 'Standard textbook directions call solely for counter-clockwise stirring, which leaves the potion stalled at pale lilac. Inserting one deliberate clockwise stir after every seven counter-clockwise stirs unlocks the final reaction.',
            },
            {
              heading: 'Lilac to Water-Clear Stages',
              detail: 'Properly brewed, the cauldron progresses from murky blackcurrant through pale lilac and finally clears completely like still spring water. Stopping early at pale lilac leaves the brew noticeably weaker.',
            },
          ],
          pitfall: {
            mistake: 'Chasing beans with a knife edge or sticking rigidly to pure counter-clockwise stirs until the brew stalls at pale lilac.',
            correction: 'Use the flat of a silver dagger against a steady board, and alternate seven counter-clockwise stirs with one crisp clockwise turn.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Model Silver-Blade Press',
              command: '/me positions a blunt silver blade flat over a dried broad-bean stand-in, pressing smoothly with the heel of one palm',
            },
            {
              label: 'Count Stir Cadences',
              command: '/me paces silently beside student cauldrons, listening closely for the pause between every seventh counter-clockwise turn and the lone clockwise lock',
            },
          ],
          activityTitle: 'Silver-Flat Extraction & 7-to-1 Stir Drill',
          setup: 'Students practice flat-blade crushing using dried broad beans as safe stand-ins before drilling the seven-counter-clockwise, one-clockwise stir rhythm.',
          steps: [
            'Place the bean stand-in on a clean board, lay a blunt silver blade flat atop it, and press down steadily with your free palm heel rather than sawing.',
            'Trace seven smooth counter-clockwise stirs inside an empty cauldron, pause cleanly, and execute one sharp clockwise turn.',
            'State the two consecutive color stages—pale lilac followed by clear water-brightness—that confirm the reaction completed.',
          ],
          stretchChallenge: 'Recall from Year 1–2 restorative lore: which specific green healing potion serves as the classic counter to awaken someone from the Draught of Living Death?',
        },
        closing: {
          meCommands: [
            {
              label: 'Sheathe Silver Dagger',
              command: '/me wipes the flat silver dagger clean with soft chamois and sets a glass stopper over the water-clear demonstration flask',
            },
          ],
          reviewQA: [
            {
              question: 'What two consecutive color stages confirm the Draught of Living Death is nearing perfection?',
              answer: 'First pale lilac, then completely water-clear.',
            },
            {
              question: 'Why does crushing a Sopophorous bean flat outperform cutting it with a sharp edge?',
              answer: 'Crushing ruptures the internal juice sacs cleanly and releases far more silvery juice without skidding off the board.',
            },
          ],
          homework: 'Log three full cycles of the seven-to-one stirring sequence alongside extraction notes for asphodel, wormwood, and Sopophorous bean.',
          takeaway: 'Mastery lives in the margins—sometimes turning the blade flat and adding one opposite stir turns good work into perfection.',
        },
      },
      {
        id: 'po-57-5',
        title: 'Amortentia & the Illusion of Love',
        canon: 'N.E.W.T. Apothecary Compendium · Mother-of-Pearl Sheen',
        opening: {
          meCommands: [
            {
              label: 'Uncover Mother-of-Pearl Steam',
              command: '/me lifts a heavy crystal dome off a simmering cauldron so gleaming mother-of-pearl vapor coils upward in hypnotic twin spirals',
            },
          ],
          hook: 'Step near enough to see that pearlescent shimmer and those spiraling ribbons of steam, yet keep your hands strictly behind your back. Amortentia is the most powerful love potion in existence, smelling uniquely intoxicating to every witch and wizard in this room. Before anyone mistakes sweet nostalgia for romance, hear one absolute truth: no cauldron on earth can brew real love.',
          context: 'At N.E.W.T. level, students identify Amortentia’s unmistakable physical signatures while confronting the profound ethical boundary between obsession and genuine consent.',
          warmupPrompt: {
            question: 'Why does Amortentia smell completely different to two students standing side by side over the very same cauldron?',
            answer: 'Its enchanted vapor adapts dynamically to mirror whatever scents attract each individual person most deeply.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Cap the Pearlescent Pot',
              command: '/me slides the crystal cover halfway back across the rim so only a thin thread of spiraling vapor remains visible',
            },
          ],
          points: [
            {
              heading: 'Distinct Visual Signatures',
              detail: 'Amortentia announces itself instantly through two unmistakable markers: an iridescent mother-of-pearl sheen across its surface and steam rising in tight, rhythmic spirals. Those signs warn experienced witches and wizards before a drop ever touches a cup.',
            },
            {
              heading: 'Personalized Olfactory Illusion',
              detail: 'The rising vapor carries no fixed herbal aroma; instead, it evokes three or more beloved scents tailored to whoever leans near. Fresh parchment, broomstick polish, cut grass, or crackling hearth smoke all shift from person to person.',
            },
            {
              heading: 'Obsession vs True Love',
              detail: 'Amortentia generates blinding infatuation, dependency, and possessive obsession—never genuine affection, loyalty, or self-sacrifice. Once the potion’s regular dosing lapses, the manufactured devotion collapses immediately.',
            },
            {
              heading: 'Consent and Ethical Prohibition',
              detail: 'Slipping Amortentia into food, drink, or gift chocolates strips away free will and ranks alongside Imperius-adjacent coercion in seriousness. Ethical potioneers study its markers primarily to detect and neutralize illicit tampering.',
            },
          ],
          pitfall: {
            mistake: 'Romanticizing Amortentia as harmless matchmaking magic or leaning deep into its steam until judgment clouds.',
            correction: 'Treat Amortentia strictly as a hazardous mind-altering substance; identify it by sheen and spiral steam, keep distance, and never administer it.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Invite Scent Reflections',
              command: '/me turns cleanly away from the capped cauldron and gestures to volunteers to reflect on character-specific scent anchors',
            },
            {
              label: 'Guide Ethics Discussion',
              command: '/me walks steadily along the upper-year benches, probing students on how to spot tampered drinks at banquets',
            },
          ],
          activityTitle: 'Sensory Signature & Consent Ethics Seminar',
          setup: 'Upper-year students identify their character’s three signature Amortentia scents while analyzing why love potions carry severe ethical danger.',
          steps: [
            'Name three specific, grounded scents your character would notice in Amortentia’s steam and explain briefly why each reflects their history.',
            'List the two visual cues that expose Amortentia inside a cauldron or hidden beaker before anyone takes a sip.',
            'Contrast why Amortentia can be considered even more insidious than an obvious physical poison.',
          ],
          stretchChallenge: 'What happens to a victim when someone doses them repeatedly with Amortentia over weeks and then abruptly stops?',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal the Crystal Dome',
              command: '/me clamps the heavy crystal cover tightly over the mother-of-pearl cauldron and snuffs its low burner completely',
            },
          ],
          reviewQA: [
            {
              question: 'Why is Amortentia often considered more dangerous than many straightforward poisons?',
              answer: 'It hijacks free will through obsessive infatuation rather than obvious illness, masking coercion under false devotion.',
            },
            {
              question: 'What two visual features identify Amortentia immediately on sight?',
              answer: 'An iridescent mother-of-pearl sheen and steam rising in characteristic spirals.',
            },
          ],
          homework: 'Write a thoughtful half-page essay on the ethics of mind-altering brews, comparing Amortentia against Veritaserum.',
          takeaway: 'No cauldron can forge love—Amortentia manufactures only shining obsession and stolen choice.',
        },
      },
      {
        id: 'po-57-6',
        title: 'Antidote to Uncommon Poisons & Fire Seed Alchemy',
        canon: 'N.E.W.T. Toxicology · Rare Neutralizing Compound',
        opening: {
          meCommands: [
            {
              label: 'Uncork Fire Seed Jar',
              command: '/me lifts a chilled stone jar of glowing crimson Fire Seeds with brass tongs, setting them beside powdered Graphorn horn',
            },
            {
              label: 'Test Copper Mortars',
              command: '/me taps two heavy brass mortars side by side to show why unchilled stone fractures beneath heated Fire Seed sparks',
            },
          ],
          hook: 'When a common Bezoar or standard Antidote to Common Poisons hits an exotic doxy-venom derivative, enchanted basilisk byproduct, or rare tropical toxin, the common brew fizzles uselessly as grey smoke. To save a patient before organs seize, N.E.W.T. potioneers turn from everyday remedies toward one of dungeon brewing’s proudest challenges: the emerald-green Antidote to Uncommon Poisons.',
          context: 'Fifth- through seventh-years advancing toward St Mungo’s Potions or Auror toxicology bridge first-year common antidotes and late-term Golpalott compound theory.',
          warmupPrompt: {
            question: 'Why are glowing crimson Fire Seeds kept cooled before harvesting and carefully roasted before grinding into Uncommon Antidotes?',
            answer: 'Because raw hot Fire Seeds ignite unpredictably or detonate mortar bowls; cooling tames their flame before controlled roasting unlocks clean binding heat.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Four Core Reagents',
              command: '/me lists four rare ingredients cleanly down the dungeon board: "FIERY SEEDS · GRAPHORN HORN · BILLYWIG STINGS · CHIZPURFLE CARAPACES"',
            },
          ],
          points: [
            {
              heading: 'Taming Volatile Fire Seeds',
              detail: 'Growing deep inside dark desert caves, Fire Seeds radiate fierce magical warmth even after cutting. Potioneers mist chilled spring water across the kernels first, crush the dried husk steadily, and roast exact measure over cedar embers until they glow dull cherry-red rather than white-hot.',
            },
            {
              heading: 'Powdered Graphorn Horn & Density',
              detail: 'Extremely tough and prized above gold in mountain apothecaries, powdered grey Graphorn horn gives the emerald brew its stabilizing mineral anchor. Crush the horn to flour-fine consistency—a single gritty lump scorches at the pewter bottom and ruins emerald clarity.',
            },
            {
              heading: 'Billywig Stings & Chizpurfle Balance',
              detail: 'Dried sapphire Billywig stings deliver brisk magical acceleration to force the neutralizing bond through sluggish bloodstreams, while pulverized Chizpurfle carapaces absorb stray residual sparks. Pairing opposite properties exemplifies master alchemical balancing.',
            },
            {
              heading: 'Limits Against Unknown Blended Toxins',
              detail: 'Crucially, even the Antidote to Uncommon Poisons covers recognized exotic venoms rather than sinister multi-toxin cocktails brewed in secret. Whenever poison symptoms mix conflicting chills and fevers, Golpalott’s Third Law demands separating every base toxin individually.',
            },
          ],
          pitfall: {
            mistake: 'Tossing unchilled Fire Seeds straight into dry stone mortars or mistaking cloudy moss-green sludge for finished emerald clarity.',
            correction: 'Verify cool handling of every Fire Seed first, grind Graphorn horn to silk powder, and simmer strictly until bright emerald sheen surfaces.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Inspect Mortar Grind Grades',
              command: '/me bends beside N.E.W.T. workstations rubbing dried sample powders between gloved fingers to test silkiness',
            },
            {
              label: 'Challenge Antidote Triage',
              command: '/me holds up three colored poison cards—Common Bite, Exotic Scorpion Venom, and Mystery Blend—to drill rapid antidote picks',
            },
          ],
          activityTitle: 'Exotic Toxicology Reagent & Triage Bench',
          setup: 'Working cleanly in pairs over three minutes, sequence the prep safety steps for Fire Seeds and Graphorn horn, then classify three emergency poisoning cases accurately.',
          steps: [
            'Order the four uncommon reagents safely by preparation temperature—explaining why Fire Seeds require cooling then controlled roasting before addition.',
            'Grind harmless chalk proxy until zero grit remains beneath your thumb, demonstrating the exact fineness required for Graphorn horn.',
            'Triage three emergency slates accurately between Bezoar, Antidote to Common Poisons, Antidote to Uncommon Poisons, and Golpalott analysis.',
          ],
          stretchChallenge: 'Explain why Billywig stings lend upward vitality to a heavy mineral antidote without inducing hazardous levitation side effects inside the brew.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cap Chilled Fire Seed Jar',
              command: '/me seals the chilled Fire Seed jar securely inside its lead-lined rack beside the emerald antidote phial',
            },
          ],
          reviewQA: [
            {
              question: 'Name three core ingredients required to brew the Antidote to Uncommon Poisons.',
              answer: 'Fire Seeds, powdered Graphorn horn, dried Billywig stings, and Chizpurfle carapaces (any three).',
            },
            {
              question: 'When does even the Antidote to Uncommon Poisons fail, forcing St Mungo’s potioneers to apply Golpalott’s Third Law?',
              answer: 'When a victim has ingested a complex, secret blended poison mixing multiple toxins rather than a single recognized exotic venom.',
            },
          ],
          homework: 'Write a detailed six-inch dungeon bench sheet contrasting ingredient prep, thermal risk, and medical scope across Common vs. Uncommon Antidotes.',
          takeaway: 'When standard remedies fail against exotic venom, fire-seed heat, fine Graphorn powder, and steady judgment bridge the margin of life.',
        },
      },
      {
        id: 'po-57-7',
        title: 'Draught of Peace & Heliotrope Precision',
        canon: 'O.W.L. / N.E.W.T. Bridge · Powdered Moonstone & Syrup of Hellebore',
        opening: {
          meCommands: [
            {
              label: 'Watch Silver Vapor Drift',
              command: '/me gestures toward thick, velvety clouds of pearly silver vapor rolling quietly over the lip of a balanced pewter cauldron',
            },
          ],
          hook: 'When a student finishes O.W.L.s or arrives at St Mungo’s trembling from acute grief or shock, Healers turn to this thick silver-smoking brew: the Draught of Peace. Yet few bridge potions punish sloppy sequence or hurried droppers as harshly as this one. One extra drop of syrup of hellebore turns soothing tranquility into a dark, irreversible coma.',
          context: 'Bridging O.W.L. precision into N.E.W.T. accountability, students master strict sequential addition and read diagnostic smoke color under pressure.',
          warmupPrompt: {
            question: 'What happens if a flustered potioneer lets a single extra drop of syrup of hellebore slip into the Draught of Peace?',
            answer: 'The excess hellebore deepens sedation catastrophically, plunging the drinker into a heavy, irreversible sleep.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Line Up Sequence Dishes',
              command: '/me sets glowing powdered moonstone, viscous syrup of hellebore, and powdered porcupine quills in strict left-to-right order',
            },
          ],
          points: [
            {
              heading: 'Strict Three-Step Sequence',
              detail: 'Draught of Peace demands uncompromising order: powdered moonstone enters first to turn the liquid green, syrup of hellebore follows to calm nervous tension, and powdered porcupine quills bind the mix last.',
            },
            {
              heading: 'Velvety Silver Vapor Standard',
              detail: 'Once the final stirs and simmer heat settle properly, thick silver-white steam blankets the cauldron surface without popping or hissing. That dense metallic sheen confirms full emotional stabilization.',
            },
            {
              heading: 'Heliotrope and Hellebore Danger',
              detail: 'Syrup of hellebore carries powerful narcotic toxicity alongside its calming benefit. Miscounting drops—or pouring without resting the pipette—pushes the finished draught past tranquil relief into fatal coma.',
            },
            {
              heading: 'Dark-Grey Over-Simmer Warning',
              detail: 'Allowing the flame to run hot after adding moonstone and hellebore turns the solution dark grey and triggers acrid black smoke. Such a batch cannot be rescued with extra quills and must be vanished safely.',
            },
          ],
          pitfall: {
            mistake: 'Reversing ingredient order, overheating past simmer, or squeezing an extra drop of syrup of hellebore.',
            correction: 'Lay out dishes strictly in addition order, drop burner height before hellebore enters, and verify pure silver vapor before bottling.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Mask Sequence Labels',
              command: '/me turns three covered ingredient bowls around on the front desk, challenging students to reconstruct exact entry order from texture alone',
            },
            {
              label: 'Test Sequence Recall',
              command: '/me walks past the benches calling on pairs rapidly for the exact order, color shifts, and failure smoke cues',
            },
          ],
          activityTitle: 'Sequence Lock & Coma-Prevention Drill',
          setup: 'Students practice rapid verbal sequence checks and diagnose simulated dark-grey smoke failures without hesitation.',
          steps: [
            'Recite aloud the exact three-step ingredient sequence—powdered moonstone, syrup of hellebore, powdered porcupine quills—and the stir/heat cue between each.',
            'Inspect a simulated failure card showing dark grey liquid and black smoke, identifying over-simmering as the cause.',
            'Demonstrate steady glass-pipette bracing for syrup of hellebore so zero accidental double-drops occur.',
          ],
          stretchChallenge: 'Why is a clear, steady exam temperament practically essential before attempting high-risk sedatives like the Draught of Peace?',
        },
        closing: {
          meCommands: [
            {
              label: 'Cap the Silver Pot',
              command: '/me settles a slate lid cleanly over the silver-steaming cauldron and returns the viscous hellebore syrup to locked storage',
            },
          ],
          reviewQA: [
            {
              question: 'In what exact order must powdered moonstone, syrup of hellebore, and powdered porcupine quills enter the cauldron?',
              answer: 'Powdered moonstone first, syrup of hellebore second, and powdered porcupine quills third.',
            },
            {
              question: 'What tragic consequence follows adding too much syrup of hellebore to the Draught of Peace?',
              answer: 'It puts the drinker into a heavy, irreversible sleep or coma.',
            },
          ],
          homework: 'Draw a clean sequence flowchart for the Draught of Peace marking color transitions, target silver vapor, and failure cues.',
          takeaway: 'Peace in the bottle requires iron discipline at the bench—keep sequence exact and hellebore strictly counted.',
        },
      },
      {
        id: 'po-57-8',
        title: 'Skele-Gro & Blood-Replenishing Potion',
        canon: 'St Mungo’s Trauma Staples · Linfred of Stinchcombe',
        opening: {
          meCommands: [
            {
              label: 'Display Trauma Ward Bottles',
              command: '/me sets a skull-topped bottle of Skele-Gro beside a deep ruby-crimson flask of Blood-Replenishing Potion on the oak lectern',
            },
          ],
          hook: 'Every Quidditch seeker and Auror trainee knows both of these silhouettes by heart—and dreads the night they ever need a cup. Skele-Gro regrows vanished or shattered bones over roughly eight agonizing hours, while Blood-Replenishing Potion restores dangerous blood loss within minutes. Both trace their healing roots to wizarding trauma craft perfected across centuries, and both burn like molten iron going down.',
          context: 'N.E.W.T. students study St Mungo’s front-line trauma pharmacology, pairing bone-regeneration timelines with safe post-dose patient restraint.',
          warmupPrompt: {
            question: 'Why do Hogwarts Healers routinely keep patients under close observation—and often pair mild pain relief—after administering Skele-Gro?',
            answer: 'Regrowing shattered or vanished bones takes roughly eight painful hours, and fragile new bone fractures easily if patients move prematurely.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Examine Ruby Clarity',
              command: '/me holds the crimson Blood-Replenishing flask before a candle flame to confirm rich, translucent ruby clarity without clots',
            },
          ],
          points: [
            {
              heading: 'Linfred’s Bone-Growing Legacy',
              detail: 'The earliest precursor to modern Skele-Gro originated in the twelfth-century workshop of Linfred of Stinchcombe, the same healer behind early Pepperup. Centuries of refinement turned his soothing bone-mending salves into fast-acting skeletal regeneration.',
            },
            {
              heading: 'Eight-Hour Skeletal Regrowth',
              detail: 'Skele-Gro stimulates rapid calcium and magical tissue growth across roughly eight hours to rebuild shattered or vanished bones. The intense burning throat sensation announces rapid uptake, followed by deep overnight aching.',
            },
            {
              heading: 'Blood-Replenishing Trauma Action',
              detail: 'Glowing a deep, velvety ruby red, Blood-Replenishing Potion replaces severe hemorrhage quickly following dark curses or splinching accidents. Unlike simple iron tonics, it restores balanced blood volume rapidly without clotting hazards.',
            },
            {
              heading: 'Post-Dose Ward Restraint',
              detail: 'Newly regenerated bone remains softer than mature skeleton until setting fully after the eight-hour window. Rushing a player back onto a broomstick or into physical combat before medical clearance invites immediate re-fracture.',
            },
          ],
          pitfall: {
            mistake: 'Allowing recovering patients to resume heavy activity once pain eases midway through Skele-Gro regrowth, or misjudging blood-loss timing.',
            correction: 'Enforce full overnight rest until bone hardening finishes, pair safe comfort care when cleared, and monitor pulse steadily during blood replenishment.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Outline Trauma Chart',
              command: '/me pins a Hospital Wing trauma intake chart showing a vanished forearm bone alongside severe splinching blood-loss notes',
            },
            {
              label: 'Review Triage Plans',
              command: '/me circulates among student pairs evaluating how they sequence Blood-Replenishing stabilization ahead of eight-hour Skele-Gro recovery',
            },
          ],
          activityTitle: 'St Mungo’s Trauma Triage & Ward Protocol',
          setup: 'Upper-year pairs receive a simulated pitch-or-duel injury case involving both heavy blood loss and a vanished wrist bone, planning immediate vs overnight potion care.',
          steps: [
            'Prioritize Blood-Replenishing Potion first to halt acute shock from blood loss, explaining why circulation stabilizes life before bone regrowth begins.',
            'Calculate the roughly eight-hour Skele-Gro regrowth window and establish when the patient may safely grip a broom or wand again.',
            'Note two symptoms—fierce throat burn and deep overnight aching—so the patient knows the medicine is working properly.',
          ],
          stretchChallenge: 'Why must a Healer verify that zero jagged bone splinters remain misaligned inside a limb before pouring Skele-Gro?',
        },
        closing: {
          meCommands: [
            {
              label: 'Rack Trauma Bottles',
              command: '/me replaces the skull-topped Skele-Gro bottle beside the crimson Blood-Replenishing flask inside the Hospital Wing reserve crate',
            },
          ],
          reviewQA: [
            {
              question: 'Who created the earliest twelfth-century ancestor of modern Skele-Gro?',
              answer: 'Linfred of Stinchcombe.',
            },
            {
              question: 'Roughly how long does Skele-Gro require to regrow vanished bones, and why is bed rest mandatory during that period?',
              answer: 'Roughly eight painful hours, during which fresh bone remains fragile and prone to fracture if strained early.',
            },
          ],
          homework: 'Compile a St Mungo’s Trauma Inventory comparing Skele-Gro and Blood-Replenishing Potion by color, action window, and patient-care warnings.',
          takeaway: 'Healing trauma magic buys back bone and blood at steep physical cost—stabilize circulation first and protect the eight-hour mend.',
        },
      },
      {
        id: 'po-57-9',
        title: 'Golpalott’s Third Law',
        canon: 'N.E.W.T. Apothecary Compendium · Compound Poison Antidotes',
        opening: {
          meCommands: [
            {
              label: 'Underline Law on Slate',
              command: '/me chalks Golpalott’s Third Law cleanly across the slate board and underlines the words "MORE than the sum" twice',
            },
          ],
          hook: 'If a dark wizard spikes your goblet with three poisons at once, common sense tempts a novice to dump three individual antidotes into a single cup and stir. Do that in a real poisoning, and your victim dies while those three antidotes fizz uselessly against each other. Golpalott’s Third Law governs every compound poison in N.E.W.T. toxicology—and shows why sometimes the smartest master still reaches for a goat’s stomach stone.',
          context: 'As one of the toughest theoretical hurdles on the N.E.W.T. examination, Golpalott’s Third Law unites diagnostic charmwork, toxin separation, and emergency triage.',
          warmupPrompt: {
            question: 'Which specific diagnostic spell lets a potioneer identify the separate individual poisons hidden inside a blended mixture?',
            answer: 'Scarpin’s Revelaspell.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Set Four-Vial Diagram',
              command: '/me arranges one dark blended-poison phial beside three clear separation vials and a tiny brass bottle of binding agent',
            },
          ],
          points: [
            {
              heading: 'Synergy Beyond Simple Sums',
              detail: 'Golpalott’s Third Law states that the antidote for a blended poison is equal to more than the sum of the antidotes for each separate component. Mixed toxins interact chemically, creating new compound hazards simple antidote cocktails miss.',
            },
            {
              heading: 'Scarpin’s Revelaspell Separation',
              detail: 'Before brewing a single drop of counter-agent, the potioneer casts Scarpin’s Revelaspell across a sample of the poison. This diagnostic charm separates the dark blend visually into its distinct constituent toxins.',
            },
            {
              heading: 'Counter, Then Bind Together',
              detail: 'Once isolated, the potioneer identifies or brews the specific antidote targeting each individual component. Finally, a carefully chosen binding agent unites those separate counter-measures into one stable compound antidote.',
            },
            {
              heading: 'The Emergency Bezoar Override',
              detail: 'Applying Golpalott’s Third Law accurately takes precious minutes and steady laboratory equipment. When an unconscious victim has mere seconds left to live, bypass theoretical analysis immediately and force a bezoar down their throat.',
            },
          ],
          pitfall: {
            mistake: 'Trying to mix off-the-shelf antidotes blindly without casting Scarpin’s Revelaspell or adding a binding agent.',
            correction: 'Run Scarpin’s Revelaspell first when time permits, add an appropriate binding agent after countering parts, and grab a bezoar immediately in acute collapse.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Cast Mock Diagnostic Arc',
              command: '/me sweeps a wand lightly over a dark ink-water sample phial, gesturing cleanly to model Scarpin’s Revelaspell separation',
            },
            {
              label: 'Challenge N.E.W.T. Decisions',
              command: '/me moves between sixth- and seventh-year tables, firing sudden time-limit twists ("victim turns pale now!") to test triage judgment',
            },
          ],
          activityTitle: 'Compound Poison Breakdown & Triage Switch',
          setup: 'Upper-year pairs trace the four-step Golpalott response on a sample goblet, then pivot immediately when the professor declares an acute collapse.',
          steps: [
            'State Golpalott’s Third Law accurately in your own words and explain why mixing three raw antidotes fails chemically.',
            'Walk through the laboratory sequence: cast Scarpin’s Revelaspell, counter each isolated toxin, and unite them with a binding agent.',
            'Pivot cleanly on the professor’s sudden collapse cue, abandoning slow lab analysis to administer an immediate emergency bezoar.',
          ],
          stretchChallenge: 'What rare scenario could render even the emergency bezoar override useless on a compound poison, forcing urgent Phoenix-tear or St Mungo’s care?',
        },
        closing: {
          meCommands: [
            {
              label: 'Clear Separation Vials',
              command: '/me racks the dark blend and three clear separation phials neatly in brass holders and erases half the chalk diagram',
            },
          ],
          reviewQA: [
            {
              question: 'Why is Golpalott’s Third Law tested so heavily on N.E.W.T. Potions examinations?',
              answer: 'Because real-world curses and assassinations often blend multiple toxins, requiring diagnostic separation, targeted counters, and chemical binding.',
            },
            {
              question: 'When time runs out and no lab analysis is possible, what immediate action overrides Golpalott’s Third Law?',
              answer: 'Shoving a bezoar straight down the poisoning victim’s throat.',
            },
          ],
          homework: 'Write a structured N.E.W.T. study sheet breaking down Golpalott’s Third Law, Scarpin’s Revelaspell, binding agents, and the bezoar rule.',
          takeaway: 'Blended poisons demand more than simple sums—separate, counter, bind when you have minutes, and reach for a bezoar when you have seconds.',
        },
      },
      {
        id: 'po-57-10',
        title: 'Elixir to Induce Euphoria & Peppermint Counter',
        canon: 'N.E.W.T. Apothecary Compendium · Sunshine-Yellow Brew',
        opening: {
          meCommands: [
            {
              label: 'Place Peppermint Beside Gold',
              command: '/me lays a crisp green sprig of fresh peppermint beside a radiant, sunshine-yellow cauldron glowing softly in the dim dungeon',
            },
          ],
          hook: 'Step near this sunshine-yellow brew and you will swear the whole dungeon feels lighter—until someone nearby bursts into opera and starts tweaking people’s noses. The Elixir to Induce Euphoria lifts dark spirits with warm, bubbling cheer without forging false romantic obsession. Even so, only one simple garden sprig separates genuine comfort from comical excess.',
          context: 'Closing the N.E.W.T. curriculum, students compare mood-elevating pharmacology against Amortentia and appreciate how targeted botanicals tame troublesome side effects.',
          warmupPrompt: {
            question: 'What simple aromatic herb do senior N.E.W.T. potioneers add at the end to curb excessive singing and compulsive nose-tweaking?',
            answer: 'A fresh sprig of peppermint.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare Yellow vs Pearlescent',
              command: '/me lifts a sunlit yellow sample phial beside a sketch of Amortentia’s mother-of-pearl sheen to highlight emotional differences',
            },
          ],
          points: [
            {
              heading: 'Radiant Sunshine-Yellow Formula',
              detail: 'Elixir to Induce Euphoria draws on Shrivelfig, porcupine quills, wormwood, and Sopophorous bean juice. When heat and stirring hold true, the finished brew gleams clear, luminous sunshine-yellow.',
            },
            {
              heading: 'The Peppermint Counter',
              detail: 'Unmodified textbook recipes leave drinkers giggling loudly, singing off-key, and tweaking nearby noses without restraint. Dropping in a measured sprig of fresh peppermint smooths away those erratic impulses while keeping gentle joy intact.',
            },
            {
              heading: 'Cheer vs Obsessive Fixation',
              detail: 'Unlike Amortentia, which shackles a victim’s free will onto a single target, Euphoria produces broad, warm-hearted buoyancy. Even so, artificial bliss still clouds serious judgment and remains regulated for clinical mood care.',
            },
            {
              heading: 'Avoiding Sopophorous Overheating',
              detail: 'Overheating the Sopophorous base dulls the sunlit gold hue into muddy ochre and flips peaceful cheer into jittery restlessness. Keep flames low once the bean juice enters near the end.',
            },
          ],
          pitfall: {
            mistake: 'Forgetting the peppermint counter-sprig or running the burner too fiercely after Sopophorous bean juice enters.',
            correction: 'Lower heat cleanly before adding Sopophorous juice, wait for pure sunshine-yellow radiance, and finish with one crisp peppermint sprig.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Distribute Peppermint Stems',
              command: '/me hands a single crisp peppermint leaf to each bench pair so students can inspect fresh aroma versus dried extracts',
            },
            {
              label: 'Evaluate Final Formulations',
              command: '/me circulates around the N.E.W.T. benches, reviewing pairs’ final comparisons of mood brews versus mind-control potions',
            },
          ],
          activityTitle: 'Side-Effect Taming & N.E.W.T. Synthesis',
          setup: 'Upper-year pairs complete a side-by-side synthesis comparing Euphoria, Amortentia, and Calming Draught for emotional control, side effects, and ethical regulation.',
          steps: [
            'List the four core ingredients of Elixir to Induce Euphoria and identify which heat error dulls its sunshine-yellow color.',
            'Explain how peppermint acts as an active side-effect damper here—contrasting with its sobbing-trigger hazard in Calming Draught.',
            'Summarize in two sentences why Euphoria remains ethically safer than Amortentia yet still requires clinical restraint.',
          ],
          stretchChallenge: 'Why does the exact same herb—peppermint—rescue Euphoria from side effects yet ruin Calming Draught if miscounted by one drop?',
        },
        closing: {
          meCommands: [
            {
              label: 'Dim Dungeon Torches',
              command: '/me settles a glass dome over the glowing sunshine-yellow cauldron and taps the lectern once to dismiss the N.E.W.T. class',
            },
          ],
          reviewQA: [
            {
              question: 'What exact color confirms a properly finished Elixir to Induce Euphoria?',
              answer: 'Clear, radiant sunshine-yellow.',
            },
            {
              question: 'Which simple herb curbs the potion’s classic excessive singing and nose-tweaking side effects?',
              answer: 'A fresh sprig of peppermint.',
            },
          ],
          homework: 'Compile a final N.E.W.T. summary sheet comparing Elixir to Induce Euphoria, Calming Draught, and Amortentia across ingredients, hue, and ethics.',
          takeaway: 'True master potioneers know when one humble leaf tames a brilliant cauldron—craft balances power with grace.',
        },
      },
    ],
  },
};
