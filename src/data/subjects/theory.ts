import type { SubjectCurriculum } from '../../types/curriculum';

export const THEORY_CURRICULUM: SubjectCurriculum = {
  id: 'theory',
  name: 'Magical Theory',
  shortName: 'Theory',
  tagline: 'Foundational laws of magic, Ollivander wandlore, and the architecture of spellcraft',
  years: {
    y12: [
      {
        id: 'mt-12-1',
        title: 'The Fundamental Laws of Magic',
        canon: 'Magical Theory Compendium · The Four Pillars',
        opening: {
          meCommands: [
            {
              label: 'Hold Up Theory Text',
              command: '/me lifts a worn clothbound treatise on Magical Theory above the lectern',
            },
            {
              label: 'Draw Four Glowing Pillars',
              command: '/me traces four tall golden pillars across the slate chalkboard: Intent, Willpower, Wand Arc, and Incantation',
            },
          ],
          hook: 'Every September, new students walk into Hogwarts convinced that magic is nothing more than waving a polished stick and shouting Latin at the ceiling. If that were true, a parrot holding an ash twig could brew tea and turn teacups into tortoises! Centuries of Hogwarts theorists proved that wandwork without inner alignment collapses into harmless sparks.',
          context: 'For first- and second-years, the Four Pillars of Spellcraft are the foundation beneath every charm, jinx, and transfiguration you will learn until your O.W.L.s.',
          warmupPrompt: {
            question: 'Which of the Four Pillars fails first if a student shouts "Lumos!" perfectly while daydreaming about treacle tart?',
            answer: 'Clear intent—and with it focused willpower—because the mind has drifted away from lighting the wand tip.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate Weak vs. Focused Spark',
              command: '/me produces a dull orange sputter while gazing out the window, then snaps into focus for a crisp silver gleam',
            },
          ],
          points: [
            {
              heading: 'The First Law: Mind Over Wand',
              detail: 'The First Law of Magical Theory teaches that magic responds to the disciplined mind first and the wand second. Your ash or holly wand does not invent spells on its own; it acts as a finely carved conduit for an already-formed magical thought.',
            },
            {
              heading: 'Intent and Focused Willpower',
              detail: 'Intent defines the exact outcome you want—light, lift, or mend—while willpower supplies the steady mental push that carries the effect through. When either wavers, even a textbook wrist flick dissolves into aimless smoke or a brief fizzle.',
            },
            {
              heading: 'Incantation and Wand Geometry',
              detail: 'Spoken syllables and wand arcs act like rails guiding raw willpower toward a repeatable result. Precision in pronunciation and movement keeps a spell clean so it neither splashes sideways nor stalls halfway.',
            },
            {
              heading: 'Harmony Over Raw Force',
              detail: 'Young witches and wizards often try to shout louder when a spell refuses to work, mistakenly treating magic like a shouting match. Aligning all four pillars calmly lets a eleven-year-old produce cleaner spellwork than an older wizard forcing a sloppy cast.',
            },
          ],
          pitfall: {
            mistake: 'Treating Latin words and wrist flicks as a mechanical recipe while letting your thoughts wander to dinner or Quidditch.',
            correction: 'Pause for one steady breath before lifting your wand, picture the exact result clearly in your mind, and align your voice and wrist to that single image.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Model Four-Pillar Check',
              command: '/me taps each chalkboard pillar in turn before lighting a brass candle on the desk with a calm, measured whisper',
            },
            {
              label: 'Circulate During Pillar Audit',
              command: '/me walks down the center aisle, listening closely as pairs diagnose broken spell examples on their slates',
            },
          ],
          activityTitle: 'The Four-Pillar Diagnostic Drill',
          setup: 'Pair up at your desks with a clean piece of parchment. Over the next three minutes, you will diagnose deliberately flawed casts and rebuild them using the Four Pillars of Spellcraft.',
          steps: [
            'Partner A mimics a flawed cast—either mumbling the incantation, rushing the wand arc, or gazing blankly at the ceiling during intent.',
            'Partner B names the exact pillar that collapsed and explains what the First Law of Magic predicts will happen to the spell.',
            'Switch roles, then both partners recite the four pillars in sequence before executing one dry, silent wand alignment aimed at their desk candle.',
          ],
          stretchChallenge: 'Advanced pairs may invent a fifth-year classroom mishap—such as a misfired Levitation or Mending Charm—and trace how two failing pillars compounded the mistake.',
        },
        closing: {
          meCommands: [
            {
              label: 'Extinguish Chalk Pillars',
              command: '/me taps the slate gently, letting the four golden chalk pillars fade cleanly into dust',
            },
          ],
          reviewQA: [
            {
              question: 'According to the First Law of Magic, what does magic obey before the wand?',
              answer: 'The caster’s focused thought and clear intent.',
            },
            {
              question: 'Name all four pillars required for reliable textbook spellwork.',
              answer: 'Clear intent, focused willpower, precise wand movement, and accurate incantation.',
            },
          ],
          homework: 'Copy the Four Pillars of Spellcraft into the front flyleaf of your Theory notebook and write two sentences noting which pillar feels hardest for you personally.',
          takeaway: 'Every reliable spell begins in a quiet, decided mind long before a single syllable leaves your lips.',
        },
      },
      {
        id: 'mt-12-2',
        title: 'Wandlore Basics: The Three Supreme Cores',
        canon: 'Ollivanders Est. 382 B.C. · Phoenix, Dragon, Unicorn',
        opening: {
          meCommands: [
            {
              label: 'Unveil Velvet Core Trays',
              command: '/me lifts a velvet cloth from three cedar trays holding a silver tail hair, a scarlet feather, and a dried dragon heartstring',
            },
            {
              label: 'Write Ollivander Maxim',
              command: '/me chalks the ancient Ollivander shop maxim across the board: "The wand chooses the wizard"',
            },
          ],
          hook: 'Think back to that quiet, dusty afternoon in Diagon Alley when the master wandmaker of Ollivanders slid narrow boxes off towering shelves until one finally sent warm sparks curling from your fingertips. Why did ten other finely carved wands lie dead in your palm before that single one answered? Because inside every great British wand beats one of three Supreme Cores.',
          context: 'As first- and second-years, understanding your wand’s core helps you work with its natural temperament rather than blaming yourself—or your wand—when new magic feels stubborn.',
          warmupPrompt: {
            question: 'Which of the Three Supreme Cores is famed for the deepest loyalty and steadiest resistance to the Dark Arts?',
            answer: 'Unicorn hair, which produces the most consistent magic and rarely turns readily toward Dark spellwork.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare Core Samples',
              command: '/me holds each velvet tray briefly toward the lantern light so students can study the shimmer of hair, feather, and sinew',
            },
          ],
          points: [
            {
              heading: 'Unicorn Hair Steadiness',
              detail: 'Unicorn hair yields the most consistent magic of all three cores, suffering fewest fluctuations and blockages during early schooling. It forms a deep, devoted bond with its original owner and resists turning toward the Dark Arts.',
            },
            {
              heading: 'Dragon Heartstring Power',
              detail: 'Dragon heartstring produces wands with the greatest raw magical power and the capacity for dramatic, flamboyant spells. These wands learn remarkably quickly, though they can be temperamental and shift allegiance more easily if won in combat.',
            },
            {
              heading: 'Phoenix Feather Range',
              detail: 'Rarest of the three Supreme Cores, phoenix feather commands the widest range of magic, though it takes longer to reveal its full depth than dragon or unicorn cores. Picky about whom it chooses, a phoenix-cored wand occasionally acts on its own initiative in crisis.',
            },
            {
              heading: 'Why Borrowed Wands Lag',
              detail: 'Because wand and wizard learn side by side, an unmatched or borrowed wand lacks that mutual history and subtly resists its temporary holder. Never judge your true magical progress by results cast through someone else’s wood and core.',
            },
          ],
          pitfall: {
            mistake: 'Borrowing a friend’s wand during practice and concluding you have no talent for magic because the spells turn sluggish.',
            correction: 'Always practice with your own chosen wand—or if yours is damaged, seek a proper replacement rather than forcing borrowed wood to obey.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Demonstrate Core Traits',
              command: '/me taps each core tray in turn, conjuring a steady silver ribbon, a bold crimson spark, and a tall golden arc',
            },
            {
              label: 'Check Student Core Notes',
              command: '/me pauses beside benches to hear students match famous casting strengths to unicorn, dragon, and phoenix cores',
            },
          ],
          activityTitle: 'Ollivander’s Matchmaker Table',
          setup: 'Using your own wand profile (or a sample apprentice profile on the slate), work with your neighbor for three minutes to match caster habits to the Three Supreme Cores.',
          steps: [
            'Call out the three hallmark traits aloud with your partner: "Most consistent," "Greatest raw power," and "Widest range and pickiest."',
            'Link each hallmark to its correct Supreme Core and note one potential quirk or drawback a young caster must respect.',
            'Examine your own wand quietly on the desk and discuss one habit—patience, boldness, or curiosity—that suits its temperament.',
          ],
          stretchChallenge: 'Students who finish early may predict what difficulties a bold, impatient duelist might face if paired unexpectedly with a slow-blooming phoenix feather core.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cover Velvet Core Trays',
              command: '/me drapes the dark velvet cloth neatly back over the three core trays and secures the cedar latches',
            },
          ],
          reviewQA: [
            {
              question: 'Why do you usually get poorer results when borrowing a classmate’s wand?',
              answer: 'Wands bond and learn specifically with their chosen wizard, so borrowed wands resist unfamiliar casters and yield weaker, less predictable magic.',
            },
            {
              question: 'Which Supreme Core learns fastest and yields the greatest raw power, despite being temperamental?',
              answer: 'Dragon heartstring.',
            },
          ],
          homework: 'Draw a three-column comparison chart of Unicorn Hair, Dragon Heartstring, and Phoenix Feather, noting strength, quirk, and loyalty for each.',
          takeaway: 'A wand is not an ordinary tool; it is a lifelong partner whose core temperament shapes how your magic grows.',
        },
      },
      {
        id: 'mt-12-3',
        title: 'Accidental Magic & The Trace',
        canon: 'Decree for the Reasonable Restriction of Underage Sorcery (1875)',
        opening: {
          meCommands: [
            {
              label: 'Chalk 1875 Decree Header',
              command: '/me writes "1875 DECREE · AGE 17" in bold white chalk beside a quick sketch of a startled child bouncing off garden stones',
            },
            {
              label: 'Set Brass Owl Seal',
              command: '/me sets a miniature brass Ministry warning seal on the lectern, letting its wax-red crest catch the torchlight',
            },
          ],
          hook: 'Think back to the years before your Hogwarts letter arrived by owl. Perhaps you turned a strict aunt’s wig bright canary yellow, vanished the glass pane of a zoo enclosure, or bounced unharmed down a steep staircase when you ought to have scraped your knees. Why didn’t Ministry Aurors knock on your front door the very next morning?',
          context: 'First- and second-years are all bound by the Trace during summer holidays, so knowing how the 1875 Decree actually works keeps you safe from embarrassing Ministry warning owls.',
          warmupPrompt: {
            question: 'Why does the Ministry never punish a seven-year-old for turning a teacher’s hair blue or floating onto a school roof?',
            answer: 'Because pre-Hogwarts accidental magic is involuntary and uncontrollable, sparked by strong emotion rather than deliberate wandwork.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Show Trace Ripple Map',
              command: '/me taps a parchment map of Britain where tiny amber rings pulse over scattered wizarding villages and suburbs',
            },
          ],
          points: [
            {
              heading: 'Involuntary Childhood Flares',
              detail: 'Before age eleven, magic flares spontaneously during intense fear, anger, embarrassment, or sudden joy—often protecting the child from harm. Because young children lack conscious wand control, the Ministry recognizes these bursts as non-punishable accidents.',
            },
            {
              heading: 'The 1875 Restriction Decree',
              detail: 'Passed in 1875, the Decree for the Reasonable Restriction of Underage Sorcery forbids deliberate magic outside school by anyone under seventeen. Its chief purpose is preserving the International Statute of Secrecy around Muggle neighbors.',
            },
            {
              heading: 'How the Trace Detects Magic',
              detail: 'The Ministry’s Trace monitors magical activity in the immediate vicinity of an underage witch or wizard, rather than reading the exact caster’s name. Once a witch or wizard turns seventeen, the Trace breaks naturally and permanently.',
            },
            {
              heading: 'Enforcement in Wizarding Homes',
              detail: 'Because the Trace cannot tell whether a spell in an all-wizarding household came from a parent or a twelve-year-old, the Ministry relies on parents to enforce holiday rules at home. In Muggle households, however, any magic detected nearby points straight to the underage student.',
            },
          ],
          pitfall: {
            mistake: 'Assuming the Trace only notices spells cast by your own wand, or believing a borrowed wand hides holiday casting in a Muggle neighborhood.',
            correction: 'Remember that the Trace flags any spellwork performed near an underage wizard, regardless of who held the wand—keep wands safely packed until September.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present Holiday Scenarios',
              command: '/me flips open a Ministry casebook and reads three summer holiday incidents aloud to the benches',
            },
            {
              label: 'Hear Student Verdicts',
              command: '/me moves between rows, questioning pairs on whether each holiday incident triggers a formal Ministry warning',
            },
          ],
          activityTitle: 'Improper Use of Magic Tribunal',
          setup: 'For the next three minutes, act as clerks in the Improper Use of Magic Office reviewing three borderline holiday reports on your parchment.',
          steps: [
            'Case 1: An eight-year-old Muggle-born shrinks an ugly sweater in panic. Decide with your partner whether this brings a warning letter and state why.',
            'Case 2: A twelve-year-old living in an all-wizarding village casts Lumos under the bedsheets. Explain why the Ministry may miss it—and who is meant to enforce the law.',
            'Case 3: A visiting adult cousin casts a Hover Charm inside a Muggle-born second-year’s kitchen. Predict what the Trace detects and who receives the owl.',
          ],
          stretchChallenge: 'Consider why the Ministry still cannot use the Trace inside Hogwarts itself, and explain how castle resonance masks individual underage casts.',
        },
        closing: {
          meCommands: [
            {
              label: 'Stamp Casebook Closed',
              command: '/me closes the Ministry casebook with a crisp thud and wipes the 1875 Decree heading from the slate',
            },
          ],
          reviewQA: [
            {
              question: 'At what exact age does the Ministry’s Trace break automatically?',
              answer: 'Age seventeen, when a witch or wizard comes of age.',
            },
            {
              question: 'Why must wizarding parents police underage magic inside their own homes?',
              answer: 'Because the Trace detects magic cast near an underage child rather than identifying which specific person cast the spell.',
            },
          ],
          homework: 'Write a four-sentence summary of the 1875 Decree explaining why accidental magic is pardoned while deliberate holiday wandwork is restricted.',
          takeaway: 'Before eleven, magic erupts to protect you; after eleven, the Trace asks you to protect the wizarding world’s secrecy until seventeen.',
        },
      },
      {
        id: 'mt-12-4',
        title: 'Incantation Pronunciation & Wand Arcs',
        canon: 'Foundational Theory · Precision Geometry',
        opening: {
          meCommands: [
            {
              label: 'Sketch Wizard Baruffio',
              command: '/me draws a hasty chalk sketch of a flat-hatted wizard pinned beneath an enormous, baffled buffalo',
            },
            {
              label: 'Trace Three Air Shapes',
              command: '/me sweeps a bare willow pointer through the air in a crisp jab, a broad arc, and a neat swish-and-flick',
            },
          ],
          hook: 'Every first-year eventually hears the cautionary tale of poor Wizard Baruffio, who tried to cast a delicate charm, mispronounced an "f" as an "s," and promptly found himself flat on the flagstones with a full-grown buffalo sitting squarely on his chest. Baruffio survived to tell the tale—mostly so professors could remind you that single letters and wand angles are never trivial.',
          context: 'First- and second-years build lifelong wand habits right now; correcting sloppy vowels and wild wrist slashes early saves years of misfires before O.W.L. practicals.',
          warmupPrompt: {
            question: 'Why can swapping a single consonant—like Wizard Baruffio saying "s" instead of "f"—drastically change a spell’s outcome?',
            answer: 'Because incantation syllables act as mental tuning forks; altering a sound shifts the mental anchor and warps how the magic channels.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Contrast Jab vs. Sweep',
              command: '/me slices the wand cleanly in a tight forward jab, then draws a wide horizontal arc to trace an area shield',
            },
          ],
          points: [
            {
              heading: 'Syllables as Tuning Forks',
              detail: 'Incantation sounds do not command magic through grammar alone; they function like tuned forks that lock your mind onto a specific magical pattern. Slurring a vowel or dropping a crisp consonant blurs that pattern before the spell leaves the wand tip.',
            },
            {
              heading: 'Jabs Concentrate Force',
              detail: 'Sharp, linear wand jabs compress magical energy along a narrow beam toward a single target. Defensive bursts, light flashes, and knockback charms rely on decisive forward jabs rather than lazy circles.',
            },
            {
              heading: 'Sweeps Distribute Coverage',
              detail: 'Wide, unhurried sweeps spread magical energy evenly across a broad surface or space—ideal for warming charms, cleaning waves, and protective domes. Cutting a sweep short leaves gaps at the edges of the effect.',
            },
            {
              heading: 'Slow Muscle Memory Wins',
              detail: 'Practicing a wand arc slowly and silently ten times builds far cleaner muscle memory than frantic, loud waving. Speed develops naturally once your wrist knows the exact path without thinking.',
            },
          ],
          pitfall: {
            mistake: 'Rushing through sloppy, oversized wand slashes at full speed just to finish drills first.',
            correction: 'Slow your wrist to half speed, trace the exact geometry cleanly in the air, and add voice only when the arc stays crisp.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lead Air-Geometry Cadence',
              command: '/me counts out a slow three-beat rhythm while tracing clean geometric arcs in the lantern light',
            },
            {
              label: 'Adjust Student Wand Angles',
              command: '/me walks along the rows, gently steadying over-wide sweeps and reminding students to keep elbows relaxed',
            },
          ],
          activityTitle: 'Dry-Arc Precision & Diction Drill',
          setup: 'Keep your wand silent—no active sparks during this drill. Over three minutes, you will trace three foundational geometries while checking vowel crispness with your partner.',
          steps: [
            'Trace a tight, straight forward jab three times, halting the wand tip cleanly at a single imaginary point without bouncing.',
            'Trace a smooth, wide horizontal sweep across your desk space, keeping your wand tip level from left edge to right edge.',
            'Combine a crisp swish-and-flick with slow spoken syllables ("Win-GAR-dium Levi-O-sa") while your partner watches for slurred consonants or stiff shoulders.',
          ],
          stretchChallenge: 'Students with steady wrists may practice tracing all three shapes—jab, sweep, swish-and-flick—with eyes closed to test true muscle memory.',
        },
        closing: {
          meCommands: [
            {
              label: 'Tap Out Baruffio Sketch',
              command: '/me gives the chalk buffalo a parting tap and lays the wooden pointer neatly beside the inkstand',
            },
          ],
          reviewQA: [
            {
              question: 'What happened to Wizard Baruffio after he mispronounced a single consonant?',
              answer: 'He said "s" instead of "f" and landed flat on the floor with a buffalo on his chest.',
            },
            {
              question: 'How does the magical purpose of a sharp jab differ from a wide sweep?',
              answer: 'A sharp jab focuses magical force into a narrow line, while a wide sweep spreads coverage smoothly across an area.',
            },
          ],
          homework: 'Sketch three clean wand-arc diagrams—jab, sweep, and swish-and-flick—in your Theory notebook and label one spell suited to each shape.',
          takeaway: 'Clean diction tunes the mind, and clean geometry guides the wand; neither can afford carelessness.',
        },
      },
      {
        id: 'mt-12-5',
        title: 'Magical Fatigue & Casting Limits',
        canon: 'Introductory Theory · Mental Stamina',
        opening: {
          meCommands: [
            {
              label: 'Brim Teacup With Pitcher',
              command: '/me pours clear water from a glass pitcher into a china teacup until one extra drop spills over the rim',
            },
            {
              label: 'Set Sandglass Timer',
              command: '/me turns a five-minute brass sandglass on the lectern so pale sand begins trickling down',
            },
          ],
          hook: 'Why can’t a determined first-year stand in the courtyard and cast fifty Levitation Charms back-to-back without stopping? Many beginners assume their magic works like a cauldron that simply runs dry. In truth, your magic doesn’t vanish—your mind and body hit their limit long before the magic ever could.',
          context: 'First- and second-years often push past exhaustion before practical exams; learning to read early fatigue keeps your spellwork crisp and saves you a trip to the Hospital Wing Matron.',
          warmupPrompt: {
            question: 'What is usually the earliest warning sign that you are over-casting during wand practice?',
            answer: 'Spell wobble—trembling levitation, flickering light, and sluggish focus—followed closely by tension behind the eyes.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate Spell Wobble',
              command: '/me flicks a brass thimble upward cleanly, then deliberately lets its hover tremble and dip to mimic tired focus',
            },
          ],
          points: [
            {
              heading: 'Stamina Over Empty Buckets',
              detail: 'Magic inside a witch or wizard does not drain empty like ink from a bottle. What exhausts during prolonged spellwork is mental concentration, willpower, and physical nerve stamina.',
            },
            {
              heading: 'Warning Signs of Overwork',
              detail: 'The earliest signs of magical fatigue are subtle: shaky wand tips, flickering charm light, and slurred syllables. Ignoring those signals invites pounding headaches, dizzy spells, miscasts, and even nosebleeds.',
            },
            {
              heading: 'Task Complexity Matters',
              detail: 'Simple low-effort charms like Lumos demand little mental strain once learned, whereas Transfiguration requires sustained visualization of internal structure. Fatigue therefore ruins complex Transfiguration far sooner than basic light charms.',
            },
            {
              heading: 'Recovery Beats Brute Cramming',
              detail: 'Pushing through mental exhaustion cements sloppy habits and wastes energy. Stepping back for water, fresh air, and slow breathing restores sharp focus in minutes.',
            },
          ],
          pitfall: {
            mistake: 'Cramming fifty frantic, exhausted practice casts the night before a practical test.',
            correction: 'Practice in short, calm sets of eight to ten deliberate casts daily, resting the moment your focus begins to fray.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Time Focused Focus Intervals',
              command: '/me taps the brass sandglass while guiding students through steady breathing between short casting bursts',
            },
            {
              label: 'Observe Posture and Focus',
              command: '/me circulates slowly around the desks, checking for white-knuckled grips and hunched shoulders',
            },
          ],
          activityTitle: 'Stamina Pacing & Recovery Audit',
          setup: 'Work in pairs with a small object on the desk (a quill or stone) and treat this three-minute session like an exam pacing rehearsal.',
          steps: [
            'Cast or dry-rehearse three slow, crisp lifts or light charms, pausing for two full breaths between each attempt.',
            'Discuss with your partner three physical cues—tight grip, squinting, rushed syllables—that warn a caster they need a rest.',
            'Design a calm five-day exam prep schedule on scrap parchment that spaces short ten-cast sets rather than a single midnight marathon.',
          ],
          stretchChallenge: 'Compare why sustained shields or multi-object Transfiguration drain stamina faster than brief flick-and-release charms, and suggest where recovery breaths fit.',
        },
        closing: {
          meCommands: [
            {
              label: 'Right Brass Sandglass',
              command: '/me lays the brass sandglass on its side and wipes the spilled water drop cleanly off the lectern',
            },
          ],
          reviewQA: [
            {
              question: 'Why does mental fatigue ruin Transfiguration sooner than a simple Lumos?',
              answer: 'Transfiguration demands intense, continuous structural visualization and concentration, whereas Lumos requires minimal sustained strain.',
            },
            {
              question: 'What restores crisp spellwork faster than forcing extra casts when tired?',
              answer: 'Brief rest, hydration, and steady breathing to reset mental focus.',
            },
          ],
          homework: 'Keep a three-day practice log noting how many calm casts you perform before your focus begins to dip.',
          takeaway: 'Your wand rarely tires before your mind does—respecting fatigue keeps your magic sharp and safe.',
        },
      },
      {
        id: 'mt-12-6',
        title: 'Magical Inheritance: Squibs & Muggle-Borns',
        canon: 'Wizarding Heredity · Dominant & Dormant Traits',
        opening: {
          meCommands: [
            {
              label: 'Sketch Branching Family Tree',
              command: '/me chalks a tall branching family tree across the board where golden sparks leap joyfully across distant twigs',
            },
            {
              label: 'Pin Hogwarts Exam Ledger',
              command: '/me pins a facsimile of historical Hogwarts O.W.L. honor rolls beside the lectern without a single family name underlined',
            },
          ],
          hook: 'Every autumn, the Sorting Hat welcomes Muggle-born first-years who only discovered magic existed a few weeks ago—alongside rare children from ancient wizarding families who never summon a single spark. How can a priceless gift skip one cradle entirely and bloom unexpectedly across town? The answer lies in how magical inheritance actually travels.',
          context: 'First- and second-years meet classmates from every background at Hogwarts; knowing the true theory of magical inheritance sweeps away old playground myths on day one.',
          warmupPrompt: {
            question: 'Can a Muggle-born witch or wizard grow just as skilled and powerful as a classmate from an ancient pure-blood line?',
            answer: 'Yes—completely; magical capacity depends on individual potential, study, and discipline rather than family pedigree.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Dormant Trait Path',
              command: '/me draws a dashed silver chalk line linking an ancient ancestor to a bright golden star six generations below',
            },
          ],
          points: [
            {
              heading: 'Resilient Inherited Magic',
              detail: 'Magic is a resilient inherited trait carried across generations rather than a fragile badge handed down only in unbroken lines. Muggle-born witches and wizards inherit their magic from distant Squib ancestors who married into non-magical families centuries ago.',
            },
            {
              heading: 'Understanding Squibs Respectfully',
              detail: 'A Squib is a non-magical person born to wizarding parents, lacking active wand-casting ability. Yet many Squibs retain subtle magical connections, such as seeing Hogwarts as a living castle rather than a ruin or sensing Dementors nearby.',
            },
            {
              heading: 'Skill Over Blood Status',
              detail: 'Centuries of Hogwarts examination records confirm that blood status predicts neither wand power nor scholarly brilliance. Diligent study, emotional discipline, and curiosity decide mastery in every subject.',
            },
            {
              heading: 'Shared Wizarding Community',
              detail: 'Some Squibs work within the wizarding world as caretakers, merchants, or record-keepers, while others build happy lives in Muggle towns—passing dormant magical heritage silently forward to future generations.',
            },
          ],
          pitfall: {
            mistake: 'Assuming pure-blood lineage grants effortless talent or dismissing Squibs as wholly disconnected from wizarding life.',
            correction: 'Judge spellcraft strictly by practice, ethics, and effort, and recognize how every branch of wizarding heritage stays linked.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present Inheritance Puzzles',
              command: '/me taps three unmarked family sketches on the slate, inviting students to trace how magic surfaced in each generation',
            },
            {
              label: 'Facilitate Respectful Discussion',
              command: '/me listens thoughtfully from bench to bench, guiding pairs toward precise terms like Squib and dormant inheritance',
            },
          ],
          activityTitle: 'Lineage Myth-Busting Seminar',
          setup: 'For the next three minutes, review three common wizarding misconceptions with your partner and draft crisp, theory-backed rebuttals.',
          steps: [
            'Myth 1: "Muggle-borns have no wizarding ancestry at all." Explain in two sentences how distant Squib branches pass the trait down.',
            'Myth 2: "Squibs cannot perceive anything magical." Cite at least one canon example of magical perception Squibs still possess.',
            'Myth 3: "Old wizarding surnames guarantee top O.W.L. marks." Contrast this claim with the foundational laws of intent, willpower, and disciplined study.',
          ],
          stretchChallenge: 'Consider why historical bias against Muggle-borns persisted despite clear evidence in Hogwarts records, and identify one scholar who challenged it.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Up Exam Ledger',
              command: '/me unpins the honor roll facsimile, rolls it neatly, and ties it with a plain blue ribbon',
            },
          ],
          reviewQA: [
            {
              question: 'What is the proper term for a non-magical person born to wizarding parents?',
              answer: 'A Squib.',
            },
            {
              question: 'How does magic appear in Muggle-born witches and wizards according to wizarding heredity?',
              answer: 'Through dormant magical traits inherited from distant Squib ancestors who married into Muggle families.',
            },
          ],
          homework: 'Write a short reflection explaining in your own words why study and discipline, rather than blood status, govern magical mastery.',
          takeaway: 'Magic follows ancient, resilient paths across all families, rewarding those who work to understand and master it.',
        },
      },
      {
        id: 'mt-12-7',
        title: 'How Hogwarts Wards Work',
        canon: 'Protective Architecture · Layered Castle Magic',
        opening: {
          meCommands: [
            {
              label: 'Trace Castle Ward Rings',
              command: '/me sketches the turrets of Hogwarts inside four concentric golden rings of chalk across the slate',
            },
            {
              label: 'Point Toward Stone Masonry',
              command: '/me rests one palm lightly against the cold classroom wall, feeling the hum of ancient protective stonework',
            },
          ],
          hook: 'Look closely at the stone blocks surrounding this classroom. They have weathered a thousand Scottish winters—and far worse—because Hogwarts is not guarded by one giant, brittle bubble over the roof. Instead, the Founders wove dozens of quiet, overlapping wards into the very mortar beneath your boots.',
          context: 'First- and second-years often wonder why owls can find the castle when Muggles and Apparating adults cannot; understanding layered wards explains the rules of life inside these walls.',
          warmupPrompt: {
            question: 'Can you name three distinct protective enchantments guarding Hogwarts right now?',
            answer: 'Anti-Apparition charms, Muggle-Repelling charms, and Unplottability (alongside ancient defensive boundaries).',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate Overlapping Shields',
              command: '/me interlocks three thin brass rings on the lectern to show how crossing strands bear far greater weight than one',
            },
          ],
          points: [
            {
              heading: 'Layering Beats Single Shields',
              detail: 'A single massive defensive dome has one catastrophic point of failure if cracked. Hogwarts relies on dozens of layered enchantments—each reinforcing the others across centuries so no single breach brings the defenses down.',
            },
            {
              heading: 'Muggle-Repelling & Unplottability',
              detail: 'Muggle-Repelling charms make non-magical travelers see only crumbling ruins and a "Danger: Keep Out" sign, while instantly remembering urgent errands elsewhere. Unplottability ensures the castle never appears on any map or navigational chart.',
            },
            {
              heading: 'Anti-Apparition & Perimeter Locks',
              detail: 'As Hogwarts: A History famously reminds students, you cannot Apparate or Disapparate anywhere inside the Hogwarts grounds. Perimeter wards also filter incoming broomsticks and magical trespassers unless cleared by castle authorities.',
            },
            {
              heading: 'Headmaster Ward Authority',
              detail: 'The sitting Headmaster holds unique administrative keys to the castle’s layered enchantments. Only the Headmaster can temporarily lift a narrow ward—for example, inside the Great Hall during sixth-year Apparition lessons.',
            },
          ],
          pitfall: {
            mistake: 'Picturing Hogwarts’s protection as one giant glowing dome that stays switched on or off all at once.',
            correction: 'Think of castle wards like woven chainmail: distinct interlocking charms operating at different layers, adjustable only by the Headmaster.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Map Castle Security Layers',
              command: '/me marks the gates, lake, battlements, and Great Hall on a simple castle floorplan chalked onto the board',
            },
            {
              label: 'Test Student Ward Logic',
              command: '/me walks between desks, challenging pairs to explain what happens when outsiders test each perimeter ring',
            },
          ],
          activityTitle: 'Perimeter Defense Walkthrough',
          setup: 'Imagine you are advising a newly appointed caretaker on castle security. Over three minutes, trace what happens as three different visitors approach Hogwarts.',
          steps: [
            'Visitor 1: A lost Muggle hiker walks toward the front gates. Trace which two wards turn them away harmlessly without memory charms.',
            'Visitor 2: An uninvited wizard tries to Apparate directly into the Gryffindor or Slytherin dormitories. Explain what stops them.',
            'Visitor 3: A Ministry instructor arrives to teach sixth-year Apparition inside the Great Hall. State who must lift the ward and why only for one room.',
          ],
          stretchChallenge: 'Discuss why regular post owls can still locate and enter the Owlery freely despite Unplottability and defensive perimeter charms.',
        },
        closing: {
          meCommands: [
            {
              label: 'Stack Brass Ward Rings',
              command: '/me unlinks the three interlocking brass rings and stacks them neatly beside the Hogwarts floorplan',
            },
          ],
          reviewQA: [
            {
              question: 'Why are layered wards stronger than a single enormous shield?',
              answer: 'If one charm weakens or is temporarily adjusted, the remaining interlocking layers continue protecting the castle.',
            },
            {
              question: 'Who holds the authority to lift specific Hogwarts wards temporarily inside the grounds?',
              answer: 'Only the sitting Headmaster.',
            },
          ],
          homework: 'List four protective wards active over Hogwarts and write one sentence describing what each ward blocks or disguises.',
          takeaway: 'Hogwarts stands safe after a thousand years because wise magic layers quiet defenses rather than boasting one fragile wall.',
        },
      },
      {
        id: 'mt-12-8',
        title: 'Basic Magical Artifacts & Enchanting',
        canon: 'Applied Theory · Binding Spells to Objects',
        opening: {
          meCommands: [
            {
              label: 'Spin Brass Sneakoscope',
              command: '/me sets a polished brass Sneakoscope beside an ordinary floating feather so students watch both side by side',
            },
            {
              label: 'Tap Quartz Crystal Prism',
              command: '/me chimes a silver tuning fork against a small quartz prism, sending a steady warm hum across the front bench',
            },
          ],
          hook: 'Cast a Hover Charm on a feather right now, and by tomorrow morning that feather lies limp on the floorboards. Yet a Remembrall turns scarlet years after leaving Diagon Alley, and a brass Sneakoscope spins the instant someone untrustworthy walks into the room. What turns a fleeting classroom charm into a lasting magical artifact?',
          context: 'First- and second-years carry enchanted objects daily—from brass scales to Remembralls—so knowing what materials hold magic prevents ruined equipment and risky backfires.',
          warmupPrompt: {
            question: 'Why do wizarding telescopes and scales use polished brass instead of fragile plated tin or hollow glass?',
            answer: 'Because natural metals and minerals like brass, silver, ash, and quartz bind and hold enduring enchantments stably without warping.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Display Material Samples',
              command: '/me lays four small squares—ash wood, tarnished silver, clear quartz, and brittle stamped tin—along the lectern edge',
            },
          ],
          points: [
            {
              heading: 'Fleeting vs. Bound Magic',
              detail: 'Everyday classroom charms sit lightly on an object’s surface and fade quickly as ambient energy disperses. True artifact enchanting weaves the spell deep into the material’s structure so the object sustains the effect itself.',
            },
            {
              heading: 'Receptive Natural Materials',
              detail: 'Artisans favor natural substances—seasoned woods, brass, silver, gold, and quartz crystal—because their organic or crystalline structures hold magical threads cleanly. Cheap synthetic plastics reject subtle bindings and crack or warp under load.',
            },
            {
              heading: 'Matching Function to Vessel',
              detail: 'Every enchanted item demands a vessel suited to its purpose: clear glass and red smoke for a Remembrall, spinning brass tops for Sneakoscopes, and resilient ash or birch for broom handles.',
            },
            {
              heading: 'Dangers of Over-Enchanting',
              detail: 'Stuffing too many competing charms into one small, fragile object overwhelms the material’s capacity. Overloaded trinkets shatter violently, leak erratic sparks, or behave oppositely to their maker’s design.',
            },
          ],
          pitfall: {
            mistake: 'Trying to layer three or four unrelated charms onto a fragile glass marble or cheap tin button.',
            correction: 'Select a sturdy, receptive natural material and bind one clear, well-tested function cleanly before attempting complex combinations.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass Material Inspection Tray',
              command: '/me hands a small wooden tray of ash, brass, quartz, and tin samples down the front row for tactile inspection',
            },
            {
              label: 'Audit Student Artifact Blueprints',
              command: '/me leans over desks, questioning students on why their chosen vessel resists cracking under lasting enchantment',
            },
          ],
          activityTitle: 'Apprentice Artificer Material Audit',
          setup: 'Imagine you have been asked to design a simple study aid—such as a self-inking bookmark or a quiet draft-warning charm—for your dormitory desk.',
          steps: [
            'Choose one noble material from the tray (ash wood, brass, silver, or quartz) and state why it holds an enduring spell better than cheap stamped tin.',
            'Define the single clear magical job your artifact performs, ensuring no competing second or third charm crowds the vessel.',
            'Identify one warning sign—hairline cracks, fizzling smoke, or erratic spinning—that tells an artificer the object is over-enchanted.',
          ],
          stretchChallenge: 'Explain why heirloom artifacts like the Sorting Hat or castle Headmaster portraits remain active for centuries without needing daily recasting.',
        },
        closing: {
          meCommands: [
            {
              label: 'Latch Artifact Display Case',
              command: '/me returns the Sneakoscope and material squares to their velvet-lined oak case and clicks the brass clasp shut',
            },
          ],
          reviewQA: [
            {
              question: 'What happens if you force too many conflicting charms into a small, fragile glass marble?',
              answer: 'The glass cracks or shatters, triggering erratic magical backlash.',
            },
            {
              question: 'How does an enchanted artifact differ from an ordinary charm cast during class?',
              answer: 'An ordinary charm fades as energy disperses, whereas artifact enchanting binds magic directly into a receptive material to endure.',
            },
          ],
          homework: 'Inspect three enchanted items you use at Hogwarts (such as brass scales, a broomstick, or a Remembrall) and note the natural materials from which each is crafted.',
          takeaway: 'Enduring magic needs worthy vessels; natural materials and disciplined restraint keep artifacts faithful for years.',
        },
      },
      {
        id: 'mt-12-9',
        title: 'Intent vs. Emotion in Casting',
        canon: 'Spell Psychology · Focused Will vs. Raw Impulse',
        opening: {
          meCommands: [
            {
              label: 'Divide Chalkboard Columns',
              command: '/me draws a sharp vertical line down the chalkboard, titling one side "CALM INTENT" and the other "RAW IMPULSE"',
            },
            {
              label: 'Steadily Balance Quill',
              command: '/me balances a peacock quill upright on its nib for three silent seconds before letting it settle softly onto the desk',
            },
          ],
          hook: 'Why does screaming an incantation in blind panic almost always send your spell fizzling sideways into the curtains—yet certain rare charms require the strongest joy you can muster? New students often confuse wild emotion with genuine magical focus, and the difference can decide whether a spell succeeds or blows up in your face.',
          context: 'First- and second-years are about to face louder, faster classrooms and practical tests; mastering your own temper now prevents panic from wrecking clean wandwork.',
          warmupPrompt: {
            question: 'Which famous defensive charm relies directly on summoning a deep, joyful emotional anchor?',
            answer: 'The Patronus Charm (Expecto Patronum), which channels a single powerful happy memory.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Contrast Steady vs. Jittery Glow',
              command: '/me holds a steady cool-white Lumos beam, then trembles the wand hand slightly to show how panic scatters light',
            },
          ],
          points: [
            {
              heading: 'Panic Scatters Fine Control',
              detail: 'Clear intent steers a spell along a narrow, accurate track, whereas blind panic or fury floods the mind with noise. Under runaway emotion, syllables slur, wrist arcs widen wildly, and delicate spells collapse mid-cast.',
            },
            {
              heading: 'Serenity Anchors Transfiguration',
              detail: 'Transfiguration and intricate Charms demand calm, detached focus so you can visualize exact physical details without flinching. Anger is a poor tool when turning a beetle into a crisp coat button.',
            },
            {
              heading: 'Disciplined Emotional Anchors',
              detail: 'A few specialized spells—most famously the Patronus Charm—channel intense positive emotion rather than cold detachment. Even there, the happy memory acts as a deliberate anchor steered by disciplined will, never blind hysteria.',
            },
            {
              heading: 'Self-Mastery Precedes Spellcraft',
              detail: 'Because your wand amplifies whatever state of mind sits behind your wrist, mastering your own temper and nerves is genuinely half of mastering magic. A steady breath turns nervous energy back into sharp intent.',
            },
          ],
          pitfall: {
            mistake: 'Trying to force stubborn spells by getting angrier and shouting louder with every failed attempt.',
            correction: 'Lower your wand for three seconds, drop your shoulders, exhale slowly, and replace frustration with a calm picture of the goal.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Cue Breath-Reset Protocol',
              command: '/me taps the "CALM INTENT" column gently and guides the room through one silent four-count inhale and exhale',
            },
            {
              label: 'Coach Calm Partner Exchanges',
              command: '/me moves along the desks, watching students practice calm vocal cues under mild time pressure',
            },
          ],
          activityTitle: 'The Three-Second Reset Drill',
          setup: 'Work in pairs to test how calm intent holds under mild hurry. One partner keeps a brisk pace while the other executes a deliberate three-second mental reset.',
          steps: [
            'Partner A counts briskly from five down to one to simulate exam-clock pressure while Partner B holds a lowered wand.',
            'Instead of rushing a panicked dry flick, Partner B takes one calm breath, pictures the exact spell result, and delivers a measured dry cast.',
            'Swap roles, then list two spells that demand cool serenity and one specialized spell that channels anchored positive emotion.',
          ],
          stretchChallenge: 'Discuss why Dark curses sometimes respond to cruel malice while defensive shields collapse under blind fear, linking both to intent versus panic.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lower Wand to Desk',
              command: '/me sets the wand calmly across the chalkboard ledge and lets the quiet classroom settle',
            },
          ],
          reviewQA: [
            {
              question: 'Why does blind panic ruin delicate charmwork and Transfiguration?',
              answer: 'Panic floods the mind with scattered noise, breaking visualization, slurring syllables, and jerking wrist geometry.',
            },
            {
              question: 'How does the Patronus Charm use emotion differently from casting in blind rage?',
              answer: 'It channels a focused, joyful memory anchored by deliberate will rather than uncontrolled impulse.',
            },
          ],
          homework: 'Keep a brief Focus Journal for two days: note one moment you felt rushed during practice and how a three-second breath reset affected your next cast.',
          takeaway: 'Emotion can fuel rare magic when anchored by will, but calm, deliberate intent rules everyday mastery.',
        },
      },
      {
        id: 'mt-12-10',
        title: 'Everyday Household Magic',
        canon: 'Practical Wizarding Life · Scourgify & Tergeo',
        opening: {
          meCommands: [
            {
              label: 'Siphon Chalk Smudge Clean',
              command: '/me flicks the wand cleanly at a smeared heap of chalk dust, siphoning every speck away with a brisk "Tergeo!"',
            },
            {
              label: 'Set Chipped Teacup Upright',
              command: '/me places a dusty, hair-cracked china saucer beside a spilled drop of blue ink at the edge of the lectern',
            },
          ],
          hook: 'Ask a first-year what adult wizards cast every day, and half the room imagines dramatic duels and flying carpets. In reality, nine-tenths of everyday wizarding life is keeping a warm hearth, mending cracked plates before tea, and clearing mud off cloak hems before it dries into the rug.',
          context: 'Closing out your lower-year foundation, household magic proves that humble daily charms are the easiest, smartest way to sharpen wand precision outside the classroom.',
          warmupPrompt: {
            question: 'How does the siphoning charm Tergeo differ in daily use from the Scouring Charm, Scourgify?',
            answer: 'Scourgify scrubs away grime and stains with soapy foam, whereas Tergeo cleanly vacuums or siphons off loose dust, grease, and spilled liquids.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Mend Saucer With Reparo',
              command: '/me taps the hair-cracked saucer softly while murmuring "Reparo," knitting the porcelain seam smooth in an instant',
            },
          ],
          points: [
            {
              heading: 'Scourgify, Tergeo, and Reparo',
              detail: 'Three workhorse charms anchor every wizarding home: Scourgify scrubs stubborn grime, Tergeo siphons dust or spilled ink without soaking parchment, and Reparo mends snapped quills or cracked crockery back to whole.',
            },
            {
              heading: 'Low-Energy Looping Chores',
              detail: 'Self-stirring soup spoons, steadily clicking knitting needles, and sweeping brooms run on gentle, low-energy looping charms. Because the pattern repeats modestly, a caster can weave them once and tend other work nearby.',
            },
            {
              heading: 'Subtlety Prevents Kitchen Chaos',
              detail: 'Overpowering a household charm turns a tidy parlor upside down—Scourgify cast with dueling force floods the desk in suds, while sloppy Tergeo drags dry parchment straight into the wand tip.',
            },
            {
              heading: 'Daily Wand Control Practice',
              detail: 'Witches and wizards who polish their dorm trunks, siphon ink spills, and mend frayed satchels with measured wrist flicks gain hundreds of effortless practice hours without ever burning out.',
            },
          ],
          pitfall: {
            mistake: 'Looking down on domestic charms as "boring chores" and blasting ink spills with full-force Scourgify.',
            correction: 'Use Tergeo for delicate spills near parchment, keep your wrist light, and treat every tidy-up as free wand-control training.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Set Three Desk Messes',
              command: '/me sprinkles harmless chalk dust, lays a split quill, and drops a bead of water onto three slate trays at the front',
            },
            {
              label: 'Guide Household Charm Choices',
              command: '/me checks in at each table, nodding as pairs match the right household charm and gentle wand motion to each mess',
            },
          ],
          activityTitle: 'Dormitory Steward Quick-Match',
          setup: 'Review four everyday Hogwarts messes with your partner over three minutes, choosing the exact household charm and wrist weight for each.',
          steps: [
            'Scenario 1: Dried ink puddles beside your Potions essay. Pick between Scourgify and Tergeo and explain why one ruins the paper.',
            'Scenario 2: A snapped wooden broom-polish box and muddy cloak hem. Pair Reparo and Scourgify in the safest order.',
            'Scenario 3: A cauldron of porridge needs steady stirring while you pack your bag. Describe the gentle looping cadence required so it doesn’t splash.',
          ],
          stretchChallenge: 'Name one common Hogwarts mishap where Reparo will not fix the damage—such as a broken wand or eaten food—and explain why.',
        },
        closing: {
          meCommands: [
            {
              label: 'Clear Practice Slate Trays',
              command: '/me stacks the three clean slate trays neatly beside the lectern and pockets the porcelain saucer',
            },
          ],
          reviewQA: [
            {
              question: 'Why should you choose Tergeo over Scourgify when cleaning ink off delicate parchment?',
              answer: 'Tergeo siphons liquid cleanly away without adding soapy water that would smudge or soak the parchment.',
            },
            {
              question: 'How do humble household charms help young wizards master advanced spells later?',
              answer: 'They provide calm, daily, low-stakes repetition that builds crisp wrist control and measured magical output.',
            },
          ],
          homework: 'List four household charms in your notebook, writing the exact situation where each excels and one caution against overpowering it.',
          takeaway: 'Grand magic begins with tidy mastery of small daily charms—never underestimate the skill inside a clean home.',
        },
      },
    ],

    y34: [
      {
        id: 'mt-34-1',
        title: 'Spell Taxonomy: Charms, Jinxes, Hexes & Curses',
        canon: 'Intermediate Magical Theory · Classification',
        opening: {
          meCommands: [
            {
              label: 'Draw Five-Rung Ladder',
              command: '/me chalks a tall five-rung ladder across the board: Charm, Transfiguration, Jinx, Hex, and Curse',
            },
            {
              label: 'Set Dancing Teacup Upright',
              command: '/me places a porcelain teacup beside a small carved stone mouse at the front edge of the lectern',
            },
          ],
          hook: 'When a spell streaks across a dueling floor toward you, you have less than half a second to decide how to respond. Recognizing whether an enchantment is a Charm, a Transfiguration, a Jinx, a Hex, or a Curse tells you instantly how the magic behaves—and which counter-spell will unravel it cleanly.',
          context: 'For third- and fourth-years entering O.W.L. preparation, accurate spell taxonomy separates calm defenders from students who throw blind, mismatched counter-curses.',
          warmupPrompt: {
            question: 'What is the fundamental theoretical dividing line between a Charm and a Transfiguration?',
            answer: 'A Charm adds or alters properties and behavior while leaving what the object is unchanged, whereas Transfiguration alters the object’s fundamental physical nature.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate Behavior vs. Form',
              command: '/me taps the porcelain teacup so it waltzes lightly in a circle, still unmistakably glazed china underneath',
            },
          ],
          points: [
            {
              heading: 'Charms Alter Behavior',
              detail: 'A Charm overlays new behavior, light, or motion onto a target without rewriting its inner substance. A cheering charm lifts mood and a dancing teacup twirls across a saucer, yet the person remains human and the cup remains porcelain.',
            },
            {
              heading: 'Transfiguration Rewrites Nature',
              detail: 'Transfiguration reshapes the physical substance and identity of the target—turning vinegar into wine, or a teacup into a living rodent. Because the material structure itself has changed, ending it requires Untransfiguration rather than a standard Finite charm.',
            },
            {
              heading: 'Dark Magic’s Three Tiers',
              detail: 'Dark spells escalate along a spectrum of malice and harm: Jinxes cause minor irritation or amusement (like the Knockback Jinx or Trip Jinx), Hexes inflict moderate, spiteful inconvenience (like Bat-Bogey Hexes), and Curses bring severe harm, pain, or control.',
            },
            {
              heading: 'Matching Counters to Categories',
              detail: 'Counter-spells must match the exact spell class you are trying to undo. Casting Finite Incantatem halts a runaway Charm or Jinx cleanly, whereas trying to Untransfigure a charmed teapot wastes precious seconds.',
            },
          ],
          pitfall: {
            mistake: 'Treating "Jinx," "Hex," and "Curse" as interchangeable slang, or trying to Untransfigure an enchanted behavior charm.',
            correction: 'Diagnose first whether physical substance or behavior changed, then gauge malicious severity before selecting Finite, Reparifarge, or a specialized counter-curse.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Call Rapid Spell Sort',
              command: '/me strikes the lectern softly and calls out Wingardium Leviosa, Jelly-Legs, Bat-Bogey, and Crucio in turn',
            },
            {
              label: 'Challenge Counter Choices',
              command: '/me weaves down the aisles, pressing pairs to justify why their chosen counter fits each spell’s true category',
            },
          ],
          activityTitle: 'The Five-Category Classifier Drill',
          setup: 'With your partner, classify six canon spells over three minutes and pair each with the right theoretical counter-strategy.',
          steps: [
            'Classify Wingardium Leviosa, Vera Verto, the Jelly-Legs Jinx, the Bat-Bogey Hex, Petrificus Totalus, and the Cruciatus Curse onto your five-rung ladder.',
            'For the teacup-to-rat spell (Vera Verto) versus the dancing teacup charm, name which spell requires Reparifarge and which bows to Finite.',
            'Explain in one crisp sentence why a Jinx earns lighter Ministry scrutiny than a Hex or Unforgivable Curse.',
          ],
          stretchChallenge: 'Debate borderline spells like Stupefy or Furnunculus with your partner: decide where protective stunners sit compared to malicious hexes.',
        },
        closing: {
          meCommands: [
            {
              label: 'Still Dancing Teacup',
              command: '/me murmurs "Finite" with a crisp downward tap, settling the porcelain teacup quietly back into its saucer',
            },
          ],
          reviewQA: [
            {
              question: 'Why can you not use Untransfiguration to stop a charmed dancing teacup?',
              answer: 'Because the teacup’s physical substance never changed; it is governed by an active Charm that requires Finite Incantatem rather than Reparifarge.',
            },
            {
              question: 'How do Jinxes, Hexes, and Curses escalate across Dark taxonomy?',
              answer: 'From minor irritating Jinxes to moderately harmful Hexes, up to severely harmful or controlling Curses.',
            },
          ],
          homework: 'Create a clean five-column taxonomy chart listing definition, intent level, canon example, and correct counter-approach for each category.',
          takeaway: 'Name the exact class of magic facing you, and half the work of countering it is already won.',
        },
      },
      {
        id: 'mt-34-2',
        title: 'Latinate Incantations & Mental Anchors',
        canon: 'Linguistic Magic · Why "Dog Latin" Works',
        opening: {
          meCommands: [
            {
              label: 'Chalk Three Spell Roots',
              command: '/me writes "Lumos (lumen) · Wingardium (wing + arduus) · Protego (protegere)" in crisp chalk across the slate',
            },
            {
              label: 'Unroll Ancient Staff Scroll',
              command: '/me unrolls a parchment illustration of prehistoric Aegean wizards raising carved ash staffs beneath stormy skies',
            },
          ],
          hook: 'Why don’t British wizards shout "Float!" or "Light!" over Sunday roast, and why do Hogwarts incantations sound like playful, half-bent Latin? Magic itself does not carry a classical dictionary in its pocket. Instead, wizards forged "dog Latin" as an acoustic guardrail so stray dinner conversation doesn’t set the curtains ablaze.',
          context: 'Third- and fourth-years preparing for O.W.L. theory essays must grasp why words channel magic without mistakenly believing the words themselves hold power.',
          warmupPrompt: {
            question: 'If everyday English were used for standard incantations, what chaos would break out during a single meal in the Great Hall?',
            answer: 'Casual remarks like "Pass the light" or "Drop that fork" could trigger unintended wand sparks and half-formed charms across the tables.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare Verbal vs. Silent Focus',
              command: '/me gestures silently toward a desk candle to light its wick, then repeats the cue aloud using crisp Latinate cadence',
            },
          ],
          points: [
            {
              heading: 'Guardrails Against Casual Speech',
              detail: 'Hybrid "dog Latin" phrases—blending Latin, Greek, and occasional vernacular roots like Wingardium—sit safely apart from daily English conversation. Because you never murmur "Expelliarmus" while asking for treacle tart, your mind treats the syllable as an unmistakable spell trigger.',
            },
            {
              heading: 'Words Anchor, Never Generate',
              detail: 'An incantation does not manufacture magic out of thin air; it serves as a learned mental anchor locking intent, willpower, and wand arc together. That is why advanced witches and wizards can cast nonverbally once their concentration no longer needs spoken crutches.',
            },
            {
              heading: 'Pre-Wand Ancient Casting',
              detail: 'Long before standardized Ollivander-style wands, ancient witches and wizards channeled magic through rhythmic chants, wide gestures, and carved staffs. Those methods worked powerfully for weather or wards, yet lacked the pinpoint precision of modern wandwork.',
            },
            {
              heading: 'Wands as Precision Funnels',
              detail: 'Pairing a focused Latinate trigger with a matched wood-and-core wand turns broad ancestral power into repeatable, fine-grained spellcraft. Even a fourth-year can mend spectacles cleanly without shattering the lenses.',
            },
          ],
          pitfall: {
            mistake: 'Believing that Latin grammar itself possesses magical power, or assuming non-Latin magical traditions are inferior.',
            correction: 'Remember that incantations are psychological tuning triggers; global traditions use Arabic, Sanskrit, or nonverbal gestures with equal mastery.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Distribute Etymology Slips',
              command: '/me deals five folded parchment slips bearing familiar O.W.L. spell names across the front desks',
            },
            {
              label: 'Guide Root Breakdown',
              command: '/me strolls behind the benches, listening as students unpack Latin roots and explain how each anchors intent',
            },
          ],
          activityTitle: 'Spell Etymology & Anchor Lab',
          setup: 'Work in pairs for three minutes to dissect three familiar incantations and test how sound shapes visualization.',
          steps: [
            'Break down Lumos, Expelliarmus, and Expecto Patronum into their root meanings (light, expel-weapon, await-protector).',
            'Explain to your partner why the root image helps a student visualize the spell faster than an unfamiliar nonsense word.',
            'Contrast ancient staff-and-chant magic with modern wandwork in two sentences, noting what precision standardized wands gained.',
          ],
          stretchChallenge: 'Notice exceptions like "Avada Kedavra" (Aramaic roots) or "Point Me" (pure English) and explain why strict clarity of intent still governs both.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Up Staff Scroll',
              command: '/me rolls the ancient staff illustration back up and taps the chalkboard roots clean',
            },
          ],
          reviewQA: [
            {
              question: 'Why do incantations act as mental anchors rather than the true source of magic?',
              answer: 'Because magic arises from the caster’s mind and wand focus; words merely cue and standardize intent, as nonverbal casting proves.',
            },
            {
              question: 'What practical risk does "dog Latin" prevent compared to everyday conversational English?',
              answer: 'It separates spell triggers from casual speech so everyday sentences do not spark accidental casts.',
            },
          ],
          homework: 'Trace the etymology of three O.W.L.-level charms in your notebook and write one sentence on how each root sharpens mental focus.',
          takeaway: 'Incantations are keys, not engines—they unlock the exact intention already formed inside the caster’s mind.',
        },
      },
      {
        id: 'mt-34-3',
        title: 'Magical Resonance & Muggle Mechanism Disruption',
        canon: 'Ambient Magic · Why Delicate Muggle Instruments Fail at Hogwarts',
        opening: {
          meCommands: [
            {
              label: 'Display Stopped Muggle Watch',
              command: '/me holds up a gleaming Muggle galvanometer compass whose needle spins wildly off true north',
            },
            {
              label: 'Tap Whispering Stone Arch',
              command: '/me raps lightly on the stone doorframe, letting a faint silver shimmer ripple along a centuries-old mason’s mark',
            },
          ],
          hook: 'Every year, an inquisitive Muggle-born apprentice wonders why delicate galvanic lamps, magnetic telegraph coils, or precision Victorian instruments stutter inside the Hogwarts gates. As castle chroniclers observe plainly, complex non-magical substitutes fail here because a thousand years of dense spellcraft saturate the very air.',
          context: 'Third- and fourth-years study ambient magic for O.W.L. theory; understanding resonance explains everything from silent watches to talking portraits and shifting staircases.',
          warmupPrompt: {
            question: 'Can you name two architectural features of Hogwarts sustained continuously by centuries-old ambient resonance?',
            answer: 'The shifting grand staircases, enchanted Great Hall ceiling, talking portraits, and protective castle wards.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Show Compass Needle Spin',
              command: '/me sets a brass pocket compass on the lectern where its needle wobbles lazily toward the enchanted ceiling instead of north',
            },
          ],
          points: [
            {
              heading: 'Saturated Castle Magic',
              detail: 'Hogwarts is not bare Scottish granite; a millennium of daily spellwork, ancient wards, and Founder charms has soaked the stone in dense ambient magical resonance. Places of old, concentrated magic—like the Ministry or Diagon Alley—carry similar fields.',
            },
            {
              heading: 'Electrical Circuit Disruption',
              detail: 'Fine Victorian galvanic coils, magnetic telegraph needles, and delicate electric arc circuits rely on razor-thin electrical currents and clean magnetic fields. Surrounded by dense ambient magic, those delicate balances scramble or fail on contact.',
            },
            {
              heading: 'Coarse Steam Mechanics vs. Delicate Currents',
              detail: 'Purely mechanical or spell-driven tools—such as key-wound brass watches, astrolabes, oil lanterns, and heavy iron locomotives—do not rely on delicate electromagnetic circuits. Wizards have cheerfully adapted heavy steam craft like the Hogwarts Express with bespoke enchantment.',
            },
            {
              heading: 'Sustaining Castle Phenomena',
              detail: 'That same resonant field acts like fertile soil for persistent castle wonders. Ghosts linger vividly, portraits converse smoothly, and Trick Steps or vanishing staircases hold their patterns for centuries without daily recasting.',
            },
          ],
          pitfall: {
            mistake: 'Bringing delicate galvanic coils into castle dungeons assuming they are "broken" rather than jammed by ambient magic, or thinking the Knight Bus disproves resonance.',
            correction: 'Distinguish unshielded delicate instruments from rugged mechanical tools or enchanted wizarding transport like the Hogwarts Express.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Sketch Resonance Zone Map',
              command: '/me chalks three zones on the board: Suburban Muggle Home, Hogsmeade Village, and Hogwarts Dungeons',
            },
            {
              label: 'Probe Student Field Logic',
              command: '/me moves past benches, questioning pairs on why identical devices behave differently across each zone',
            },
          ],
          activityTitle: 'Ambient Field Comparison Clinic',
          setup: 'Compare three settings over three minutes with your partner to map where ambient resonance rises and how wizarding adaptations overcome it.',
          steps: [
            'Compare a Muggle-born student’s London parlor during summer with a Hogwarts dormitory: explain why a delicate telegraph key works in July and dies in September.',
            'List two castle wonders fed by Hogwarts’s thousand-year resonance and explain why they outlast ordinary temporary charms.',
            'Explain how the steam-powered Hogwarts Express operates cleanly along castle boundaries while raw galvanic instruments fail.',
          ],
          stretchChallenge: 'Consider whether deep magical creatures—like house-elves or Phoenixes—sense ambient resonance differently from wizards, and what that implies for castle care.',
        },
        closing: {
          meCommands: [
            {
              label: 'Pocket Erratic Galvanometer',
              command: '/me slips the brass galvanometer back into a velvet pouch and stills the spinning compass needle with one finger',
            },
          ],
          reviewQA: [
            {
              question: 'Why do delicate Muggle galvanic instruments fail inside Hogwarts while working smoothly in a London workshop?',
              answer: 'Because Hogwarts is saturated with a millennium of dense ambient magic that disrupts delicate electrical circuits, unlike an unwarded Muggle home.',
            },
            {
              question: 'How does high ambient resonance benefit castle wonders such as staircases and portraits?',
              answer: 'It provides a rich, continuous background field that stabilizes and sustains long-running enchantments.',
            },
          ],
          homework: 'Write a half-page Resonance Note contrasting fragile galvanic instruments with enchanted steam mechanics like the Hogwarts Express.',
          takeaway: 'At Hogwarts, magic is not merely cast—it is the atmosphere itself, silencing circuits while keeping stone alive.',
        },
      },
      {
        id: 'mt-34-4',
        title: 'Wand Woods & Flexibility Lore',
        canon: 'Ollivander’s Wandlore · Wood Temperament & Yield',
        opening: {
          meCommands: [
            {
              label: 'Lay Three Contrasting Woods',
              command: '/me sets three uncarved wand-wood strips—pale supple willow, dark rigid oak, and gleaming holly—across the lectern',
            },
            {
              label: 'Bend Willow Strip Gently',
              command: '/me flexes the pale willow strip lightly between two fingers so students see its smooth, springy curve',
            },
          ],
          hook: 'Most younger students memorize their wand’s core and stop paying attention right there. Yet master wandmakers of the Ollivander lineage insist that only a minority of trees produce wand-quality timber, and every chosen wood carries an ancient temperament of its own—paired with a flexibility rating that quietly reveals how you and your wand handle change.',
          context: 'Third- and fourth-years gain deeper self-knowledge for O.W.L. spellwork when they understand why rigid oak behaves differently from supple vine or willow.',
          warmupPrompt: {
            question: 'What does a wand’s flexibility—such as "supple" versus "unyielding"—actually indicate about the wand-and-wizard partnership?',
            answer: 'It reflects the degree of adaptability and willingness to change shared between the wand and its chosen owner.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tap Each Wood Sample',
              command: '/me knocks softly on the oak, holly, and willow strips so each answers with a distinct hollow pitch',
            },
          ],
          points: [
            {
              heading: 'Tree Temperaments Choose Partners',
              detail: 'Wandmakers observe distinct character affinities across wand woods: holly often chooses owners facing hazardous, spiritual quests; vine seeks witches and wizards with hidden depth and vision; hawthorn gravitates toward conflicted or complex natures; and elder demands an extraordinary, ambitious destiny.',
            },
            {
              heading: 'Flexibility Mirrors Adaptability',
              detail: 'Flexibility describes how readily the bonded pair adjusts when circumstances shift. "Swishy" or "supple" wands adapt swiftly to new methods and sudden changes, while "rigid" or "unyielding" wands prize steadfast conviction and resist sudden compromise.',
            },
            {
              heading: 'Length Reflects Casting Style',
              detail: 'While tall wizards often match slightly longer wands, length does not measure raw power or physical height alone. Shorter wands (eight to nine inches) favor neat, refined, elegant spellwork, whereas longer wands (thirteen inches or more) suit sweeping, dramatic flair.',
            },
            {
              heading: 'Rare Bowtruckle Guardians',
              detail: 'Not every grove yields wand wood; only trees inhabited by Bowtruckles possess magical wand quality. Respecting living timber—from harvesting only fallen branches or pruned wood to caring for your handle—remains a hallmark of true wandlore.',
            },
          ],
          pitfall: {
            mistake: 'Assuming a fourteen-inch wand automatically overpowers a ten-inch wand, or mocking "unyielding" wands as stubborn.',
            correction: 'Evaluate wood, length, and flexibility together as a mirror of casting temperament rather than a scoreboard of raw strength.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass Wood Grain Samples',
              command: '/me sends the willow, oak, and holly strips down the aisle so students can feel grain weight and spring',
            },
            {
              label: 'Discuss Student Wand Profiles',
              command: '/me pauses beside desks as volunteers describe their character’s wand wood, length, and flexibility rating',
            },
          ],
          activityTitle: 'Wand Profile Reading Circle',
          setup: 'Using your own character’s wand specification (or a sample card from the board), analyze what wood, length, and flexibility reveal over three minutes.',
          steps: [
            'State your wand’s wood species, length in inches, and flexibility aloud to your partner.',
            'Connect your wand wood and flexibility to one personal casting habit—whether neat precision, protective instinct, or bold dramatic arcs.',
            'Refute the common third-year myth that longer wands beat shorter wands, citing one strength of compact eight-to-ten-inch wands.',
          ],
          stretchChallenge: 'Compare what might happen if a fiercely stubborn wizard were forced to borrow a "plush and supple" willow wand during a crisis.',
        },
        closing: {
          meCommands: [
            {
              label: 'Gather Wand Wood Strips',
              command: '/me collects the willow, oak, and holly strips into an oiled cedar box to keep the grain supple',
            },
          ],
          reviewQA: [
            {
              question: 'Does a longer wand automatically produce stronger magic than a shorter wand?',
              answer: 'No; length correlates with neat versus dramatic casting style and stature rather than raw magical power.',
            },
            {
              question: 'What small magical creature guards wand-quality trees in the wild?',
              answer: 'The Bowtruckle.',
            },
          ],
          homework: 'Write a short Wand Profile Note examining your own wand’s wood, length, and flexibility, plus one spell style it naturally favors.',
          takeaway: 'Wood and yield are your wand’s unspoken biography—learn their rhythm, and your spells stop fighting your wrist.',
        },
      },
      {
        id: 'mt-34-5',
        title: 'Core-Wood Compatibility',
        canon: 'Wandcraft Synergies · Balancing Temperaments',
        opening: {
          meCommands: [
            {
              label: 'Draw Synergy Pairing Web',
              command: '/me chalks a tidy pairing chart linking Cedar, Yew, Willow, and Holly to Unicorn, Dragon, and Phoenix cores',
            },
            {
              label: 'Open Ollivander Ledger Copy',
              command: '/me opens a thick, cream-paged wandmaker’s ledger showing neat ink sketches of matched cores and wood grains',
            },
          ],
          hook: 'Why does a master Diagon Alley wandmaker sometimes test forty different wands in a silent shop before a single box sparks? Because a wandmaker never simply drops a random core into random timber. Wood and core talk to one another constantly—either balancing volatile temperaments into brilliance, or forging a partnership too wild for ordinary hands.',
          context: 'Third- and fourth-years moving into specialized O.W.L. electives discover how core-wood synergy shapes career strengths from healing wards to dueling halls.',
          warmupPrompt: {
            question: 'Which core would a wandmaker most naturally pair with healing-favored Willow wood for a future St Mungo’s Healer?',
            answer: 'Unicorn hair, whose steadiness, loyalty, and resistance to fluctuations complement Willow’s compassionate healing affinity.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Synergistic Pairings',
              command: '/me draws crisp double lines between Yew and Dragon heartstring, then softer silver arcs from Willow to Unicorn hair',
            },
          ],
          points: [
            {
              heading: 'Amplified Martial Synergies',
              detail: 'Pairing volatile Dragon heartstring with bold, formidable woods like Yew or Blackthorn creates potent dueling and combat wands. These combinations learn advanced offensive and defensive magic swiftly, though they demand firm emotional discipline.',
            },
            {
              heading: 'Steady Healing Synergies',
              detail: 'Combining reliable Unicorn hair with gentle, insightful woods such as Willow or Cedar yields exceptionally steady, compassionate wands. St Mungo’s Healers prize these pairings because they never surge unpredictably over delicate wounds.',
            },
            {
              heading: 'Rare Balancing Paradoxes',
              detail: 'Occasionally, seemingly opposite pairings—like protective Holly and independent Phoenix feather—produce extraordinary magic. That rare combination balanced fierce protective loyalty with vast magical range, though almost no two wandmakers could have predicted it.',
            },
            {
              heading: 'No Two Wands Identical',
              detail: 'Even wands cut from the same tree and carrying feathers from the same bird behave subtly differently once wood grain meets individual core strand. Every pairing develops a singular personality as it grows beside its wizard.',
            },
          ],
          pitfall: {
            mistake: 'Evaluating a wand core in isolation without noticing how its wood grain cools, steadies, or sharpens that core.',
            correction: 'Read core and wood as a duet—notice whether your wood tempers a fiery core or pushes a cautious core toward bolder leaps.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Deal Career Wand Briefs',
              command: '/me places three parchment client briefs on the front bench: an Auror trainee, a Healer apprentice, and a Curse-Breaker',
            },
            {
              label: 'Review Apprentice Pairings',
              command: '/me circulates around the tables, testing whether pairs balanced temperament rather than chasing flashiest cores',
            },
          ],
          activityTitle: 'Ollivander’s Workshop Consultation',
          setup: 'Roleplay apprentice wandmakers for three minutes, recommending balanced core-and-wood pairings for three distinct magical callings.',
          steps: [
            'Client 1: A hot-tempered, brave Auror candidate. Recommend a wood and core that balance raw power with steadiness rather than magnifying recklessness.',
            'Client 2: A quiet St Mungo’s Healer specializing in potion-antidotes and bone-mending. Select a reliable wood-and-core pairing and defend it.',
            'Client 3: A curious Curse-Breaker bound for ancient Egyptian tombs. Choose a pairing suited for wide-range adaptation and unexpected wards.',
          ],
          stretchChallenge: 'Discuss why twin-core wands (sharing cores from the exact same beast, set in different woods like holly and yew) behave as brothers yet serve wildly different wizards.',
        },
        closing: {
          meCommands: [
            {
              label: 'Close Wandmaker Ledger',
              command: '/me shuts the cream-paged wandmaker ledger cleanly and rests a brass paperweight atop its spine',
            },
          ],
          reviewQA: [
            {
              question: 'Why do master wandmakers say no two Ollivander wands are ever truly identical?',
              answer: 'Because unique wood grain, individual core material, and the subtle interplay between wood and core create a one-of-a-kind synergy.',
            },
            {
              question: 'What makes a Willow and Unicorn hair wand especially suited to healing work?',
              answer: 'Willow’s affinity for healing blends with Unicorn hair’s unmatched consistency and steadiness under pressure.',
            },
          ],
          homework: 'Build a three-row Synergy Chart pairing three wand woods with different Supreme Cores, noting each pair’s ideal magical field and hidden risk.',
          takeaway: 'Core supplies the spark and wood gives it shape; true wand mastery grows out of their partnership.',
        },
      },
      {
        id: 'mt-34-6',
        title: 'Counter-Spells & Magical Interference',
        canon: 'Applied Theory · Canceling Active Magic',
        opening: {
          meCommands: [
            {
              label: 'Sketch Colliding Spell Arcs',
              command: '/me draws two colored chalk bolts meeting cleanly in mid-air inside a bright golden deflection ring',
            },
            {
              label: 'Tap Floating Training Orb',
              command: '/me sets a gentle charmed cork ball bouncing lazily above the lectern before halting it cleanly with "Finite"',
            },
          ],
          hook: 'Picture two spells rushing toward each other across a narrow corridor. Do they pass silently through one another like ghosts, cancel out cleanly, or detonate in a shower of stinging sparks? Knowing how active magic unwinds—and how colliding jets interfere—keeps a fourth-year safe when classroom practice goes sideways.',
          context: 'As third- and fourth-years begin intermediate Defense and Charms drills, safe counter-spelling saves stamina and prevents collateral explosions indoors.',
          warmupPrompt: {
            question: 'Why is unwinding or deflecting an incoming spell cleanly far smarter than trying to overpower it head-on with brute force?',
            answer: 'Clean unwinding or angled deflection consumes far less mental stamina and avoids dangerous mid-air blast scatter indoors.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Model Angled Deflection Arc',
              command: '/me angles a dry shield sweep forty-five degrees sideways, guiding an imaginary bolt cleanly toward the stone wall',
            },
          ],
          points: [
            {
              heading: 'Unwinding Active Enchantments',
              detail: 'Direct counter-spells such as Finite, Finite Incantatem, and Reparifarge work by reading and unraveling the specific structural weave of an active spell. Rather than slamming extra energy into the room, they return the target cleanly to baseline.',
            },
            {
              heading: 'Mid-Air Jet Interference',
              detail: 'When two offensive spell jets strike head-on in mid-air, their opposing energies collide into unpredictable kinetic bursts, bright sparks, or rebounding ricochets. That flash may look dramatic, yet indoors it risks shattering glass and scorching nearby bystanders.',
            },
            {
              heading: 'Angled Deflection Over Tanking',
              detail: 'Disciplined Shield Charms (Protego) angled slightly sideways glance incoming bolts harmlessly away rather than absorbing their full kinetic shock flat-on. Redirecting momentum preserves wrist poise and mental endurance.',
            },
            {
              heading: 'Specificity Beats General Panic',
              detail: 'General counters stop minor jinxes and charms swiftly, whereas complex curses, Dark marks, or deep Transfigurations demand dedicated specialized counters. Recognizing when Finite will fail prevents dangerous hesitation.',
            },
          ],
          pitfall: {
            mistake: 'Trying to blast an incoming hex out of the air with a random offensive curse inside a crowded classroom.',
            correction: 'Use targeted Finite Incantatem on settled effects or angle a crisp Shield Charm to deflect moving bolts safely away from peers.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Stage Slow-Motion Clash',
              command: '/me counts a slow three-beat pace while modeling a safe forty-five-degree Protego deflection sweep',
            },
            {
              label: 'Correct Classroom Angles',
              command: '/me checks students’ desk spacing and angled shield postures, warning against straight head-on clashes',
            },
          ],
          activityTitle: 'Interference & Safe Counter Drill',
          setup: 'Work in pairs across your desk space with dry wands—no live bolts—practicing clean diagnosis and deflection geometry for three minutes.',
          steps: [
            'Partner A names an active classroom problem (a levitated inkwell running wild, or a classmate hit by a Tickling Hex); Partner B selects Finite Incantatem or Reparifarge and explains why.',
            'Simulate an incoming practice bolt: Partner B practices an angled, forty-five-degree Shield sweep toward an empty corner rather than straight back into the aisle.',
            'Discuss one danger of two unmatched offensive jets colliding head-on in a stone corridor and note how angled deflection avoids it.',
          ],
          stretchChallenge: 'Predict what rare exception occurs when two wands sharing twin cores lock bolts—previewing a fifth-year phenomenon called Priori Incantatem.',
        },
        closing: {
          meCommands: [
            {
              label: 'Store Cork Training Orb',
              command: '/me catches the still cork orb cleanly in one palm and tucks it into the lectern drawer',
            },
          ],
          reviewQA: [
            {
              question: 'What happens when two opposing offensive spell jets collide squarely mid-air?',
              answer: 'They trigger unpredictable kinetic bursts, blinding sparks, and risky indoor ricochets.',
            },
            {
              question: 'How does Finite Incantatem stop an active charm without creating a noisy explosion?',
              answer: 'It unwinds the specific pattern of the active enchantment cleanly back to rest.',
            },
          ],
          homework: 'Draw a neat Interference Sketch contrasting a head-on mid-air spell collision against a forty-five-degree angled deflection.',
          takeaway: 'True defensive elegance redirects or unwinds magic quietly rather than turning every corridor into a firework.',
        },
      },
      {
        id: 'mt-34-7',
        title: 'Arithmancy & Magical Geometry',
        canon: 'Number Theory · Symbolic Precision',
        opening: {
          meCommands: [
            {
              label: 'Draw Heptagram and Table',
              command: '/me chalks a crisp seven-pointed star beside an alphabetic conversion grid numbered one through nine',
            },
            {
              label: 'Set Brass Dividers Upright',
              command: '/me opens a pair of brass geometric dividers beside a thick copy of Numerology and Grammatica',
            },
          ],
          hook: 'Ask any fifth-year which elective fills the longest rolls of graph parchment, and almost all point straight to Arithmancy. Far from fuzzy crystal-gazing, Arithmancy maps the hidden mathematical skeleton holding spells, ancient wards, and magical names together—and explains why certain numbers echo through wizarding history.',
          context: 'Third- and fourth-years often choose or refine electives now; grasping Arithmancy’s structural rigor connects pure theory directly to spell invention and ward engineering.',
          warmupPrompt: {
            question: 'Which three numbers recur most powerfully across ancient magical structures, wards, and spellcraft?',
            answer: 'Seven (widely held as the most magically powerful number), along with three and twelve.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Name-Reduction Example',
              command: '/me writes "PYTHAGORAS" across the slate, assigning digits beneath each letter and summing them smoothly down to a single root',
            },
          ],
          points: [
            {
              heading: 'Mathematics Beneath Spellcraft',
              detail: 'Arithmancy assigns precise numerical values to letters, dates, and rhythmic syllable patterns to test structural harmony. Just as an architect calculates weight before raising stone arches, an Arithmancer calculates balance before weaving complex magic.',
            },
            {
              heading: 'Power of Three, Seven, Twelve',
              detail: 'Certain integers carry unmistakable magical weight across cultures: three anchors triads and three-fold ceremonial ward cycles, twelve frames calendar cycles and Hogwarts’s foundational arrays, and seven stands supreme—governing seven years of study, seven Quidditch players, and ancient multi-part wards.',
            },
            {
              heading: 'Testing New Spell Stability',
              detail: 'Before risking a wand on an untested incantation, spell inventors run its syllables and geometric arcs through Arithmantic charts. Imbalanced numbers warn that a spell may fizzle, invert unexpectedly, or tear apart on cast.',
            },
            {
              heading: 'Precision Over Fortune-Telling',
              detail: 'While some popular pamphlets reduce Arithmancy to superficial name-charts, serious scholars treat it as exact symbolic geometry—relying on strict calculation rather than vague intuition.',
            },
          ],
          pitfall: {
            mistake: 'Confusing Arithmancy’s structured mathematical equations with loose tea-leaf guessing or blind superstition.',
            correction: 'Respect Arithmancy as analytical spell engineering: verify sums carefully and look for geometric symmetry in wards and incantations.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Chalk Conversion Key Grid',
              command: '/me taps the chalkboard conversion grid (1–9 beneath A–Z) so every bench has a clear reference key',
            },
            {
              label: 'Check Student Root Calculations',
              command: '/me walks down the center aisle, verifying digit reductions and chatting with pairs about symmetric spell numbers',
            },
          ],
          activityTitle: 'Arithmantic Root & Symmetry Check',
          setup: 'Using the simple nine-digit alphabetic key on the board (A=1 through I=9, repeating J=1), calculate two magical roots with your partner over three minutes.',
          steps: [
            'Convert the incantation "LUMOS" (L=3, U=3, M=4, O=6, S=1) into digits and reduce the sum down to a single root number.',
            'Convert your character’s first name into digits, reduce it, and check whether it lands on a triad or classic power number (3, 7, or a twelve-divisor).',
            'Explain in two sentences why a spell inventor checks numerical balance on parchment before pointing a wand at an untested charm.',
          ],
          stretchChallenge: 'Discuss why Bridget Wenlock famously discovered the magical properties of the number seven, and recall how many years a full Hogwarts education spans.',
        },
        closing: {
          meCommands: [
            {
              label: 'Fold Brass Geometric Dividers',
              command: '/me snaps the brass dividers shut and lays them squarely across Numerology and Grammatica',
            },
          ],
          reviewQA: [
            {
              question: 'How does Arithmancy directly assist witches and wizards who design new spells?',
              answer: 'It tests the numerical balance and structural stability of an incantation and arc before the inventor risks casting it.',
            },
            {
              question: 'Which number is celebrated across wizarding theory as the most magically powerful?',
              answer: 'Seven.',
            },
          ],
          homework: 'Build a Number Chart for three familiar spells (such as Protego, Accio, and Reparo), calculating their reduced Arithmantic roots.',
          takeaway: 'Behind every graceful wand arc hides quiet symmetry—Arithmancy lets wizards read the numbers before sparks fly.',
        },
      },
      {
        id: 'mt-34-8',
        title: 'Enchanted Portraits & Imprinting',
        canon: 'Castle Arcana · Painted Imprints vs. Living Minds',
        opening: {
          meCommands: [
            {
              label: 'Nod Toward Wall Portrait',
              command: '/me inclines the head respectfully toward a painted seventeenth-century scholar tipping his hat from a gilt oak frame',
            },
            {
              label: 'Hold Up Blank Canvas Square',
              command: '/me lifts a small, freshly stretched linen canvas still smelling faintly of linseed oil and silver-nitrate paint',
            },
          ],
          hook: 'Every first-year marveling at Sir Cadogan or the Fat Lady assumes those lively painted figures hold the full living memories of the people they depict. Yet ask a freshly hung portrait of a minor medieval knight about tax law, and he will only rattle his visor and challenge you to a duel. Why do Headmasters’ portraits speak with deep wisdom while most paintings merely repeat catchphrases?',
          context: 'Third- and fourth-years live surrounded by talking corridors; understanding how portrait imprinting works clears up castle lore and explains how Hogwarts’s secrets stay guarded.',
          warmupPrompt: {
            question: 'Why could former Headmaster Everard stroll smoothly between Hogwarts and the Ministry of Magic headquarters?',
            answer: 'Because he possessed linked portraits hung in both buildings, allowing his painted imprint to travel directly from frame to frame.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Contrast Fresh vs. Imprinted Paint',
              command: '/me taps the blank oil-smelling canvas beside an ancient gilt miniature frame to show the difference between surface and depth',
            },
          ],
          points: [
            {
              heading: 'Painted Imprints, Not Souls',
              detail: 'An enchanted portrait does not trap a soul or match a living mind; it is a magical painting imbued with the subject’s personality as perceived by the artist. Out of the box, a portrait repeats only surface mannerisms, favorite phrases, and broad habits.',
            },
            {
              heading: 'Years of Private Imprinting',
              detail: 'Hogwarts Headmasters and Headmistresses traditionally have their portraits painted well before retirement and hung in a locked cupboard inside the office. Over years of quiet private conversation, the living leader teaches the portrait their memories, judgment, and counsel.',
            },
            {
              heading: 'Frame-to-Frame Transit',
              detail: 'Painted figures can stroll seamlessly out of their own canvas to visit neighboring portraits inside the same building—much to the dismay of solemn stairwells. If the same subject hangs in two separate locations, they can step instantaneously between those twin frames.',
            },
            {
              heading: 'Limits of Painted Knowledge',
              detail: 'Because a portrait only knows what its artist captured or its living model taught it, most corridor portraits cannot answer deep historical questions or keep pace with new events unless told.',
            },
          ],
          pitfall: {
            mistake: 'Treating an ordinary corridor painting like an all-knowing ghost or expecting a freshly painted portrait to solve complex mysteries.',
            correction: 'Remember that depth comes only from prolonged living imprinting—respect Headmasters’ portraits as curated counsel, not living people.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Cue Portrait Interview Roleplay',
              command: '/me frames a square in the air with both hands, inviting one partner in each pair to adopt a freshly painted pose',
            },
            {
              label: 'Evaluate Imprint Depth',
              command: '/me strolls past desks, listening as students test the difference between catchphrase chatter and Headmaster wisdom',
            },
          ],
          activityTitle: 'The Portrait Cupboard Interview',
          setup: 'For three minutes, pair up so one student plays an enchanted portrait and the other tests how deeply the painting has been imprinted.',
          steps: [
            'Round 1 (Fresh Portrait): Partner A plays a newly finished knight’s portrait using only two bold catchphrases and sword-flourishes while Partner B asks a complex question about castle wards.',
            'Round 2 (Headmaster Portrait): Swap roles; Partner B plays a portrait imprinted for ten years, answering thoughtfully within the limits of what their living model taught them.',
            'Together, name two key differences between an enchanted portrait and a Hogwarts ghost.',
          ],
          stretchChallenge: 'Consider what security risk arises if a double-framed portrait hangs simultaneously in a confidential office and an enemy household.',
        },
        closing: {
          meCommands: [
            {
              label: 'Return Linen Canvas Sample',
              command: '/me sets the linseed-scented canvas upright against the wall and offers a polite nod back to the gilt portrait',
            },
          ],
          reviewQA: [
            {
              question: 'How does a Headmaster’s portrait gain genuine wisdom unlike a freshly painted corridor portrait?',
              answer: 'The living Headmaster stores the painting privately for years, conversing with it regularly to imprint deep memories and judgment.',
            },
            {
              question: 'What movement limits govern enchanted portraits compared to ghosts?',
              answer: 'Portraits can only move between connected frames in the same building or linked portraits of themselves elsewhere, rather than roaming solid rooms freely.',
            },
          ],
          homework: 'Write an Imprinting Note comparing a newly enchanted painting, a seasoned Headmaster’s portrait, and a living witch or wizard.',
          takeaway: 'Paint holds only what life teaches it—portrait wisdom is patience brushed onto canvas one conversation at a time.',
        },
      },
      {
        id: 'mt-34-9',
        title: 'Ghosts vs. Living Souls',
        canon: 'Spirit Division Lore · Nearly Headless Nick’s Choice',
        opening: {
          meCommands: [
            {
              label: 'Contrast Lantern and Mist',
              command: '/me lights a warm amber lantern on one side of the desk and sketches a pale, translucent wisp across the slate beside it',
            },
            {
              label: 'Open Spirit Division Folio',
              command: '/me flips open a Ministry Spirit Division ledger displaying the house ghosts of Hogwarts in silver ink',
            },
          ],
          hook: 'Every student has felt that sudden icy plunge in the chest when Nearly Headless Nick glides straight through a stone table at the Start-of-Term Feast. Yet very few wizards ever become ghosts—and as Nick himself confessed with quiet regret, choosing to linger behind as a pale imprint is a decision born from fear of what lies beyond.',
          context: 'Third- and fourth-years explore Ministry magical-being classifications for O.W.L. theory; separating ghost lore from living souls corrects grim myths about death and magic.',
          warmupPrompt: {
            question: 'Can a Muggle ever return as a ghost in the Wizarding World?',
            answer: 'No—only witches and wizards can leave a ghostly imprint upon death.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate Cold Draft Passage',
              command: '/me passes a chilled silver spoon lightly through rising candle smoke to illustrate a ghost’s icy atmospheric wake',
            },
          ],
          points: [
            {
              heading: 'Imprint of a Departed Soul',
              detail: 'According to Ministry Spirit Division lore, a ghost is the faint, transparent imprint of a departed soul left behind on earth—never the living soul whole and warm. Only magical folk possess the capacity to leave such an imprint.',
            },
            {
              heading: 'Irreversible Choice in Fear',
              detail: 'Nearly Headless Nick explained that witches and wizards who become ghosts choose to cling to familiar shadows because they fear death. Once made, that choice is permanent: a ghost cannot later decide to "go on."',
            },
            {
              heading: 'Spectral Limits and Sensation',
              detail: 'Although ghosts drift smoothly through brick walls, water, and solid oak doors, they lose earthly sensation. They cannot taste food—attending Deathday banquets only for rotten, pungent scents—cannot feel hearth warmth, and remain permanently translucent.',
            },
            {
              heading: 'Vulnerability to Magical Hazards',
              detail: 'Being incorporeal does not make a ghost untouchable by magic. Nearly Headless Nick was famously Petrified by looking indirectly at the Basilisk—turning smoky black and floating motionless until cured by Mandrake Draught fanned toward him.',
            },
          ],
          pitfall: {
            mistake: 'Assuming ghosts are happy, immortal versions of living wizards or completely immune to dark magic and magical creatures.',
            correction: 'Recognize that ghosthood is a pale, limited echo chosen out of fear, still bound by physical chill and magical vulnerabilities.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present Spirit Division Cases',
              command: '/me taps three Spirit Division case summaries on the slate: Food, Walls, and Basilisk Petrification',
            },
            {
              label: 'Listen to Student Comparisons',
              command: '/me strolls gently between benches, prompting pairs to distinguish ghosts from enchanted portraits and living souls',
            },
          ],
          activityTitle: 'Spirit Division Lore Briefing',
          setup: 'Act as junior clerks in the Department for the Regulation and Control of Magical Creatures’ Spirit Division for three minutes, answering three public inquiries.',
          steps: [
            'Inquiry 1: A first-year asks why Sir Nicholas threw a banquet of rotten fish he couldn’t even chew. Explain sensory limits of ghosthood concisely.',
            'Inquiry 2: A Muggle-born wonders why their late grandfather cannot appear as a castle ghost. Clarify who can leave an imprint and why.',
            'Inquiry 3: Compare a ghost, a portrait, and a living soul across three traits: mobility, memory growth, and vulnerability to magic.',
          ],
          stretchChallenge: 'Recall Peeves the Poltergeist and explain why the Spirit Division insists Peeves is not a ghost at all, despite roaming the same corridors.',
        },
        closing: {
          meCommands: [
            {
              label: 'Close Spirit Division Folio',
              command: '/me shuts the silver-inked Spirit Division ledger softly and extinguishes the warm amber desk lantern',
            },
          ],
          reviewQA: [
            {
              question: 'Why do the vast majority of witches and wizards choose to "go on" rather than become ghosts?',
              answer: 'Because becoming a ghost traps them permanently as a cold, pale imprint unable to eat, feel warmth, or change their choice later.',
            },
            {
              question: 'What Hogwarts incident proved that ghosts are not immune to magical harm?',
              answer: 'Nearly Headless Nick’s Petrification by the indirect gaze of the Chamber of Secrets Basilisk.',
            },
          ],
          homework: 'Write a short Spirit Division Note contrasting ghosts and enchanted portraits across four factual differences.',
          takeaway: 'A ghost is a wistful footprint on stone—courageous magic accepts life’s full arc rather than lingering in shadow.',
        },
      },
      {
        id: 'mt-34-10',
        title: 'Portkeys & Floo Network Mechanics',
        canon: 'Magical Transportation · Spatial Anchors',
        opening: {
          meCommands: [
            {
              label: 'Display Floo Powder & Boot',
              command: '/me sets a shallow silver dish of glittering green Floo Powder beside a scuffed, mud-flecked leather boot',
            },
            {
              label: 'Light Emerald Hearth Spark',
              command: '/me drops three grains of Floo Powder onto a cold iron brazier, flaring a brief harmless tongue of emerald flame',
            },
          ],
          hook: 'Picture two very different wizarding Mondays: in one, you step calmly into your sitting-room grate, toss sparkling powder, and spin cleanly across a hundred chimneys; in the other, you grab a battered Wellington boot at dawn and feel an unseen hook yank straight behind your navel at breakneck speed. How do these twin Ministry networks fold distance across Britain?',
          context: 'Closing out your intermediate years, spatial transport theory sets the stage for sixth-year Apparition and N.E.W.T. spatial wards.',
          warmupPrompt: {
            question: 'Who invented Floo Powder, linking wizarding fireplaces across Britain into one hearth network?',
            answer: 'Ignatia Wildsmith, in the thirteenth century.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Sketch Hearth & Portkey Paths',
              command: '/me chalks a dotted chimney tunnel alongside a curved sky-arc labeled with "Portus" and a brass pocket watch',
            },
          ],
          points: [
            {
              heading: 'Ignatia Wildsmith’s Floo Network',
              detail: 'Invented by thirteenth-century witch Ignatia Wildsmith, silvery-green Floo Powder transforms ordinary registered fireplaces into instant transit nodes. Travelers step directly into cool emerald flames, enunciate their destination clearly, and keep elbows tucked neatly inward.',
            },
            {
              heading: 'Portkeys and the Portus Charm',
              detail: 'A Portkey is an everyday, inconspicuous object—an old tin can, punctured football, or frayed boot—enchanted with the spell Portus to glow briefly blue and bind to a destination. Portkeys fire either at a pre-set departure time or instantly upon first touch.',
            },
            {
              heading: 'Why Inconspicuous Junk Is Chosen',
              detail: 'Ministry Portkey officials intentionally choose discarded rubbish so curious Muggles will never pick one up and vanish mid-stroll. Even so, unauthorized Portkey creation carries heavy legal penalties.',
            },
            {
              heading: 'Ministry Regulation & Collisions',
              detail: 'The Department of Magical Transportation strictly registers both Floo hearths and Portkey schedules. Unchecked connections cause catastrophic mid-transit hearth jams, misdirected tumbles into Knockturn Alley, or international border breaches.',
            },
          ],
          pitfall: {
            mistake: 'Mumbling your destination through soot or forgetting to keep elbows pinned tight while spinning through the Floo Network.',
            correction: 'Speak every syllable cleanly into the emerald flames with arms tucked close—and never enchant an unauthorized Portkey.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Check Enunciation Drill',
              command: '/me stands beside the cold iron brazier, having pairs practice crisp, loud hearth-destination enunciation',
            },
            {
              label: 'Audit Portkey Safety Rules',
              command: '/me circulates around benches, checking transport comparison charts for regulation rules and trigger types',
            },
          ],
          activityTitle: 'Magical Transit Dispatch Simulation',
          setup: 'Act as dispatch clerks in the Department of Magical Transportation for three minutes, routing travelers safely across Britain.',
          steps: [
            'Draft a two-line safety checklist for a nervous first-time Floo traveler (powder pinch, posture, clear enunciation) so they do not overshoot into Knockturn Alley.',
            'Select an appropriate Portkey vessel for a crowded Quidditch World Cup moorland and state whether a touch-activated or timed trigger fits best.',
            'Explain in two sentences why the Ministry bans private wizards from casting Portus on random boots without a permit.',
          ],
          stretchChallenge: 'Compare when a family chooses the Floo Network, a timed Portkey, or Side-Along Apparition—especially when traveling with infants or non-magical guests.',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal Floo Powder Dish',
              command: '/me lids the silver dish of green Floo Powder tightly and tucks the scuffed leather boot beneath the lectern',
            },
          ],
          reviewQA: [
            {
              question: 'What incantation enchants an ordinary object into a Portkey?',
              answer: 'Portus.',
            },
            {
              question: 'Why must Portkey officials disguise active Portkeys as worthless litter or junk?',
              answer: 'So Muggles passing by will leave them undisturbed and avoid accidental magical transport.',
            },
          ],
          homework: 'Create a Transport Comparison Table contrasting Floo Powder and Portkeys across inventor/incantation, trigger, comfort, and Ministry regulation.',
          takeaway: 'Crossing miles in a heartbeat relies on crisp words, unassuming objects, and strict spatial discipline.',
        },
      },
    ],

    y57: [
      {
        id: 'mt-57-1',
        title: 'Spellcraft Invention & Arithmantic Prototyping',
        canon: 'Advanced Spellcraft · Historical Inventors & Latinate Design',
        opening: {
          meCommands: [
            {
              label: 'Unroll Historical Patent Ledger',
              command: '/me pins three worn sixteenth- and nineteenth-century Ministry spell-registry slips side by side across the slate',
            },
            {
              label: 'Set Brass Compass & Dividers',
              command: '/me opens a gleaming pair of brass dividers beside a chalk grid of Arithmantic letter weights and wand trajectories',
            },
          ],
          hook: 'Every spell inside your fourth-year textbook—from Felix Summerbee’s fifteenth-century Cheering Charm to Mnemone Radford’s Memory Charm and Bowman Wright’s Snitch mechanics—once existed only as trembling chalk notes on an inventor’s workbench. Creating new magic is thrilling, yet one sloppy syllable or lopsided wand curve backfires straight up the caster’s sleeve. Today we trace how true spellcrafters prototype safely without blowing down castle walls.',
          context: 'At N.E.W.T. pinnacle, students unite earlier rules of intent, Arithmancy, wand geometry, and Latinate precision to see how genuine spells enter magical history.',
          warmupPrompt: {
            question: 'Why must aspiring spell inventors test syllable sums and wand arc symmetry on parchment before lifting a wand?',
            answer: 'Imbalanced syllable rhythm or jagged wand arcs twist resonant magic inward, risking misfire, backlash, or runaway elemental burns.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Draw Three Prototyping Stages',
              command: '/me chalks "1. EFFECT SCOPE -> 2. ARITHMANTIC MATRIX -> 3. SILENT WARDED TRIAL" across the front board',
            },
          ],
          points: [
            {
              heading: 'Narrow Purpose Over Grand Ambition',
              detail: 'Great historical inventors like Felix Summerbee (Cheering Charm) or Miranda’s predecessors succeeded because each spell solved one crystal-clear physical problem cleanly. Sprawling, unfocused spells trying to light, heat, and shield simultaneously inevitably shear apart under split caster intent.',
            },
            {
              heading: 'Latinate Roots & Phonetic Resonance',
              detail: 'Notice how true classical incantations anchor clear linguistic stems—"Lumos" from light, "Aguamenti" from water and mind, "Finite" from ending. Inventing coherent pronunciation aligns subconscious human meaning directly behind the wand tip rather than relying on arbitrary gibberish.',
            },
            {
              heading: 'Arithmantic Balance & Wand Arcs',
              detail: 'Serious spellcrafters score syllable cadences and letter roots through Arithmantic tables while mapping continuous wrist geometry—never crossing jagged obtuse reversals mid-syllable. Smooth arcs keep magical flow uninterrupted cleanly toward the tip.',
            },
            {
              heading: 'Low-Power Containment & Ministry Review',
              detail: 'Before testing any new prototype in earnest, responsible scholars cast at whisper intensity toward inert clay dummies inside rune-warded Ministry chambers, keeping a qualified counter-spell partner standing clear. Unchecked improvisation outside protective wards costs fingers and lives.',
            },
          ],
          pitfall: {
            mistake: 'Improvising loud rhymes off the cuff while pointing an active wand toward living classmates or unwarded timber ceilings.',
            correction: 'Treat spell invention like delicate architecture: define narrow scope, verify Arithmancy and phonetics on parchment first, and test only in warded chambers.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass Blank Design Matrix',
              command: '/me hands each seminar pair a three-column Theory drafting sheet: Intent Statement, Phonetic Stem, and Geometric Arc',
            },
            {
              label: 'Critique Student Prototypes',
              command: '/me leans over senior drafting tables, checking that invented concepts obey Gamp’s Exceptions and clear single-purpose bounds',
            },
          ],
          activityTitle: 'Benchtop Spell Architecture Audit (Paper Only)',
          setup: 'Working strictly on parchment with quills and zero raised wands, design the theoretical blueprint for a gentle domestic charm—such as drying wet parchment ink evenly without scorching paper.',
          steps: [
            'Write a crisp one-sentence Effect Scope defining both what the charm does and its firm physical safety cutoff (no burning ink or paper).',
            'Choose an intuitive Latinate stem (for example, drawing from siccus, dry, and aura, breeze) and sketch one smooth, unbroken single-stroke wand figure.',
            'Audit your neighbor’s blueprint for two potential failure modes (over-heating, ink-smearing, or ambiguity) and suggest clean structural fixes.',
          ],
          stretchChallenge: 'Research why Mnemone Radford’s seventeenth-century refinement of Memory Charms required stricter consent and oversight regulations than ordinary domestic spells.',
        },
        closing: {
          meCommands: [
            {
              label: 'File Blueprints in Binder',
              command: '/me gathers the inked design sheets neatly inside a brass-riveted Theory archive binder and lays the dividers flat',
            },
          ],
          reviewQA: [
            {
              question: 'Why do durable Hogwarts spells almost always perform one tightly focused effect rather than five combined tricks?',
              answer: 'Single-purpose focus lets human intent channel cleanly without splitting resonance or triggering erratic side effects.',
            },
            {
              question: 'What role does Arithmancy play before an inventor ever lifts their wand to test a prototype?',
              answer: 'Arithmantic calculation checks numerical and rhythmic stability across syllables and geometry to catch volatile flaws safely on paper.',
            },
          ],
          homework: 'Trace the documented design virtues of one pre-1890 historical spell (Summerbee’s Cheering Charm, Bowman Wright’s Snitch charms, or Smethwyck’s Cushioning Charm) across purpose, etymology, and safety.',
          takeaway: 'Real spellcraft is disciplined patient architecture—measured twice on parchment before a single spark leaves the wand.',
        },
      },
      {
        id: 'mt-57-2',
        title: 'Deep Magic & Sacrificial Protection',
        canon: 'Department of Mysteries · The Love Room',
        opening: {
          meCommands: [
            {
              label: 'Sketch Locked Iron Chamber',
              command: '/me chalks a heavy, unyielding door ringed with old silver sigils, marking it "LEVEL NINE · ALWAYS LOCKED"',
            },
            {
              label: 'Light Single Steady Flame',
              command: '/me summons a quiet, warm gold flame into a glass bowl at the lectern center without speaking a word',
            },
          ],
          hook: 'Deep inside Level Nine of the Ministry of Magic stands a chamber whose door has never yielded to Alohomora, melting knives, or eager Unspeakables’ probes. Behind that permanently sealed threshold lies a force older than wands, older than Hogwarts, and stronger than the Killing Curse itself: sacrificial love.',
          context: 'N.E.W.T. scholars move beyond mechanical wand tricks to confront Deep Magic—universal laws rooted in moral choice that repeatedly defeat Dark wizards who despise them.',
          warmupPrompt: {
            question: 'Why does rare sacrificial protection trigger only when a defender refuses an explicit choice to step aside and live?',
            answer: 'Because she was explicitly offered the choice to step aside and live, yet freely chose to die in her child’s place.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Unbroken Protective Circle',
              command: '/me draws a seamless, unbroken silver ring around a single chalk star to represent ancient blood-and-choice protection',
            },
          ],
          points: [
            {
              heading: 'The Locked Love Chamber',
              detail: 'In the Department of Mysteries, Unspeakables study Time, Space, Thought, Death, and Prophecy—yet the Love Room remains perpetually locked. Ancient Unspeakable seals warn that it holds a power both more wonderful and more terrible than death, intelligence, or nature’s forces.',
            },
            {
              heading: 'Choice Triggers the Sacrifice',
              detail: 'Deep sacrificial protection is not triggered by ordinary bravery in battle; it requires an explicit, genuine choice to step aside unharmed. When a loving protector is offered mercy, refuses it, and dies shielding a child, that voluntary love weaves an ancient counter-magic into the survivor.',
            },
            {
              heading: 'Rebounding the Unblockable Curse',
              detail: 'Ordinary shields fail helplessly against the Killing Curse, which demands physical barriers or dodging. Yet true sacrificial love leaves an unseen, enduring counter-charm capable of rebounding lethal dark curses back upon their caster.',
            },
            {
              heading: 'Blindness of Dark Mastery',
              detail: 'Dark wizards obsess over domination, wand allegiance, and Horcruxes while sneering at affection as sentimentality. That arrogance blinds them to Deep Magic that needs no wand arc and cannot be countered by raw malice.',
            },
          ],
          pitfall: {
            mistake: 'Dismissing "the power of love" as vague bedtime poetry rather than a concrete, rare law of Deep Magic with strict conditions.',
            correction: 'Analyze sacrificial protection rigorously: recognize the precise condition of freely chosen death over an offered escape and its lasting ward effects.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pose Ethical Law Cases',
              command: '/me opens a crimson-bound theory dossier and presents two contrasting historical sacrifice cases to the room',
            },
            {
              label: 'Guide N.E.W.T. Seminar Debate',
              command: '/me moves thoughtfully behind desks, listening as seniors distinguish battlefield bravery from true sacrificial protection',
            },
          ],
          activityTitle: 'Deep Magic Seminar Analysis',
          setup: 'Conduct a three-minute N.E.W.T. seminar inquiry comparing two sacrifices and examining why Dark magic miscalculates non-wand laws.',
          steps: [
            'Contrast a warrior’s sudden ambush defense against a parent who is offered safe passage and chooses death to shield a child—state the exact magical difference.',
            'Explain why voluntary self-sacrifice to spare comrades creates a protective counter-charm that blunts hostile dark magic across an entire battlefield.',
            'Articulate in two sentences why pure technical mastery of curses leaves a Dark wizard blind to Deep Magic.',
          ],
          stretchChallenge: 'Examine how the Unspeakables argue blood-kin hearth shelter preserves an ancient sacrificial bond so long as close maternal kin freely harbor the survivor.',
        },
        closing: {
          meCommands: [
            {
              label: 'Extinguish Bowl Flame',
              command: '/me cups one hand above the glass bowl, dimming the quiet gold flame back into warm twilight',
            },
          ],
          reviewQA: [
            {
              question: 'Where inside the Ministry of Magic is the deepest power of love housed behind a permanently locked door?',
              answer: 'The Department of Mysteries (Level Nine), in the Love Room.',
            },
            {
              question: 'What crucial condition must be met for ancient sacrificial protection to activate?',
              answer: 'The protector must be offered a genuine choice to live and freely choose death to save another.',
            },
          ],
          homework: 'Write six inches of parchment analyzing why Deep Magic rooted in free choice outranks wand-based Dark curses.',
          takeaway: 'At the deepest floor of magical law, freely chosen love outlasts and shatters every curse built on fear.',
        },
      },
      {
        id: 'mt-57-3',
        title: 'Wand Allegiance & Wandless Magic (Uagadou)',
        canon: 'Advanced Wandlore · Uagadou School of Magic (Africa)',
        opening: {
          meCommands: [
            {
              label: 'Trace Mountains of the Moon',
              command: '/me chalks a sweeping outline of East Africa and circles the misty peaks of the Mountains of the Moon',
            },
            {
              label: 'Set Wand Down Apart',
              command: '/me lays the personal wand calmly aside on velvet and raises a bare, poised hand to spark a small silver mote',
            },
          ],
          hook: 'By fifth or sixth year, you have spent half a decade clutching eleven inches of carved wood as though magic lived inside the timber. Yet across the Mountains of the Moon in Africa, students at Uagadou—the largest wizarding school in the world—cast formidable Transfiguration and Astronomy charms with nothing more than pointed fingers and sheer command.',
          context: 'N.E.W.T. theory strips away provincial myths about European wandcraft, unifying advanced wand-allegiance rules with global wandless mastery.',
          warmupPrompt: {
            question: 'If you disarm a classmate during friendly D.A.D.A. sparring, does their wand automatically abandon them and swear allegiance to you?',
            answer: 'Almost never—context, intent, and core temperament matter; friendly practice duels rarely sever a deep wand bond.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare Core Allegiance Shifts',
              command: '/me lines up three parchment cards—Unicorn, Dragon, and Elder—showing steepness of allegiance transfer under defeat',
            },
          ],
          points: [
            {
              heading: 'Quasi-Sentient Wand Allegiance',
              detail: 'Wands are quasi-sentient channels that record triumph, crisis, and mastery. When a witch or wizard truly defeats or overpowers an opponent in earnest conflict, certain wands may shift their allegiance—growing warmer and sharper for the victor while resisting their old owner.',
            },
            {
              heading: 'Core Loyalty vs. Elder Ruthlessness',
              detail: 'Allegiance shifts depend heavily on wood and core: devoted Unicorn hair clings fiercely to its original wizard, whereas Dragon heartstring respects raw victory and shifts more readily. Most extreme of all, the Elder Wand acknowledges only victory—switching masters even from simple physical snatching or disarming in earnest.',
            },
            {
              heading: 'Uagadou’s Wandless Tradition',
              detail: 'The wand is a European invention adopted gradually worldwide for pinpoint convenience, not the origin of magic. Uagadou School of Magic in Uganda trains students natively in wandless casting via crisp finger-pointing and hand gestures, famously shielding young wizards from false claims of accidental breach.',
            },
            {
              heading: 'Why Wands Still Dominate Europe',
              detail: 'While every skilled wizard can summon minor wandless sparks in desperation, channeling intricate spells smoothly without a wand demands extraordinary lifelong mental focus. Wands act as finely tuned lenses that raise reliability for everyday witches and wizards.',
            },
          ],
          pitfall: {
            mistake: 'Treating European wand-casting as the only "proper" magic, or assuming every casual disarming charm steals a friend’s wand loyalty forever.',
            correction: 'Distinguish earnest defeat from friendly sparring, respect core loyalty differences, and honor wandless traditions as living proof that magic lives in the caster.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pose Allegiance Case Studies',
              command: '/me taps three numbered case briefs on the lectern: Friendly Spar, Earnest Disarm, and Physical Snatch',
            },
            {
              label: 'Check Global Comparison Notes',
              command: '/me walks past desks, discussing how Uagadou’s gesture training reshapes students’ view of the First Law of Magic',
            },
          ],
          activityTitle: 'Allegiance & Global Craft Symposium',
          setup: 'Compare European wand allegiance with Uagadou wandless tradition in a three-minute N.E.W.T. partner analysis.',
          steps: [
            'Evaluate three historical disarming encounters (friendly Hogwarts practice, an earnest duel victory, and wrestling an opponent’s wand free in real peril) and explain why allegiance shifts only in true defeat.',
            'Connect Uagadou’s finger-pointing magic directly back to the First Law of Theory ("magic responds to the disciplined mind first").',
            'Explain one advantage of wandless fluency during crisis (no wand to drop or lose) alongside one reason European scholars still prize matched wands.',
          ],
          stretchChallenge: 'Explore why Animagi from Uagadou—such as fourteen-year-old masters of elephant or cheetah forms—achieve such fluid self-Transfiguration without wands.',
        },
        closing: {
          meCommands: [
            {
              label: 'Reclaim Wand From Velvet',
              command: '/me lifts the personal wand back from the velvet square and extinguishes the Uagadou chalk outline with a neat wave',
            },
          ],
          reviewQA: [
            {
              question: 'Which famous African wizarding school is renowned worldwide for mastering wandless magic and Animagus craft?',
              answer: 'Uagadou School of Magic, located in the Mountains of the Moon.',
            },
            {
              question: 'Why does the Elder Wand switch allegiance far more ruthlessly than a typical Unicorn-hair wand?',
              answer: 'Because the Elder Wand respects only victory and power, abandoning defeated owners immediately, whereas Unicorn hair remains deeply loyal.',
            },
          ],
          homework: 'Compare European Ollivander wand-training and Uagadou wandless training in a balanced half-page essay.',
          takeaway: 'Wands focus magic with exquisite grace, yet power always belongs to the witch or wizard—never to the wood alone.',
        },
      },
      {
        id: 'mt-57-4',
        title: 'Temporal Magic Theory & Non-Interference Laws',
        canon: 'Department of Mysteries Archives · Hourglasses & Causality',
        opening: {
          meCommands: [
            {
              label: 'Set Brass Sandglass Under Glass',
              command: '/me sets a heavy brass hourglass sealed inside a runed dome of thick crystal squarely in the center of the lectern',
            },
            {
              label: 'Chalk Closed Loop Diagram',
              command: '/me draws a tight glowing chalk circle labeled "CAUSE -> EFFECT -> UNDOING" beside three sharp red warning strokes',
            },
          ],
          hook: 'Across centuries of Hogwarts study, apprentices occasionally glimpse glowing brass hourglasses locked deep behind the spinning black doors of Level Nine and wonder why time magic stays banned from ordinary textbooks. Unlike healing a cut wrist or repairing broken porcelain, bending time touches the fabric linking every living witness across history. One reckless afternoon spent meddling with yesterday snaps cause and effect faster than a shattered hourglass—which is why Unspeakables guard temporal laws like state secrets.',
          context: 'Fifth- through seventh-years studying magical frontiers examine why Unspeakable jurisprudence classes temporal manipulation as magic’s most unforgiving boundary.',
          warmupPrompt: {
            question: 'Why do Unspeakables lock temporal magic behind secrecy oaths instead of teaching quick time-reversals alongside standard Charms?',
            answer: 'Because meddling with past events creates catastrophic causal paradoxes—potentially erasing witnesses, unmaking families, or fracturing reality far beyond the caster.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tap Causal Fragility Pillars',
              command: '/me points calmly down three chalk headings: "CAUSAL FRAGILITY," "NON-INTERFERENCE," and "BIOLOGICAL STRAIN"',
            },
          ],
          points: [
            {
              heading: 'Unlike Matter, Time Remembers Everything',
              detail: 'Transfiguration reshapes lead into brass locally; Reparo rewelds broken earthenware right on your desk. Temporal magic alters sequence across every person whose path crossed yours—meaning even a tiny five-minute detour ripples outward unpredictably.',
            },
            {
              heading: 'The Unbreakable Law of Non-Interference',
              detail: 'Centuries of grim Department of Mysteries archives establish one iron law for temporal artifacts: never let your past self—or unwitting bystanders—catch sight of a duplicated visitor. Meeting oneself unguarded sparks panic, rash duels, or self-erasing paradoxes.',
            },
            {
              heading: 'Biological & Temporal Strain',
              detail: 'Old Unspeakable casebooks record severe premature aging, fractured memory, and vanishing life-years whenever researchers pushed temporal enchantments greedily across days or centuries. Human bodies are anchored strictly to linear living rhythm; wrenching that anchor collects heavy physical debt.',
            },
            {
              heading: 'Strict Containment Over Private Curiosity',
              detail: 'Because human temptation to fix grief or win wagers proves nearly irresistible under stress, the Ministry seals temporal instruments strictly within Level Nine vaults under Unspeakable custody. Some magic demands restraint rather than mastery.',
            },
          ],
          pitfall: {
            mistake: 'Imagining temporal magic as a tidy second chance to replay failed exams or rescue careless losses without cost.',
            correction: 'Respect strict Unspeakable non-interference theory: time is not ink to scratch off parchment, and unauthorized temporal experimentation destroys both body and continuity.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present Temporal Paradox Case',
              command: '/me lays out three theoretical causal-loop case slips detailing missed owls, unseen double-presences, and memory slips',
            },
            {
              label: 'Probe Ethical Restraint Logic',
              command: '/me circles senior tables softly, pressing candidates to trace third-order consequences of even a "harmless" five-minute errand',
            },
          ],
          activityTitle: 'Causal Ripple & Containment Seminar',
          setup: 'For three minutes in N.E.W.T. trios, trace the hidden ripple risks of a seemingly innocent scenario: a panicked apprentice wants to warn himself ten minutes earlier not to drop an explosive cauldron.',
          steps: [
            'Trace two unintended second-order consequences if the apprentice’s earlier self hears the warning and never drops the cauldron (who sends the warning now?).',
            'Explain in clear philosophical terms why meeting oneself creates immediate cognitive and magical instability under Unspeakable theory.',
            'Formulate one uncompromising safety rule explaining why Level Nine’s Time Room bars private civilian access completely.',
          ],
          stretchChallenge: 'Contrast how prophecy study in Divination and temporal containment in Theory reach the same conclusion: forcing outcomes violently destroys the chain you hoped to save.',
        },
        closing: {
          meCommands: [
            {
              label: 'Veil Sealed Crystal Sandglass',
              command: '/me drapes a heavy black velvet cloth calmly over the crystal sandglass dome and wipes the causal loop off the slate',
            },
          ],
          reviewQA: [
            {
              question: 'Why does changing even a tiny past event behave fundamentally differently from casting Reparo on broken pottery?',
              answer: 'Because altering a moment shifts causal chains touching countless witnesses and threatens paradoxical loops.',
            },
            {
              question: 'What iron rule governs anyone ever authorized by Unspeakables to work near temporal containment?',
              answer: 'Strict non-interference: never confront your earlier self, disrupt historical continuity, or act outside sealed Level Nine protocols.',
            },
          ],
          homework: 'Write a crisp eight-inch seminar essay explaining why temporal magic exemplifies the limit between technical possibility and absolute ethical restraint.',
          takeaway: 'True magical wisdom knows which doors stay bolted—time answers no master safely when arrogance reaches for yesterday.',
        },
      },
      {
        id: 'mt-57-5',
        title: 'Unplottability & Space-Bending Wards',
        canon: 'N.E.W.T. Spatial Magic · Hidden Castles & Rooms',
        opening: {
          meCommands: [
            {
              label: 'Unroll Blank European Map',
              command: '/me spreads a vast parchment atlas of Europe across the lectern where vast mountain ranges sit strangely empty of castle icons',
            },
            {
              label: 'Open Tiny Velvet Satchel',
              command: '/me reaches elbow-deep into a palm-sized velvet coin purse to pull out an entire brass-bound folio',
            },
          ],
          hook: 'Spread every Muggle and wizarding atlas across the table, and you will never ink a pin onto Hogwarts, Beauxbatons, or Durmstrang. Meanwhile, walk down a narrow London street between numbers eleven and thirteen, and an entire townhouse folds neatly into existence only when a Secret-Keeper speaks. How do master wizards bend geography and volume itself?',
          context: 'N.E.W.T. students study high-level spatial architecture, uniting everyday Undetectable Extension principles with permanent fortress wards.',
          warmupPrompt: {
            question: 'How does Unplottability fundamentally differ from a simple Disillusionment Charm or Invisibility Cloak?',
            answer: 'Disillusionment hides a target’s visual light, whereas Unplottability alters geographical reference so the site cannot be mapped, plotted, or traced by coordinates.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Draw Folded Townhouse Sketch',
              command: '/me sketches Houses 11 and 13 touching shoulder-to-shoulder, then slides House 12 smoothly out between them on chalk',
            },
          ],
          points: [
            {
              heading: 'Erasing Sites From Every Map',
              detail: 'An Unplottable charm removes a building, island, or valley from cartographic reference altogether. Quills skate past blank coordinates, compasses refuse to fix bearings, and even seasoned cartographers find their ink quills sliding cleanly past the secret coordinate.',
            },
            {
              heading: 'Folding Interior Volume',
              detail: 'Space-bending charms—related to the Undetectable Extension Charm inside trunks and tents—fold vast interior rooms cleanly inside modest outer boundaries, tucking entire ancestral London townhouses unseen between neighboring terrace bricks.',
            },
            {
              heading: 'Responsive Architecture',
              detail: 'The Room of Requirement on Hogwarts’s seventh floor takes spatial magic a step further: it reconfigures interior architecture dynamically to match the seeker’s urgent need, folding out halls of hidden junk or dueling chambers on demand.',
            },
            {
              heading: 'Resonance and Ministry Control',
              detail: 'Permanent spatial bending consumes enormous ambient resonance and ancient foundational anchors, which is why great schools and ancestral homes hold them for centuries. Because unregulated Extension Charms threaten the Statute of Secrecy, the Ministry strictly forbids private space-expansion on everyday bags without exemption.',
            },
          ],
          pitfall: {
            mistake: 'Confusing Unplottability with mere visual camouflage, or casually casting Extension Charms on luggage without realizing Ministry law forbids private use.',
            correction: 'Separate visual concealment (Disillusionment), cartographic erasure (Unplottability), and volume expansion (Extension Charms) clearly in theory and practice.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Compare Three Concealment Layers',
              command: '/me chalks three columns: Visual Camouflage, Cartographic Erasure, and Interior Folding',
            },
            {
              label: 'Probe Spatial Ward Puzzles',
              command: '/me strolls behind desks, asking pairs how overlapping spatial layers protect Hogwarts and hidden London townhouses',
            },
          ],
          activityTitle: 'Cartographer’s Blind-Spot Audit',
          setup: 'For three minutes, analyze three iconic British locations with your partner to distinguish how spatial magic shields each one.',
          steps: [
            'Name two locations in Britain protected by Unplottability or spatial folding (Hogwarts, hidden ancestral terrace houses, Room of Requirement, or St Mungo’s enchanted facade) and assign the exact spatial mechanism.',
            'Explain why an enemy wizard staring through binoculars sees ruins at Hogwarts while a cartographer sees blank Highlands on parchment.',
            'Explain why Ministry rules tightly restrict Undetectable Extension Charms on ordinary trunks despite their obvious convenience.',
          ],
          stretchChallenge: 'Discuss what happens when a Fidelius Charm (hiding a secret inside a single Secret-Keeper’s soul) is layered atop an already Unplottable townhouse.',
        },
        closing: {
          meCommands: [
            {
              label: 'Return Folio to Tiny Purse',
              command: '/me slides the heavy brass-bound folio effortlessly back down inside the palm-sized velvet coin purse',
            },
          ],
          reviewQA: [
            {
              question: 'Why does a witch or wizard fail to pinpoint Durmstrang on any world map even with magical ink?',
              answer: 'Because Durmstrang—like Hogwarts and Beauxbatons—is protected by Unplottability, bending geographical reference away from charts.',
            },
            {
              question: 'How can an ancestral wizarding townhouse sit wedged silently between two London terrace numbers without Muggle neighbors noticing?',
              answer: 'Spatial folding tucks the townhouse outside normal wall boundaries while Unplottability and Fidelius wards shield it from perception.',
            },
          ],
          homework: 'Write a Spatial Theory Note contrasting Unplottability, Undetectable Extension Charms, and the Fidelius Charm.',
          takeaway: 'At its finest, spatial magic does not merely hide a door—it teaches walls and maps to forget the door was ever there.',
        },
      },
      {
        id: 'mt-57-6',
        title: 'Parseltongue & Rare Magical Gifts',
        canon: 'Innate Magical Abilities · Legilimency, Sight & Parseltongue',
        opening: {
          meCommands: [
            {
              label: 'Chalk Three Innate Gifts',
              command: '/me writes "PARSELTONGUE · TRUE SIGHT · METAMORPHMAGUS" in tall silver chalk across the center board',
            },
            {
              label: 'Tap Carved Jade Serpent',
              command: '/me sets a harmless carved jade serpent figurine upright on the oak lectern beside an old brass crystal orb',
            },
          ],
          hook: 'Superstitious tavern tales have long whispered that anyone who hisses to a snake must carry Dark wizardry in their veins. Yet serious theory shows a far sharper truth: Parseltongue is an inherited gift—no more inherently wicked than natural Legilimency, True Sight, or Metamorphmagus shifting.',
          context: 'N.E.W.T. scholars examine innate magical traits that textbooks cannot teach, separating genuine biological and spiritual theory from centuries of fear.',
          warmupPrompt: {
            question: 'Can you name two rare innate magical gifts besides Parseltongue that cannot simply be acquired by reading a textbook?',
            answer: 'Metamorphmagus shape-shifting and True Sight (prophecy), alongside natural Legilimency.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Separate Stigma From Fact',
              command: '/me draws a bright chalk boundary separating "HEREDITARY GIFT" on the left from "MORAL CHOICE" on the right',
            },
          ],
          points: [
            {
              heading: 'Parseltongue as Hereditary Gift',
              detail: 'Parseltongue is an exceedingly rare inherited ability to understand and speak with serpents, most famously traced through Salazar Slytherin’s descendants. Notably, gifted witches like Paracelsus—credited in medical lore—demonstrated that speaking to snakes held no automatic tie to Dark cruelty.',
            },
            {
              heading: 'Metamorphmagi and True Sight',
              detail: 'A rare Metamorphmagus is born able to alter hair, features, and stature at will without wand or potion—an extraordinary innate feat no textbook alone can teach. True Sight likewise descends uncontrollably upon rare Seers, setting them apart from ordinary Divination students.',
            },
            {
              heading: 'Innate vs. Learned Mind Magic',
              detail: 'While disciplined wizards study Legilimency and Occlumency late in N.E.W.T. years, a rare handful of witches and wizards are born natural Legilimens whose minds catch unspoken thoughts effortlessly, demanding strict moral respect for privacy.',
            },
            {
              heading: 'Fear of the Uncontrollable',
              detail: 'Magical societies frequently fear innate abilities precisely because standard exams cannot measure or regulate them. Fair magical theory judges a witch or wizard by how they use an uncommon gift, never by the bloodline or birthmark that delivered it.',
            },
          ],
          pitfall: {
            mistake: 'Condemning a classmate as Dark simply because they possess an unusual inherited gift like Parseltongue or natural Legilimency.',
            correction: 'Evaluate character by ethical actions and restraint; rare gifts are neutral instruments shaped wholly by the bearer’s choices.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present Innate Trait Cases',
              command: '/me places three unsigned case cards on the front desk: a young Parselmouth healer, a teen Metamorphmagus, and a natural Legilimens',
            },
            {
              label: 'Moderate Prejudice Critique',
              command: '/me circulates around benches, hearing pairs challenge historical misconceptions about innate magical abilities',
            },
          ],
          activityTitle: 'Innate Ability Ethics Roundtable',
          setup: 'For three minutes, examine how Hogwarts and the Ministry should fairly support students born with rare unteachable gifts.',
          steps: [
            'Discuss why frightened Hogwarts students wrongly assumed Parseltongue proved Dark allegiance—separate Slytherin history from moral choice.',
            'Compare one innate gift (Metamorphmagus or natural Legilimency) with its closest learned equivalent (Transfiguration or studied Legilimency) in effort and flexibility.',
            'Draft one ethical guideline a natural Legilimens or Parselmouth should follow to earn trust among wary classmates.',
          ],
          stretchChallenge: 'Debate how ancient healers like Paracelsus—credited in lore with Parseltongue—refute the prejudice that serpent-speech belongs solely to Dark sorcery.',
        },
        closing: {
          meCommands: [
            {
              label: 'Store Jade Serpent Figurine',
              command: '/me tucks the carved jade serpent neatly inside a velvet drawstring pouch and clears the three chalk headings',
            },
          ],
          reviewQA: [
            {
              question: 'Why does possessing Parseltongue not automatically indicate a Dark witch or wizard?',
              answer: 'Because Parseltongue is an inherited linguistic gift rather than a Dark curse; moral choice, not ancestry, defines character.',
            },
            {
              question: 'Which rare innate gift allows a witch or wizard to shift facial appearance at will without wand or potion?',
              answer: 'Being born a Metamorphmagus.',
            },
          ],
          homework: 'Write a short analytical essay comparing two innate magical gifts and explaining why society often stigmatizes abilities textbooks cannot teach.',
          takeaway: 'Birth may hand a wizard an extraordinary gift, yet ethics alone decides whether that gift brings trust or fear.',
        },
      },
      {
        id: 'mt-57-7',
        title: 'Magical Contracts & the Unbreakable Vow',
        canon: 'Binding Magic · Oath Theory',
        opening: {
          meCommands: [
            {
              label: 'Intertwine Twin Flame Arcs',
              command: '/me weaves two slender orange sparks in a tight helical braid above the lectern before letting them vanish softly',
            },
            {
              label: 'Place Mock Goblet Parchment',
              command: '/me lays a charred, wax-sealed parchment slip reading "BINDING MAGICAL CONTRACT" squarely beside a brass goblet',
            },
          ],
          hook: 'In the Muggle world, breaking a foolish promise brings a bruised reputation or a courtroom fine. In the wizarding world, breaking a binding magical contract—from ancient tournament chalices to clasping wrists in an Unbreakable Vow—pulls raw life-force out from beneath your feet with zero mercy for clever loopholes.',
          context: 'N.E.W.T. students entering adulthood face formal Ministry contracts, apprenticeships, and oaths; knowing how magical binding works protects your life and autonomy.',
          warmupPrompt: {
            question: 'Why does the Unbreakable Vow require a third witch or wizard—the Bonder—to touch the clasped hands with a wand?',
            answer: 'Because the Bonder’s wand weaves the glowing tongues of binding fire that lock both hands and magic directly to each sworn clause.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Three-Clause Oath Diagram',
              command: '/me chalks three linked chain links across the board, highlighting each tongue of fire around a clasped-hand sketch',
            },
          ],
          points: [
            {
              heading: 'Magic Tied to Spoken Clauses',
              detail: 'Ordinary promises rely on honor; a binding magical contract fuses the caster’s own magic directly to fulfilling a spoken or written condition. Once sealed, the magic enforces compliance automatically without needing Ministry officers watching.',
            },
            {
              heading: 'Anatomy of an Unbreakable Vow',
              detail: 'To swear an Unbreakable Vow, two participants clasp right hands while a third wizard—the Bonder—presses their wand tip to the joined wrists. With each pledged clause accepted, a thin tongue of brilliant red flame winds around the hands like glowing wire until all three clauses lock tight.',
            },
            {
              heading: 'Lethal Penalty of Breach',
              detail: 'There are no fine-print excuses or merciful delays inside an Unbreakable Vow: breaking any sworn clause results in instant death. Even young children understand its gravity when prankster siblings try tricking each other into swearing one.',
            },
            {
              heading: 'Artifacts That Force Compliance',
              detail: 'High enchanted judicial artifacts and historic tournament chalices forge binding magical contracts upon accepting a champion’s signed slip. Once bound, neither adjudicators nor Headmasters can nullify the obligation without dire magical backlash.',
            },
          ],
          pitfall: {
            mistake: 'Signing enchanted parchment casually or swearing vague, open-ended phrases without realizing magic reads every word literally.',
            correction: 'Inspect every clause word for word aloud before touching quill to enchanted paper—and treat Unbreakable Vows as absolute last-resort sacrifices.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Draft Sample Contract Clauses',
              command: '/me pins three flawed magical contract clauses onto the board containing dangerous vague loopholes',
            },
            {
              label: 'Critique Student Clause Edits',
              command: '/me moves between benches, listening as pairs spot ambiguous phrasing that could doom an unwary oath-taker',
            },
          ],
          activityTitle: 'Oath-Drafting & Loophole Audit',
          setup: 'Review two dangerously vague oaths on the board for three minutes and analyze how magical binding enforces strict wording.',
          steps: [
            'Clause 1: "I vow to protect him from all harm forever." Identify with your partner why an impossibly broad clause like "all harm forever" turns fatal in real life.',
            'Identify the three roles in an Unbreakable Vow (Oath-Giver, Oath-Receiver, and Bonder) and state why all three must remain fully consenting and clear-headed.',
            'Contrast why even a proud medieval tournament adjudicator could not simply pardon an unwilling champion once an ancient contract cup accepted a parchment slip.',
          ],
          stretchChallenge: 'Examine how lesser signature jinxes on secret guild parchment act as lighter binding charms—exposing oath-breakers visibly without taking a life.',
        },
        closing: {
          meCommands: [
            {
              label: 'Extinguish Chalk Flame Arcs',
              command: '/me sweeps a clean cloth across the chained-hand diagram and places the brass goblet back inside its cupboard',
            },
          ],
          reviewQA: [
            {
              question: 'What is the exact, unavoidable consequence of breaking an Unbreakable Vow?',
              answer: 'Instant death.',
            },
            {
              question: 'Why can no tournament judge lightly excuse a competitor once an enchanted contract artifact selects their name?',
              answer: 'Because the Goblet’s selection forged an active, binding magical contract that could not be dissolved by committee vote.',
            },
          ],
          homework: 'Write four inches of parchment comparing an ordinary promise, a Goblet-style magical contract, and an Unbreakable Vow.',
          takeaway: 'Never bind your magic to words you have not weighed twice—oaths written in fire never negotiate afterward.',
        },
      },
      {
        id: 'mt-57-8',
        title: 'Priori Incantatem & Twin Cores',
        canon: 'Rare Wandlore · Reverse Spell Effect',
        opening: {
          meCommands: [
            {
              label: 'Sketch Twin-Core Golden Web',
              command: '/me draws two opposite wands linked tip-to-tip by a single blazing golden line bursting into a starry dome',
            },
            {
              label: 'Display Feather Twin Chart',
              command: '/me holds up a parchment diagram linking two separate wands—Holly and Yew—back to one single scarlet phoenix',
            },
          ],
          hook: 'Master wandmakers record an omen almost no witch or wizard witnesses in a lifetime: two separate wands holding tail feathers plucked from the exact same living phoenix or single unicorn tail. When twin-core brother wands are forced to strike one another in earnest, magic rebels—and echoes of past spells unwind along a golden thread.',
          context: 'N.E.W.T. wandlore culminates in rare phenomena; distinguishing true Priori Incantatem from routine investigative Prior Incantato is an essential exam standard.',
          warmupPrompt: {
            question: 'What exact diagnostic difference separates the routine spell Prior Incantato from the rare phenomenon Priori Incantatem?',
            answer: 'Prior Incantato is a deliberate investigative charm cast on a wand to inspect its last spell, whereas Priori Incantatem occurs involuntarily when twin-core brother wands clash.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Reverse Echo Sequence',
              command: '/me numbers chalk echoes backward along a wand shaft—four, three, two, one—to show reverse-order spell regurgitation',
            },
          ],
          points: [
            {
              heading: 'Brother Wands Refuse Destruction',
              detail: 'When two wands sharing cores from the exact same individual creature (such as Fawkes’s twin tail feathers) are forced into deadly combat, they refuse to destroy one another. Instead, their jets lock into a single narrow thread of blinding golden light.',
            },
            {
              heading: 'The Golden Cage of Resonance',
              detail: 'As twin cores clash, golden beads of light pulse along the connecting beam while the surrounding air forms a glowing dome of spun gold. Inside that cage, sheer willpower—not incantation speed—decides which wizard forces the bead backward into the rival wand.',
            },
            {
              heading: 'Shadowy Reverse Spell Echoes',
              detail: 'Once the stronger will drives the golden bead into the opposing wand tip, that wand regurgitates smoky, spectral echoes of every spell it recently cast in strict reverse order—even manifesting lingering shadows of victims slain by the Killing Curse.',
            },
            {
              heading: 'Prior Incantato Inspection Charm',
              detail: 'Ministry investigators routinely cast the deliberate charm Prior Incantato (wand tip touching target wand) to reveal a smoky ghost of the single most recent spell cast. Confusing this everyday Auror tool with twin-core Priori Incantatem is a classic N.E.W.T. error.',
            },
          ],
          pitfall: {
            mistake: 'Writing on N.E.W.T. papers that any two evenly matched wands trigger Priori Incantatem, or mixing up Prior Incantato with twin-core clash.',
            correction: 'State unmistakably that Priori Incantatem requires rare twin cores from the exact same creature clashing in earnest, whereas Prior Incantato is a manual inspection spell.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Run Reverse-Order Timeline',
              command: '/me lists four mock spells cast on Monday afternoon on the board and asks students to trace their reverse echo order',
            },
            {
              label: 'Verify Terminology Precision',
              command: '/me paces past N.E.W.T. desks, quizzing pairs on Prior Incantato versus Priori Incantatem phrasing',
            },
          ],
          activityTitle: 'Auror Forensic & Twin-Core Drill',
          setup: 'Work in pairs for three minutes as Ministry Wand-Lore examiners analyzing an Auror inspection report and a graveyard duel anomaly.',
          steps: [
            'Forensic Case A: An Auror touches a suspect’s wand with "Prior Incantato!" after a Quidditch riot. Describe what appears and how many spells it reveals.',
            'Lore Case B: Two wands sharing tail feathers from the same phoenix fire simultaneous curses. Trace the golden beam, willpower struggle, and reverse-order echoes.',
            'Explain in two sentences why twin-core wands work best when their owners cooperate—and turn dangerously unpredictable when forced to fight.',
          ],
          stretchChallenge: 'Discuss why twin-core wands forge a deep sympathetic bond when forced into mortal conflict—refusing to destroy one another cleanly.',
        },
        closing: {
          meCommands: [
            {
              label: 'Fold Twin-Feather Diagram',
              command: '/me rolls up the Fawkes twin-feather chart and wipes the golden duel cage smoothly off the slate',
            },
          ],
          reviewQA: [
            {
              question: 'What rare condition triggers true Priori Incantatem?',
              answer: 'Two wands containing cores harvested from the exact same magical creature being forced to duel one another.',
            },
            {
              question: 'In what order does the losing wand emit shadowy spell echoes during Priori Incantatem?',
              answer: 'In strict reverse chronological order, starting from its most recent cast backward.',
            },
          ],
          homework: 'Draw a labeled Wand-Echo Diagram comparing Prior Incantato (manual single-spell trace) and Priori Incantatem (twin-core reverse cascade).',
          takeaway: 'Every wand remembers what it has cast; force twin cores against their kin, and memory itself pours out in gold.',
        },
      },
      {
        id: 'mt-57-9',
        title: 'Ancient Magic & Runic Foundations',
        canon: 'N.E.W.T. Arcana · Pre-Latin Spellcraft',
        opening: {
          meCommands: [
            {
              label: 'Chalk Elder Futhark Glyphs',
              command: '/me carves three crisp Elder Futhark runes—Ansuz, Algiz, and Othala—along the oak frame of the chalkboard',
            },
            {
              label: 'Set Carved Basalt Slab Down',
              command: '/me places a fist-sized piece of dark Scottish basalt etched with pale protective runes onto the center desk',
            },
          ],
          hook: 'Long before medieval wizards coined "Protego" or polished Latin vowels, ancient builders raised standing stone circles and castle keeps whose wards still hum ten centuries later. No human voice stands watch chanting day and night over those towers. Instead, those early masters carved magic into stone itself through runes and earth-bound lines of power.',
          context: 'N.E.W.T. scholars bridge Study of Ancient Runes with Magical Theory, seeing how symbolic engraving underpins enduring wards and enchanted masonry.',
          warmupPrompt: {
            question: 'Why do ancient runic wards outlast ordinary spoken charms by centuries without constant recasting?',
            answer: 'Because carved runes act as permanent physical conduits anchoring ambient magic directly into durable stone, metal, or timber.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Ley-Line Convergence',
              command: '/me draws two intersecting silver lines beneath a sketched castle keep, marking the crossing with a steady glowing rune',
            },
          ],
          points: [
            {
              heading: 'Permanent Symbolic Conduits',
              detail: 'Spoken incantations channel momentary bursts of caster willpower, whereas Ancient Runes act as permanent symbolic channels carved directly into stone, iron, or seasoned oak. Once activated cleanly, the rune shapes ambient magic continuously like a carved aqueduct.',
            },
            {
              heading: 'Ley-Line Ward Amplification',
              detail: 'Ancient castle founders rarely chose hilltops by whim alone; they built fortresses atop natural intersections of magical earth currents and resonant stone. Anchoring runic arrays over these rich nodes sustains sweeping wards effortlessly for centuries.',
            },
            {
              heading: 'Geometry of Combined Bindrunes',
              detail: 'Linking multiple runes together creates compound "bindrunes" that layer protection, concealment, and warning into one compact seal. Every angle and crossing stroke must balance arithmetically, because two clashing symbols cancel or fracture the ward.',
            },
            {
              heading: 'Bridging Craft and Wandwork',
              detail: 'Modern Curse-Breakers at Gringotts and ward-architects combine fluent rune reading with agile N.E.W.T. wandwork. Understanding the old carved language beneath castle walls lets you repair failing wards rather than hammering blindly with modern charms.',
            },
          ],
          pitfall: {
            mistake: 'Carving decorative runes onto wands or doorframes without checking how adjacent symbols interact geometrically.',
            correction: 'Treat runic arrays like electrical wiring for ambient magic—verify compatibility and balance every stroke before charging stone or metal.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass Basalt Rune Slab',
              command: '/me sends the carved Scottish basalt block down the front bench so students can trace the clean, deep chisel grooves',
            },
            {
              label: 'Inspect Bindrune Concepts',
              command: '/me circulates around desks, examining pairs’ chalk-slate ward blueprints and checking symbol balance',
            },
          ],
          activityTitle: 'Gringotts Curse-Breaker Rune Audit',
          setup: 'For three minutes, take the role of junior Curse-Breakers inspecting an ancient threshold ward etched into stone.',
          steps: [
            'Compare a spoken Shield Charm (Protego) with a carved Algiz-Othala threshold ward across duration, energy source, and portability.',
            'Explain in two sentences why Hogwarts’s Founders anchored runes into living bedrock rather than relying solely on daily spoken wards.',
            'Identify one catastrophic risk if an untrained apprentice chisels a conflicting third rune onto an existing ancient doorway seal.',
          ],
          stretchChallenge: 'Connect runic permanence back to ancient goblin-wrought silver and medieval wardstones—asking how carved symbols preserve magic cleanly across centuries.',
        },
        closing: {
          meCommands: [
            {
              label: 'Store Carved Basalt Block',
              command: '/me lifts the dark basalt stone back into its padded box and wipes the three Futhark runes clean',
            },
          ],
          reviewQA: [
            {
              question: 'How do carved Ancient Runes interact with ambient magical fields differently from spoken spells?',
              answer: 'Runes serve as enduring physical conduits embedded in stone or metal, continuously channeling ambient magic rather than fading after one cast.',
            },
            {
              question: 'Why did ancient fortress builders construct castles over natural magical intersections?',
              answer: 'To amplify and feed permanent runic wards effortlessly across centuries.',
            },
          ],
          homework: 'Write six inches explaining how runic anchors and modern wandwork complement each other in Curse-Breaking and ward maintenance.',
          takeaway: 'Spoken spells are lightning across the sky; carved runes are rivers cut deep into bedrock that never forget their course.',
        },
      },
      {
        id: 'mt-57-10',
        title: 'Department of Mysteries Research',
        canon: 'N.E.W.T. Capstone · The Six Locked Chambers',
        opening: {
          meCommands: [
            {
              label: 'Draw Six Mystery Doors',
              command: '/me chalks a circular black hall ringed with six numbered doorways around a quiet starry center',
            },
            {
              label: 'Close Theory Tome Slowly',
              command: '/me closes the leatherbound Magical Theory treatise with quiet reverence and rests both hands flat on the oak lectern',
            },
          ],
          hook: 'Seven years ago, you stepped into this classroom wondering how a simple flick made a feather float. Today, at the threshold of your N.E.W.T.s, you stand looking into the black circular rotunda nine levels beneath the Ministry—where Unspeakables spend whole lifetimes probing the six boundaries where ordinary wandwork ends and the universe itself answers.',
          context: 'Our N.E.W.T. capstone unifies seven years of Magical Theory, reminding graduating scholars that genuine mastery begins with humility before the unknown.',
          warmupPrompt: {
            question: 'Which single chamber inside the Department of Mysteries remains permanently locked against every spell and Unspeakable?',
            answer: 'The Love Room, housing the deepest and most mysterious magical force of all.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Name Each Chamber Round Circle',
              command: '/me points calmly to each chalk doorway around the circular hall: Time, Space, Thought, Death, Prophecy, and Love',
            },
          ],
          points: [
            {
              heading: 'Time and Space Chambers',
              detail: 'In the Time Room, glittering clocks and enchanted hourglasses guard the fragile laws of temporal magic. Beside it, the Space Chamber holds floating planetary models where gravity and distance obey deep spatial geometry rather than earthly rooms.',
            },
            {
              heading: 'Thought and Prophecy Chambers',
              detail: 'In the Brain Room, green tanks preserve living tendrils of raw thought capable of entangling minds that reach carelessly. Across the hall, towering shelves of glowing glass spheres record true Prophecies—audible only to those whom destiny binds to them.',
            },
            {
              heading: 'Death’s Whispering Veil',
              detail: 'In the sunken amphitheater of the Death Chamber stands an ancient weathered archway hung with a tattered black veil that flutters without wind. Whispering voices drift softly from behind it, reminding even the greatest duelists that the boundary between life and death stays veiled to living eyes.',
            },
            {
              heading: 'Wonder Over Graduation Arrogance',
              detail: 'Finally, behind the perpetually locked door rests Love—a force stronger than Death, Time, or Prophecy combined. True N.E.W.T. scholarship leaves Hogwarts not boasting it knows everything, but awed by how vast and alive magic truly remains.',
            },
          ],
          pitfall: {
            mistake: 'Treating N.E.W.T. graduation as the finish line of magical knowledge—or approaching deep mysteries with reckless curiosity.',
            correction: 'Carry disciplined humility, ethical restraint, and lifelong wonder into whatever Ministry office, workshop, or quiet kitchen awaits beyond the castle gates.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lead Capstone Chamber Circle',
              command: '/me steps out from behind the lectern to stand informally among the N.E.W.T. benches for a closing seminar',
            },
            {
              label: 'Hear Scholarly Reflections',
              command: '/me listens intently as each graduating student shares which Mystery chamber draws their character’s curiosity most',
            },
          ],
          activityTitle: 'The Circular Hall Capstone Colloquium',
          setup: 'Spend your final three minutes of Magical Theory in a quiet N.E.W.T. colloquium connecting all seven years of study to the six deep mysteries.',
          steps: [
            'Choose the single Department of Mysteries chamber (Time, Space, Thought, Death, Prophecy, or Love) that fascinates your character most and state one earlier Hogwarts lesson that points toward it.',
            'Identify one strict ethical boundary an Unspeakable must honor inside that chosen chamber so curiosity never turns destructive.',
            'Share one question about magic that still remains unanswered for you after seven years—celebrating wonder over false certainty.',
          ],
          stretchChallenge: 'Trace how the First Law of Magic—that magic responds first to the disciplined mind and moral will—echoes across all six Department of Mysteries chambers.',
        },
        closing: {
          meCommands: [
            {
              label: 'Dismiss Graduating Scholars',
              command: '/me bows once with warm pride to the graduating N.E.W.T. class and taps the circular chalk hall softly into gold dust',
            },
          ],
          reviewQA: [
            {
              question: 'Name all six fundamental forces studied inside the Department of Mysteries.',
              answer: 'Time, Space, Thought, Death, Prophecy, and Love.',
            },
            {
              question: 'What attitude defines a true N.E.W.T. master of Magical Theory upon leaving Hogwarts?',
              answer: 'Disciplined humility and enduring wonder at how much of magic’s architecture remains beyond any single wand.',
            },
          ],
          homework: 'Write a Capstone Reflection naming one magical law from these seven years that reshaped how you see wandcraft—and one mystery you hope to explore beyond Hogwarts.',
          takeaway: 'Spells fade and wands grow old, yet wonder at the laws holding magic together stays bright for a lifetime.',
        },
      },
    ],
  },
};
