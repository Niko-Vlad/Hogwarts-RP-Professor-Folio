import type { SubjectCurriculum } from '../../types/curriculum';

export const FLYING_CURRICULUM: SubjectCurriculum = {
  id: 'flying',
  name: 'Flying Instructor',
  shortName: 'Flying',
  tagline: 'Broomstick balance, aerial discipline, and Quidditch field drills on the Training Grounds',
  years: {
    y12: [
      {
        id: 'fl-12-1',
        title: 'Broomstick Fundamentals & the Cushioning Charm (1820)',
        canon: 'Department of Magical Games Archives · Elliot Smethwyck (1820)',
        opening: {
          meCommands: [
            {
              label: 'Line Up School Brooms',
              command: '/me walks down the row of battered school brooms laid neatly along the dewy Training Grounds lawn',
            },
            {
              label: 'Tap Smethwyck Sketch',
              command: '/me holds up a faded diagram of an 1820 Cushioning Charm glowing softly along an ash broom handle',
            },
          ],
          hook: 'Before you complain about the stiffness of a Hogwarts school broom, take a moment to silently thank Elliot Smethwyck. Prior to his 1820 invention of the Cushioning Charm, flying a broomstick meant straddling bare carved wood for miles—enduring splinters, cramped hips, and bruised tailbones just to cross a single valley.',
          context: 'For first- and second-years stepping onto the Training Grounds for the very first time, summoning, mounting, and rising cleanly form the foundation of every aerial skill you will ever use at Hogwarts.',
          warmupPrompt: {
            question: 'Why does a broomstick often roll lazily or refuse to budge when a beginner commands "Up!"?',
            answer: 'Broomsticks respond directly to the flyer’s clarity of intent; hesitation, doubt, or a timid tone leaves the Hover Charm unconvinced.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Summon Demonstration Broom',
              command: '/me extends a steady right palm beside a weathered broom and calls "Up!" so the handle snaps cleanly into hand',
            },
          ],
          points: [
            {
              heading: 'The Confident "Up!" Command',
              detail: 'Stand squarely to the left of your broomstick with your right hand held open a few inches above the ash shaft. Speak "Up!" in a crisp, unambiguous voice; whispering or wavering makes the broom merely twitch or roll in the wet grass.',
            },
            {
              heading: 'Balanced Mounting Posture',
              detail: 'Swing your leg over the handle smoothly without kicking the tail twigs, seating yourself along the center of balance. Keep your knees lightly bent, your back straight rather than hunched, and both hands spaced evenly in front of you.',
            },
            {
              heading: 'Controlled Forward Lift',
              detail: 'Rising off the turf requires only the faintest forward shift of your chest—never a violent lunge. Leaning too far over the front twigs shoots an eager first-year straight toward the castle battlements before they know how to steer.',
            },
            {
              heading: 'Smethwyck’s 1820 Cushioning Charm',
              detail: 'In 1820, Elliot Smethwyck wove an invisible magical seat directly above the broom shaft, transforming excruciating bare-wood flights into comfortable long-distance travel. Even on ancient school brooms, that Cushioning Charm carries your weight when you sit squarely over the center.',
            },
          ],
          pitfall: {
            mistake: 'Muttering "Up!" with doubt in your voice, or throwing your weight sharply forward the instant your boots leave the grass.',
            correction: 'Plant both heels firmly, project a clear command to the handle, and keep your spine tall as you rise two steady feet.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Demonstrate Two-Foot Hover',
              command: '/me mounts cleanly, leans a fraction forward, and holds a motionless two-foot hover above the Training Grounds',
            },
            {
              label: 'Coach First-Year Grip',
              command: '/me paces slowly along the line of hovering students, steadying crooked shoulders and checking hand spacing',
            },
          ],
          activityTitle: 'Synchronized "Up!" & Two-Foot Hover',
          setup: 'Every student stands beside their assigned school broom along the white chalk line on the Training Grounds. Over the next three minutes, you will summon your broom on the whistle, mount cleanly, and hold a calm two-foot hover.',
          steps: [
            'Place your broom flat at your right side, extend your open right hand, and snap "Up!" cleanly on the instructor’s whistle.',
            'Mount evenly without jostling your neighbor, check that your knees are bent, and lock your grip six inches apart.',
            'Lean slightly forward to lift two feet off the grass, hold completely still for five slow breaths, and settle back down.',
          ],
          stretchChallenge: 'Students whose brooms leap straight into their palms on the first try may practice lifting slowly to three feet and descending onto the exact chalk mark without drifting.',
        },
        closing: {
          meCommands: [
            {
              label: 'Stack Training Brooms',
              command: '/me blows a crisp silver whistle and motions for every student to dismount and rack their broom in the shed',
            },
          ],
          reviewQA: [
            {
              question: 'What happens if you command "Up!" with uncertainty in your voice?',
              answer: 'The broom senses your hesitation and either rolls sluggishly along the turf or refuses to leap into your hand.',
            },
            {
              question: 'How did Elliot Smethwyck change broomstick travel in 1820?',
              answer: 'He invented the Cushioning Charm, creating an invisible padded seat above the shaft so riders no longer suffered splinters and bruises.',
            },
          ],
          homework: 'Stand in front of a dormitory mirror or beside the courtyard bench for two minutes tonight and check your straight-backed mounting posture and spaced grip.',
          takeaway: 'Firm intent brings the broom cleanly to your hand, and calm posture keeps it steady beneath you.',
        },
      },
      {
        id: 'fl-12-2',
        title: 'Why Broomsticks? Muggle Concealment',
        canon: 'Department of Magical Games Archives · Pre-Statute Survival',
        opening: {
          meCommands: [
            {
              label: 'Compare Hearth & Racing Brooms',
              command: '/me props a plain hearth-sweeping broom beside a lacquered racing shaft in the middle of the lawn',
            },
            {
              label: 'Tap Statute Scroll',
              command: '/me unrolls a weather-worn parchment listing medieval witch-hunts and early Muggle concealment laws',
            },
          ],
          hook: 'Have you ever wondered why witches and wizards fly across the sky astride sweeping brooms instead of upholstered armchairs, oak barrels, or winged bathtubs? The choice had nothing to do with comfort and everything to do with pure survival in an era when suspicious Muggle neighbors knocked on doors unannounced.',
          context: 'First- and second-years must understand that broomsticks are not toys—they are precision-charmed instruments forged out of magical secrecy long before Hogwarts ever hosted a Quidditch Cup.',
          warmupPrompt: {
            question: 'Why did early British wizards reject large enchanted furniture in favor of ordinary household broomsticks?',
            answer: 'Every Muggle cottage already kept a broom by the hearth, so a flying broom leaning in a corner attracted zero suspicion during an unexpected visit.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Point to Twig Bindings',
              command: '/me runs a gloved finger over the rough birch twigs and leather cord of an antique replica broom',
            },
          ],
          points: [
            {
              heading: 'Concealment Before the Statute',
              detail: 'Long before the International Statute of Secrecy took effect in 1692, magical families lived side by side with Muggles who feared witchcraft. Enchanting an object that already belonged beside every fireplace ensured a quick escape without leaving glowing carriages or floating chairs behind.',
            },
            {
              heading: 'Portable Everyday Disguise',
              detail: 'If Muggle neighbors burst into a cottage uninvited, a charmed broomstick propped casually near the chimney drew not a second glance. Larger enchanted contraptions were nearly impossible to hide inside cramped stone rooms.',
            },
            {
              heading: 'Limitations of Homemade Brooms',
              detail: 'Early do-it-yourself flight charms were rough, unvarnished, and notoriously temperamental. Homemade brooms typically flew at only one jerky speed—straight ahead or barely hovering—leaving riders sore, windburned, and praying they would not miss their landing field.',
            },
            {
              heading: 'Birth of Guild Broommakers',
              detail: 'Once the demand for reliable travel and early broom games grew, dedicated broommakers formed specialized guilds. By layering tailored charms into seasoned ash and hazel handles, commercial craftspeople turned crude hearth tools into responsive flying mounts.',
            },
          ],
          pitfall: {
            mistake: 'Treating a school broom like a reckless sled or forgetting why its slender silhouette was designed around secrecy.',
            correction: 'Handle every broomstick with respect for the centuries of charm-work concealed inside its modest wooden frame.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pose Concealment Riddle',
              command: '/me leans casually on the antique hearth broom, scanning the circle of first-years with raised eyebrows',
            },
            {
              label: 'Track Partner Sketches',
              command: '/me walks around the grass circle, nodding over students’ shoulders as they debate modern disguises',
            },
          ],
          activityTitle: 'Modern Muggle Concealment Challenge',
          setup: 'Gather in pairs beside the chalk circle on the Training Grounds. For three minutes, put yourselves in the boots of pre-Statute broommakers and design a modern everyday object that could hide flight charms right under Muggle noses.',
          steps: [
            'With your partner, pick one ordinary item found in almost every modern Muggle home or street—such as an umbrella, mop, or bicycle pump.',
            'Discuss two practical flight problems your chosen object would create (such as balance, wind resistance, or steering) compared to a broomstick.',
            'Present your disguised object to the class in two crisp sentences, explaining where you would store it when Muggles walk by.',
          ],
          stretchChallenge: 'Advanced pairs may suggest one simple charm—besides flight itself—needed to keep a Muggle from accidentally discovering the object’s secret.',
        },
        closing: {
          meCommands: [
            {
              label: 'Rack Replica Brooms',
              command: '/me lifts the antique hearth broom onto his shoulder and waves the class toward the castle steps',
            },
          ],
          reviewQA: [
            {
              question: 'Why did broomsticks beat armchairs and barrels for early magical flight?',
              answer: 'They were lightweight, easy to hide in a corner, and completely ordinary in every Muggle household.',
            },
            {
              question: 'What major drawback plagued early homemade flying brooms?',
              answer: 'They lacked layered control charms, usually flying at a single awkward speed with painful bare-wood handling.',
            },
          ],
          homework: 'Write three inches of parchment describing one everyday object you think wizards might have enchanted if brooms had never been invented, and why it would succeed or fail.',
          takeaway: 'Every broomstick carries a legacy of quiet ingenuity built to keep wizards safe in plain sight.',
        },
      },
      {
        id: 'fl-12-3',
        title: 'Early Broomcraft: Hand-Carving & the Oakshaft 79 (1879)',
        canon: 'Broomstick History · Elias Grimstone (1879) · Seasoned Oak Craft',
        opening: {
          meCommands: [
            {
              label: 'Unroll Broom Blueprints',
              command: '/me pins two sprawling parchment blueprints side by side against the wooden equipment shed',
            },
            {
              label: 'Trace Oakshaft Handle',
              command: '/me taps the thick, barrel-chested oak silhouette of the 1879 Oakshaft 79 with a brass pointer',
            },
          ],
          hook: 'Early commercial broomsticks suffered from one terrifying flaw: they were built to go fast and endure storms, yet utterly hopeless at turning sharply or stopping on a Knut. Imagine hurtling over the Highland cliffs with plenty of courage and nowhere near enough steering.',
          context: 'Knowing how Elias Grimstone and Gladys Boothby solved strength and height—and why braking had to follow—helps younger flyers appreciate why controlled deceleration matters more than raw speed.',
          warmupPrompt: {
            question: 'Why did Elias Grimstone build the 1879 Oakshaft 79 with such a remarkably thick solid-oak shaft?',
            answer: 'The Oakshaft 79 was thick, heavy, and built to survive brutal ocean winds, though steering its chunky frame for thousands of miles demanded immense strength.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare Ash & Oak Rods',
              command: '/me balances a stout oak stave in one hand and a slender, flexible ash rod in the other',
            },
          ],
          points: [
            {
              heading: 'Grimstone’s 1879 Oakshaft 79',
              detail: 'Crafted by Elias Grimstone of Portsmouth in 1879, the Oakshaft 79 boasted a thick, heavy oak shaft engineered to withstand fierce gales. While its durability later carried Jocunda Sykes across the Atlantic, it proved far too bulky and sluggish for agile Quidditch turns.',
            },
            {
              heading: 'Weight vs. Turning Agility',
              detail: 'While Grimstone’s sturdy Oakshaft 79 weathered fierce gales effortlessly, its thick oak shaft proved far too sluggish for crisp Quidditch turns. Late-Victorian broom-makers spent years experimenting with lighter ash tapers and springier willow tail-twigs.',
            },
            {
              heading: 'The Speed-Without-Brakes Problem',
              detail: 'Even as handles grew lighter and faster, early flyers still had to drag their boots across turf or aim vaguely upward to bleed off momentum. Overshot landings and tangled mid-air pileups remained an everyday hazard on village pitches.',
            },
            {
              heading: 'Horton-Keitch Braking Charm',
              detail: 'Without any single standardized braking patent yet, 1890 flyers rely on traditional Cushioning Charms and practiced counter-leaning when checking steep dives. Understanding those mechanical limits builds genuine aerial precision.',
            },
          ],
          pitfall: {
            mistake: 'Racing forward at top school-broom speed without checking your braking room before reaching the stadium wall or another flyer.',
            correction: 'Gauge your stopping distance early and ease backward smoothly long before you reach your landing mark.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Model Glide-to-Stop',
              command: '/me glides briskly ten yards across the lawn, eases gently backward, and halts neatly at the chalk line',
            },
            {
              label: 'Observe Braking Arcs',
              command: '/me stands near the finish line with whistle poised, watching students gauge their stopping distance',
            },
          ],
          activityTitle: 'Controlled Glide-to-Stop Drill',
          setup: 'Two chalk lines sit fifteen yards apart on the Training Grounds. Over the next three minutes, students take turns gliding smoothly from the start line and engaging a gentle backward pull so they come to a complete hover directly over the second line.',
          steps: [
            'Lift into a steady three-foot hover at the start line and establish calm, even breathing.',
            'Lean slightly forward to glide at a brisk walking pace toward the second chalk mark ten yards ahead.',
            'Three yards before the mark, shift your weight smoothly upright and pull back gently until you hover dead still over the chalk.',
          ],
          stretchChallenge: 'Flyers who nail the dead stop over the second chalk line on their first pass may try accelerating to a light jog pace and still halting within one broom-length.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Up Blueprints',
              command: '/me unpins the 1879 Oakshaft blueprints and tucks them snugly into a leather scroll tube',
            },
          ],
          reviewQA: [
            {
              question: 'What strength—and what clear drawback—defined Elias Grimstone’s 1879 Oakshaft 79?',
              answer: 'Gladys Boothby replaced the heavy oak shaft with slender ash, making the broom agile and capable of flying much higher.',
            },
            {
              question: 'Which innovation finally ended overshot landings and mid-air collisions?',
              answer: 'The Horton-Keitch Braking Charm, which allowed flyers to slow down smoothly and stop with precision.',
            },
          ],
          homework: 'Write a short paragraph weighing why Grimstone’s 1879 Oakshaft 79 prioritized gale-force durability over tight pitch agility.',
          takeaway: 'Speed means nothing without control—true broomcraft was born when height and agility met reliable braking.',
        },
      },
      {
        id: 'fl-12-4',
        title: 'Hovering & Braking Charms',
        canon: 'First-Year Flight Safety · Controlled Stops',
        opening: {
          meCommands: [
            {
              label: 'Hover Motionless Above Grass',
              command: '/me rises smoothly to three feet above the lawn and crosses both ankles in complete stillness',
            },
            {
              label: 'Check Wind Pennants',
              command: '/me glances toward the fluttering stadium pennants to measure the light morning breeze',
            },
          ],
          hook: 'Any reckless first-year can point a broom nose upward and kick off at full tilt. The true measure of a flyer is whether you can bring a moving broom to a whisper-quiet halt without flipping backward off the twigs or plowing two furrows in the lawn.',
          context: 'Mastering a steady low hover and calm Braking Charm response is mandatory for first- and second-years before you are cleared to fly higher than ten feet.',
          warmupPrompt: {
            question: 'Why do instructors insist on a ten-second motionless hover before letting beginners fly forward?',
            answer: 'If you cannot keep a broom level and still at three feet, you do not yet control your center of gravity well enough to steer or stop at speed.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tilt Handle Back Gently',
              command: '/me rocks the broom handle back barely an inch, demonstrating how the Braking Charm responds to subtle pressure',
            },
          ],
          points: [
            {
              heading: 'Engaging the Braking Charm',
              detail: 'To slow down, ease your torso upright and apply gentle, even backward pressure on the shaft. Modern Braking Charms read subtle shifts in weight and wrist angle, bleeding off forward speed smoothly without shuddering.',
            },
            {
              heading: 'Avoiding Abrupt Handle Yanks',
              detail: 'Panicking and yanking the broom straight toward your chest throws your center of gravity behind the tail twigs. The broom stops dead while your momentum pitches you backward onto the grass.',
            },
            {
              heading: 'Nose-Down Drag Hazards',
              detail: 'The opposite mistake happens when a nervous flyer leans rigidly over the front of the shaft while trying to slow down. Conflicting forward lean and backward hand pressure drives the twigs downward until your toes drag across the turf.',
            },
            {
              heading: 'The Ten-Second Hover Standard',
              detail: 'A genuine hover means hovering three feet above a single blade of grass for ten full seconds without drifting forward, sideways, or bobbing up and down. Tiny breath-sized adjustments with your hips keep the Hover Charm balanced.',
            },
          ],
          pitfall: {
            mistake: 'Yanking the broom handle violently toward your chin the moment you see a cone or teammate ahead.',
            correction: 'Sit tall, breathe out slowly, and apply smooth progressive pressure until the broom settles into a level hover.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Count Ten-Second Hover',
              command: '/me raises an hourglass above his head, calling out slow, steady seconds as the class holds position',
            },
            {
              label: 'Steady Drifting Student',
              command: '/me steps neatly beside a wobbling flyer, reminding them to relax their white-knuckled grip',
            },
          ],
          activityTitle: 'Fifteen-Second Box Hover Drill',
          setup: 'Each flyer hovers inside an imaginary three-foot square marked by grass tufts along the pitch edge. Over three minutes, we will run two rounds: holding completely motionless at three feet, followed by a gentle forward glide into a calm dead stop.',
          steps: [
            'Rise smoothly to three feet above your marker and fix your gaze on a single point across the pitch.',
            'Hold completely still for fifteen slow seconds, correcting any tiny drift with gentle hip shifts rather than jerking your wrists.',
            'Lean forward for two paces of gentle glide, then sit tall and ease back to stop directly over your grass marker.',
          ],
          stretchChallenge: 'Students who stay completely inside their marker for the full fifteen seconds may try closing one eye for five seconds to test their inner-ear broom balance.',
        },
        closing: {
          meCommands: [
            {
              label: 'Signal Grounding Whistle',
              command: '/me gives two short whistle blasts, guiding every student down to a clean two-foot landing',
            },
          ],
          reviewQA: [
            {
              question: 'What happens if you yank back abruptly on your broom handle at high speed?',
              answer: 'The Braking Charm halts the broom suddenly while your body keeps moving, pitching you backward off the handle.',
            },
            {
              question: 'How long should a beginner hold a steady three-foot hover before flying faster?',
              answer: 'At least ten steady seconds without drifting forward, sideways, or dragging their boots.',
            },
          ],
          homework: 'Practice counting slow, even breaths while sitting straight-backed on a bench tonight, training your shoulders to drop rather than hunch under pressure.',
          takeaway: 'A calm flyer stops with inches to spare; a panicked flyer fights the charm and loses balance.',
        },
      },
      {
        id: 'fl-12-5',
        title: 'Tight Turns & Figure-Eights',
        canon: 'Flight Control Basics · Banking with Shoulders',
        opening: {
          meCommands: [
            {
              label: 'Set Brass Practice Cones',
              command: '/me drops two gleaming brass cones twenty yards apart on the freshly mown Training Grounds',
            },
            {
              label: 'Mime Hawk Wing Bank',
              command: '/me tilts both shoulders cleanly to the left while keeping his broom nose angled subtly upward',
            },
          ],
          hook: 'Watch a kestrel wheeling above the Owlery and you will notice it never twists its beak sideways to turn—it dips one wing smoothly into the air and lets the curve carry it round. Steering a broomstick works the exact same way: bank with your shoulders, not by wrenching the handle like a ship’s wheel.',
          context: 'For first- and second-years, learning smooth shoulder banking unlocks agile navigation without spinning wildly out of control.',
          warmupPrompt: {
            question: 'Why does twisting the broom handle sharply sideways fail to produce a clean turn?',
            answer: 'Twisting the shaft only spins the broom awkwardly beneath your hips instead of banking your center of mass into a smooth arc.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Fly Low Figure-Eight',
              command: '/me sweeps in a silky figure-eight around both brass cones at waist height, barely grazing the grass tips',
            },
          ],
          points: [
            {
              heading: 'Banking with Your Shoulders',
              detail: 'Initiate every turn by leaning your inside shoulder and hip gently toward the direction you want to curve. Keep the front of the handle lifted just a hair so the broom carves a smooth arc instead of losing altitude.',
            },
            {
              heading: 'Momentum Prevents Side-Slips',
              detail: 'Attempting a sharp bank while nearly stationary causes the broom to slide sideways like a boot on ice. Always carry gentle forward momentum into the curve so the Hover and Glide charms grip the air cleanly.',
            },
            {
              heading: 'Gaze Leads the Broom',
              detail: 'Your broom naturally follows the line of your eyes and collarbone. Pick your exit point around the cone before you even reach it; staring straight down at the cone itself makes beginners drift right into it.',
            },
            {
              heading: 'Leveling Out Smoothly',
              detail: 'As you exit a left turn to begin a right turn in a figure-eight, bring your shoulders level for one full beat before banking the opposite way. Rushing the transition snaps the tail twigs sideways and wobbles your seat.',
            },
          ],
          pitfall: {
            mistake: 'Gripping the shaft with locked elbows and wrenching the front nose sideways while staring straight down at the obstacle.',
            correction: 'Look ahead toward your exit line, keep gentle forward speed, and tilt smoothly from the shoulders.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Flag Figure-Eight Lane',
              command: '/me steps clear of the two brass cones and waves the first pair of students into the figure-eight lane',
            },
            {
              label: 'Guide Student Gaze',
              command: '/me calls out "Eyes on the far cone!" as a second-year curves smoothly around the first turn',
            },
          ],
          activityTitle: 'Low-Speed Figure-Eight Slalom',
          setup: 'Two brass cones sit twenty yards apart in a wide clear lane. Over three minutes, students fly one by one at four feet altitude, weaving a smooth, wide figure-eight around both cones without dropping a boot.',
          steps: [
            'Approach the first cone at a calm walking speed, fixing your eyes on the open turf beyond its outer curve.',
            'Dip your inside shoulder gently to sweep smoothly around the cone, keeping a light upward angle on the nose.',
            'Center your weight cleanly for one beat between the cones, then bank smoothly the opposite direction around the second cone.',
          ],
          stretchChallenge: 'Flyers who complete a wobble-free figure-eight may weave a second tighter loop while keeping their knees steady and elbows relaxed.',
        },
        closing: {
          meCommands: [
            {
              label: 'Collect Brass Cones',
              command: '/me summons both brass cones cleanly back into a canvas sack once every flyer touches down',
            },
          ],
          reviewQA: [
            {
              question: 'What happens if you yank the handle sideways instead of banking with your shoulders?',
              answer: 'The broom spins or wobbles awkwardly under your seat instead of carving a stable curved flight path.',
            },
            {
              question: 'Why must you maintain gentle forward speed when entering a turn?',
              answer: 'Without forward momentum, banking steeply causes a sudden sideways slip and loss of altitude.',
            },
          ],
          homework: 'Walk a figure-eight path across your common room or courtyard tonight, practicing turning your head and shoulders toward your exit point before your feet follow.',
          takeaway: 'Where your eyes and shoulders lead calmly, your broomstick will follow without a wobble.',
        },
      },
      {
        id: 'fl-12-6',
        title: 'Mounting & Dismounting Safely',
        canon: 'First-Year Protocol · Grounding Rules',
        opening: {
          meCommands: [
            {
              label: 'Inspect Turf Landing Zone',
              command: '/me boots away a stray pebble on the Training Grounds landing strip and marks a crisp chalk square',
            },
            {
              label: 'Demonstrate Grounded Mount',
              command: '/me steps astride a stationary school broom, keeping both boot soles planted until hands are set',
            },
          ],
          hook: 'Students assume the Hospital Wing Matron sees the worst flying injuries from thirty-foot plunges, yet far more first-years limp into the Hospital Wing from the final three feet above the grass. Impatient landings and sloppy leaps off moving handles twist more ankles than every storm gust combined.',
          context: 'Safe mounting and grounding habits protect every first- and second-year from avoidable sprains and keep runaway brooms from bolting into classmates.',
          warmupPrompt: {
            question: 'Why do so many beginner flying scrapes happen in the last yard before touching the ground?',
            answer: 'Beginners get impatient once the grass looks close, leaning awkwardly or stepping off while the broom is still gliding forward.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Glide to Dead Hover',
              command: '/me descends softly to three inches above the turf, pauses in a dead hover, and sets both boots down evenly',
            },
          ],
          points: [
            {
              heading: 'Centered Descent Weight',
              detail: 'As you descend, keep your torso centered evenly over the shaft rather than shifting to one side in anticipation of stepping off. Tilting sideways three feet up scrapes one knee against the handle or sends the tail swinging into your shins.',
            },
            {
              heading: 'Zero Moving Dismounts',
              detail: 'Never vault or step off a broom while it still carries forward glide. Bring the broom to a complete, motionless hover inches above the grass before lifting a single foot clear.',
            },
            {
              heading: 'Two-Foot Touchdown Rule',
              detail: 'Lower yourself until both boot heels kiss the turf together, absorbing the feather-light weight evenly through bent knees. Dropping one boot down early while the broom still hovers twists ankles fast.',
            },
            {
              heading: 'Hold Until Grounded',
              detail: 'Keep both hands firmly around the shaft until your weight stands solidly on the grass and the broom settles completely. Letting go half a second too early sends an unburdened broom shooting upward or skittering away.',
            },
          ],
          pitfall: {
            mistake: 'Swinging one leg off the broom while still skimming forward two feet above the grass.',
            correction: 'Engage the Braking Charm to a full stationary hover first, settle both boots evenly on the turf, and only then release your grip.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Call Touchdown Cadence',
              command: '/me claps a slow, steady three-beat rhythm—hover, pause, touchdown—for the line of flyers',
            },
            {
              label: 'Check Boot Placement',
              command: '/me kneels near the chalk strip, watching closely that both boots touch grass simultaneously',
            },
          ],
          activityTitle: 'Clean Mount & Two-Foot Touchdown',
          setup: 'Working in pairs across the chalk landing strip, each student practices three consecutive cycles of clean mounting, lifting to two feet, gliding five paces, and grounding silently with both feet together.',
          steps: [
            'Mount cleanly with straight posture, lift smoothly to two feet, and glide forward five gentle paces.',
            'Ease upright into a dead stationary hover six inches above the grass and hold still for two heartbeats.',
            'Set both boots evenly onto the turf together, keep both hands on the shaft until grounded, then step cleanly clear.',
          ],
          stretchChallenge: 'Partners who land silently without kicking up a single blade of grass may try grounding accurately onto a folded cloak without wrinkling it.',
        },
        closing: {
          meCommands: [
            {
              label: 'Sweep Chalk Strip',
              command: '/me taps the wooden shed door with a gloved fist as the last pair racks their brooms neatly',
            },
          ],
          reviewQA: [
            {
              question: 'Why should you never jump off a broom before reaching a complete stationary hover?',
              answer: 'Forward momentum twists ankles on impact and sends the unweighted broom shooting unpredictably across the pitch.',
            },
            {
              question: 'When is it safe to take your hands off the broom handle after landing?',
              answer: 'Only after both boots are planted solidly on the turf and the Hover Charm has settled completely.',
            },
          ],
          homework: 'Write down the three-step grounding checklist in your notebook and recite it once before mounting any broom next lesson.',
          takeaway: 'A flight is never safely finished until the broom is still and both boots stand firmly on the grass.',
        },
      },
      {
        id: 'fl-12-7',
        title: 'Altitude Control & Vertigo',
        canon: 'Flight Psychology · Managing Height',
        opening: {
          meCommands: [
            {
              label: 'Point Toward Highland Horizon',
              command: '/me sweeps an arm toward the purple silhouette of the distant Highland ridges beyond the Quidditch stands',
            },
            {
              label: 'Hold Twenty-Foot Reference',
              command: '/me hovers calmly twenty feet above the lawn, keeping his chin level with the distant hills',
            },
          ],
          hook: 'If your knees feel suspiciously watery the first time your boots climb twenty feet above the turf, do not assume you lack magical nerve. Nearly every great Quidditch player felt that exact hollow flutter in their stomach—and conquered it not by grit alone, but by understanding where the human eye belongs in mid-air.',
          context: 'As first- and second-years begin climbing above head height, controlling vertigo and breathing keeps panic from turning minor gusts into wobbles.',
          warmupPrompt: {
            question: 'Where should you direct your gaze the moment you feel dizzy twenty feet in the air?',
            answer: 'Lift your chin and lock your eyes onto the steady distant horizon instead of staring straight down at the grass below.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Model Relaxed Breathing',
              command: '/me loosens his gloved grip slightly in mid-air, showing how relaxed shoulders keep the ash shaft rock-steady',
            },
          ],
          points: [
            {
              heading: 'The Horizon Anchor Technique',
              detail: 'Your inner ear relies on visual steadiness to judge balance. Looking straight down between your boots magnifies every tiny inch of sway into terrifying vertigo, whereas fixing your eyes on the distant Highland horizon flattens the world into calm stability.',
            },
            {
              heading: 'Steady Rhythmic Breathing',
              detail: 'Holding your breath stiffens your shoulders and tightens your fingers into a white-knuckle vise around the handle. Every micro-tremor in tense forearms shakes the broom shaft; slow, steady exhalations calm both your pulse and the Hover Charm.',
            },
            {
              heading: 'Gradual Five-Foot Climbs',
              detail: 'Never rocket straight up thirty feet before your balance feels settled. Climb in measured five-foot stages—pausing at ten, fifteen, and twenty feet for three calm breaths—so your equilibrium adapts naturally at every tier.',
            },
            {
              heading: 'Controlled Step-Down Descent',
              detail: 'If dizziness does strike mid-air, do not dive nose-first toward the turf in panic. Keep your chin level on the hills, angle the handle down just a sliver, and step smoothly back down five feet at a time.',
            },
          ],
          pitfall: {
            mistake: 'Staring vertically down between your boots while clenching the handle so hard your knuckles turn white.',
            correction: 'Raise your chin to the tree line or hills, unclench your fingers slightly, and breathe out over four slow counts.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lead Tiered Ascent',
              command: '/me climbs slowly alongside the line of flyers, pausing at five, ten, and fifteen feet with steady hand signals',
            },
            {
              label: 'Coach Breathing Rhythm',
              command: '/me glides near a tense student, nodding calmly and counting four slow counts aloud to ease their shoulders',
            },
          ],
          activityTitle: 'Three-Tier Horizon Ascent',
          setup: 'Standing spaced across the middle lawn, the class climbs together in gentle five-foot stages up to fifteen feet—never higher—focusing entirely on keeping chins level and grips light.',
          steps: [
            'Lift smoothly to five feet, lock your gaze onto the far castle battlements or Highland hills, and take two slow breaths.',
            'Angle gently upward to ten feet, loosen your fingers on the handle by half a grip, and hold level for five calm seconds.',
            'Climb smoothly to fifteen feet for three steady breaths without glancing down, then ease evenly back down to the grass.',
          ],
          stretchChallenge: 'Students comfortable at fifteen feet may practice gently turning their head left and right along the horizon without letting their altitude dip or climb.',
        },
        closing: {
          meCommands: [
            {
              label: 'Pat Practice Brooms',
              command: '/me steps down beside the turf line and signals students to rest their brooms across their knees',
            },
          ],
          reviewQA: [
            {
              question: 'Why does gripping the broom handle too tightly make your flight wobble?',
              answer: 'Tension in your forearms transfers tiny involuntary shudders straight into the sensitive flight charms along the shaft.',
            },
            {
              question: 'Why is staring straight down between your boots dangerous at twenty feet?',
              answer: 'It amplifies inner-ear vertigo and often makes nervous flyers unintentionally lean forward and pitch nose-down.',
            },
          ],
          homework: 'Practice four-second inhale and four-second exhale breathing drills twice before bed to keep your shoulders relaxed during climbs.',
          takeaway: 'Keep your eyes on the horizon and your breath unhurried, and height loses every bit of its sting.',
        },
      },
      {
        id: 'fl-12-8',
        title: 'Pitch Boundaries & Safety Rules',
        canon: 'Hogwarts Flight Regulations · Stay Inside the Rings',
        opening: {
          meCommands: [
            {
              label: 'Gesture Across Pitch Towers',
              command: '/me sweeps a gloved hand across the six tall Quidditch stadium towers bordering today’s flight corridor',
            },
            {
              label: 'Point Toward Forest Edge',
              command: '/me points firmly toward the dark canopy of the Forbidden Forest and shakes his head once',
            },
          ],
          hook: 'Look out from the Training Grounds and the Highland sky seems endless—until you notice where the Forbidden Forest bristles to the east, the Black Lake deepens to the south, and Hogwarts’s jagged rooftops tower overhead. Every safe flight begins by knowing the invisible walls you never cross.',
          context: 'Before first- and second-years fly independent drills across the grounds, Hogwarts airspace boundaries and traffic etiquette are strictly non-negotiable.',
          warmupPrompt: {
            question: 'If one flyer is climbing upward and another is descending to land, who holds right-of-way?',
            answer: 'The descending flyer always holds right-of-way because their field of vision below is narrowed and they are committing to turf contact.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Mark Two-Broom Spacing',
              command: '/me lays two school brooms end-to-end on the lawn to show the minimum safe gap between flyers',
            },
          ],
          points: [
            {
              heading: 'Strict Off-Limits Zones',
              detail: 'Flying over the Forbidden Forest, skimming unsupervised across the Black Lake, or weaving near castle towers and chimneys is strictly forbidden. Magical creatures in the trees and unpredictable downdrafts around stone turrets turn minor slips into emergencies.',
            },
            {
              heading: 'Two-Broom-Length Separation',
              detail: 'Always keep at least two full broom-lengths of clear air between yourself and every other flyer during class drills. Sudden Scottish gusts can push a broom sideways in an instant, tangling tail twigs and locking handles together.',
            },
            {
              heading: 'Right-of-Way for Landers',
              detail: 'A flyer descending toward the grass or raising one hand in a landing signal always holds priority. Climbing or cruising flyers must peel smoothly aside and yield clear turf beneath them.',
            },
            {
              heading: 'Clear Distress Signals',
              detail: 'If a strap snaps, vertigo hits, or your broom begins drifting uncontrollably, shout "Clear!" and raise one free hand briefly so classmates give you wide berth. Silent emergencies endanger everyone sharing the airspace.',
            },
          ],
          pitfall: {
            mistake: 'Drifting lazily toward the Forbidden Forest tree line to chase a breeze, or crowding right behind a classmate’s tail twigs.',
            correction: 'Keep the stadium towers inside your peripheral vision, maintain two full broom-lengths of gap, and yield immediately to anyone descending.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Direct Traffic Drill',
              command: '/me stands at the pitch centerline waving two colored flags—green for climb, amber for yield',
            },
            {
              label: 'Check Corridor Spacing',
              command: '/me hovers slowly along the edge of the flight lane, verifying two-broom gaps between every student',
            },
          ],
          activityTitle: 'Right-of-Way Corridor Exercise',
          setup: 'Students divide into two lanes hovering five yards apart at six feet altitude. Over three minutes, we will practice cruising past oncoming flyers on the right while immediately giving wide room whenever a partner signals a descent.',
          steps: [
            'Cruise gently down your assigned lane while maintaining at least two broom-lengths behind the flyer ahead of you.',
            'When the instructor raises the amber flag for a designated pair, those flyers raise one hand briefly and descend cleanly.',
            'All neighboring flyers immediately angle two yards wider to clear the landing corridor until both boots touch grass.',
          ],
          stretchChallenge: 'Advanced pairs may call out verbal clear warnings ("Descending center!" or "Passing right!") crisply without breaking rhythm.',
        },
        closing: {
          meCommands: [
            {
              label: 'Fold Signal Flags',
              command: '/me rolls up the green and amber traffic flags and tucks them under his arm beside the shed',
            },
          ],
          reviewQA: [
            {
              question: 'Why is flying over the Forbidden Forest or castle rooftops strictly off-limits?',
              answer: 'Dangerous creatures inhabit the forest and steep stone towers create treacherous downdrafts far from instructor help.',
            },
            {
              question: 'Who holds right-of-way between a climbing flyer and a descending flyer?',
              answer: 'The flyer descending to land always holds right-of-way and must be given clear airspace below.',
            },
          ],
          homework: 'Write out a neat four-point Hogwarts Pitch Safety Pledge in your notebook, naming all three off-limits zones and the spacing rule.',
          takeaway: 'Respecting boundaries and yielding airspace keeps every flyer aloft and the Hospital Wing empty.',
        },
      },
      {
        id: 'fl-12-9',
        title: 'School Broom Timber: Ash, Willow & Birch Handling',
        canon: 'Broomcraft Engineering · Wood Grain & Tail-Twig Balance',
        opening: {
          meCommands: [
            {
              label: 'Set Three Broom Handles',
              command: '/me lays three unvarnished timber handles—pale ash, honey-toned willow, and sleek silver birch—across the lawn trestle',
            },
            {
              label: 'Flex Bound Hazel Twigs',
              command: '/me presses one gloved palm lightly against a broom’s bound hazel tail-twigs to test their even springiness',
            },
          ],
          hook: 'To a brand-new first-year, every school broom in the shed looks like an identical brown stick with twigs lashed on the back. Yet climb fifty feet into a damp Highland gust, and your timber decides everything: stiff ash tracks straight as an arrow, supple willow softens jolting drafts, and slender birch snaps round corners almost before your knee leans. Learning what sits between your boots turns guesswork into confident control.',
          context: 'First- and second-years transitioning from low hovering into nimble lawn drills learn why different broom woods behave differently—and how pre-flight checks spot weak grain.',
          warmupPrompt: {
            question: 'Why do school training sheds favor sturdy ash or willow handles over ultra-light racing birch for Year 1–2 classes?',
            answer: 'Because heavier ash and springy willow resist twitchy over-steering, damping nervous beginner wobbles steadily.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tap Wood Grain Chart',
              command: '/me chalks side-by-side timber grain lines down the yard slate comparing dense Ash, springy Willow, and quick Birch',
            },
          ],
          points: [
            {
              heading: 'Ash: Straight-Line Steadiness',
              detail: 'Seasoned ash wood grows straight, shock-absorbent, and forgiving—making it the beloved backbone of Hogwarts school brooms for centuries. An ash shaft resists twisting when a nervous rider yanks too sharply with one shoulder, tracking cleanly down straight pitch lanes.',
            },
            {
              heading: 'Willow & Cushioning Resonance',
              detail: 'Pliant willow flexes slightly beneath sudden upward thermal puffs, working harmoniously with Elliot Smethwyck’s 1820 Cushioning Charm. Keepers and cautious beginners love willow handles because gust impacts feel cushioned rather than jarring the wrists.',
            },
            {
              heading: 'Birch: Quick Turn Sensitivity',
              detail: 'Dense, fine-grained silver birch responds instantly to tiny ankle and hip shifts, carving tighter turning circles during agile slalom cones. Because birch exaggerates sloppy leaning just as rapidly, first-years must steady posture before graduating onto twitchy birch frames.',
            },
            {
              heading: 'Pre-Flight Knot & Twig Inspection',
              detail: 'Never vault aboard without sliding gloved eyes down the handle shaft for hairline frost splits—nor without checking the brass collar and hazel tail-twig lashing. A single loose twig band drags one heel downward mid-turn like a bent rudder.',
            },
          ],
          pitfall: {
            mistake: 'Picking the lightest broom off the rack without inspecting splits or assuming a stiff handle is "broken" because it turns slowly.',
            correction: 'Match handle timber to your current steadiness, inspect every shaft grain and twig band beforehand, and steer smoothly through the hips.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Inspect Shed Rack Brooms',
              command: '/me walks down the line of grounded brooms, lifting one crooked twig tail for everyone to inspect closely',
            },
            {
              label: 'Call Timber Swap Rounds',
              command: '/me blows a crisp note on the brass whistle as pairs test low figure-eight feel between ash and willow handles',
            },
          ],
          activityTitle: 'Grain Inspection & Handle Pairing',
          setup: 'Spend three minutes running a disciplined pre-flight wood and twig audit on two grounded training brooms before testing gentle knee-height turns between lawn cones.',
          steps: [
            'Run gloved hands smoothly from pommel tip to tail collar, calling out wood grain straightness, varnish wear, and brass band tightness.',
            'Test both an ash-shaft and a willow-shaft broom at low hover along a calm ten-yard cone lane, noting which steadies easier for you.',
            'Pair up to give one crisp pre-flight recommendation explaining why a teammate’s balance fits ash or willow best today.',
          ],
          stretchChallenge: 'Inspect how damp morning dew changes tail-twig weight compared with warm dry noon air, and how subtle trim balance fixes drift.',
        },
        closing: {
          meCommands: [
            {
              label: 'Rack Inspected School Brooms',
              command: '/me guides the class in hanging ash and willow handles cleanly tip-up along the cedar shed racks',
            },
          ],
          reviewQA: [
            {
              question: 'Why does seasoned ash wood make such an ideal handle for first- and second-year flyers?',
              answer: 'It tracks straight, absorbs vibration reliably, and forgives jerky beginner posture shifts.',
            },
            {
              question: 'What crucial check must happen at the tail-twig binding before any takeoff?',
              answer: 'Checking that the brass collar is snug and hazel twigs lie evenly without splayed drag or loose binding.',
            },
          ],
          homework: 'Write a quick three-row comparison of Ash, Willow, and Birch broom handles covering stability, turning speed, and ideal student fit.',
          takeaway: 'Knowing your handle’s grain—and checking every twig band on turf—earns smoother flight long before speed arrives.',
        },
      },
      {
        id: 'fl-12-10',
        title: 'Basic Quaffle Passing',
        canon: 'Introductory Team Flight · Two-Handed Catches',
        opening: {
          meCommands: [
            {
              label: 'Spin Scarlet Quaffle',
              command: '/me spins a bright scarlet leather Quaffle on one fingertip, catching its dimpled Gripping Charm seams',
            },
            {
              label: 'Check Rain-Wet Leather',
              command: '/me flicks a splash of water onto the Quaffle to show how enchanted dimples still cling cleanly to gloves',
            },
          ],
          hook: 'Before anyone ever scores through a fifty-foot golden hoop, every Chaser must conquer a simple twelve-inch leather ball. Tossing a scarlet Quaffle across a muddy garden is easy; catching and throwing it cleanly while balancing four feet in the air demands trust in your knees and sharp timing.',
          context: 'As first- and second-years wrap up foundational flying, simple hovering Quaffle passes introduce one-handed broom stability and spatial awareness.',
          warmupPrompt: {
            question: 'What hidden enchantment on a modern scarlet Quaffle helps Chasers hold onto it in pouring rain?',
            answer: 'Gripping Charms—alongside indented leather finger-grooves—let Chasers cradle and throw a wet Quaffle securely with one hand.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Lock Knee Around Shaft',
              command: '/me clamps one knee firmly over the broom shaft while raising his free arm to toss an underhand Quaffle pass',
            },
          ],
          points: [
            {
              heading: 'Knee-Lock Stability',
              detail: 'Freeing even one hand to catch or throw a Quaffle instantly removes half your upper-body support. Before lifting a hand from the wood, clamp both knees firmly against the shaft so your hips keep the broom level.',
            },
            {
              heading: 'Leading the Moving Target',
              detail: 'Never throw a Quaffle straight at the spot where a gliding teammate currently hovers—by the time the leather arrives, they will have flown past it. Aim smoothly one or two paces ahead along their flight path.',
            },
            {
              heading: 'Two-Handed Chest Catches',
              detail: 'Beginners should always receive a pass with two hands tucked cleanly into the chest before returning one hand immediately to the handle. One-handed snatches belong to seasoned Chasers—trying them early sends both ball and flyer tumbling.',
            },
            {
              heading: 'Crisp Underhand Rhythm',
              detail: 'A soft, chest-high underhand toss with clean eye contact beats a wild hardball throw every time. Call your partner’s name before releasing the Quaffle so nobody gets caught mid-turn.',
            },
          ],
          pitfall: {
            mistake: 'Releasing your hand without locking your knees first, or throwing straight behind a moving partner’s tail.',
            correction: 'Clamp your knees tight to the shaft, wait for eye contact, and arc the pass calmly toward the space just ahead of their chest.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pair Up Hovering Flyers',
              command: '/me tosses a practice Quaffle to the first pair hovering eight feet apart along the grass line',
            },
            {
              label: 'Call Out Knee Checks',
              command: '/me glides between the hovering pairs, tapping broom handles gently to verify firm knee-locks',
            },
          ],
          activityTitle: 'Six-Pass Hover Exchange',
          setup: 'Pairs hover steadily three feet off the grass, facing each other ten feet apart. Over three minutes, complete six crisp underhand passes in a row—and if a pair masters stationary throws, one flyer may drift slowly sideways while the other leads the pass.',
          steps: [
            'Establish a calm three-foot hover facing your partner and clamp both knees firmly onto the broom shaft.',
            'Make eye contact, call your partner’s name clearly, and loft a soft chest-high underhand pass.',
            'Catch cleanly with two hands against your chest, return one hand straight to the handle, and reset before throwing back.',
          ],
          stretchChallenge: 'Pairs who complete six clean stationary catches without bobbing may have one partner glide slowly across at a walking pace while the thrower leads them by one pace.',
        },
        closing: {
          meCommands: [
            {
              label: 'Crate Scarlet Quaffles',
              command: '/me catches the final Quaffle neatly against his chest and drops it into the heavy brass-bound ball trunk',
            },
          ],
          reviewQA: [
            {
              question: 'Why must you aim slightly ahead of a moving teammate when passing a Quaffle?',
              answer: 'Throwing toward where they were leaves the Quaffle falling behind their tail twigs as they glide forward.',
            },
            {
              question: 'What must every flyer secure before lifting a hand off the handle to throw?',
              answer: 'Both knees clamped solidly around the broom shaft so the broom stays balanced and level.',
            },
          ],
          homework: 'Practice tossing a rolled-up pair of socks from hand to hand while seated straight-backed on a stool, keeping your knees steady without wobbling.',
          takeaway: 'Firm knees anchor the broom, sharp eyes lead the pass, and steady teamwork turns individual flyers into a unit.',
        },
      },
    ],
    y34: [
      {
        id: 'fl-34-1',
        title: 'Quidditch Origins: Queerditch Marsh & Golden Snitch',
        canon: 'Department of Magical Games Archives · Gertie Keddle & Bowman Wright',
        opening: {
          meCommands: [
            {
              label: 'Uncup Shimmering Snitch',
              command: '/me lifts a velvet-lined wooden box and cups a shimmering Golden Snitch lightly in gloved palms',
            },
            {
              label: 'Tap Keddle Diary Copy',
              command: '/me taps a transcribed page from Gertie Keddle’s eleventh-century Queerditch Marsh diary',
            },
          ],
          hook: 'Every Quidditch match revolves around a walnut-sized golden sphere darting across the pitch—yet when medieval witches and wizards first chased leather balls across Queerditch Marsh, the Golden Snitch did not exist at all. The Snitch was forged centuries later to save a tiny, endangered golden bird from being crushed in mid-air.',
          context: 'Third- and fourth-years stepping into tactical Quidditch training need to know the heritage behind the rules and the strict magical laws governing every match Snitch.',
          warmupPrompt: {
            question: 'Which Quidditch position was invented specifically after Golden Snidgets—and later the Snitch—entered the game?',
            answer: 'The Seeker, originally called the Hunter, whose sole duty was tracking and catching the elusive golden prize.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Release Snitch Brief Tether',
              command: '/me lets the tethered practice Snitch flutter three feet aloft so its rapid silver wings hum through the air',
            },
          ],
          points: [
            {
              heading: 'Gertie Keddle’s 11th-Century Diary',
              detail: 'In the eleventh century, a grumpy witch named Gertie Keddle wrote furiously in her diary about neighbors flying brooms over Queerditch Marsh, tossing a leather ball through trees while dodging bewitched rocks. Her complaints preserve our earliest portrait of proto-Quidditch—long before Seekers or Snitches existed.',
            },
            {
              heading: 'Barberus Bragge’s Cruel Wager',
              detail: 'In 1269, Chief Warlock Barberus Bragge released a tiny, fragile Golden Snidget at a match and offered 150 Galleons to whichever player caught it. That reckless stunt sparked a brutal fad of Snidget-hunting that pushed the rare bird to the brink of extinction.',
            },
            {
              heading: 'Bowman Wright’s Metal Marvel',
              detail: 'After the Ministry banned Snidget hunting, brilliant metal-charmer Bowman Wright of Godric’s Hollow forged a walnut-sized golden ball with hinged silver wings. His Golden Snitch mimicked the Snidget’s darting flight patterns while saving the living species forever.',
            },
            {
              heading: 'Sacred Snitch Flesh Memory',
              detail: 'Every Golden Snitch is enchanted with flesh memory, allowing it to recall the very first bare skin that touches it. That is why Snitchmakers and referees wear gloves—so if a match ends in dispute, the Snitch proves beyond doubt which Seeker grasped it first.',
            },
          ],
          pitfall: {
            mistake: 'Picking up a brand-new match Snitch with bare fingers before kickoff, ruining its flesh memory.',
            correction: 'Handle unplayed Snitches strictly through heavy leather gloves so only the winning Seeker’s touch ever imprints.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Hover Tethered Snitch',
              command: '/me releases a practice Snitch on a ten-foot silver silk tether, letting it dart unpredictably in circles',
            },
            {
              label: 'Time Tracking Drills',
              command: '/me watches with a brass pocket stopwatch as students track the darting glint strictly with eyes and turns',
            },
          ],
          activityTitle: 'Tethered Snitch Eye-Track & Gloved Box Check',
          setup: 'Hovering calmly in a wide ring ten feet above the Training Grounds, students spend three minutes practicing tracking a tethered practice Snitch’s erratic darts without colliding—before landing to inspect proper gloved Snitch handling.',
          steps: [
            'Rise to ten feet around the outer circle while the tethered practice Snitch darts unpredictably across the center airspace.',
            'Keep your head and shoulders rotating smoothly to track the golden flash for sixty seconds without breaking two-broom spacing.',
            'Touch down calmly, pull on training gloves, and demonstrate lifting and securing a practice Snitch back into its velvet case without bare-skin contact.',
          ],
          stretchChallenge: 'Students with keen eyes may call out every sharp direction change ("Dip left!", "Climb center!") a fraction of a second before the Snitch completes its bank.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock Snitch Velvet Box',
              command: '/me snaps the velvet Snitch box shut with a gloved thumb and tucks it safely inside the referee’s satchel',
            },
          ],
          reviewQA: [
            {
              question: 'What is a Golden Snitch’s "flesh memory," and why do referees wear gloves?',
              answer: 'A Snitch permanently remembers the first bare skin that touches it, so gloves prevent false imprints before a Seeker catches it in play.',
            },
            {
              question: 'Who invented the Golden Snitch, and what creature did it replace?',
              answer: 'Bowman Wright forged the Golden Snitch to replace the endangered Golden Snidget.',
            },
          ],
          homework: 'Write four inches of parchment explaining how Barberus Bragge’s 1269 wager accidentally gave birth to modern Quidditch’s 150-point Snitch rule.',
          takeaway: 'Behind every gleaming Golden Snitch lies centuries of craft born to protect magical life.',
        },
      },
      {
        id: 'fl-34-2',
        title: 'Wronski Feint, Sloth Grip Roll & Hawkshead',
        canon: 'Quidditch Tactics · Classic Maneuvers',
        opening: {
          meCommands: [
            {
              label: 'Trace Wronski Dive Arc',
              command: '/me slices a sharp vertical V-curve through the air with his gloved hand to trace Josef Wronski’s dive',
            },
            {
              label: 'Align Three Arrowhead Markers',
              command: '/me kicks three wooden pitch markers into a tight V-shaped arrowhead formation on the lawn',
            },
          ],
          hook: 'Raw broom speed might win a straight sprint across the pitch, yet seasoned Quidditch captains know speed alone gets outsmarted in seconds. True aerial tacticians bend physics, psychology, and formation geometry to leave faster opponents grasping empty air.',
          context: 'For third- and fourth-years moving from basic flight into House-team readiness, recognizing and executing classic maneuvers transforms clumsy chases into deliberate strategy.',
          warmupPrompt: {
            question: 'Which Quidditch maneuver tricks an opposing Seeker into plunging toward the turf after an imaginary Snitch?',
            answer: 'The Wronski Feint, pioneered by Polish Seeker Josef Wronski, which lures a rival into crashing while the initiator pulls up sharply.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Model Sloth Grip Hang',
              command: '/me grips a low-hovering broom tightly with both hands and knees, dipping momentarily beneath the shaft',
            },
          ],
          points: [
            {
              heading: 'Josef Wronski’s Risky Feint',
              detail: 'Named after Polish Seeker Josef Wronski, the Wronski Feint begins with a convincing, blistering vertical dive as though you have spotted the Snitch inches from the grass. Just before impact, you haul back cleanly—leaving a deceived rival Seeker plowing straight into the pitch.',
            },
            {
              heading: 'The Sloth Grip Roll',
              detail: 'When a rogue Bludger rockets straight at your chest with zero time to climb, the Sloth Grip Roll lets you drop smoothly upside down beneath the handle. Gripping tightly with hands and bent knees, you let the iron ball whistle harmlessly over the shaft before rolling upright.',
            },
            {
              heading: 'Hawkshead Attacking Formation',
              detail: 'Chasers flying solo are easy prey for tight Keepers, so the Hawkshead Attacking Formation locks three Chasers into a razor-sharp flying arrowhead. Advancing shoulder-to-shoulder overwhelms defenders and opens split-second pass lanes.',
            },
            {
              heading: 'Timing vs. Reckless Showboating',
              detail: 'Every famous maneuver carries a razor edge between brilliance and disaster. Pulling out of a Wronski Feint half a beat late or loosening your knees during a Sloth Grip Roll trades a clever highlight for months in traction.',
            },
          ],
          pitfall: {
            mistake: 'Trying a Wronski Feint without checking your ground clearance or rolling upside down with loose, straight knees.',
            correction: 'Always fix your pull-up altitude before diving, and lock your heels firmly behind the tail twigs before rolling under.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Call Tactical Scenarios',
              command: '/me blows a crisp whistle and shouts "Bludger dead ahead!" to test third- and fourth-year reaction picks',
            },
            {
              label: 'Direct Arrowhead Trio',
              command: '/me walks alongside three trotting students modeling tight Hawkshead Chaser spacing across the turf',
            },
          ],
          activityTitle: 'Tactical Scenario & Low-Hover Maneuver Walkthrough',
          setup: 'Divide into trios on the Training Grounds. Over three minutes, we will test split-second maneuver selection through rapid tactical calls, then fly a slow waist-high Hawkshead arrowhead sweep followed by a controlled pull-up check.',
          steps: [
            'Listen to three rapid match scenarios called by the instructor and shout the matching tactic (Wronski Feint, Sloth Grip Roll, or Hawkshead) while miming its posture.',
            'Mount into trios at four feet altitude and glide twenty yards across the pitch in a tight Hawkshead arrowhead without breaking spacing.',
            'Practice a slow, controlled twenty-degree mock dive from eight feet to four feet, pulling smoothly level well above the grass.',
          ],
          stretchChallenge: 'Trios holding spotless Hawkshead spacing may silently pass a scarlet Quaffle from the point flyer to either wing mid-glide without slowing down.',
        },
        closing: {
          meCommands: [
            {
              label: 'Gather Arrowhead Markers',
              command: '/me scoops up the three wooden pitch markers and waves the class together around the equipment shed',
            },
          ],
          reviewQA: [
            {
              question: 'What is the fatal danger of mistiming a Wronski Feint?',
              answer: 'Pulling out of the vertical dive even half a second too late drives the flyer straight into the ground.',
            },
            {
              question: 'How does the Sloth Grip Roll protect a flyer from an oncoming Bludger?',
              answer: 'The rider swings upside down beneath the handle, gripping with hands and knees while the Bludger passes harmlessly overhead.',
            },
          ],
          homework: 'Draw a clean overhead parchment diagram of either the Wronski Feint pull-up curve or the three-Chaser Hawkshead Attacking Formation.',
          takeaway: 'Cunning maneuvers outwit raw speed only when backed by disciplined altitude judgment and sharp team spacing.',
        },
      },
      {
        id: 'fl-34-3',
        title: 'Broomstick Maintenance & Fleetwood Polish',
        canon: 'Broomstick Servicing Kit · Fleetwood’s Polish',
        opening: {
          meCommands: [
            {
              label: 'Open Servicing Kit',
              command: '/me unbuckles a worn leather Broomstick Servicing Kit, revealing jars of Fleetwood’s Polish and brass clippers',
            },
            {
              label: 'Show Warped Tail Twigs',
              command: '/me holds up a neglected broom whose splayed, frayed birch twigs curve awkwardly to the left',
            },
          ],
          hook: 'Students dream of swift racing handles, yet even the finest ash broom in Britain will veer drunkenly into stone battlements if its tail twigs are frayed or its wood swells with Scottish rain. Care on the ground decides safety in the sky.',
          context: 'As third- and fourth-years fly faster maneuvers and steeper dives, pre-flight inspection and proper Broomstick Servicing Kit upkeep become personal habits.',
          warmupPrompt: {
            question: 'Why does leaning a broomstick upside down on its birch twigs ruin its handling?',
            answer: 'Resting the broom’s weight on the tail bends the twigs unevenly and warps the delicate Hover Charm alignment.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Buff Ash Shaft Gently',
              command: '/me works a dab of golden Fleetwood’s Polish along an ash handle with a soft chamois cloth',
            },
          ],
          points: [
            {
              heading: 'Fleetwood’s High-Finish Polish',
              detail: 'Fleetwood’s High-Finish Handle Polish seals natural ash or mahogany grain against Highland sleet and damp mist. Regular waxing keeps moisture from swelling the wood and gives gloved hands confident traction without sticky residue.',
            },
            {
              heading: 'Aerodynamic Tail-Twig Alignment',
              detail: 'Your tail twigs act like the feathers on an arrow, stabilizing straight-line flight and smooth banking. Even three snapped or splayed birch twigs introduce relentless sideways drag during high-speed dives.',
            },
            {
              heading: 'Proper Brass Clipper Trimming',
              detail: 'Never yank or snap ragged twigs by hand—pulling tears deeper binding cords inside the ferrule. Use sharp silver or brass tail-twig clippers to snip frayed tips cleanly flush with the rest of the bundle.',
            },
            {
              heading: 'Horizontal Storage Protocol',
              detail: 'Always lay a broom flat on wall racks or hang it horizontally by its nose rather than standing it vertically on its tail twigs. Crushed twigs bend out of true and twist the Hover Charm’s center line.',
            },
          ],
          pitfall: {
            mistake: 'Tossing a rain-soaked broom upright into a locker corner without wiping the shaft or checking loose twigs.',
            correction: 'Dry the ash thoroughly after wet drills, inspect the tail bundle for splits, and rack the broom cleanly flat.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Distribute Inspection Cloths',
              command: '/me passes out small chamois cloths and wooden inspection gauges to pairs gathered around the grass benches',
            },
            {
              label: 'Examine Student Checks',
              command: '/me leans over a pair’s broom, pointing out a tiny splinter near the brass ferrule binding',
            },
          ],
          activityTitle: 'Five-Point Pre-Flight Broom Inspection',
          setup: 'Pairs share one Hogwarts practice broom on the benches. Over three minutes, conduct a complete five-point ground check—inspecting shaft grain, polish sheen, ferrule bindings, brass footrests, and tail-twig symmetry—before wiping the handle clean.',
          steps: [
            'Run a light fingertip check along the handle for splinters, moisture swelling, or worn grip spots.',
            'Inspect the metal bindings and footrest brackets carefully for hairline cracks or rattling rivets.',
            'Sight down the length of the tail twigs like an arrow, noting any frayed strands that need clipper trimming, then buff the shaft dry.',
          ],
          stretchChallenge: 'Pairs who finish their inspection swiftly may examine a "rigged" instructor broom and diagnose three hidden defects planted before class.',
        },
        closing: {
          meCommands: [
            {
              label: 'Latch Servicing Kit',
              command: '/me jars the Fleetwood’s Polish lid shut and buckles the leather servicing kit neatly over his shoulder',
            },
          ],
          reviewQA: [
            {
              question: 'What causes an otherwise balanced broomstick to start pulling unexpectedly to one side?',
              answer: 'Bent, broken, or unevenly frayed tail twigs disrupt its aerodynamic balance and drag it off line.',
            },
            {
              question: 'How does Fleetwood’s Polish protect a wooden broom handle in Highland weather?',
              answer: 'It seals the wood grain against rainwater swelling while preserving clean grip for riding gloves.',
            },
          ],
          homework: 'Draft a pocket-sized pre-flight broom maintenance checklist covering shaft, bindings, twigs, and proper storage.',
          takeaway: 'Ten quiet minutes of polish and inspection on the ground prevent treacherous mid-air drift above the pitch.',
        },
      },
      {
        id: 'fl-34-4',
        title: 'Bludger Evasion & Beater Strategy',
        canon: 'Beater Tactics · Iron Balls & Bats',
        opening: {
          meCommands: [
            {
              label: 'Unchain Iron Bludger',
              command: '/me taps a quivering, chained iron Bludger lightly with an ash Beater’s bat so the metal groans fiercely',
            },
            {
              label: 'Test Bat Balance',
              command: '/me swings a reinforced hardwood Beater’s bat in a short crisp arc to check its weight',
            },
          ],
          hook: 'Ten inches of solid bewitched iron hurtling at fifty miles an hour does not care which House scarf you wear—a Bludger hunts whichever flyer hangs nearest in its path. Only sharp vertical evasion and fearless Beaters stand between your ribs and the Hospital Wing Matron’s bone-regrowing Skele-Gro.',
          context: 'Third- and fourth-years moving into full-pitch scrimmages must react instantly to Bludger callouts and understand how Beaters shield teammates.',
          warmupPrompt: {
            question: 'Why is dropping straight downward far safer than banking in a wide circle when a Bludger locks onto you?',
            answer: 'A locked-on Bludger curves cleanly along wide horizontal arcs, whereas a sudden vertical drop breaks its pursuit angle instantly.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Snap Vertical Drop',
              command: '/me drops abruptly four feet downward from a hover, snapping back upright as a mock Bludger sails overhead',
            },
          ],
          points: [
            {
              heading: 'Vertical Drops Break Pursuit',
              detail: 'Bludgers accelerate fiercely through long flat curves, meaning wide horizontal turns rarely shake them off your tail. Dropping steeply downward three to five feet forces the heavy iron ball to overshoot high above your helmet.',
            },
            {
              heading: 'Reinforced Beater Strikes',
              detail: 'Beaters wield sturdy ash or willow bats reinforced against iron impact, timing crisp level swings to redirect Bludgers across the field. Striking cleanly through the center of the ball sends it rocketing toward opposing Seekers or Chasers.',
            },
            {
              heading: 'Protecting Vulnerable Teammates',
              detail: 'Great Beaters rarely swing blindly—they guard their own Chasers on scoring runs and shadow their Seeker during high dives. A well-placed defensive tap clears space when an enemy Bludger closes in from behind.',
            },
            {
              heading: 'Crisp Directional Callouts',
              detail: 'Because flyers focusing on Quaffles or Snitches suffer blind spots behind their shoulders, loud squad warnings save lives. Shout clear directions—"Bludger high left!" or "Bludger low behind!"—never vague panicked screams.',
            },
          ],
          pitfall: {
            mistake: 'Freezing in place like a startled owl when a Bludger closes in, or yelling "Watch out!" without giving a direction.',
            correction: 'Call out the exact side and height clearly, tuck your chin, and execute a sharp vertical drop or climb.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Point Bludger Angles',
              command: '/me flicks colored foam practice balls from alternating angles while calling "Incoming!" across the grass',
            },
            {
              label: 'Praise Crisp Callouts',
              command: '/me claps twice sharply as a fourth-year pair shouts "Bludger high right!" and drops together cleanly',
            },
          ],
          activityTitle: 'Directional Callout & Vertical Drop Drill',
          setup: 'Students hover calmly in pairs at six feet altitude facing the center line. For three minutes, the instructor points sharply and launches soft weighted leather decoys from high, left, or right angles while pairs shout the exact direction and duck together.',
          steps: [
            'Hover alertly at six feet with loose knees, watching both the instructor and your partner’s blind side.',
            'The instant a decoy angle is signaled, shout the precise callout ("Bludger high left!" or "Bludger low right!") at full voice.',
            'Execute a crisp two-foot vertical drop or shoulder duck together, then level back smoothly into your hover.',
          ],
          stretchChallenge: 'Assign one student per trio a foam Beater bat to practice timing an imaginary counter-swing while their partners drop clear.',
        },
        closing: {
          meCommands: [
            {
              label: 'Padlock Iron Bludger',
              command: '/me snaps heavy brass padlocks back around the iron Bludger inside the ball trunk and bolts the lid',
            },
          ],
          reviewQA: [
            {
              question: 'Why does a sudden vertical drop evade a Bludger better than a wide horizontal turn?',
              answer: 'Bludgers track wide horizontal turns easily, while a sharp vertical drop forces the heavy iron ball to overshoot past your head.',
            },
            {
              question: 'What makes a good Beater callout actually useful to a teammate?',
              answer: 'Naming both direction and height clearly—such as "Bludger high left!"—so the flyer knows instantly which way to dodge.',
            },
          ],
          homework: 'Practice calling out crisp left/right/high/low warnings with a partner while tossing a soft ball unexpectedly from behind their shoulder.',
          takeaway: 'Quick vertical reflexes dodge the iron, and clear voices guard every teammate’s blind spot.',
        },
      },
      {
        id: 'fl-34-5',
        title: 'Seeker Diving Mechanics',
        canon: 'Seeker Training · Spotting & Diving',
        opening: {
          meCommands: [
            {
              label: 'Scan From High Hover',
              command: '/me climbs thirty feet above the pitch center, sweeping a calm figure-eight gaze across the grass below',
            },
            {
              label: 'Flash Golden Practice Coin',
              command: '/me tosses a bright golden Galleon decoy down onto a distant corner of the pitch to catch sunlight',
            },
          ],
          hook: 'To spectators in the stands, a Seeker’s role looks like pure glamour—a sudden blistering plunge ending with one fist raised in triumph. In truth, a Seeker’s work is ninety percent patient scanning high above the chaos, followed by ten percent falling straight at the turf near a hundred miles an hour.',
          context: 'Third- and fourth-years curious about Seeker discipline must master calm peripheral scanning, wind-cheating tuck posture, and early pull-up judgment.',
          warmupPrompt: {
            question: 'Why do experienced Seekers patrol high above the Chasers rather than darting right through midfield?',
            answer: 'High altitude grants an unobstructed panoramic view of the entire pitch, letting peripheral vision catch the Snitch’s tiny golden glint anywhere below.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tuck Flat Against Shaft',
              command: '/me flattens chest and chin along the broom handle in mid-air, tucking elbows tight to slice the wind',
            },
          ],
          points: [
            {
              heading: 'High Panoramic Figure-Eights',
              detail: 'Hovering well above the main Chaser pack keeps you clear of crowded Quaffle traffic while opening every corner of the stadium. Sweep smooth, slow figure-eights so your eyes catch golden movement against green grass or grey clouds.',
            },
            {
              heading: 'Aerodynamic Flat Tuck',
              detail: 'Once the Snitch flashes below, sitting upright catches wind like an open cloak and wastes precious seconds. Flatten your chest right down onto the shaft, pin your elbows tight against your ribs, and extend one reaching hand only at the final second.',
            },
            {
              heading: 'Early Pull-Up Arc Judgment',
              detail: 'Gravity and broom thrust combine relentlessly during a steep dive—wait until the grass blades sharpen into focus and you have already waited too long. Begin easing smoothly out of the vertical line well before ground level so your arc finishes clean.',
            },
            {
              heading: 'Maintaining Peripheral Awareness',
              detail: 'Tunnel-visioning completely onto a golden glint invites rival Beaters to cross your dive line with a Bludger. Train your ears to catch crowd swells and team shouts even while diving full tilt.',
            },
          ],
          pitfall: {
            mistake: 'Diving rigidly upright into the wind or locking eyes on the ground so long you miss your pull-up window.',
            correction: 'Tuck flat along the shaft, keep one eye gauging pitch height continuously, and pull back cleanly ahead of the grass.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Walk Three-Step Dive',
              command: '/me demonstrates the three-beat Seeker sequence at low altitude: scan high, tuck flat, and arc smoothly level',
            },
            {
              label: 'Time Pull-Up Marks',
              command: '/me waves a white flag at the five-foot floor marker so diving flyers initiate their pull-up cleanly',
            },
          ],
          activityTitle: 'Controlled Three-Beat Seeker Arc',
          setup: 'From a fifteen-foot patrol hover above the Training Grounds, students take turns spotting a tossed golden ribbon on the grass, tucking briefly into a controlled forty-degree descent, and pulling smoothly level at four feet—never touching the turf.',
          steps: [
            'Cruise gently at fifteen feet in a calm figure-eight while scanning the lawn below with soft peripheral vision.',
            'When the instructor flicks a golden ribbon onto the turf, call "Glint!", tuck elbows flat toward the shaft, and angle downward cleanly.',
            'At the five-foot white flag mark, sit steadily upright and ease backward into a smooth level glide four feet above the grass.',
          ],
          stretchChallenge: 'Confident flyers may practice extending their dominant catching hand smoothly in the final three yards of the level pull-up without wobbling.',
        },
        closing: {
          meCommands: [
            {
              label: 'Pocket Golden Ribbon',
              command: '/me folds the sunlit golden ribbon into his coat pocket and motions the flyers down to rest',
            },
          ],
          reviewQA: [
            {
              question: 'Why do Seekers patrol high above the Chasers rather than hovering at mid-height?',
              answer: 'Flying high opens a wide panoramic view across the entire pitch and keeps them out of chaotic Chaser collisions.',
            },
            {
              question: 'What two hazards punish a Seeker who develops tunnel vision during a dive?',
              answer: 'Missing the early pull-up arc before hitting the turf and failing to spot incoming Bludgers across their dive line.',
            },
          ],
          homework: 'Stand in a quiet courtyard tomorrow and practice tracking distant flying birds with soft peripheral vision for two minutes without turning your chin abruptly.',
          takeaway: 'Patience spots the Snitch, streamlining catches it, and early pull-up judgment brings you back intact.',
        },
      },
      {
        id: 'fl-34-6',
        title: 'Keeper Ring Defence & Starfish-and-Stick',
        canon: 'Keeper Tactics · Guarding Three 50-Foot Hoops',
        opening: {
          meCommands: [
            {
              label: 'Hover Forward of Center Hoop',
              command: '/me hovers six feet in front of the central practice ring, spreading both gloved hands wide',
            },
            {
              label: 'Demonstrate Starfish Stretch',
              command: '/me anchors one hand and opposite boot to the broom while extending far sideways across the ring gap',
            },
          ],
          hook: 'Chasers steal the applause when a scarlet Quaffle sails through a golden ring, yet ask any seasoned Quidditch captain who bears the heaviest pressure on the pitch and they will point straight to the Keeper. Guarding three soaring hoops fifty feet up requires razor angles, iron nerves, and fearless acrobatics.',
          context: 'Third- and fourth-years learning Keeper geometry discover how a single yard of forward positioning shrinks every shooting lane.',
          warmupPrompt: {
            question: 'Why should a Keeper hover slightly in front of the goal hoops instead of sitting squarely inside the center ring?',
            answer: 'Stepping forward cuts down the Chaser’s open shooting angle, forcing them to shoot past your outstretched reach rather than around wide empty corners.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Point Out Shooting Angles',
              command: '/me strings two bright chalk cords from a practice hoop rim toward a hovering thrower to show narrowed angles',
            },
          ],
          points: [
            {
              heading: 'Cutting the Shooting Angle',
              detail: 'Hovering inside the plane of the hoops leaves nearly fifty feet of open space across the three tall rings. By sliding five to six feet forward toward the approaching Chaser, you shrink the apparent size of every hoop behind your torso.',
            },
            {
              heading: 'The Starfish-and-Stick Save',
              detail: 'When a blistering shot streaks toward the far outer ring, no normal sidestep reaches it in time. The daring Starfish-and-Stick locks one hand and one foot onto the handle while stretching the rest of your body horizontally across the open air.',
            },
            {
              heading: 'Reading the Throwing Shoulder',
              detail: 'Clever Chasers sell dramatic head-fakes and eye-feints to make Keepers lunge early toward the wrong hoop. Train your gaze onto the Chaser’s throwing shoulder—until that shoulder commits forward, hold your center poise.',
            },
            {
              heading: 'Rapid Recovery & Clearances',
              detail: 'Deflecting a Quaffle is only half the job; batting it weakly back into midfield hands the enemy a clean rebound. Punch or catch saves solidly, then whip quick outlet passes straight to your waiting wing Chasers.',
            },
          ],
          pitfall: {
            mistake: 'Lurking timidly back between the posts or lunging blindly at a Chaser’s head-fake before the ball leaves their fingers.',
            correction: 'Hold six feet forward of the center hoop, lock eyes on the thrower’s shoulder, and wait for the true release.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Run Three-Ring Shadow Drill',
              command: '/me tosses soft Quaffles toward three low practice hoops while coaching Keeper positioning',
            },
            {
              label: 'Correct Early Flinches',
              command: '/me holds up a hand mid-throw to show a Keeper who lunged early at a shoulder-feint',
            },
          ],
          activityTitle: 'Three-Hoop Angle & Fake-Resistance Drill',
          setup: 'Using three low practice rings set eight feet off the turf, students rotate through Keeper and Chaser pairs. For three minutes, Chasers mix gentle head-fakes with soft throws while Keepers practice holding forward position and reading the true release.',
          steps: [
            'As Keeper, hover five feet forward of the center hoop with knees lightly bent and hands poised level.',
            'Watch the Chaser’s throwing shoulder rather than their eyes, refusing to lunge during a fake pass.',
            'Slide smoothly left or right to bat away real throws—or practice a gentle low-altitude one-hand reach—before rotating roles.',
          ],
          stretchChallenge: 'Keepers who block three straight attempts may attempt a clean one-handed catch and immediate crisp outlet pass back to a waiting wing partner.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lower Practice Hoops',
              command: '/me taps the wooden hoop stands down into storage slots and gathers the scarlet practice Quaffles',
            },
          ],
          reviewQA: [
            {
              question: 'Why does hovering six feet in front of the hoops help a Keeper block more goals?',
              answer: 'Advancing forward shrinks the open shooting angles to all three rings behind you.',
            },
            {
              question: 'What defines the daring Starfish-and-Stick maneuver?',
              answer: 'Clinging to the broom with just one hand and one foot while stretching horizontally to block a wide outer shot.',
            },
          ],
          homework: 'Sketch three circles side by side on parchment and draw sightlines from a Chaser to the outer hoops from inside the plane versus six feet forward.',
          takeaway: 'Own the space ahead of the hoops, ignore the Chaser’s eyes, and trust your angles.',
        },
      },
      {
        id: 'fl-34-7',
        title: 'Porskoff Ploy & Plumpton Pass',
        canon: 'Signature Plays · Petrova Porskoff & Roderick Plumpton',
        opening: {
          meCommands: [
            {
              label: 'Chalk Playbook Slate',
              command: '/me chalks bold dashed arrows across a portable blackboard showing Petrova Porskoff’s upward bait',
            },
            {
              label: 'Flick Sleeve Snitch Prop',
              command: '/me sweeps one robe arm smoothly past a suspended practice Snitch to mimic Roderick Plumpton’s scoop',
            },
          ],
          hook: 'Quidditch legends are not remembered solely for scoring goals—their names survive in split-second set plays carved into coaching slates across the wizarding world. From Russian Chasers baiting entire defenses skyward to cheeky English Seekers scooping Snitches up their sleeves, clever rehearsal beats predictable flight.',
          context: 'Third- and fourth-years studying signature plays learn how deception and synchronized teammate communication break stubborn defenses.',
          warmupPrompt: {
            question: 'How does the Porskoff Ploy turn an opposing defense’s eagerness against them?',
            answer: 'The lead Chaser drives sharply upward as though charging for an open shot, pulling defenders skyward before dropping the Quaffle to a trailing teammate below.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Mime Upward Bait Pass',
              command: '/me climbs briskly four feet upward with Quaffle raised, then drops it cleanly underhand without looking back',
            },
          ],
          points: [
            {
              heading: 'Petrova Porskoff’s Vertical Bait',
              detail: 'Invented by Russian Chaser Petrova Porskoff, the Porskoff Ploy uses vertical space as a trap. The ball-carrier climbs steeply toward the upper hoops, luring two or three eager defenders upward—then drops a soft pass straight into a surging teammate’s path underneath.',
            },
            {
              heading: 'Silent Teammate Timing',
              detail: 'A Porskoff Ploy collapses instantly if the trailing Chaser dawdles or forgets to watch the ball-carrier’s hips. Both flyers must share a brief eye-lock before the climb so the receiver accelerates into the empty lane underneath right on cue.',
            },
            {
              heading: 'High-Speed Sleeve Decoy',
              detail: 'Experienced Seekers disguise decisive dives behind casual shoulder rolls, keeping eyes locked ahead until the last split second before sweeping one wrist smoothly to scoop the Snitch straight toward the chest.',
            },
            {
              heading: 'Disguised Intent Over Flash',
              detail: 'Both signature plays work because they hide real intent inside ordinary motion. Whether baiting Chasers skyward or masking a Snitch grab inside a casual bank, calm body language keeps rivals guessing too late.',
            },
          ],
          pitfall: {
            mistake: 'Dropping a blind pass downward during a Porskoff Ploy without confirming your teammate is actually cruising underneath.',
            correction: 'Exchange a crisp glance or subtle nod before climbing, and verify your wing partner’s shadow is under you before releasing.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Set Two-Chaser Lane',
              command: '/me stations pairs at four and ten feet staggered distance along the central pitch chalk line',
            },
            {
              label: 'Judge Bait Convincingness',
              command: '/me calls "Sold it!" as a pair executes a crisp upward climb and effortless under-drop pass',
            },
          ],
          activityTitle: 'Low-Altitude Porskoff Ploy Drill',
          setup: 'Working in pairs (and a third student acting as a stationary shadow defender), pairs fly a gentle walking-pace Porskoff Ploy: the lead flyer climbs from four feet to eight feet to draw the defender up, then drops the Quaffle cleanly to the trailing partner gliding underneath.',
          steps: [
            'Establish eye contact at four feet altitude before gliding gently toward the shadow defender together.',
            'Lead flyer climbs decisively up to eight feet holding the Quaffle high to draw the defender’s gaze skyward.',
            'Trailing flyer glides smoothly underneath at three feet to catch the gentle vertical drop-pass cleanly without breaking stride.',
          ],
          stretchChallenge: 'Pairs landing three consecutive clean drop-passes may attempt the full sequence at a brisker glide while calling out "Clear below!" right before the catch.',
        },
        closing: {
          meCommands: [
            {
              label: 'Wipe Playbook Slate',
              command: '/me wipes the chalk playbook clean with a damp rag and gathers the practice Quaffles into the crate',
            },
          ],
          reviewQA: [
            {
              question: 'Which Quidditch position executes the Plumpton Pass, and what made it famous?',
              answer: 'A Seeker—Roderick Plumpton used the subtle swerve to scoop the Snitch up his sleeve in just three and a half seconds.',
            },
            {
              question: 'Why is eye contact before takeoff vital to a successful Porskoff Ploy?',
              answer: 'Without shared timing, the lead Chaser risks dropping the Quaffle into open air directly to an opposing player.',
            },
          ],
          homework: 'Diagram either the Porskoff Ploy or Plumpton Pass on parchment with clear arrows labeling height changes and player sightlines.',
          takeaway: 'The sharpest plays on the pitch look completely ordinary until the pass is already in your teammate’s hands.',
        },
      },
      {
        id: 'fl-34-8',
        title: 'Flying in Crosswinds',
        canon: 'Weather Control · Crabbing into the Gust',
        opening: {
          meCommands: [
            {
              label: 'Raise Wind Ribbon',
              command: '/me holds a bright scarlet silk ribbon overhead so students watch the Highland crosswind whip it sideways',
            },
            {
              label: 'Angle Nose Into Breeze',
              command: '/me points a demonstration broom nose fifteen degrees into the crosswind while pointing straight downrange',
            },
          ],
          hook: 'Anyone can glide gracefully across the Training Grounds on a still summer morning. Yet Hogwarts sits high in the Scottish Highlands—when an easterly squall sweeps down off the mountains, pointing your broom straight at the goalposts sends you drifting sideways into the stands.',
          context: 'Third- and fourth-years preparing for real Highland weather must learn how "crabbing" into the wind and managing altitude shear hold a straight course.',
          warmupPrompt: {
            question: 'If a strong crosswind blows steadily from your left, which way should you angle your broom nose to travel straight forward?',
            answer: 'Angle your broom nose slightly left—into the wind—so the sideways push combines with your forward thrust to track straight.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Drop Below Wind Shear',
              command: '/me lowers his hover from twenty feet down to five feet, demonstrating calmer air near the turf',
            },
          ],
          points: [
            {
              heading: 'Crabbing Into the Gust',
              detail: 'Borrowing a trick from sea navigators and flying birds, "crabbing" means angling your broom nose slightly toward the direction the wind comes from. Your broom points slightly askew, yet your actual path over the grass runs dead straight.',
            },
            {
              heading: 'Low Altitude Beats Wind Shear',
              detail: 'Air friction near the grass slows gusts markedly compared to open sky fifty feet overhead. During fierce Highland crosswinds, dropping closer to the turf halves the violent shear tearing at your cloak and tail twigs.',
            },
            {
              heading: 'Clamped Knees Absorb Shoves',
              detail: 'Crosswinds rarely blow like a steady river—they slap against your ribs in sudden eddies. Sitting stiffly upright lets a side-gust twist your broom beneath you; keep knees clamped solidly and hips loose enough to absorb sideways jolts.',
            },
            {
              heading: 'Landing Directly Into Wind',
              detail: 'Never try to touch down with a brisk breeze pushing squarely against your side or tail—crosswind landings topple boots sideways on contact. Always curve smoothly around in your final approach so your broom faces straight into the wind as you settle.',
            },
          ],
          pitfall: {
            mistake: 'Pointing rigidly toward your destination with stiff knees while ignoring how far sideways the breeze pushes your drift.',
            correction: 'Sight a landmark directly ahead, tilt your nose gently into the gust until the landmark stops sliding sideways, and keep knees supple.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Set Crosswind Landmark Pole',
              command: '/me plants a tall striped banner pole twenty yards across the breezy turf to serve as a fixed sightline',
            },
            {
              label: 'Check Crabbing Angles',
              command: '/me watches from behind the flight line, signaling flyers to tuck noses slightly tighter into the morning breeze',
            },
          ],
          activityTitle: 'Landmark Sightline Crabbing Run',
          setup: 'Using today’s natural Highland crosswind—or gentle Wind-Gust markers along the lane—students fly twenty yards at five feet altitude straight toward a striped landmark pole, keeping their ground track dead straight despite sideways push.',
          steps: [
            'Rise to five feet facing the striped banner pole and feel which cheek catches the Highland breeze.',
            'Glide smoothly forward while angling your broom nose ten to fifteen degrees toward the windy cheek.',
            'Adjust your angle subtly until the striped pole stays centered straight ahead of your path, then turn slightly into the wind for a crisp landing.',
          ],
          stretchChallenge: 'Flyers holding a razor-straight track may execute a smooth hundred-eighty-degree turn at the pole and crab back along the exact reverse line.',
        },
        closing: {
          meCommands: [
            {
              label: 'Furl Banner Pole',
              command: '/me pulls the striped landmark pole free of the turf and wraps the fluttering cloth cleanly around its staff',
            },
          ],
          reviewQA: [
            {
              question: 'Why is flying lower safer when a fierce crosswind sweeps the pitch?',
              answer: 'Friction near the turf weakens wind shear compared to high open air fifty feet and above.',
            },
            {
              question: 'Which direction should your broom face during your final approach to land in heavy wind?',
              answer: 'Straight into the wind, preventing sideways gusts from tipping your boots as you touch down.',
            },
          ],
          homework: 'Draw a quick vector sketch showing wind direction, angled broom nose ("crabbing"), and the resulting straight ground path across the pitch.',
          takeaway: 'Never fight the wind blindly—borrow its angle, hug the lower air, and hold your line cleanly.',
        },
      },
      {
        id: 'fl-34-9',
        title: 'Broom Servicing & Tail-Twig Trimming',
        canon: 'Practical Craft · Restoring Balance',
        opening: {
          meCommands: [
            {
              label: 'Clip Splayed Birch Twig',
              command: '/me snips two jagged birch twigs flush with brass clippers, letting the clipped ends drop onto a cloth',
            },
            {
              label: 'Test Loose Footrest Bracket',
              command: '/me taps a rattling brass footrest strap with a small wooden mallet to show pre-match wear',
            },
          ],
          hook: 'Picture a House Seeker plunging full tilt toward the Snitch—only for three ragged birch twigs and a loose footrest strap to send the broom shuddering wide by half a yard. Match trophies are won and lost on workbench care hours before anyone hears the referee’s whistle.',
          context: 'Building on earlier Fleetwood Polish care, third- and fourth-years learn hands-on tail-twig trimming, hardware checks, and routine servicing logs.',
          warmupPrompt: {
            question: 'Which three core tools belong inside every standard Broomstick Servicing Kit?',
            answer: 'A jar of Fleetwood’s High-Finish Handle Polish, a pair of shiny brass tail-twig clippers, and a small compass (plus polishing cloth/wrench).',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Measure Tail Bundle Symmetry',
              command: '/me rolls a practice broom slowly across his palms while eyeing the circular silhouette of its trimmed tail',
            },
          ],
          points: [
            {
              heading: 'Precision Tail-Twig Trimming',
              detail: 'Frayed or snapped birch twigs create uneven air drag behind the rider, subtly twisting every tight turn. Hold the broom level and snip only splintered ends cleanly flush with the main cone using sharp brass clippers—never hack off chunks asymmetrically.',
            },
            {
              heading: 'Brass Footrests & Straps',
              detail: 'Before high-speed matches, inspect every brass footrest, bolt, and leather binding strap for hairline cracks or stretched stitching. A footrest snapping mid-dive pitches a Seeker sideways off balance.',
            },
            {
              heading: 'Monthly Moisture-Seal Waxing',
              detail: 'Even indoor storage cannot save bare wood from winter condensation or pitch mist. Applying a thin monthly coat of protective wax seals pores against water swelling and preserves smooth glove release.',
            },
            {
              heading: 'Binding Collar Tension',
              detail: 'The copper or brass ferrule locking the twig bundle onto the ash shaft takes tremendous bending force during hard braking. Check that the collar sits snug and motionless with zero wobble before mounting.',
            },
          ],
          pitfall: {
            mistake: 'Clipping away too many twigs on one side to fix a fray, turning a tiny bend into a lopsided tail.',
            correction: 'Trim strictly along the original symmetric cone line one twig at a time, then test balance with a short low hover.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass Brass Servicing Kits',
              command: '/me sets one open Broomstick Servicing Kit beside every workbench pair outside the pitch shed',
            },
            {
              label: 'Inspect Trimmed Broom Tails',
              command: '/me sights down a newly tidied tail cone held by two third-years, nodding approval at its clean circle',
            },
          ],
          activityTitle: 'Workbench Tail Check & Log Certification',
          setup: 'Working in pairs at the outdoor servicing benches, each pair inspects an unserviced practice broom, identifies loose bindings or splayed twigs, demonstrates safe flush alignment with clippers (checking before cutting!), and logs the broom fit for flight.',
          steps: [
            'Check the brass footrests, leather bindings, and ferrule collar for looseness, noting any flaws on your inspection card.',
            'Isolate two frayed practice twigs at the tail cone and align the brass clippers squarely flush with the outer bundle.',
            'Apply a light, even polish rub along the handle grip, buff dry with chamois, and run a two-foot balance hover test.',
          ],
          stretchChallenge: 'Pairs completing their log early may adjust a slightly uneven tail silhouette and verify straight-line glide across ten calm yards.',
        },
        closing: {
          meCommands: [
            {
              label: 'Collect Servicing Kits',
              command: '/me counts every brass clipper back into its leather loop before locking the workbench cabinet',
            },
          ],
          reviewQA: [
            {
              question: 'What happens if rain soaks repeatedly into an unpolished wooden broom handle?',
              answer: 'Moisture swells and warps the ash grain, weakening the handle and making wet gloves slip during sharp banks.',
            },
            {
              question: 'Why must brass footrests and twig bindings be checked before every match?',
              answer: 'Hairline cracks or loose straps can snap under sudden dive pressure, throwing the rider dangerously off-balance.',
            },
          ],
          homework: 'Create a dated three-column Broom Inspection Log in your notebook covering Tail Cone, Hardware/Bindings, and Shaft Seal.',
          takeaway: 'Every true flyer knows their broom from tip to twig—servicing it carefully earns flawless response aloft.',
        },
      },
      {
        id: 'fl-34-10',
        title: 'Refereeing & the 700 Fouls',
        canon: 'Quidditch Rules · 1473 World Cup',
        opening: {
          meCommands: [
            {
              label: 'Hoist Brass Referee Whistle',
              command: '/me lifts a gleaming silver referee whistle on a scarlet lanyard while holding up a thick leather rulebook',
            },
            {
              label: 'Chalk 1473 Match Banner',
              command: '/me chalks "1473: Transylvania vs. Flanders — 700 Fouls" across the pitch slate with a wry smile',
            },
          ],
          hook: 'Think Hogwarts House matches get rowdy? Cast your mind back to the notorious 1473 Quidditch World Cup final between Transylvania and Flanders—a match so vicious that every single one of the seven hundred known Quidditch fouls was committed in one game, including turning a Chaser’s broom into a wild ferret mid-air.',
          context: 'Third- and fourth-years entering House-level scrimmages must master the common fouls, respect referee authority, and play hard without crossing into dirty flying.',
          warmupPrompt: {
            question: 'Why does the Department of Magical Games and Sports refuse to publish the complete list of all 700 Quidditch fouls?',
            answer: 'Ministry officials worry that publishing every outrageous historical trick would only give mischievous players fresh ideas.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Mime Blagging & Cobbing',
              command: '/me reaches back as if tugging a rival’s tail twigs, then shakes a stern finger and blows a crisp foul signal',
            },
          ],
          points: [
            {
              heading: 'Blagging, Cobbing & Stooging',
              detail: 'Among the most common match infractions are Blagging (grabbing an opponent’s broom tail to slow them), Cobbing (excessive elbowing), and Stooging (more than one Chaser entering the scoring area at once). Clean speed never needs cheap grabs.',
            },
            {
              heading: 'Bumphing & Blatching',
              detail: 'Beaters must beware of Bumphing—hitting a Bludger straight toward the spectator stands—while all players avoid Blatching, deliberately flying with intent to collide. Both infractions trigger immediate penalties and fierce referee whistles.',
            },
            {
              heading: 'The Sealed 700-Foul Ledger',
              detail: 'After the 1473 final featured transfigured brooms, venomous snakes released from robes, and axe attacks on Keepers, the Ministry sealed the full seven-hundred-foul ledger. Keeping obscure infractions confidential stops reckless players from copying them.',
            },
            {
              heading: 'Fearless Quidditch Referees',
              detail: 'Quidditch refereeing requires nerves of steel and sharp broom reflexes—historical referees have been charmed off course or even had their brooms turned into Portkeys to the Sahara. At Hogwarts and beyond, the referee’s whistle is absolute law.',
            },
          ],
          pitfall: {
            mistake: 'Assuming a quick sneaky tug on a Chaser’s tail twigs or an elbow nudge goes unseen in crowded mid-air scrums.',
            correction: 'Keep both hands on your shaft or the ball, yield space around the scoring rings, and fly with sharp, clean discipline.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Run Rapid Foul Callout',
              command: '/me paces before the class holding the silver whistle, snapping out match infractions at rapid tempo',
            },
            {
              label: 'Award Clean Foul Calls',
              command: '/me points briskly to the quickest student answering "Stooging!" as he describes two Chasers inside the box',
            },
          ],
          activityTitle: 'Referee’s Instant Foul Identification',
          setup: 'Standing around the pitch chalk circle (or hovering calmly at two feet), students act as trainee Quidditch referees. Over three minutes, the instructor describes seven dramatic match infractions—students blow imaginary whistles and name the exact foul cleanly.',
          steps: [
            'Listen to each match call ("A player snatches a rival Seeker’s birch tail twigs!").',
            'Raise one hand sharply like a referee signaling a penalty and name the infraction ("Blagging!").',
            'Briefly explain in one sentence why that foul endangers flyers or breaks fair scoring rhythm before the next call begins.',
          ],
          stretchChallenge: 'Students naming every infraction without hesitation may invent one comical "1473-style" illegal stunt and explain why the Ministry sealed it.',
        },
        closing: {
          meCommands: [
            {
              label: 'Pocket Referee Whistle',
              command: '/me tucks the silver referee whistle inside his waistcoat and snaps the thick leather rulebook shut',
            },
          ],
          reviewQA: [
            {
              question: 'Name three common Quidditch fouls and describe what each one involves.',
              answer: 'Blagging (grabbing an opponent’s broom tail), Cobbing (excessive elbows), and Stooging (more than one Chaser entering the scoring area).',
            },
            {
              question: 'Why did the 1473 World Cup final become infamous in Quidditch history?',
              answer: 'All seven hundred known Quidditch fouls were committed in that single chaotic match between Transylvania and Flanders.',
            },
          ],
          homework: 'Write out a clean Top Five Quidditch Fouls study sheet—listing Blagging, Cobbing, Stooging, Blatching, and Snitchnip—with a one-line definition of each.',
          takeaway: 'Knowing the boundaries of fair play separates fierce competitors from reckless hazards.',
        },
      },
    ],
    y57: [
      {
        id: 'fl-57-1',
        title: 'The Silver Arrow (1800s) & Early Racing Broomcraft',
        canon: 'Classic Broomcraft · Leonard Jewkes’s Silver Arrow',
        opening: {
          meCommands: [
            {
              label: 'Set Silver Arrow Replica',
              command: '/me rests a gleaming silver-lacquered ash broomstick—hand-lettered near the brass ferrule—across twin velvet chocks',
            },
            {
              label: 'Unroll Jewkes Blueprint Scroll',
              command: '/me pins a yellowed mid-nineteenth-century workshop diagram comparing Jewkes’s Silver Arrow beside an 1879 Oakshaft',
            },
          ],
          hook: 'Ask any 1890 Quidditch enthusiast which handle transformed flying from sturdy farm-travel into genuine sport, and they will point straight at Leonard Jewkes’s workshop. Early in the nineteenth century, Jewkes spent months hand-balancing a single streamlined ash frame capable of seventy miles an hour—giving birth to the legendary Silver Arrow! Long before factory assembly lines existed, artisan broommaking meant months on a waiting list and ruthless mechanical skill.',
          context: 'Fifth- through seventh-years entering elite broomwork examine the birth of speed-tuned handling—comparing Jewkes’s rare Silver Arrow against Grimstone’s heavy-weather Oakshaft 79.',
          warmupPrompt: {
            question: 'Why was Leonard Jewkes’s early nineteenth-century Silver Arrow considered the true ancestor of racing brooms despite being built one at a time?',
            answer: 'It doubled traditional transport speeds up toward seventy miles per hour through tapered ash balance and precision charmwork.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Speed vs. Load Curve',
              command: '/me draws two chalk trajectories across the board: the heavy, storm-proof Oakshaft arc beside the razor-slim Silver Arrow sweep',
            },
          ],
          points: [
            {
              heading: 'Leonard Jewkes & Seventy Miles Per Hour',
              detail: 'Prior to Leonard Jewkes’s breakthrough early in the 1800s, wizards treated brooms as slow sky-packhorses hobbling along at twenty-five miles an hour. Jewkes shaved handle drag ruthlessly, balanced willow-and-ash aerodynamics, and layered acceleration charms cleanly so a fearless Seeker could hit seventy miles per hour cleanly.',
            },
            {
              heading: 'Single-Artisan Scarcity & Cost',
              detail: 'Because Jewkes hand-planed, cured, and personally charmed every single Silver Arrow without factory workshops, league Seekers waited years and paid fortunes for one frame. Only a handful of top British clubs could field full seven-broom artisan fleets, fueling fierce rivalry on 1880s transfer sheets.',
            },
            {
              heading: 'Silver Arrow vs. 1879 Oakshaft 79',
              detail: 'When Elias Grimstone released the thick, unyielding Oakshaft 79 in 1879, flyers saw the classic engineering divide still debated in 1890: Jewkes’s Silver Arrow carved high-speed dives like a falcon yet flexed nervously in Arctic squalls, whereas the heavy Oakshaft conquered crosswinds cleanly while turning sluggishly.',
            },
            {
              heading: 'Flight Discipline Without Modern Brakes',
              detail: 'Lacking future standardized braking patents, an 1890 rider pushing a Silver Arrow past sixty miles an hour relies entirely on crisp heel-drop drag, vertical flare-out climbs, and disciplined Cushioning posture. Speed without braking geometry kills momentum control fast.',
            },
          ],
          pitfall: {
            mistake: 'Pushing a responsive racing frame to flat-out dive speed before practicing vertical flare-out deceleration clear of the ground.',
            correction: 'Drill wide vertical pull-outs and crosswind weight trimming at moderate speed before ever opening full throttle on a racing shaft.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Mark Vertical Flare Gates',
              command: '/me stations two tall timber ring-gates fifty yards apart to frame safe, wide pull-out climbs for high-speed drills',
            },
            {
              label: 'Time Controlled Dive Flares',
              command: '/me raises a brass pocket-stopwatch as senior pairs execute smooth dive-to-climb deceleration arcs without abrupt jerks',
            },
          ],
          activityTitle: '1890 Artisan Racing Trim & Flare Audit',
          setup: 'In N.E.W.T. pairs, compare artisan racing specifications for a hypothetical 1890 British League match: damp coastal squalls versus calm clear turf.',
          steps: [
            'Analyze the trade-off cleanly: assign a Silver Arrow or an Oakshaft 79 to Seeker, Chaser, and Keeper under high coastal gusts—defending every pick.',
            'Demonstrate in open airspace at thirty yards altitude a gradual forty-degree dive smoothly converted into a controlled upward climb-brake.',
            'Record one mechanical inspection sign showing when high-speed Silver Arrow tail-twigs have started flexing asymmetrically.',
          ],
          stretchChallenge: 'Draft a polite artisan commission specification for a custom 1890 Keeper handle prioritizing stable sideways blocking over flat-out seventy-mph sprints.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cover Silver Arrow Case',
              command: '/me lays a lined dark-green baize cloth gently over the Jewkes Silver Arrow frame and secures the walnut chocks',
            },
          ],
          reviewQA: [
            {
              question: 'Who handcrafted the nineteenth-century Silver Arrow, and roughly what top speed did it achieve?',
              answer: 'Broommaker Leonard Jewkes, reaching roughly seventy miles per hour.',
            },
            {
              question: 'Why could 1890 Quidditch leagues rarely supply every player with a Silver Arrow?',
              answer: 'Because Jewkes built each broom slowly by hand, creating intense cost and scarcity across Britain.',
            },
          ],
          homework: 'Write a crisp mechanical trade-off brief comparing Leonard Jewkes’s Silver Arrow with Elias Grimstone’s 1879 Oakshaft 79 across speed, wind resistance, and turn agility.',
          takeaway: 'Every great flying era balances agility against control—Jewkes’s Silver Arrow taught wizards what true speed demanded of the rider.',
        },
      },
      {
        id: 'fl-57-2',
        title: 'Flying Carpets Ban & Unsupported Flight',
        canon: 'Ministry Law · Registry of Proscribed Charmable Objects',
        opening: {
          meCommands: [
            {
              label: 'Display Ministry Decree',
              command: '/me holds up a stamped parchment from the Registry of Proscribed Charmable Objects bearing a scarlet wax seal',
            },
            {
              label: 'Point to Tapestry Loom',
              command: '/me taps a woven Persian rug swatch pinned beside a broom handle on the outdoor teaching board',
            },
          ],
          hook: 'Ask a British wizard why four people squeeze onto broomsticks in freezing sleet when families across the Middle East glide comfortably upon plush twelve-seater Flying Carpets, and you touch one of the Ministry’s fiercest laws. Even stranger is the ancient magical barrier above that—human flight with no enchanted object at all.',
          context: 'Upper-year students preparing for N.E.W.T. Magical Law and advanced flight theory examine why British airspace bans carpets and why unsupported flight defied magical theory for centuries.',
          warmupPrompt: {
            question: 'Which official British Ministry list outlaws enchanted Flying Carpets?',
            answer: 'The Registry of Proscribed Charmable Objects, enforced to classify carpets strictly as Muggle artifacts unsuitable for British magical flight.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Outline Statute Compliance',
              command: '/me draws a bold dividing line on the slate separating Britain’s broom monopoly from overseas carpet traditions',
            },
          ],
          points: [
            {
              heading: 'Registry of Proscribed Objects',
              detail: 'Under British Ministry of Magic law, carpets are legally defined as Muggle artifacts on the Registry of Proscribed Charmable Objects. Even bold international merchants like Ali Bashir have failed to overturn the ban inside Britain.',
            },
            {
              heading: 'Protecting Broomcraft & Secrecy',
              detail: 'Banning Flying Carpets shielded British broommakers from foreign competition while reinforcing International Statute of Secrecy compliance. A solitary broom hides effortlessly inside a closet; a soaring woven rug carrying six riders invites instant Muggle panic.',
            },
            {
              heading: 'The Myth of Unsupported Flight',
              detail: 'For over a millennium, leading charm theorists declared unsupported human flight—rising and steering smoothly through open air without any enchanted mount—to be magically impossible. Even clever levitation charms only haul fabric or limbs awkwardly upward without steering.',
            },
            {
              heading: 'Rare Dark Masters Break Theory',
              detail: 'Dark legends whisper that only sinister sorcery ever mimics unsupported flight—for ordinary witches and wizards, attempting unaided flight charms ends in sudden drops. For ordinary witches and wizards, attempting unaided flight charms ends in sudden drops.',
            },
          ],
          pitfall: {
            mistake: 'Experimenting with improvised self-levitation hexes off high balconies or assuming foreign carpet charms carry no legal penalty in Britain.',
            correction: 'Respect Ministry proscriptions rigorously and never entrust human weight to anything short of a properly charmed mount.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pose Ministry Hearing',
              command: '/me clasps his hands behind his back like a Wizengamot examiner, inviting senior students to argue carpet law',
            },
            {
              label: 'Evaluate Legal Reasoning',
              command: '/me nods thoughtfully while scribbling concise notes on a slate as a seventh-year weighs Statute risks',
            },
          ],
          activityTitle: 'Ministry Import Hearing & Flight Theory Seminar',
          setup: 'Gather around the pitch teaching board for a three-minute seminar split into two sharp briefs: debating why the Ministry holds firm against importing Flying Carpets, and dissecting why unsupported human flight remains beyond standard charmwork.',
          steps: [
            'Have half the group draft two arguments supporting the British carpet ban (Secrecy exposure and domestic broom trade protection).',
            'Have the remaining group formulate Ali Bashir’s counter-case for legalizing family-sized travel carpets under strict altitude rules.',
            'Conclude together by identifying one magical distinction separating true unsupported flight from Jarleth Hobart’s robe-levitation blunder.',
          ],
          stretchChallenge: 'Advanced N.E.W.T. candidates may speculate on why the Ministry’s Registry of Proscribed Charmable Objects classifies woven Persian carpets far harsher than modified sporting brooms.',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal Ministry Scroll',
              command: '/me rolls the red-sealed Ministry decree neatly around the rug swatch and locks both inside his leather case',
            },
          ],
          reviewQA: [
            {
              question: 'Which Ministry register prohibits Flying Carpets inside Great Britain?',
              answer: 'The Registry of Proscribed Charmable Objects.',
            },
            {
              question: 'Why was unsupported human flight long considered impossible by magical theorists?',
              answer: 'Standard flight and levitation charms require an enchanted solid anchor; propelling and steering an unanchored human body smoothly defied known charm physics.',
            },
          ],
          homework: 'Write a concise five-line briefing note summarizing the Registry of Proscribed Charmable Objects and why unsupported self-flight charms remain strictly dangerous.',
          takeaway: 'Magical aviation rests as much on Ministry law and charm boundaries as on bold engineering.',
        },
      },
      {
        id: 'fl-57-3',
        title: 'Extreme-Weather Flying',
        canon: 'All-Weather Flight · Impervius & Wind Shear',
        opening: {
          meCommands: [
            {
              label: 'Flick Impervius on Goggles',
              command: '/me taps flying goggles cleanly with his wand, muttering "Impervius!" so mist beads away like mercury',
            },
            {
              label: 'Tighten Storm Riding Cloak',
              command: '/me fastens a heavy waxed riding cloak collar against a sharp gust sweeping off the Black Lake',
            },
          ],
          hook: 'In Muggle athletics, a driving thunderstorm sends players running indoors for dry towels. In Quidditch, matches are almost never cancelled for weather—unless Dementors swarm the pitch or lightning literally threatens to fry Seekers out of the clouds. If you intend to fly in Britain, you learn to command rain, hail, and gale-force wind shear.',
          context: 'Fifth- through seventh-years flying year-round in the Highlands must combine survival charmwork with aerodynamic storm judgment.',
          warmupPrompt: {
            question: 'Why is losing sensation in your fingertips one of the deadliest threats during winter or gale flying?',
            answer: 'Numb, frozen fingers lose subtle tactile feedback on the shaft, turning gentle micro-corrections into over-steered tailspins or slipped grips.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Show Ice-Cold Grip Risk',
              command: '/me wraps both gloved hands around a chilled wooden shaft, illustrating how stiff fingers fail to gauge slight tilt',
            },
          ],
          points: [
            {
              heading: 'Impervius Visibility Shield',
              detail: 'Driving sleet and rain blind unprotected eyes within seconds at fifty miles per hour. Casting the Impervius Charm cleanly across spectacles or leather flying goggles repels water and sleet droplets instantly, preserving sharp depth perception.',
            },
            {
              heading: 'Warming Charms for Nimble Hands',
              detail: 'Freezing wind chill saps strength from fingers and forearms remarkably fast above thirty feet. Layering subtle Warming Charms inside your riding gloves keeps knuckles supple so you feel every delicate twitch of the broom.',
            },
            {
              heading: 'Staying Below Lightning Ceilings',
              detail: 'Soaring near black thunderheads turns copper ferrules and brass footrests into lethal lightning rods. The instant forks crackle overhead, drop sharply below storm cloud decks, avoid metal-heavy accessories, and hug lower, safer airspace.',
            },
            {
              heading: 'Leaning Into Violent Wind Shear',
              detail: 'Storm squalls shift direction violently between gusts. Fighting a cross-blast rigidly upright snaps your posture; stay low, tuck closer to the shaft to shrink your wind profile, and lean smoothly into every gust front.',
            },
          ],
          pitfall: {
            mistake: 'Launching into freezing rain without waterproofing your goggles or lingering high near lightning-charged clouds.',
            correction: 'Layer Impervius and glove Warming Charms on the ground, keep below cloud ceilings, and tuck low into the wind.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Cast Water-Spray Test',
              command: '/me flicks a fine mist of cold water from his wand tip toward students wearing freshly charmed practice goggles',
            },
            {
              label: 'Observe Low Storm Tuck',
              command: '/me crouches beside the flight lane watching pairs hold a low, streamlined hover against simulated gusts',
            },
          ],
          activityTitle: 'Impervius Check & Low-Ceiling Storm Tuck',
          setup: 'Pairs stand spaced along the breezy edge of the pitch wearing practice flying goggles or spectacles. Over three minutes, cast Impervius cleanly onto your partner’s lenses, verify water repulsion, and fly a low four-foot tucked hover designed to cheat storm shear.',
          steps: [
            'Draw your wand smoothly, tap your partner’s goggles, and cast "Impervius!" with crisp focus until the glass gleams dry.',
            'Test the charm against a light wand-mist spray, ensuring droplets roll instantly clear without streaking.',
            'Mount into a low four-foot hover, lean forward into a tight storm tuck, and hold level for twenty steady seconds without drifting.',
          ],
          stretchChallenge: 'Students confident in their Impervius casting may practice refreshing a subtle Warming Charm onto their riding gloves without releasing the broom with both hands simultaneously.',
        },
        closing: {
          meCommands: [
            {
              label: 'Collect Storm Goggles',
              command: '/me wipes the spare leather flying goggles dry and tucks them inside a lined waterproof canvas satchel',
            },
          ],
          reviewQA: [
            {
              question: 'Why must high-altitude flyers drop below thunderhead cloud decks the instant lightning appears?',
              answer: 'Metal broom fittings and open sky exposure attract lethal lightning strikes at high altitude.',
            },
            {
              question: 'Which two essential charms prepare a flyer’s gear before launching into a freezing downpour?',
              answer: 'Impervius on goggles or spectacles to repel rain, and Warming Charms inside gloves to keep fingers nimble.',
            },
          ],
          homework: 'Compile an All-Weather Highland Storm-Prep Kit list detailing gear, protective charms, and maximum safe altitude rules.',
          takeaway: 'Storms defeat unprepared riders; calm charmwork and low altitude turn fierce weather into routine airspace.',
        },
      },
      {
        id: 'fl-57-4',
        title: 'Night-Flying & Disillusionment',
        canon: 'Stealth Aviation · Auror Night-Watch Protocol',
        opening: {
          meCommands: [
            {
              label: 'Step Beneath Stadium Shadow',
              command: '/me steps into the cool shadow beneath the Quidditch stands and taps his broom subtly until its wood tones dim',
            },
            {
              label: 'Point to Polaris Star',
              command: '/me points calmly toward the clear northern horizon to demonstrate landmark and star-line navigation',
            },
          ],
          hook: 'When Ministry Auror scouts must cross hundreds of miles of Britain unseen, Portkeys leave traces and Apparition carries range limits. Only quiet night-flying under Disillusionment carries a squad cleanly from doorstep to safe house—provided nobody makes a single foolish mistake with a wand.',
          context: 'Fifth- through seventh-years studying advanced stealth aviation learn the rigorous nocturnal protocols used when Muggle eyes—or hostile wizards—must never spot a silhouette.',
          warmupPrompt: {
            question: 'Why is flying above cloud banks safer than hugging low fields when crossing Muggle towns at night?',
            answer: 'Cloud cover shields your silhouette from streetlights, upward-looking observers, and bright town glow below.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tap Chameleon Charm Point',
              command: '/me sweeps his wand lightly over shoulders and broom shaft, mimicking the cold trickle of a Disillusionment Charm',
            },
          ],
          points: [
            {
              heading: 'Full Rider-and-Broom Disillusionment',
              detail: 'Disillusioning yourself while leaving an oak broom floating visibly beneath your knees gives away an unmistakable silhouette. Cast a calm, thorough Disillusionment Charm across both rider and broom before launching at dusk so both blend seamlessly with the sky.',
            },
            {
              heading: 'Strict Blackout Discipline',
              detail: 'Never ignite Lumos—not even for a heartbeat—while flying stealth corridors at night. A single wand-light flare cuts across miles of dark sky like a lighthouse beacon, instantly betraying both altitude and heading.',
            },
            {
              heading: 'Celestial & Horizon Navigation',
              detail: 'Without glowing lights, nocturnal flyers navigate by star constellations, moonlight reflections along rivers, and memorized mountain ridges. Study your route silhouette thoroughly on parchment before mounting so your eyes read shapes effortlessly in dim starlight.',
            },
            {
              heading: 'Vocal Silence & Cloud Cover',
              detail: 'Sound carries astonishingly far through cold, still night air. Maintain strict verbal silence during squad crossings—relying on subtle hand signals or close wingman formation—and climb cleanly above cloud decks whenever passing glowing Muggle cities.',
            },
          ],
          pitfall: {
            mistake: 'Flicking a quick Lumos to check a pocket map mid-air, or forgetting to extend Disillusionment down onto the broom twigs.',
            correction: 'Memorize landmarks beforehand, Disillusion both rider and mount completely before takeoff, and fly purely by starlight and silence.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Brief Stealth Squadron',
              command: '/me gathers pairs beside the shadowed wall, keeping his voice low as he outlines the silent wingman drill',
            },
            {
              label: 'Monitor Silent Hand Signals',
              command: '/me watches carefully as Disillusioned pairs hold close formation using crisp finger-taps instead of speech',
            },
          ],
          activityTitle: 'Silent Wingman & Landmark Line Drill',
          setup: 'In pairs, students practice stealth pre-flight checks: casting a subtle Disillusionment Charm across shoulder and broom (or miming the crisp downward wand-tap), memorizing three distant horizon silhouettes, and gliding silently for twenty yards using hand signals only.',
          steps: [
            'Inspect your partner’s cloak and broom from head to twigs—ensure no bright badges, sparks, or dangling metal gleam.',
            'Memorize three fixed ground silhouettes ahead (such as the Owlery spire, dark forest notch, and far stadium tower) without looking down.',
            'Mount silently into a three-foot hover and glide twenty yards side by side using only quiet hand taps to signal turns or stops.',
          ],
          stretchChallenge: 'Pairs completing a silent twenty-yard pass may execute a gentle ninety-degree turn toward a newly named star-bearing solely on a lead wingman’s two-finger shoulder tap.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lift Shadow Veil',
              command: '/me steps back onto the sunlit turf and taps his wand lightly to dispel every shimmering camouflage trace',
            },
          ],
          reviewQA: [
            {
              question: 'What happens if a Disillusioned flyer accidentally ignites Lumos mid-flight?',
              answer: 'The sudden burst of wand-light broadcasts their exact altitude and path across miles of dark sky, ruining stealth instantly.',
            },
            {
              question: 'How do nocturnal flyers stay on course without lights or enchanted maps?',
              answer: 'By reading stars, moonlight on rivers, and previously memorized mountain or skyline silhouettes.',
            },
          ],
          homework: 'Draft a five-point Night-Flight Stealth Checklist covering gear blackout, full Disillusionment, navigation, cloud height, and wingman signals.',
          takeaway: 'In night flight, invisibility is earned through preparation, silence, and trusting the dark.',
        },
      },
      {
        id: 'fl-57-5',
        title: 'Long-Distance Stamina & Winged Horses',
        canon: 'Transcontinental Travel · Abraxans, Thestrals & Brooms',
        opening: {
          meCommands: [
            {
              label: 'Pin Winged Horse Sketches',
              command: '/me pins detailed ink plates of giant palomino Abraxans, swift Granians, and ghostly Thestrals beside a racing broom',
            },
            {
              label: 'Show Transatlantic Route Map',
              command: '/me traces a treacherous North Sea gale crossing across a weathered ocean parchment chart',
            },
          ],
          hook: 'Flying twenty minutes across a Hogwarts pitch leaves most students flushed and hungry. Now imagine crossing three thousand miles of freezing Atlantic swell on an Oakshaft 79, or harnessing twelve giant golden Abraxans to haul an entire gilded carriage clear from France to Scotland.',
          context: 'Upper-year students examine the physical endurance limits of long-haul broom travel alongside the care, classification, and legal rules governing magical winged horses.',
          warmupPrompt: {
            question: 'Which breed of giant winged horse pulled the Beauxbatons carriage across Europe—and what peculiar drink did they demand?',
            answer: 'Palomino Abraxans, immense winged horses whose grooms had to supply them strictly with single-malt whisky.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare Four Equine Breeds',
              command: '/me taps each inked silhouette in turn—Abraxan, chestnut Aethonan, grey Granian, and skeletal Thestral',
            },
          ],
          points: [
            {
              heading: 'Stamina & Hydration Endurance',
              detail: 'Hours astride a broomstick tax lower back muscles, knees, and focus far harder than short matches. Long-distance flyers rely on refreshed Cushioning and Warming Charms, flask hydration, and planned secluded landings every few hours to stretch cramped legs.',
            },
            {
              heading: 'Abraxans, Aethonans & Granians',
              detail: 'Winged horses provide heavy-haul aerial travel across oceans where brooms falter. Powerful palomino Abraxans pull grand carriages, chestnut Aethonans are prized across Britain and Ireland, and silver-grey Granians rank among the fastest flyers in Europe.',
            },
            {
              heading: 'Hogwarts’s Own Thestral Herd',
              detail: 'Skeletal, bat-winged Thestrals possess an uncanny instinct for direction—simply speak your destination aloud and they steer straight through darkness without a map. Though feared by superstition, they remain gentle and visible only to those who have witnessed death.',
            },
            {
              heading: 'Mandatory Disillusionment Law',
              detail: 'Because a flying horse spans twenty feet wingtip to wingtip, Ministry regulations strictly require every private owner of winged horses to cast regular Disillusionment Charms upon them. Neglecting that upkeep risks massive Statute breaches and immediate fines.',
            },
          ],
          pitfall: {
            mistake: 'Attempting an overnight cross-country broom journey without rest stops, or overlooking routine Disillusionment renewals on winged mounts.',
            correction: 'Plot sheltered landfalls every two to three hours on long flights, and verify fresh Disillusionment coverage on any winged creature before takeoff.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Hand Out Route Planners',
              command: '/me distributes parchment route charts marked with Scottish highlands, Channel fog, and distant pastures',
            },
            {
              label: 'Quiz Logistics Choices',
              command: '/me circulates among senior pairs, testing whether their chosen mount fits cargo weight and weather limits',
            },
          ],
          activityTitle: 'Transcontinental Transport & Stamina Planning',
          setup: 'Working in pairs, evaluate two magical travel assignments over three minutes: crossing from London to northern Norway solo in winter, versus transporting four heavy trunks and three passengers from Dover to Paris—selecting the ideal mount, rest intervals, and Ministry precautions.',
          steps: [
            'Compare solo broom travel against winged horse carriage or single-rider mounts for speed, cargo capacity, and cold exposure.',
            'Mark two secluded woodland rest stops on your solo broom route for Warming Charm renewal and leg-stretching breaks.',
            'List the exact legal charm duty required before launching any Abraxan, Aethonan, or Granian across open daytime skies.',
          ],
          stretchChallenge: 'Pairs finishing early may explain why Thestrals excel at urgent covert nocturnal rescues over Abraxans despite carrying smaller loads.',
        },
        closing: {
          meCommands: [
            {
              label: 'Gather Ocean Route Charts',
              command: '/me stacks the inked Atlantic charts and winged horse plates neatly under a brass paperweight',
            },
          ],
          reviewQA: [
            {
              question: 'What legal obligation applies to every wizard who owns a winged horse?',
              answer: 'Owners must regularly cast Disillusionment Charms on their winged horses to keep them concealed from Muggle sight.',
            },
            {
              question: 'Name three distinct breeds of winged horse and one trait unique to Thestrals.',
              answer: 'Abraxans, Aethonans, and Granians; Thestrals possess an unerring sense of direction and are visible only to those who have seen death.',
            },
          ],
          homework: 'Write a short comparative travel log weighing a 600-mile journey by stout ash broom versus Aethonan-drawn carriage across endurance, weather, and concealment.',
          takeaway: 'Knowing when to push a broom—and when to trust winged endurance and Ministry compliance—marks a true long-range aviator.',
        },
      },
      {
        id: 'fl-57-6',
        title: 'Custom Broom Charm-Work',
        canon: 'Advanced Broomcraft · Hover, Braking & Cushioning',
        opening: {
          meCommands: [
            {
              label: 'Chalk Exploded Charm Diagram',
              command: '/me chalks an exploded diagram of an ash broom shaft with glowing rings for Hover, Braking, and Cushioning',
            },
            {
              label: 'Show Warped DIY Handle',
              command: '/me holds up a twisted, scorched broom handle ruined by an amateur’s reckless homemade speed hex',
            },
          ],
          hook: 'Pick up a sleek racing broom and it feels like one smooth piece of polished ash—yet inside that wood hums a delicate orchestra of over a dozen interlocking charms. Every summer, impatient teenagers try slapping homemade speed spells onto old school shafts, only to learn mid-air why licensed broommakers spend months balancing charm matrices in wind tunnels.',
          context: 'Fifth- through seventh-years studying N.E.W.T. broomcraft theory explore how core flight charms cooperate and why unauthorized tampering ruins stability.',
          warmupPrompt: {
            question: 'Why is stacking unauthorized homemade speed charms onto a broomstick so dangerous?',
            answer: 'Extra unregulated thrust overpowers the factory Braking and Balance charms, warping the ash shaft and causing violent mid-air bucking.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Balanced Charm Matrix',
              command: '/me draws smooth interlocking circles around the chalk shaft to show how lift, drag, and grip charms balance',
            },
          ],
          points: [
            {
              heading: 'The Core Trio of Flight Charms',
              detail: 'Every reliable modern broom relies on three primary anchors: the Hover Charm generating steady lift, the Horton-Keitch Braking Charm governing smooth deceleration, and Smethwyck’s Cushioning Charm protecting the rider’s spine during long dives and rough air.',
            },
            {
              heading: 'Secondary Steering & Grip Layers',
              detail: 'Around that core sit finer refinements—anti-slip Gripping Charms along the wood, twig-alignment stabilizers at the ferrule, and subtle Anti-Jinx shields designed to resist hostile spectator spells or clumsy mid-match tampering.',
            },
            {
              heading: 'Destructive Charm Interference',
              detail: 'Magic inside wood acts like tension across harp strings: tightening one string wildly pulls every neighboring charm out of tune. Stacking raw acceleration hexes overwhelms the Hover and Braking layers, making the shaft buck unpredictably like a startled hippogriff.',
            },
            {
              heading: 'Wind-Tunnel Factory Calibration',
              detail: 'Reputable broommakers like Nimblewrights and Spudmore test every batch inside enchanted wind tunnels before sale. Confirming balanced responsiveness across high speeds ensures the broom obeys light pressure without stalling or snapping.',
            },
          ],
          pitfall: {
            mistake: 'Trying to boost an aging family broom’s top speed with improvised wandwork instead of proper servicing.',
            correction: 'Limit personal maintenance to polish, twig trimming, and hardware checks—never alter embedded factory flight charms.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Inspect Cutaway Shaft Model',
              command: '/me places a sectioned wooden cutaway broom model on the table so seniors can trace charm-anchor runes',
            },
            {
              label: 'Test Fault Diagnosis',
              command: '/me watches pairs analyze simulated malfunction symptoms written on parchment slips beside the cutaway',
            },
          ],
          activityTitle: 'Charm-Matrix Failure Diagnosis',
          setup: 'Senior pairs examine the chalked broom diagram and three malfunction symptom cards ("Broom bucks nose-up at forty mph," "Rider slides sideways during turns," "Handle vibrates fiercely while slowing")—identifying which charm layer failed or suffered tampering.',
          steps: [
            'Match each malfunction symptom on your card to the exact factory charm layer responsible (Hover, Braking, Cushioning, or Grip/Alignment).',
            'Explain in two concise sentences how overloading one layer destabilizes the remaining charms along the shaft.',
            'Recommend whether the broom needs simple servicing (trimming/polish) or full retirement back to a licensed broommaker.',
          ],
          stretchChallenge: 'Pairs diagnosing all three cards swiftly may identify what counter-hex protocol stops outside spectator jinxes from wrenching control of a match broom.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cover Cutaway Broom Model',
              command: '/me slips a green baize cloth over the sectioned broom cutaway and wipes the chalk rings from the slate',
            },
          ],
          reviewQA: [
            {
              question: 'Name three foundational charms woven into every modern racing broomstick.',
              answer: 'The Hover Charm for lift, the Braking Charm for deceleration, and the Cushioning Charm for rider comfort and balance.',
            },
            {
              question: 'What happens to a broom’s safety compliance if a flyer adds homemade speed charms?',
              answer: 'It disrupts the calibrated charm matrix, voids safety compliance, and risks wood warping or violent mid-air bucking.',
            },
          ],
          homework: 'Draw a neat labeled schematic of a modern racing broom highlighting at least four interacting charm layers and where each anchors on the frame.',
          takeaway: 'A great broom is an intricate spellwork balance—respect its engineering and never hex what keeps you aloft.',
        },
      },
      {
        id: 'fl-57-7',
        title: 'Synchronized Aerial Formations',
        canon: 'Elite Team Flight · Parkin’s Pincer & Transylvanian Tackle',
        opening: {
          meCommands: [
            {
              label: 'Arrange Three-Flyer Triangle',
              command: '/me stations three tall wooden cones in a tight equilateral triangle across the middle of the Training Grounds',
            },
            {
              label: 'Mime Fake Nose Punch',
              command: '/me snaps a crisp dramatic fist stop two inches short of an imaginary flyer’s chin, grinning wryly',
            },
          ],
          hook: 'Watching seven world-class flyers wheel across a stadium in locked formation feels less like watching separate athletes than watching a single swift falcon stooping as one body. Whether boxing a rival Chaser inside Parkin’s Pincer or baiting flinches with a Transylvanian Tackle, synchronized precision turns small gaps into clean steals.',
          context: 'Fifth- through seventh-years training for House leadership and Quidditch captaincy master tight multi-flyer spacing, matched banking speeds, and disciplined bluffing.',
          warmupPrompt: {
            question: 'What crucial detail keeps the theatrical Transylvanian Tackle completely legal under Quidditch rules?',
            answer: 'Zero actual physical contact may occur—if a single knuckle grazes the opponent’s nose, the referee immediately blows for a foul.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Walk Pincer Wingman Path',
              command: '/me sweeps both hands inward like closing pincers while marching toward a single center cone',
            },
          ],
          points: [
            {
              heading: 'Executing Parkin’s Pincer',
              detail: 'Invented by the famed Wigtown Wanderers’ Parkin family, Parkin’s Pincer traps an isolated enemy Chaser cleanly in open air. Two wing defenders sweep inward on either flank to cut off lateral passes while a third flyer charges straight down the center lane.',
            },
            {
              heading: 'The Transylvanian Tackle Bluff',
              detail: 'Popularized during the chaotic 1473 World Cup, the Transylvanian Tackle delivers a fierce, theatrical fake punch straight toward an opponent’s nose to startle them into dropping the Quaffle. It demands razor distance judgment—zero physical contact is permitted.',
            },
            {
              heading: 'Matched Speeds Prevent Collisions',
              detail: 'Tight squad formations unravel instantly if one wing flyer surges ahead on a faster broom while another lags. Teammates must match throttle smoothly to the slowest flyer’s banking arc, reading shoulder tilts rather than barking constant orders.',
            },
            {
              heading: 'Trusting Peripheral Wingmen',
              detail: 'Inside a tight three-broom triangle, you cannot stare sideways at both teammates without losing sight of the pitch ahead. Maintain steady spacing through peripheral awareness and predictable smooth lines—never twitch sideways without warning.',
            },
          ],
          pitfall: {
            mistake: 'Crowding too tightly inside a pincer formation without matching turn speeds, or letting a fake tackle slip into real contact.',
            correction: 'Hold crisp one-and-a-half-broom wing clearances, match the point flyer’s tempo, and pull every feint cleanly short.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Direct Ground Pincer Walkthrough',
              command: '/me guides three seniors through a synchronized closing triangle around a hovering balloon decoy',
            },
            {
              label: 'Check Wingman Turn Tempo',
              command: '/me hovers lightly beside the triangle apex, tapping out a steady beat so all three bank simultaneously',
            },
          ],
          activityTitle: 'Synchronized Pincer & Safe-Clear Drill',
          setup: 'Quartets take turns on the Training Grounds—one flyer hovers steadily holding a Quaffle at four feet while three teammates glide smoothly from twenty yards away in a synchronized Parkin’s Pincer, banking cleanly clear without ever touching handles.',
          steps: [
            'Form a wide three-flyer wedge twenty yards downrange at four feet altitude, matching a steady walking glide speed.',
            'On the center flyer’s subtle nod, both wings angle smoothly inward to close the lateral passing lanes on the stationary carrier.',
            'Halt cleanly one full broom-length clear of the carrier, then bank outward in unison to reset without tangling tail twigs.',
          ],
          stretchChallenge: 'Practiced quartets may have the stationary carrier gently lob a soft toss sideways at the last moment, testing whether the closing wing intercepts cleanly without colliding.',
        },
        closing: {
          meCommands: [
            {
              label: 'Stack Formation Cones',
              command: '/me gathers the three wooden marker cones one atop another and waves the quartets back down to turf',
            },
          ],
          reviewQA: [
            {
              question: 'How does Parkin’s Pincer trap an opposing Chaser in mid-air?',
              answer: 'Two flyers close in on the left and right flanks to seal pass lanes while a third charges head-on to force a turnover.',
            },
            {
              question: 'Why are matched turning speeds essential during synchronized formations?',
              answer: 'Even slight speed mismatches collapse spacing between wingmen and risk dangerous mid-air handle collisions.',
            },
          ],
          homework: 'Diagram Parkin’s Pincer from above with labeled wing angles, braking zones, and the minimum safe clearance perimeter around the ball-carrier.',
          takeaway: 'Synchronized flight turns three separate flyers into a single inescapable net.',
        },
      },
      {
        id: 'fl-57-8',
        title: 'Quidditch World Cup Tactics',
        canon: 'Pro Quidditch · Managing 150-Point Snitch Math',
        opening: {
          meCommands: [
            {
              label: 'Chalk 1886 Cup Score',
              command: '/me chalks "180 – 20" prominently across the slate above a rough sketch of an 1886 Quidditch championship scoreboard',
            },
            {
              label: 'Hold Brass Match Whistle',
              command: '/me taps the chalk scoreboard thoughtfully with a brass whistle while surveying the senior class',
            },
          ],
          hook: 'Every beginner assumes catching the Golden Snitch automatically means your team celebrates with the trophy. Yet during fierce 1880s League matches, seasoned Seekers have plucked the Snitch right out of the air only to hand victory to their rival Chasers on arithmetic alone. Championship Quidditch is ruthlessly governed by arithmetic.',
          context: 'Fifth- through seventh-years eyeing captaincy or tactical mastery learn how scoreboard margins dictate when a Seeker attacks, stalls, or sacrifices a catch.',
          warmupPrompt: {
            question: 'Your squad trails 180 to 20 and you spot the Golden Snitch hovering unguarded—should you catch it?',
            answer: 'No! Catching the Snitch adds 150 points to give 170, ending the match in an instant loss (180–170); you must stall and block the rival Seeker while your Chasers score.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Circle 160-Point Deficit Line',
              command: '/me underlines the 160-point margin twice in red chalk, tapping the threshold between victory and defeat',
            },
          ],
          points: [
            {
              heading: 'The 150-Point Snitch Threshold',
              detail: 'Because catching the Snitch grants one hundred and fifty points and ends play immediately, trailing by one hundred and sixty or more transforms the Snitch from your salvation into your enemy’s finisher. A smart Seeker keeps one ear on the commentator’s score at all times.',
            },
            {
              heading: 'Shadowing & Stalling Strategy',
              detail: 'When your Chasers lag behind by sixteen goals or more, your duty flips from racing for gold to guarding it. Hover near the Snitch or shadow the opposing Seeker tightly—forcing dangerous fakes and crowding their dive lines until your own Chasers close within one hundred and forty points.',
            },
            {
              heading: 'Trailing by Over 150 Points',
              detail: 'If rival Chasers build a 170-to-10 lead (160 points ahead), catching the Snitch ends the match at 170–160—a ten-point defeat. Seekers must track scoreboard gaps constantly and guard the Snitch until teammates close the margin.',
            },
            {
              heading: 'Multi-Month Endurance Substitutes',
              detail: 'At professional extremes, neither team lets the other catch the Snitch cleanly—record matches have dragged on for three unbroken months. League captains rotate fresh substitute squads and Keepers seamlessly so exhausted flyers never lose edge.',
            },
          ],
          pitfall: {
            mistake: 'Chasing every golden glint blindly without checking the scoreboard or communicating with your Chaser captain.',
            correction: 'Confirm the score margin before committing to any final Snitch dive; stall when down 160+ unless closing honorably as a captain decides.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Flash Changing Score Slates',
              command: '/me flips through three chalked scoreboards—"190–30," "150–10," and "140–20"—calling out rapid match clocks',
            },
            {
              label: 'Question Tactical Captains',
              command: '/me points briskly to each squad captain, demanding instant "Catch!" or "Block!" calls within three seconds',
            },
          ],
          activityTitle: 'Live Scoreboard Decision Drill',
          setup: 'Divide into four match squads on the Training Grounds. Over three minutes, the instructor calls out shifting scoreboard totals, Chaser momentum, and rival Seeker positions—each squad has five seconds to declare "Dive and Catch!", "Shadow and Block!", or "Force Chaser Tempo!" with clear arithmetic.',
          steps: [
            'Calculate whether adding 150 points immediately gives your squad a lead, a tie, or an instant defeat.',
            'Call your Seeker decision ("Catch!" or "Block!") aloud in unison, factoring in whether your Chasers are gaining or collapsing.',
            'Justify your tactical call in one crisp sentence, including what instruction you shout down to your wing Chasers.',
          ],
          stretchChallenge: 'Squads mastering standard arithmetic may solve a tied overtime-style scenario where a tiebreaker or tournament goal-differential cup margin matters more than a single win.',
        },
        closing: {
          meCommands: [
            {
              label: 'Erase Chalk Scoreboards',
              command: '/me wipes the World Cup scores clean from the portable slate and rests the brass whistle beside his ledger',
            },
          ],
          reviewQA: [
            {
              question: 'Why must a Seeker trailing by 170 points delay catching the Snitch unless ending a rout on honorable terms?',
              answer: 'Only when rival Chasers dominate hopelessly might a Seeker end the match 170–160 cleanly rather than let the rout widen.',
            },
            {
              question: 'What tactical shift must a Seeker make the moment their team falls behind by 160 points?',
              answer: 'Stop trying to end the match immediately; instead, shadow and block the opposing Seeker until Chasers narrow the deficit to 140 points or less.',
            },
          ],
          homework: 'Write a short match-captain briefing analyzing three distinct scoreboard scenarios (+20, -140, and -190) and the exact Seeker/Chaser orders for each.',
          takeaway: 'Champions fly with their eyes on the Snitch and their minds locked on the scoreboard.',
        },
      },
      {
        id: 'fl-57-9',
        title: 'Emergency Mid-Air Arresto Momentum',
        canon: 'Aerial Rescue · Cushioning Falls',
        opening: {
          meCommands: [
            {
              label: 'Drop Weighted Leather Ball',
              command: '/me tosses a heavy leather Quaffle high upward and slows it smoothly to a feather-light halt inches above grass',
            },
            {
              label: 'Recall High-Storm Rescue',
              command: '/me glances upward toward the high stadium hoops, recalling heroic storm rescues during fierce Scottish matches',
            },
          ],
          hook: 'Every flyer prays their equipment holds and their nerve never cracks—yet storms strike, Bludgers knock riders senseless, and Dementors drain consciousness from the air. When a rider loses grip fifty feet above frozen turf, only one decisive incantation saves spine and bone: Arresto Momentum.',
          context: 'Upper-year students preparing for N.E.W.T. practical exams and pitch safety leadership must master emergency fall-arresting reflexes before guarding younger flyers.',
          warmupPrompt: {
            question: 'How does Arresto Momentum work differently from the standard Levitation Charm, Wingardium Leviosa?',
            answer: 'Wingardium Leviosa lifts and suspends objects upward against gravity, whereas Arresto Momentum smoothly absorbs and decelerates downward falling velocity before impact.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Model Calm Upward Wand Sweep',
              command: '/me raises his wand decisively toward a falling practice sack, sweeping horizontally to brake its drop smoothly',
            },
          ],
          points: [
            {
              heading: 'Absorbing Kinetic Fall Speed',
              detail: 'When a rider drops from fifty feet, snapping them to an instant dead stop in mid-air can still break bones from sheer whiplash. Arresto Momentum cushions downward kinetic momentum progressively, turning a lethal plunge into a gentle pillow-soft settle.',
            },
            {
              heading: 'Instant Eye-Lock & Line of Sight',
              detail: 'A falling flyer drops over thirty feet in a single second—hesitating to hunt for your wand wastes fatal altitude. Train yourself to keep your wand pocket uncluttered, draw cleanly, and lock your eyes squarely onto the falling rider’s torso.',
            },
            {
              heading: 'Steady Wrist Follow-Through',
              detail: 'Speak "Arresto Momentum!" with calm authority while sweeping the wand smoothly sideways—never stabbing wildly downward. Jerking the wand tip risks snagging clothing unevenly or letting the target slip past the spell’s cushion.',
            },
            {
              heading: 'Ground-Team Spotter Duty',
              detail: 'Senior flyers patrolling high-altitude drills always assign at least one grounded spotter watching strictly from beneath. When every eye watches the sky from below, no falling teammate ever drops unnoticed into blind turf.',
            },
          ],
          pitfall: {
            mistake: 'Freezing in shock for two seconds before drawing your wand, or snapping the spell so abruptly at the last inch that impact still jolts the spine.',
            correction: 'Keep wand access unobstructed, track high teammates continuously from clear turf, and sweep early to cushion the entire final ten feet.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Drop Sandbag Test Dummies',
              command: '/me hovers fifteen feet aloft with three weighted burlap sandbags, releasing them one by one on irregular counts',
            },
            {
              label: 'Check Wrist Steadiness',
              command: '/me glides down beside the rescue line, watching each seventh-year’s calm eye-lock and smooth horizontal wand arc',
            },
          ],
          activityTitle: 'Live Weighted-Bag Arresto Rescue',
          setup: 'Standing spaced cleanly along the chalk safety line, seniors keep wands drawn and poised while the instructor hovers fifteen feet overhead releasing weighted burlap practice sacks without countdown—testing instant eye-lock and smooth deceleration before turf impact.',
          steps: [
            'Stand balanced with eyes scanning the fifteen-foot hover mark above, keeping shoulders relaxed and wand tip steady.',
            'The instant a weighted sack drops, lock onto its center, call "Arresto Momentum!" clearly, and sweep your wand smoothly level.',
            'Ease the sack all the way to a whisper-quiet touch on the grass without letting it slam or bounce.',
          ],
          stretchChallenge: 'Students cleanly halting single sacks three feet above the grass may attempt catching two staggered sacks dropped one beat apart.',
        },
        closing: {
          meCommands: [
            {
              label: 'Collect Burlap Practice Sacks',
              command: '/me levitates the three weighted burlap sacks neatly into the shed cart once every student sheathes their wand',
            },
          ],
          reviewQA: [
            {
              question: 'Why does casting Arresto Momentum a second too late remain dangerous even if the spell fires?',
              answer: 'Deceleration needs vertical distance to cushion speed; braking only inches above turf still leaves a jarring, bone-bruising impact.',
            },
            {
              question: 'What distinguishes Arresto Momentum from Wingardium Leviosa during an aerial fall?',
              answer: 'Arresto Momentum smoothly cancels rapid downward falling momentum, whereas Wingardium Leviosa lifts objects steadily against gravity and struggles with heavy plunging bodies.',
            },
          ],
          homework: 'Draft a four-step Aerial Emergency Rescue Protocol for Hogwarts pitch spotters covering line-of-sight positioning, callouts, Arresto Momentum braking height, and ground stabilization.',
          takeaway: 'Calm eyes and decisive wandwork turn terrifying high-altitude plunges into routine saves.',
        },
      },
      {
        id: 'fl-57-10',
        title: 'Ministry Airspace & Muggle-Repelling',
        canon: 'Department of Magical Transportation · Altitude Laws',
        opening: {
          meCommands: [
            {
              label: 'Unroll British Airspace Map',
              command: '/me spreads a wide Ministry flight chart across the bench marking busy Muggle steam-rail viaducts, coastal ports, and moorland towns',
            },
            {
              label: 'Trace Stadium Dome Boundary',
              command: '/me circles a major Quidditch venue on the map, sketching tall invisible domes shielding vertical sky',
            },
          ],
          hook: 'Three centuries ago, a wizard flying across Britain shared the clouds only with eagles and thunderheads. In 1890, expanding Muggle railways, crowded coastal steamer lanes, and brazen Victorian hot-air balloon ascents make strict magical altitude discipline essential to preserving wizarding secrecy.',
          context: 'In your final N.E.W.T.-track Flying seminar, examine the Department of Magical Transportation’s altitude statutes and the vertical Muggle-Repelling wards safeguarding low-cloud travel.',
          warmupPrompt: {
            question: 'What immediate twin crises erupt if a reckless flyer drops too low above a bustling Victorian railway viaduct or Muggle balloon?',
            answer: 'Severe collision risk from coal-smoke drafts or rigging and an instant Statute of Secrecy breach requiring mass Obliviator intervention—plus Azkaban prosecution.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Mark Safe Altitude Ceilings',
              command: '/me shades high cloud layers on the chart to distinguish safe high-cloud corridors above dense Victorian towns and railway bridges',
            },
          ],
          points: [
            {
              heading: 'Department of Magical Transportation',
              detail: 'The Ministry’s Department of Magical Transportation—alongside the Broom Regulatory Control office—maps and polices every authorized magical corridor in Britain. Licensed long-range flyers must respect restricted commercial lanes and urban no-fly zones at all times.',
            },
            {
              heading: 'Clearing Steam Corridors & Observatories',
              detail: 'Expanding Victorian railways, Muggle naval telescopes, and seaside festival balloons watch coastal skies far closer than centuries past. Sweeping carelessly low across crowded city roofs triggers immediate International Statute alerts.',
            },
            {
              heading: 'Vertical Muggle-Repelling Domes',
              detail: 'Major magical gatherings such as the Quidditch World Cup cannot hide beneath trees alone—they require vast vertical Muggle-Repelling Charms stretching thousands of feet aloft. Prying hot-air balloons and cliffside lookouts suddenly recall urgent errands elsewhere and drift smoothly clear.',
            },
            {
              heading: 'Strict Penalties & Broom Seizure',
              detail: 'Skimming crowded railway stations, flying undisillusioned over Muggle squares, or ignoring restricted altitude charts draws relentless Ministry consequences: crushing fines, permanent confiscation of your racing broom, and potential Wizengamot detention.',
            },
          ],
          pitfall: {
            mistake: 'Climbing blindly through thick cloud decks near unfamiliar cities without checking whether a crowded harbour or Muggle town lies right beneath.',
            correction: 'Consult current Ministry airspace charts before any cross-country trip, stay clear of populated coastal corridors, and maintain full Disillusionment.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Assign Airspace Route Cases',
              command: '/me hands each senior pair a red-marked Ministry airspace map stamped with three restricted Victorian railway and port zones',
            },
            {
              label: 'Audit Safe Flight Corridors',
              command: '/me leans over the map bench checking whether pairs routed smoothly around busy harbour observatories and towns',
            },
          ],
          activityTitle: 'Ministry Flight-Plan Clearance Audit',
          setup: 'Acting as Broom Regulatory Control officers, senior pairs spend three minutes auditing two proposed cross-country broom routes across Britain—flagging illegal town-skimming crossings, fixing altitude violations, and selecting proper Muggle-Repelling perimeter sites.',
          steps: [
            'Trace each proposed route carefully against the crimson Muggle harbour, rail, and town restriction zones.',
            'Reroute any reckless coastal or urban shortcut cleanly around restricted zones while staying near sheltered rural landmarks.',
            'Present your cleared flight corridor to the class, naming the Ministry department overseeing enforcement and one emergency step if Muggle craft approach.',
          ],
          stretchChallenge: 'Pairs completing their audit swiftly may outline the layered concealment charms needed to shelter an entire temporary stadium camp above quiet moorland away from Muggle telescopes and crowds.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock Ministry Flight Charts',
              command: '/me folds the crimson-marked British airspace charts neatly and buckles the final curriculum binder shut',
            },
          ],
          reviewQA: [
            {
              question: 'Which Ministry department regulates magical flight corridors and airspace enforcement?',
              answer: 'The Department of Magical Transportation, working alongside Broom Regulatory Control.',
            },
            {
              question: 'How do major events like the Quidditch World Cup protect wide venues from prying Muggle binoculars and balloons?',
              answer: 'Organizers erect towering vertical Muggle-Repelling domes that compel straying Muggles to remember urgent errands elsewhere.',
            },
          ],
          homework: 'Write a concise Airspace Compliance Brief summarizing three golden rules every licensed British flyer must follow above Victorian British skies.',
          takeaway: 'True mastery of the skies means knowing every law, storm, and ward that keeps both worlds safely aloft.',
        },
      },
    ],
  },
};
