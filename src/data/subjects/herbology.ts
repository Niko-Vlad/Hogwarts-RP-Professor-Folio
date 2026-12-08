import type { SubjectCurriculum } from '../../types/curriculum';

export const HERBOLOGY_CURRICULUM: SubjectCurriculum = {
  id: 'herbology',
  name: 'Herbology',
  shortName: 'Herbology',
  tagline: 'Greenhouse safety, magical botany, and living harvest protocol',
  years: {
    y12: [
      {
        id: 'he-12-1',
        title: 'Devil’s Snare: Relaxing vs. Lumos Solem',
        canon: 'One Thousand Magical Herbs and Fungi · Greenhouse One',
        opening: {
          meCommands: [
            {
              label: 'Dim Greenhouse Lamp',
              command: '/me dims the brass greenhouse lamp over a bell jar where coiled green tendrils stir against the damp glass.',
            },
            {
              label: 'Tap Bell Jar',
              command: '/me taps the glass lightly with a wooden dibber, watching the soft creepers reach greedily toward the vibration.',
            },
          ],
          hook: 'Recite the classic rhyme slowly as the tendrils uncurl: "Devil’s Snare, Devil’s Snare—it’s deadly fun, but will sulk in the sun." Notice how gentle those mossy leaves look at first glance, like harmless cushions waiting for a careless boot.',
          context: 'For first- and second-years just stepping into Greenhouse One, recognizing Devil’s Snare before panic sets in is the very foundation of survival botany.',
          warmupPrompt: {
            question: 'Where in a castle or ruin are you most likely to stumble into wild Devil’s Snare?',
            answer: 'In dark, damp, cool spaces such as stone cellars, forgotten dungeons, and shaded lower chambers away from sunlight.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Ignite Lumos Solem',
              command: '/me raises a wand tip and casts a bright burst of golden sunlight above the jar, making the tendrils whip back.',
            },
          ],
          points: [
            {
              heading: 'Dark Cellar Habitat',
              detail: 'Devil’s Snare thrives in damp, shaded stone chambers and mimics soft, springy moss or harmless creepers until weight presses into it. Phyllida Spore’s One Thousand Magical Herbs and Fungi warns travelers never to trust spongy undergrowth in unlit cellars.',
            },
            {
              heading: 'Sensory Constriction Reflex',
              detail: 'Its tendrils sense kinetic resistance rather than heat, meaning every kick, tug, or flailing elbow signals prey trying to escape. The harder a trapped witch thrashes, the faster the woody inner vines lock around wrists, ankles, and windpipes.',
            },
            {
              heading: 'Surrender Releases the Grip',
              detail: 'Going completely limp—slackening shoulders, dropping arms, and steadying breath—deceives the plant’s touch-receptors into loosening its hold. Gravity then pulls a calm student cleanly through the tangle before the coils can tighten again.',
            },
            {
              heading: 'Solar Recoil with Lumos Solem',
              detail: 'Because Devil’s Snare abhors warmth and harsh light, a clean burst of sunlight from Lumos Solem or a roaring Bluebell Flame sends its vines retreating into the shadows. Keep your wand clear of the coils, or have an unentangled partner cast the light from a pace back.',
            },
          ],
          pitfall: {
            mistake: 'Thrashing, kicking, or trying to yank free when a tendril brushes your ankle.',
            correction: 'Exhale slowly, freeze every muscle, and go completely slack while calling for or casting bright solar light.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Drop Practice Rope',
              command: '/me drapes weighted green practice vines over a slate workbench and cues the first pair to practice going limp.',
            },
            {
              label: 'Observe Reflex Drill',
              command: '/me walks past the benches, gently tugging practice vines to test whether students keep their shoulders relaxed.',
            },
          ],
          activityTitle: 'Wandless Limp-Drop & Rescue Reflex',
          setup: 'Students pair up along the slate benches in Greenhouse One: one plays an entangled traveler without a wand in hand, while the partner stands two paces away ready with solar light.',
          steps: [
            'On the professor’s signal, the trapped student freezes mid-step, drops their chin, and goes completely limp instead of pulling back against the practice vine.',
            'The partner announces their position clearly so they do not blind their friend, then casts Lumos Solem cleanly above the creeping shoots.',
            'Switch roles after ninety seconds and compare how long it takes to override the urge to thrash.',
          ],
          stretchChallenge: 'Repeat the drill with your eyes closed as the professor drops a surprise vine across your forearm, testing whether you stay limp on first contact.',
        },
        closing: {
          meCommands: [
            {
              label: 'Draw Canvas Hood',
              command: '/me lowers a thick canvas hood over the glass bell jar and latches the brass clasp before turning to the benches.',
            },
          ],
          reviewQA: [
            {
              question: 'If your wand is pinned beneath the vines, what is your very first action?',
              answer: 'Stop struggling immediately, steady your breathing, and let your entire body go completely limp so the vines relax.',
            },
            {
              question: 'Why is panic the deadliest mistake when caught in Devil’s Snare?',
              answer: 'Panicked thrashing triggers the plant’s sensory coils to constrict twice as rapidly around your chest and throat.',
            },
          ],
          homework: 'Sketch Devil’s Snare in its preferred damp habitat and label the two ways to escape it (relaxation and solar light).',
          takeaway: 'Calm stillness buys you the seconds that panic steals, and bright sunlight finishes the rescue.',
        },
      },
      {
        id: 'he-12-2',
        title: 'Mandrakes (Mandragora) & Earmuff Safety',
        canon: 'Herbology Grade 2 · Mandrake Restorative Draught',
        opening: {
          meCommands: [
            {
              label: 'Hold Up Earmuffs',
              command: '/me hoists a pair of fluffy pink earmuffs above the potting trough, checking every seam of the padded cups.',
            },
            {
              label: 'Check Soil Moisture',
              command: '/me presses a dragon-hide gloved thumb into rich compost beside a row of tufted green leaves peeking from terracotta.',
            },
          ],
          hook: 'Looking silly in fluffy pink earmuffs beats waking up in the Hospital Wing—or never waking up at all. Beneath these harmless-looking green tufts sit Mandrakes, mud-caked creatures whose voices can drop an entire greenhouse before you even draw breath.',
          context: 'First- and second-years learn earmuff discipline early because Greenhouse Three houses growing Mandrakes whose cries escalate from knocking you out cold to fatal force.',
          warmupPrompt: {
            question: 'What visual feature above the soil gives away a buried Mandrake before you ever pull it out?',
            answer: 'A thick tuft of coarse green leaves sprouting straight out of what looks like a muddy crown.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate Firm Seal',
              command: '/me presses both earmuff cups tight against the jaw and shakes their head sharply to prove zero gap remains.',
            },
          ],
          points: [
            {
              heading: 'Anatomy of Mandragora',
              detail: 'Once tugged from the soil, a Mandrake reveals a mottled, muddy infant-like root with stubby limbs and squirming leaves on its head. Though it behaves like a moody humanoid, it remains a magical plant rooted in nutrient-dense compost.',
            },
            {
              heading: 'Escalating Cry Lethality',
              detail: 'A young seedling’s wail knocks an unprotected witch or wizard unconscious for several hours, leaving them helpless on the stone floor. Once a Mandrake reaches full maturity, however, its shriek becomes instantly fatal to anyone within earshot.',
            },
            {
              heading: 'The Earmuff Seal Protocol',
              detail: 'Before a single finger touches a pot, earmuffs must sit flush over both ears with hair tucked clear of the cushioned rims. Never adjust or lift an earmuff until every Mandrake in the trough is packed firmly back beneath fresh soil.',
            },
            {
              heading: 'From Temperamental Sprouts to Cure',
              detail: 'As Mandrakes grow, they pass through sulky, secretive teenage stages and eventually throw lively parties by hopping into neighboring pots. That pot-hopping signals full maturity, when they can be brewed into the Mandrake Restorative Draught to reverse Petrification.',
            },
          ],
          pitfall: {
            mistake: 'Leaving a gap under the earmuff rim for spectacles, braids, or quick whispering.',
            correction: 'Tuck hair behind the collar, test the seal with a brisk head-shake, and use hand signals until every pot is covered.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Mime Mandrake Pull',
              command: '/me wraps both gloved hands firmly around a practice tuft, pulls straight upward, and settles it into a deeper pot.',
            },
            {
              label: 'Inspect Student Seals',
              command: '/me circles the potting bench, tapping each student’s earmuffs gently to verify a tight acoustic seal.',
            },
          ],
          activityTitle: 'Silent Repotting & Seal Check',
          setup: 'Using silent practice tufts weighted with damp sand, students run through the full Greenhouse Three Mandrake repotting sequence without speaking a single word once earmuffs are on.',
          steps: [
            'Fit your earmuffs firmly over both ears, tuck loose hair clear of the cushions, and give your partner a crisp thumbs-up after checking their seal.',
            'Grasp the base of the leafy tuft with both gloved hands, lift steadily straight up, and lower the root into the larger compost pot.',
            'Pack warm compost snugly around the shoulders until only the green tuft remains visible, then wait for the professor’s all-clear gesture before uncovering your ears.',
          ],
          stretchChallenge: 'Complete the silent repotting smoothly using only hand signals to request extra compost or a clean trowel from your bench partner.',
        },
        closing: {
          meCommands: [
            {
              label: 'Brush Compost Clean',
              command: '/me taps excess compost from dragon-hide gloves into the trough and signals that the greenhouse benches are clear.',
            },
          ],
          reviewQA: [
            {
              question: 'How do Herbologists tell the difference between a seedling’s cry and an adult Mandrake’s cry?',
              answer: 'A seedling’s cry knocks you unconscious for hours, whereas a mature Mandrake’s cry is instantly fatal.',
            },
            {
              question: 'What behavior tells a Hogwarts Herbologist that Mandrakes are mature enough for the Restorative Draught?',
              answer: 'They become cheerful and begin climbing out of their own pots to visit one another.',
            },
          ],
          homework: 'List the four lifecycle stages of a Mandrake—seedling, sulky adolescent, pot-hopping adult, and harvest—and note the earmuff rule beside each.',
          takeaway: 'In Mandrake beds, an airtight earmuff seal and silent teamwork stand between routine repotting and disaster.',
        },
      },
      {
        id: 'he-12-3',
        title: 'Venomous Tentacula vs. Chomping Cabbages',
        canon: 'Aggressive Flora · Class C Non-Tradeable Seeds',
        opening: {
          meCommands: [
            {
              label: 'Don Dragon-Hide Gloves',
              command: '/me pulls thick scarred dragon-hide gloves up past the wrists and inspects two restless terracotta pots from arm’s length.',
            },
            {
              label: 'Secure Iron Wire Cage',
              command: '/me latches a hinged wire cloche over a prickly purple-green shoot as a tiny cabbage beside it snaps at a stray leaf.',
            },
          ],
          hook: 'In Greenhouse One, you learn quickly that not every plant sits politely waiting to be watered. These two specimens will happily take a fingertip—or a sleeve—the instant you turn your back to reach for a watering can.',
          context: 'First- and second-years must distinguish grappling vine predators from lunging jaw-plants before working near dangerous beds in upper grades.',
          warmupPrompt: {
            question: 'Why must dragon-hide gloves always accompany your wand when pruning aggressive flora?',
            answer: 'Dragon-hide resists teeth, thorns, and stinging sap on contact, giving you time to draw or cast if a plant lunges.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Test Vine Reach',
              command: '/me holds a willow twig toward the spiky green pod, watching a barbed vine whip out to snare the wood in midair.',
            },
          ],
          points: [
            {
              heading: 'Venomous Tentacula Ambush',
              detail: 'The Venomous Tentacula disguises itself among thick foliage with spiked crimson-and-green shoots, then shoots out barbed vines to seize passing prey from behind. Its dark, spiny seeds are designated Class C Non-Tradeable Substances by the Ministry of Magic because one dropped seed can overtake a garden.',
            },
            {
              heading: 'Chinese Chomping Cabbage Strike',
              detail: 'Despite looking like an innocent ruffled garden cabbage at rest, the Chinese Chomping Cabbage uproots itself slightly to lunge forward with rows of serrated leaf-teeth. Even a young sprout can shred thick wool robes or bruise fingers clean through ordinary gardening cotton.',
            },
            {
              heading: 'Stance and Off-Hand Readiness',
              detail: 'Never turn your shoulders away from an active bed, and keep one gloved hand guarding your chest while your wand hand remains clear. Maintain at least one full wand-length between your collar and the lip of the pot.',
            },
            {
              heading: 'Subduing Before Pruning',
              detail: 'When a Tentacula tendril grabs a sleeve or a Cabbage snaps repeatedly at shears, do not wrestle it bare-handed. A crisp Severing Charm (Diffindo) frees snared fabric from Tentacula vines, while a controlled Stunning Spell temporarily stills a snapping Cabbage for safe trimming.',
            },
          ],
          pitfall: {
            mistake: 'Turning your back on a Venomous Tentacula pot to fetch tools or chat with a neighbor.',
            correction: 'Keep both pots within your peripheral vision, step back a full pace before turning, and latch wire guards when stepping away.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Model Pruning Posture',
              command: '/me angles sideways at the slate table, off-hand poised with pruning shears while the wand stays angled toward the pot.',
            },
            {
              label: 'Check Bench Spacing',
              command: '/me paces behind the row of students, gently tapping any elbow that drifts too close to the caged specimens.',
            },
          ],
          activityTitle: 'Sideways Stance & Safe Subdue Drill',
          setup: 'Students line up at safe spacing in front of two labeled mock specimens—a creeping vine pot and a snapping leaf cluster—practicing defensive posture and spell selection.',
          steps: [
            'Square your boots in a balanced sideways stance one arm’s length from the bench, dragon-hide gloves buckled tight and wand held clear in your dominant hand.',
            'Call out the right response as the professor calls threats: "Diffindo!" and crisp diagonal wand flick for a grabbing Tentacula vine, or "Stupefy!" for a lunging Chomping Cabbage.',
            'Mimic a single clean snip of outer dead foliage while maintaining eye contact with the plant’s central head, then step backward before lowering your shears.',
          ],
          stretchChallenge: 'React smoothly when the professor alternates threats rapidly, switching between Diffindo and Stupefy without stepping inside arm’s reach.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock Specimen Cloches',
              command: '/me drops brass padlocks onto both wire cages and sets the pruning shears neatly in a wooden rack.',
            },
          ],
          reviewQA: [
            {
              question: 'Why are Venomous Tentacula seeds strictly regulated as Class C Non-Tradeable Substances?',
              answer: 'They sprout rapidly into lethal, strangling vines that pose a severe danger to both wizards and unsuspecting Muggles.',
            },
            {
              question: 'How do the attack styles of Venomous Tentacula and Chinese Chomping Cabbages differ?',
              answer: 'Venomous Tentacula ambushes and strangles with reaching vines and venomous seeds, while Chomping Cabbages lunge forward to bite with razor-sharp leaves.',
            },
          ],
          homework: 'Write a short two-column comparison chart contrasting Venomous Tentacula and Chinese Chomping Cabbage defenses, plus the safest spell for each.',
          takeaway: 'Distance, dragon-hide leather, and an unobstructed wand keep aggressive flora under your control rather than the reverse.',
        },
      },
      {
        id: 'he-12-4',
        title: 'Bouncing Bulbs & Dodging Aggressive Sprouts',
        canon: 'Herbology Grade 1–2 · Greenhouse One',
        opening: {
          meCommands: [
            {
              label: 'Tap Wire Restraint',
              command: '/me flicks a brass latch on a wire basket, causing a plump purple tuber inside to spring noisily against the lid.',
            },
            {
              label: 'Adjust Protective Visor',
              command: '/me tilts a chin high and holds up a bruised clay pot that cracked cleanly in half from an earlier bounce.',
            },
          ],
          hook: 'Keep your chins up and your goggles strapped tight today—a startled Bouncing Bulb aims straight for the softest nose in range. These purple tubers look comical until one launches off a potting bench like a Bludger with leaves.',
          context: 'First- and second-years meet Bouncing Bulbs early in Greenhouse One because learning to pin and pack them builds quick reflexes for every lively plant ahead.',
          warmupPrompt: {
            question: 'What color and shape distinguishes a dormant Bouncing Bulb from an ordinary turnip or onion?',
            answer: 'It is a deep, glossy purple tuber crowned with stiff green shoots that twitch whenever the soil shifts.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Pin Small Bulb',
              command: '/me presses both flat dragon-hide palms firmly over a wriggling purple bulb, holding it steady against the compost.',
            },
          ],
          points: [
            {
              heading: 'Spring-Loaded Root Tension',
              detail: 'Bouncing Bulbs coil thick elastic root fibers beneath their soil like compressed springs. The moment loose potting dirt stops weighing down the crown, the bulb fires upward toward movement or warmth.',
            },
            {
              heading: 'Size Dictates Response',
              detail: 'Small, fist-sized bulbs can be caught or pinned straight into the compost with flat, dragon-hide gloved palms. Overgrown bulbs the size of pumpkins carry enough force to knock a student backward and must be subdued with Incendio or Stupefy before handling.',
            },
            {
              heading: 'Firm Soil Anchoring',
              detail: 'When repotting a Bouncing Bulb, never leave airy pockets around its lower base. Packing heavy, damp loam tightly around the sides robs the roots of leverage and keeps the tuber settled quietly.',
            },
            {
              heading: 'Face-Height Hazard Rule',
              detail: 'Because bulbs launch straight upward along the pot’s vertical axis, leaning directly over an unlatched container puts your nose and spectacles directly in the firing line. Always stand slightly to the side while unfastening mesh covers.',
            },
          ],
          pitfall: {
            mistake: 'Leaning your chin directly over an unlatched pot to peer at the shoots.',
            correction: 'Stand off-center at arm’s length, keep a flat gloved palm ready above the rim, and pack soil tightly around the roots.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Call Incoming Bulb',
              command: '/me tosses a soft purple beanbag bulb upward from a pot while shouting a crisp warning across the greenhouse.',
            },
            {
              label: 'Inspect Soil Packing',
              command: '/me walks along the bench, pressing a finger gently into each student’s practice pot to check soil firmness.',
            },
          ],
          activityTitle: 'Incoming Bulb Reflex & Firm-Pack Drill',
          setup: 'Students practice ducking or shielding from sudden launches using soft weighted purple props, then practice packing a bulb smoothly under steady palm pressure.',
          steps: [
            'Stand offset beside your pot rather than hunched over it; when the professor shouts "INCOMING BULB!", pivot aside and raise a crossed-forearm shield or crisp mock Protego stance.',
            'Catch or pin the small practice bulb firmly against the table with both flat gloved palms—never hooking fingers underneath where it can slip upward.',
            'Lower it into the fresh pot under continuous downward pressure while your partner packs damp loam tightly around the rim until the tuber sits steady.',
          ],
          stretchChallenge: 'Subdue a mock oversized bulb first with a crisp Stupefy gesture from two paces back before approaching to pack the soil.',
        },
        closing: {
          meCommands: [
            {
              label: 'Latch Storage Crate',
              command: '/me slides the last quieted bulb beneath a heavy mesh lid and fastens the iron hook securely.',
            },
          ],
          reviewQA: [
            {
              question: 'What is the safest way to subdue an overgrown Bouncing Bulb that is too large to pin by hand?',
              answer: 'Step back and hit it with a quick Stunning Spell (Stupefy) or a controlled burst of Incendio to stop it springing.',
            },
            {
              question: 'Why should you pack soil firmly around a Bouncing Bulb’s roots during repotting?',
              answer: 'Tight, heavy loam deprives the elastic roots of room to coil and launch the tuber upward.',
            },
          ],
          homework: 'Write a five-step repotting safety checklist for Bouncing Bulbs, marking the exact moment you should step sideways.',
          takeaway: 'Never lean over a coiled tuber—stand off-center, pin small sprouts flat, and stun the giants.',
        },
      },
      {
        id: 'he-12-5',
        title: 'Leaping Toadstools & Containment Netting',
        canon: 'Magical Fungi · Greenhouse One',
        opening: {
          meCommands: [
            {
              label: 'Unfurl Fine Netting',
              command: '/me drapes a wide square of fine woven netting smoothly over a mossy wooden tray before unlatching the brass lid.',
            },
            {
              label: 'Tap Tray Rim',
              command: '/me taps the oak tray lightly, sending three spotted purple-capped toadstools hopping lazily against the soft mesh.',
            },
          ],
          hook: 'Keep that brass latch shut until your netting is in place—unless you fancy spending the rest of double Herbology chasing springy mushrooms into the compost heaps. Leaping Toadstools look harmless, yet one startled hop can turn a tidy bench into bedlam.',
          context: 'First- and second-years learn delicate containment here because potions brewers rely on intact fungi rather than crushed or blasted caps.',
          warmupPrompt: {
            question: 'Why do Leaping Toadstools hop suddenly across greenhouse benches?',
            answer: 'They react to loud voices, sudden shadows, or vibrations near their mossy beds with elastic leaps.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate Base Snip',
              command: '/me slips clean brass scissors beneath the net’s edge and snips a toadstool cleanly at the base of its stalk.',
            },
          ],
          points: [
            {
              heading: 'Springy Fungal Locomotion',
              detail: 'Leaping Toadstools belong to a rare group of mobile magical fungi equipped with rubbery, muscle-like stalks. When startled by clattering tools or bright lantern glare, they launch several feet in erratic zigzags.',
            },
            {
              heading: 'Containment Netting First',
              detail: 'Always lay weighted, fine-mesh containment netting completely over the mossy bed before lifting a tray cover. Tuck the four weighted corners under the tray lip so no mushroom can slip beneath a gap.',
            },
            {
              heading: 'Preserving Cap Potency',
              detail: 'Potioneers prize Leaping Toadstools for agility brews and leaping draughts, which draw strength from the elastic domes of the caps. Bruised, stomped, or squashed caps lose half their magical bounce before ever touching a cauldron.',
            },
            {
              heading: 'Why Spells Ruin the Harvest',
              detail: 'Unlike aggressive Cabbages or Bouncing Bulbs, tiny toadstools should never be hit with Stunning Spells or Severing Charms from afar. Magical blasts rupture their delicate spongy tissue; clean hand-snipping under netting preserves every cap intact.',
            },
          ],
          pitfall: {
            mistake: 'Trying to stun escaping toadstools with Stupefy or snatching them roughly by the cap.',
            correction: 'Keep voices low, secure weighted netting over the bed first, and snip stalks gently near the moss.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Slide Cushioned Basket',
              command: '/me sets a moss-lined wicker basket beside the tray and models lifting a cut toadstool gently by its stalk.',
            },
            {
              label: 'Check Net Corners',
              command: '/me tours the benches, tugging lightly at net corners to verify every student tucked the weights cleanly.',
            },
          ],
          activityTitle: 'Net-Drape & Gentle Stalk Harvest',
          setup: 'Working quietly in pairs at mossy trays, students drape containment netting, locate the base of three foam-capped toadstools, and harvest them into cushioned baskets without bruising.',
          steps: [
            'Speak in soft greenhouse tones and lay the fine netting evenly across the tray before unclipping the cover, anchoring all four weighted corners.',
            'Slide your gloved hand under one edge of the net, steady the toadstool gently by its lower stalk—never pinching the cap—and snip cleanly above the moss.',
            'Transfer each harvested toadstool upright into a moss-lined basket and re-anchor the netting immediately for your partner’s turn.',
          ],
          stretchChallenge: 'Harvest two toadstools in under thirty seconds without causing any neighboring props inside the tray to shift or topple.',
        },
        closing: {
          meCommands: [
            {
              label: 'Latch Mossy Tray',
              command: '/me smooths the damp moss back into place, lowers the brass cover, and clicks the latch shut cleanly.',
            },
          ],
          reviewQA: [
            {
              question: 'Why do Herbologists use containment netting instead of stunning Leaping Toadstools?',
              answer: 'Stunning Spells rupture or bruise their delicate caps, ruining their potency for leaping and agility potions.',
            },
            {
              question: 'Which part of a Leaping Toadstool should you hold while snipping it?',
              answer: 'Hold it lightly by the lower stalk so you never crush or dent the elastic cap.',
            },
          ],
          homework: 'Write three inches on magical fungi care, explaining how quiet movement and moss-lined baskets protect Leaping Toadstool harvests.',
          takeaway: 'Soft voices, taut netting, and a clean snip at the stalk deliver unbruised fungi fit for the Potions dungeon.',
        },
      },
      {
        id: 'he-12-6',
        title: 'Wiggentree & Bowtruckle Symbiosis',
        canon: 'Magical Trees · Bark Protection & Wand-Wood',
        opening: {
          meCommands: [
            {
              label: 'Set Woodlice Jar',
              command: '/me places a small glass jar of plump woodlice beside a pale, silvery strip of Wiggentree bark on the oak table.',
            },
            {
              label: 'Point to Twig Guard',
              command: '/me gestures gently toward a tiny bark-colored twig creature peering suspiciously from a potted sapling’s fork.',
            },
          ],
          hook: 'Touch the trunk of a living Wiggentree and Dark creatures cannot lay a finger on you—provided its tiny guardian agrees you belong there. Look closely at that slender twig on the branch: blink, and you will miss the Bowtruckle watching your shears.',
          context: 'First- and second-years learn respect for magical tree guardians early so they never provoke finger-gouging Bowtruckles or fatally damage prized healing timber.',
          warmupPrompt: {
            question: 'How can you tell an ordinary rowan twig apart from a watchful Bowtruckle?',
            answer: 'Bowtruckles have two tiny brown beetle-like eyes, long twiggy fingers, and sway deliberately as they track movement near their tree.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Offer Polite Woodlouse',
              command: '/me sets a single woodlouse on a flat piece of slate at the sapling’s base and steps slowly back a half-pace.',
            },
          ],
          points: [
            {
              heading: 'Wiggentree Ward & Healing',
              detail: 'The Wiggentree is a magical rowan whose living trunk grants protection against Dark creatures to anyone holding onto its bark. Its pale inner bark is also a prized ingredient in Wiggenweld Potion, which wakes sleepers and mends wounds.',
            },
            {
              heading: 'Fierce Wand-Wood Guardians',
              detail: 'Bowtruckles nest exclusively in trees of wand-wood quality—especially Wiggentrees—where they camouflage seamlessly against bark and leaves. Though peaceful when left undisturbed, they jab fiercely at eyes and knuckles with sharp twig-fingers if their tree feels threatened.',
            },
            {
              heading: 'The Woodlice Peace Offering',
              detail: 'Before taking even a fingernail-sized shaving of bark or pruning a dead twig, a respectful Herbologist offers plump woodlice or fairy eggs. While the Bowtruckle feasts calmly for several minutes, it tolerates gentle, careful harvesting.',
            },
            {
              heading: 'Never Ring-Bark the Trunk',
              detail: 'Bark carries lifeblood between roots and crown; stripping a complete horizontal ring all the way around the trunk starves and kills the tree. Always take small vertical slivers from a single side and seal the spot with tree balm.',
            },
          ],
          pitfall: {
            mistake: 'Reaching straight for a Wiggentree trunk with a knife or peeling a full ring of bark around it.',
            correction: 'Offer woodlice first, wait for the Bowtruckle to step aside, and take only a narrow vertical shaving from one side.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Show Vertical Shaving',
              command: '/me traces a narrow vertical line along a practice log to show how a healthy tree heals cleanly around small cuts.',
            },
            {
              label: 'Cue Guardian Reaction',
              command: '/me watches each pair approach the sapling, chirring softly like an alert Bowtruckle if anyone moves too abruptly.',
            },
          ],
          activityTitle: 'Courteous Woodlouse Offering & Bark Check',
          setup: 'Students approach a potted Wiggentree sapling in pairs, offering mock woodlice politely and demonstrating safe, non-lethal bark inspection.',
          steps: [
            'Spot the resident Bowtruckle prop quietly without pointing shears directly at its branch, and place a mock woodlouse calmly onto the offering slate.',
            'Wait silently for three slow breaths until the guardian leans down to feed, then gently inspect one side of the trunk.',
            'Trace where a tiny vertical shaving could be taken—never circling the trunk—and mime dabbing soothing balm onto the spot afterward.',
          ],
          stretchChallenge: 'Narrate softly why a wandmaker’s apprentice and a potioneer must follow the exact same Bowtruckle etiquette before approaching a grove.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cover Sapling Moss',
              command: '/me sprinkles fresh moss around the Wiggentree pot and sets the woodlice jar securely back on the shelf.',
            },
          ],
          reviewQA: [
            {
              question: 'What immediate protection does touching a living Wiggentree trunk grant you?',
              answer: 'Dark creatures cannot harm you as long as you keep physical contact with the Wiggentree’s trunk.',
            },
            {
              question: 'Why is stripping a complete ring of bark around a Wiggentree trunk forbidden?',
              answer: 'Ring-barking cuts off the tree’s sap flow, killing the Wiggentree and driving any resident Bowtruckles into a fury.',
            },
          ],
          homework: 'Draw a labeled symbiosis sketch showing a Wiggentree, its Bowtruckle guardian, woodlice offering, and a safe vertical bark harvest mark.',
          takeaway: 'Respect the Bowtruckle first and cut gently along the grain, and the Wiggentree protects both traveler and potioneer.',
        },
      },
      {
        id: 'he-12-7',
        title: 'Puffapods & Instant-Blooming Pink Beans',
        canon: 'Herbology Grade 2 · Delicate Harvesting',
        opening: {
          meCommands: [
            {
              label: 'Cradle Velvet Tray',
              command: '/me lifts a plump, rosy seedpod carefully from a velvet-lined wooden tray, keeping both palms cupped beneath it.',
            },
            {
              label: 'Drop One Test Bean',
              command: '/me lets a single shiny pink bean slip onto the stone floor, where it bursts instantly into a towering peony-like bloom.',
            },
          ],
          hook: 'One clumsy drop turns a stone walkway into an instant conservatory—and ruins an entire morning’s harvest. Inside these glossy pink Puffapods sit shiny beans wound so tight with growth magic that the tiniest impact makes them explode into full flower.',
          context: 'First- and second-years practice steady hands with Puffapods because careless dropping wastes valuable apothecary stock in seconds.',
          warmupPrompt: {
            question: 'What happens the exact instant an unbloomed Puffapod bean strikes a solid surface?',
            answer: 'It bursts open immediately into a full-grown flowering plant right where it lands.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Split Pod Gently',
              command: '/me parts a ripe Puffapod seam with gloved thumbs, letting five glossy pink beans roll softly onto thick cotton wool.',
            },
          ],
          points: [
            {
              heading: 'Impact-Triggered Blooming',
              detail: 'Puffapod beans store coiled spring-growth inside smooth pink shells designed to scatter blooms across stony cliffs. Any sharp tap against slate, oak, or brass triggers instant germination and wastes the bean’s stored potency.',
            },
            {
              heading: 'Value of Unbloomed Beans',
              detail: 'Potioneers brew unbloomed Puffapod beans into beauty draughts, hair-sleeking balms, and cheering elixirs. Once a bean bursts prematurely into petals, its concentrated nectar disperses and becomes useless for the cauldron.',
            },
            {
              heading: 'Cushioned Harvest Gear',
              detail: 'Never bring hard wicker or bare clay bowls to a Puffapod bed. True Herbologists line harvesting baskets with thick velvet, raw cotton wool, or dry sphagnum moss so every pod lands as softly as a feather.',
            },
            {
              heading: 'Feather-Light Transfer Technique',
              detail: 'Pick pods by supporting them from underneath rather than pinching the thin seam, and lower beans slowly onto padding rather than tossing them in. Even jostling a crowded basket down greenhouse steps can set off a chain-reaction bouquet.',
            },
          ],
          pitfall: {
            mistake: 'Tossing plucked pods casually into an unlined wooden bucket or shaking a full basket.',
            correction: 'Line baskets deeply with cotton or velvet, cradle each pod in cupped palms, and walk smoothly without jolts.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Start Bean Relay',
              command: '/me places a pink practice pod on the first student’s cushioned square and cues a slow, whisper-quiet pass down the bench.',
            },
            {
              label: 'Check Hand Steadiness',
              command: '/me walks beside the line of students, watching palms stay level so the glossy beans never tap bare wood.',
            },
          ],
          activityTitle: 'Velvet-Hand Puffapod Relay',
          setup: 'Students form two steady lines along the Greenhouse One benches, passing delicate pink practice beans onto cushioned pads without letting a single bean strike bare wood.',
          steps: [
            'Cup both gloved hands smoothly around a velvet pad while your neighbor slowly tilts their bean onto yours with zero drop height.',
            'Carry the bean three paces to the padded collection box, keeping elbows tucked to avoid bumping benches or classmates.',
            'Lower the bean gently into the cotton-lined crate and listen for any telltale click that would signal a premature bloom.',
          ],
          stretchChallenge: 'Step smoothly over a low watering-can obstacle mid-transfer while keeping your cupped palms completely level.',
        },
        closing: {
          meCommands: [
            {
              label: 'Sweep Stray Petals',
              command: '/me sweeps the single bloomed test flower into a compost bucket and covers the velvet tray with soft linen.',
            },
          ],
          reviewQA: [
            {
              question: 'What triggers a Puffapod bean to burst into flower?',
              answer: 'Striking any solid surface or receiving a sharp jolt triggers the bean to bloom instantaneously.',
            },
            {
              question: 'Why must Puffapod beans remain unbloomed for Potions class?',
              answer: 'Once a bean blooms, its concentrated oils disperse into the petals, making it useless for beauty and cheering draughts.',
            },
          ],
          homework: 'Design and label a cushioned Puffapod harvesting basket showing three layers of padding and how pods should be separated.',
          takeaway: 'Soft padding and unhurried hands preserve the pink Puffapod’s magic before it bursts into petals.',
        },
      },
      {
        id: 'he-12-8',
        title: 'Flitterbloom vs. Devil’s Snare',
        canon: 'Herbology Identification · Harmless Lookalike',
        opening: {
          meCommands: [
            {
              label: 'Compare Two Creep Pots',
              command: '/me sets two nearly identical trailing green pots side by side on the lectern under a bright brass lantern.',
            },
            {
              label: 'Pass Wand Tip Spark',
              command: '/me flicks a crisp white spark near the left pot, leaving its glossy leaves swaying peacefully while the right pot recoils.',
            },
          ],
          hook: 'Put these two pots on a windowsill and even a seasoned gardener might swear they are twins. Yet one is a cheerful parlor plant that dances in a breeze, while the other has been smuggled into St Mungo’s wards to strangle patients in their beds.',
          context: 'First- and second-years build sharper observational discipline here, learning never to trust leaf shape alone when a deadly mimic exists.',
          warmupPrompt: {
            question: 'Why is Flitterbloom so dangerous to confuse with Devil’s Snare in everyday wizarding homes?',
            answer: 'They share nearly identical trailing leaves and stems, allowing Dark wizards to disguise deadly Devil’s Snare as a harmless potted gift.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Raise Lantern Closer',
              command: '/me swings the bright greenhouse lantern smoothly over both pots so students can watch each plant’s reaction.',
            },
          ],
          points: [
            {
              heading: 'Near-Identical Leaf Camouflage',
              detail: 'Flitterbloom grows lush, trailing green tentacles that mimic Devil’s Snare down to leaf sheen and vine thickness. Because both drape naturally over terracotta rims, visual inspection from across a room is famously unreliable.',
            },
            {
              heading: 'Gentle Sway vs. Hunting Coil',
              detail: 'Even without light, Flitterbloom sways rhythmically toward open air and soft music, curling playfully without ever tightening. Devil’s Snare hangs deceptively still in gloom, waiting to wrap tightly around warm skin or cloth.',
            },
            {
              heading: 'St Mungo’s Smuggling History',
              detail: 'Healers at St Mungo’s Hospital for Magical Maladies and Injuries enforce strict botanical checks on every floral gift after notorious cases of Devil’s Snare disguised as Flitterbloom. One infamous incident on the Janus Thickey Ward proved how fatal a single mislabeled pot can be.',
            },
            {
              heading: 'The Three-Second Light Test',
              detail: 'Never poke a mystery creeper with your finger to find out which species sits in the pot. Cast a quick, bright wand-light spark or Lumos flare from arm’s length: Devil’s Snare flinches violently away from light, while Flitterbloom stays calm.',
            },
          ],
          pitfall: {
            mistake: 'Judging a creeping potted plant safe by its glossy leaves or reaching in to feel its stems.',
            correction: 'Hold your wand at arm’s length and test every unknown trailing vine with a crisp flash of wand-light first.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Label Mystery Pots',
              command: '/me lines up four numbered trailing pots along the stone bench and shrouds the bench in dim shadow.',
            },
            {
              label: 'Observe Light Tests',
              command: '/me watches each student cast a controlled Lumos spark from a safe distance, noting who keeps fingers clear.',
            },
          ],
          activityTitle: 'St Mungo’s Gift-Ward Inspection',
          setup: 'Students act as junior St Mungo’s inspectors testing four mystery potted gifts sent to a patient’s bedside without touching a single leaf.',
          steps: [
            'Stand one full pace back from each numbered pot and observe whether its tendrils sway lightly or wait motionless in shadow.',
            'Raise your wand without leaning over the foliage and produce a bright three-second Lumos pulse aimed across the rim.',
            'Tag pots that recoil violently as quarantined Devil’s Snare and clear only the calm, light-tolerant pots as genuine Flitterbloom.',
          ],
          stretchChallenge: 'Explain aloud to a mock "hospital visitor" why their well-meaning potted gift had to stay in quarantine until tested.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock Quarantine Crate',
              command: '/me places the suspect Devil’s Snare pot inside a shaded iron crate while leaving the cheerful Flitterbloom on the sunny sill.',
            },
          ],
          reviewQA: [
            {
              question: 'How can you distinguish Flitterbloom from Devil’s Snare safely in three seconds?',
              answer: 'Shine bright wand-light or Lumos across the plant from arm’s length: Devil’s Snare recoils violently, while Flitterbloom stays relaxed.',
            },
            {
              question: 'Why must St Mungo’s staff inspect every innocent-looking potted plant brought to a ward?',
              answer: 'Dark wizards have disguised deadly Devil’s Snare as harmless Flitterbloom to attack hospitalized witches and wizards.',
            },
          ],
          homework: 'Create a two-column identification table comparing Flitterbloom and Devil’s Snare across appearance, light response, touch reflex, and safe handling.',
          takeaway: 'Never trust a twin by its leaves—one quick flash of wand-light separates a parlor friend from a strangler.',
        },
      },
      {
        id: 'he-12-9',
        title: 'Screechsnap & Sensitive Foliage',
        canon: 'Herbology Grade 2 · Greenhouse Two',
        opening: {
          meCommands: [
            {
              label: 'Hush the Greenhouse',
              command: '/me lifts one gloved finger to the lips and steps softly across the flagstones toward a trembling terracotta bed.',
            },
            {
              label: 'Warm Copper Can',
              command: '/me tests the water inside a copper watering can with a fingertip to ensure it feels comfortably lukewarm.',
            },
          ],
          hook: 'Lower your voices to a whisper before we step past this bench. Those quivering green seedlings are Screechsnaps—plants so high-strung that dropping a trowel or splashing cold water turns this whole row into a wailing chorus.',
          context: 'First- and second-years transition from Greenhouse One to Greenhouse Two by learning calm posture, gentle watering, and noise discipline.',
          warmupPrompt: {
            question: 'What temperature of water keeps a nervous Screechsnap calm during routine care?',
            answer: 'Gentle, lukewarm water poured slowly into the soil rather than icy cold water splashed across the leaves.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Pour Slow Stream',
              command: '/me tilts the copper spout slowly at soil level, letting lukewarm water soak gently into the roots without a single splash.',
            },
          ],
          points: [
            {
              heading: 'Semi-Sentient Root Nerves',
              detail: 'Screechsnaps possess sensitive root clusters that register vibration, temperature shock, and loud acoustic waves through the soil. Unlike Mandrakes whose cries are magically lethal, Screechsnaps produce piercing, high-pitched wails that rattle glass panes and fray nerves.',
            },
            {
              heading: 'Warmth and Gentle Streams',
              detail: 'Cold tap water shocks Screechsnap roots into curling tight and shrieking immediately. Always warm watering cans slightly with a gentle stove-heat or mild charm, and pour along the soil rim rather than drenching the leaves.',
            },
            {
              heading: 'Quiet Tool Discipline',
              detail: 'Clattering brass shears against stone benches or slamming wooden doors sets off sympathetic wailing from pot to pot. Place tools down on folded burlap cloths and move deliberately around the beds.',
            },
            {
              heading: 'Calming Draught Value',
              detail: 'Ironically, once properly tended and harvested in quiet hours, Screechsnap leaves carry soothing alkaloids used in mild calming and focus draughts. Stressed, shrieking plants produce bitter leaves unfit for healing brews.',
            },
          ],
          pitfall: {
            mistake: 'Clattering watering cans down on slate benches or dousing Screechsnap leaves with icy water.',
            correction: 'Rest tools silently on cloth pads, test water warmth first, and trickle lukewarm water slowly onto the soil.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lay Burlap Pads',
              command: '/me spreads thick burlap mats beside each terracotta planter and gestures silently for pairs to begin.',
            },
            {
              label: 'Listen for Rattles',
              command: '/me stands motionless beside the beds with eyes closed, listening for any clink of copper against terracotta.',
            },
          ],
          activityTitle: 'Whisper-Quiet Watering Drill',
          setup: 'Students practice approaching trembling Screechsnap pots, checking water warmth, and completing a silent slow-motion pour onto soil without touching the rim or shaking the foliage.',
          steps: [
            'Lift your copper watering can silently off the burlap mat and verify with a clean wrist-drop that the water feels lukewarm.',
            'Step slowly to the bed without scraping boots on stone, brace your pouring elbow steady, and angle the spout low beside the pot rim.',
            'Pour a thin, steady stream directly into the soil for five slow counts without splashing a leaf, then set the can back softly on burlap.',
          ],
          stretchChallenge: 'Pass a small hand trowel to your partner silently across the bench while pouring steadily with your free hand.',
        },
        closing: {
          meCommands: [
            {
              label: 'Draw Shade Curtain',
              command: '/me pulls a soft linen curtain partly across the sunlit panes so the settled Screechsnaps rest in peaceful quiet.',
            },
          ],
          reviewQA: [
            {
              question: 'What three triggers commonly set off a Screechsnap shriek?',
              answer: 'Loud noises, clumsy jostling of their pots, and splashing icy cold water onto their roots or leaves.',
            },
            {
              question: 'Why do Herbologists keep Screechsnaps calm even though their wails are not fatal?',
              answer: 'Stressed plants become bitter and unusable for calming draughts, while a shrieking bed disrupts every sensitive plant nearby.',
            },
          ],
          homework: 'Write a short Greenhouse Two etiquette note listing four habits that keep noise-sensitive flora calm.',
          takeaway: 'Soft footsteps, padded tools, and lukewarm water earn sweet, soothing leaves from even the jumpier beds.',
        },
      },
      {
        id: 'he-12-10',
        title: 'Dittany Seedling Basics',
        canon: 'Healing Flora · Greenhouse One',
        opening: {
          meCommands: [
            {
              label: 'Rub Fragrant Leaf',
              command: '/me brushes one soft green Dittany leaf lightly between gloved fingertips, releasing a warm, spicy scent across the bench.',
            },
            {
              label: 'Tilt Sandy Loam',
              command: '/me scoops a handful of gritty, well-drained loam and lets it crumble cleanly through dragon-hide fingers.',
            },
          ],
          hook: 'Breathe in that warm, peppery aroma—you are smelling the humblest seedling with the noblest future in magic. Left to bake in bright sunlight, this modest green sprout matures into Dittany, the greatest emergency wound-healer in any witch’s satchel.',
          context: 'First- and second-years finish their foundation band by cultivating healing flora, learning why drainage and sun matter long before N.E.W.T. distillation.',
          warmupPrompt: {
            question: 'What distinct scent helps identify a healthy Dittany leaf even before it flowers?',
            answer: 'A warm, aromatic, slightly spicy fragrance released when the soft green leaves are gently brushed.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Lift Terracotta Drain',
              command: '/me tilts a small terracotta pot to show coarse gravel tucked beneath loose loam for rapid water drainage.',
            },
          ],
          points: [
            {
              heading: 'Sunlight and Loose Loam',
              detail: 'Dittany (Dictamnus) originates on sunny Mediterranean hillsides and fails miserably in heavy, boggy castle clay. Seedlings require the brightest panes of Greenhouse One and sandy, gritty loam mixed with crushed gravel.',
            },
            {
              heading: 'The Danger of Over-Watering',
              detail: 'Too much kindness kills Dittany faster than neglect; waterlogged roots suffocate and turn black with rot within days. Let the top layer of soil dry slightly between light mistings so the plant concentrates its potent healing oils.',
            },
            {
              heading: 'Emergency Raw Leaf Use',
              detail: 'While mature plants yield concentrated Essence of Dittany for major lacerations, even fresh crushed seedling leaves can soothe minor thorns and scrapes. Herbologists keep a pinch of clean dried leaves beside every thorny greenhouse bed.',
            },
            {
              heading: 'Foundation for Field Medicine',
              detail: 'Every drop of golden-brown restorative essence used by Healers and Apparators begins with healthy seedling roots. Tending young Dittany cleanly now builds the botanical instincts you will rely on in upper-year emergency medicine.',
            },
          ],
          pitfall: {
            mistake: 'Dousing Dittany seedlings daily until standing water pools in the saucer.',
            correction: 'Mix coarse grit into the potting soil, verify clear drainage holes, and water lightly only when the topsoil feels dry.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Inspect Loam Mixes',
              command: '/me squeezes sample soil clumps along the benches, nodding when gritty mixes crumble cleanly instead of clumping wet.',
            },
            {
              label: 'Guide Seedling Placement',
              command: '/me shifts a tray of young Dittany sprouts closer to the bright south glass, waving students to test light angles.',
            },
          ],
          activityTitle: 'Drainage Mix & Seedling Triage',
          setup: 'Students examine three sample pots—waterlogged clay, shaded peat, and gritty sunlit loam—diagnosing which supports Dittany and fixing the troubled pots.',
          steps: [
            'Test the three soil samples gently by touch and sight, identifying which pot threatens rapid root rot and which lacks sun.',
            'Layer gravel in the base of a clean terracotta pot, blend two parts loam with one part coarse sand, and transplant the struggling sprout carefully.',
            'Place the finished pot in the brightest south-facing spot on the bench and note two days’ spacing before its next light watering.',
          ],
          stretchChallenge: 'Explain how you would improvise emergency care for a minor greenhouse thorn scratch using only the leaves from a healthy mature Dittany pot.',
        },
        closing: {
          meCommands: [
            {
              label: 'Check South Panes',
              command: '/me sets the freshly potted Dittany tray along the sunny sill and brushes stray grit neatly into the loam bin.',
            },
          ],
          reviewQA: [
            {
              question: 'What two growing conditions do Dittany seedlings need above all else?',
              answer: 'Bright sunlight and loose, well-drained sandy soil that never traps standing water.',
            },
            {
              question: 'What famous emergency potion is distilled from mature Dittany?',
              answer: 'Essence of Dittany, which knits torn flesh rapidly and treats severe bleeding and Splinching.',
            },
          ],
          homework: 'Write a pocket seedling care card for Dittany detailing soil ratio, watering frequency, sunlight placement, and first-aid leaf use.',
          takeaway: 'Keep Dittany bright, sandy, and sparingly watered, and this modest sprout grows into magic’s finest wound-healer.',
        },
      },
    ],
    y34: [
      {
        id: 'he-34-1',
        title: 'Bubotuber Pus & Acne Cure Refinement',
        canon: 'Herbology Grade 4 · Dragon-Hide Glove Protocol',
        opening: {
          meCommands: [
            {
              label: 'Present Bubotuber Tray',
              command: '/me pulls heavy scarred dragon-hide gloves tight and sets a stoppered glass phial beside a thick, slug-like black stem.',
            },
            {
              label: 'Check Swelling Sheen',
              command: '/me tilts a brass lamp gently toward the shiny yellow-green swellings rippling along the upright Bubotuber.',
            },
          ],
          hook: 'It squirms like a giant black slug and reeks unmistakably of petrol—yet this thoroughly repulsive plant holds the finest acne remedy known to wizardkind. Before you recoil, remember that one careful squeeze makes the difference between clear skin and blistering boils.',
          context: 'As third- and fourth-years enter O.W.L.-track Greenhouse Two work, Bubotubers test sterile bottling discipline and strict protective-gear habits.',
          warmupPrompt: {
            question: 'What distinctive odor immediately gives away fresh Bubotuber pus in a potion lab or parcel?',
            answer: 'A sharp, unmistakable smell of petrol rising from the thick yellow-green liquid.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Squeeze Swelling Downward',
              command: '/me grips a glistening swelling low with gloved fingers and squeezes smoothly downward into a wide-necked glass bottle.',
            },
          ],
          points: [
            {
              heading: 'Anatomy of Bubotuber Swellings',
              detail: 'Bubotubers rise straight out of rich manure compost like stout, dark, slug-like trunks covered in shiny blisters. As each swelling ripens, it fills with thick, viscous yellow-green pus rich in skin-clearing oils.',
            },
            {
              heading: 'Caustic Undiluted Hazard',
              detail: 'Raw Bubotuber pus acts like fiery venom on bare skin, raising painful, weeping yellow boils within minutes—even through thin parchment envelopes if tampered with. Reinforced dragon-hide gloves and protective aprons are non-negotiable whenever swellings are tapped.',
            },
            {
              heading: 'Downward Bottling Technique',
              detail: 'Popping a blister upward or pinching unevenly sprays stinging droplets across faces and benches. Angle the wide-necked bottle lip snugly beneath the swelling and apply firm, steady downward pressure so the pus flows cleanly down the glass.',
            },
            {
              heading: 'Refinement into Acne Remedy',
              detail: 'Once collected safely, apothecaries dilute and strain the raw pus with soothing botanical waters and cooling bases. Properly refined, it clears even stubborn teenage acne cleanly without leaving a single scar.',
            },
          ],
          pitfall: {
            mistake: 'Squeezing a ripe swelling straight toward your chest or wiping a gloved wrist across your face.',
            correction: 'Hold the wide bottle neck flush under the swelling, squeeze downward away from your eyes, and wash gloves before unbuckling.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Set Bottling Stations',
              command: '/me arranges wide-necked glass bottles and gelatin-filled practice tubes along the slate bench for each pair.',
            },
            {
              label: 'Inspect Glove Discipline',
              command: '/me circles the workbench, reminding students to keep hands well below chin level while squeezing.',
            },
          ],
          activityTitle: 'Clean-Bottle Bubotuber Harvest',
          setup: 'Using gelatin-filled mock swellings dyed yellow-green, pairs practice the exact O.W.L. extraction stance so zero droplets escape outside the bottle rim.',
          steps: [
            'Fasten dragon-hide gloves securely over robe cuffs and hold the wide-necked bottle braced steady against the bench edge—never floating in midair.',
            'Grasp the base of the mock swelling firmly with thumb and forefinger, directing the tip downward inside the glass lip before squeezing steadily.',
            'Stopper the bottle cleanly with your clean off-hand, rinse gloves in the neutralizing trough, and inspect the rim for stray smears.',
          ],
          stretchChallenge: 'Extract three swellings cleanly in succession without leaving a single visible streak on the outer rim of the glass bottle.',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal Sample Rack',
              command: '/me locks the stoppered glass phials into a padded wooden rack and wipes the slate bench spotless with damp cloth.',
            },
          ],
          reviewQA: [
            {
              question: 'What happens if an unwary witch opens a letter soaked in undiluted Bubotuber pus?',
              answer: 'Painful, stinging boils erupt immediately across her bare hands and fingers.',
            },
            {
              question: 'Why must Bubotuber pus be diluted before use as an acne cure?',
              answer: 'In raw form it blisters skin violently; careful dilution turns its strong cleansing oils into a safe, scar-free treatment.',
            },
          ],
          homework: 'Write a four-step refinement protocol explaining how raw Bubotuber pus moves from harvest bottle to finished apothecary acne balm.',
          takeaway: 'Dragon-hide protection and downward bottling turn a caustic greenhouse blister into wizardkind’s finest skin cure.',
        },
      },
      {
        id: 'he-34-2',
        title: 'Gillyweed: Discovery & Salinity Duration',
        canon: 'Elladora Ketteridge & Beaumont Marjoribanks · Aquatic Flora',
        opening: {
          meCommands: [
            {
              label: 'Lift Slimy Strands',
              command: '/me lifts a tangle of grey-green, rat-tail strands with silver tongs from a glass jar of cool Black Lake water.',
            },
            {
              label: 'Display Botanical Chart',
              command: '/me unrolls an ink-stained aquatic chart comparing freshwater lakes against coastal salt tides.',
            },
          ],
          hook: 'It looks like a handful of soggy grey rat tails dragged out of a stagnant ditch—yet swallowing a clump turns a land-bound wizard into a swimmer with gills and webbed toes. Just ask Elladora Ketteridge, who nearly suffocated in her own garden before discovering its secret.',
          context: 'Third- and fourth-years study Gillyweed for O.W.L. aquatic botany, connecting famous magical discoveries with precise physiological timing.',
          warmupPrompt: {
            question: 'What physical changes occur moments after a witch or wizard swallows fresh Gillyweed?',
            answer: 'Gills open behind the ears while fingers and toes lengthen into sleek webbed flippers suited for swimming.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Set Brine Jar',
              command: '/me places a clear jar of Atlantic saltwater beside the Black Lake jar so students can compare floating fronds.',
            },
          ],
          points: [
            {
              heading: 'Ketteridge’s Desperate Discovery',
              detail: 'Herbologist Elladora Ketteridge first ate Gillyweed out of curiosity and immediately lost the ability to breathe air, gasping helplessly on dry ground. She survived only by plunging her head into a garden water bucket, accidentally revealing its amphibious magic.',
            },
            {
              heading: 'Marjoribanks’s Formal Catalog',
              detail: 'Though Ketteridge stumbled upon its effect first, famed aquatic Herbologist Beaumont Marjoribanks later documented Gillyweed systematically across wizarding texts. Credit disputes between both lineages still surface in O.W.L. history questions.',
            },
            {
              heading: 'Freshwater vs. Saltwater Duration',
              detail: 'In freshwater such as the Black Lake, a standard mouthful grants roughly one full hour of underwater breathing before the gills begin to close. In coastal saltwater, however, salinity extends that transfiguration significantly longer—often several hours.',
            },
            {
              heading: 'Water-Entry Timing Rule',
              detail: 'Because Gillyweed replaces lung function within seconds of swallowing, chewing it halfway down a stone path risks painful suffocation before you reach the shore. Always swallow Gillyweed standing knee-deep at the water’s edge.',
            },
          ],
          pitfall: {
            mistake: 'Chewing Gillyweed in a dry boat or counting on a full hour in freshwater without a timing backup.',
            correction: 'Wait until you are standing right at the shoreline, monitor the clock carefully, and return to shallow water well before sixty minutes expire.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Run Shore Scenario',
              command: '/me marks a chalk shoreline across the greenhouse floor and hands out two aquatic mission slips to each group.',
            },
            {
              label: 'Check Time Estimates',
              command: '/me moves between teams, questioning how each pair adjusts their return margin for lake depth and chill.',
            },
          ],
          activityTitle: 'Black Lake Dive Timing Audit',
          setup: 'Teams receive two aquatic dive scenarios—one in the freshwater Black Lake, one in a salty Scottish sea loch—and plan safe ingestion and surfacing margins.',
          steps: [
            'Determine the exact physical spot where the diver should swallow the Gillyweed, explaining why ten paces inland is already too far.',
            'Calculate a safe turnaround time for the freshwater Black Lake dive, leaving at least ten minutes of safety buffer before the one-hour limit.',
            'Adjust your plan for the saltwater loch scenario and explain both Ketteridge’s and Marjoribanks’s roles in the plant’s documented history.',
          ],
          stretchChallenge: 'Plan an emergency rescue cue for a diver who misjudged freshwater duration and began losing gill function fifty yards from shore.',
        },
        closing: {
          meCommands: [
            {
              label: 'Return Strands to Jar',
              command: '/me lowers the grey-green Gillyweed gently back into its cool lakewater jar and secures the pewter lid.',
            },
          ],
          reviewQA: [
            {
              question: 'Why must you enter the water immediately after swallowing Gillyweed?',
              answer: 'Gills replace normal air-breathing within seconds, leaving you gasping helplessly if stranded on dry land.',
            },
            {
              question: 'How does saltwater change Gillyweed’s working duration compared to freshwater?',
              answer: 'Freshwater grants about one hour of gills and webbed limbs, whereas saltwater extends the duration significantly longer.',
            },
          ],
          homework: 'Write four inches comparing Elladora Ketteridge’s accidental discovery with Beaumont Marjoribanks’s later botanical cataloging.',
          takeaway: 'Swallow only at the water’s edge, watch the freshwater hour closely, and respect the plant that turns lungs into gills.',
        },
      },
      {
        id: 'he-34-3',
        title: 'Mimbulus Mimbletonia & Assyrian Stinksap',
        canon: 'Rare Flora · Native to Assyria',
        opening: {
          meCommands: [
            {
              label: 'Unveil Shielded Cactus',
              command: '/me lifts a velvet dust cover from a clear glass shield, revealing a grey, boil-covered cactus pulsing softly like an organ.',
            },
            {
              label: 'Warn Fingers Clear',
              command: '/me holds a brass pointer two inches from the glass shield, pointing out the rhythmic rise and fall of the pale grey skin.',
            },
          ],
          hook: 'Look closely at this pulsating grey stump—it breathes almost like a living heart, and it is rare enough that most British Herbologists go their entire careers without seeing one alive. Just do not let curiosity tempt your finger anywhere near those boils, unless you want to smell like a manure heap.',
          context: 'Third- and fourth-years examine rare exotic species here, learning how non-lethal defensive mechanisms work without panic.',
          warmupPrompt: {
            question: 'Where in the world does Mimbulus Mimbletonia grow naturally, making British specimens so prized?',
            answer: 'It is native to Assyria and extraordinarily difficult to propagate outside arid eastern regions.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trigger Tiny Spray',
              command: '/me taps one boil softly with a long glass rod behind the shield, sending a thick jet of dark-green Stinksap splattering inside.',
            },
          ],
          points: [
            {
              heading: 'Pulsating Assyrian Rarity',
              detail: 'Mimbulus Mimbletonia resembles a small, grey-skinned cactus studded with fleshy boils instead of spines, and gently swells and contracts like a breathing organ. Native to Assyria, even a healthy potted cutting draws awe from seasoned collectors.',
            },
            {
              heading: 'Pressure-Triggered Stinksap',
              detail: 'When prodded, dropped, or startled by rough handling, every boil fires thick jets of dark-green Stinksap across several feet. The odor hits immediately—an overwhelming mix of rancid manure and rotten cabbage.',
            },
            {
              heading: 'Repulsive Yet Non-Poisonous',
              detail: 'Despite looking and smelling like a lethal swamp toxin, Stinksap is completely harmless to skin, eyes, and lungs. Its power lies purely in shock and disgust, driving predators—or nosy compartment-mates—fleeing for fresh air.',
            },
            {
              heading: 'Clean-Up with Scourgify',
              detail: 'Never panic or rush for hospital potions after a Stinksap drenching. A calm, crisp cast of Scourgify clears the green slime and every trace of odor from robes, trunks, and parchment within seconds.',
            },
          ],
          pitfall: {
            mistake: 'Poking the pulsating boils out of curiosity or panicking that Stinksap is caustic poison.',
            correction: 'Keep clear glass shields raised during inspection, handle the pot strictly by its clay rim, and keep Scourgify ready.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Stage Gentle Repotting',
              command: '/me sets an unshielded clay practice pot wrapped in soft felt beside two wide-eyed pairs at the stone bench.',
            },
            {
              label: 'Coach Calm Wandwork',
              command: '/me taps the glass shield lightly while circling students, reminding them to grip the clay pot rim rather than the stem.',
            },
          ],
          activityTitle: 'Hands-Off Transport & Scourgify Drill',
          setup: 'Students practice lifting, examining, and moving a delicate Mimbulus Mimbletonia prop safely without jarring its boils, followed by a fast cleanup response.',
          steps: [
            'Inspect the pulsing specimen strictly from behind the shield first, noting soil dryness without touching the grey skin.',
            'Lift the pot exclusively by its broad terracotta lip with smooth, steady forearms so no sudden jolt triggers the boils.',
            'When the professor announces an accidental splash, keep calm, reassure onlookers that Stinksap is non-toxic, and perform a clean Scourgify sweep.',
          ],
          stretchChallenge: 'Explain gently to a startled fellow student why a specimen that smells atrocious can still be treasured as an heirloom rarity.',
        },
        closing: {
          meCommands: [
            {
              label: 'Vanish Test Slime',
              command: '/me flicks a wand cleanly inside the glass shield with a brisk Scourgify, leaving the glass sparkling and odorless.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is Stinksap such an effective defense even though it is not venomous?',
              answer: 'Its sudden jet and overpowering smell of rancid manure drive predators and startled handlers away immediately.',
            },
            {
              question: 'What simple charm removes Stinksap stains and odor without harming robes or parchment?',
              answer: 'Scourgify wipes away the dark-green slime and smell cleanly in seconds.',
            },
          ],
          homework: 'Write a short care guide for a rare Mimbulus Mimbletonia covering Assyrian climate warmth, rim-only handling, and Scourgify cleanup.',
          takeaway: 'Treat rare Assyrian flora with steady hands, and keep Scourgify handy in case its harmless defense surprises you.',
        },
      },
      {
        id: 'he-34-4',
        title: 'Moly & Anti-Enchantment Flora',
        canon: 'Classical Herbology · Black Root, White Blossom',
        opening: {
          meCommands: [
            {
              label: 'Hold Black-Rooted Bloom',
              command: '/me lifts a crisp white flower from damp sand, revealing a stubby, pitch-black root coiled tightly beneath the pale stem.',
            },
            {
              label: 'Open Classical Folio',
              command: '/me turns the heavy pages of an ancient Mediterranean herbal to a faded woodcut of black-rooted Moly.',
            },
          ],
          hook: 'Above the soil, it looks simple enough to pass unnoticed in a rocky meadow—just a bright white petal crown on a slender stem. Pull back the earth, however, and that pitch-black root reveals one of the oldest enchantment-breaking herbs in wizardkind’s history.',
          context: 'Third- and fourth-years connect classical magical history with field botany, preparing for O.W.L. identification of wild counter-curse herbs.',
          warmupPrompt: {
            question: 'What dramatic color contrast makes genuine Moly unmistakable once uprooted?',
            answer: 'Snow-white blossoms crowning a stubborn, jet-black root.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Loosen Rocky Grit',
              command: '/me probes around a potted black root with a narrow wooden dibber, easing pebbles free before lifting the stem.',
            },
          ],
          points: [
            {
              heading: 'Ancient Counter-Enchantment Lore',
              detail: 'Classical magical texts describe Moly as the herb that shielded ancient travelers from powerful transfigurations and mind-clouding charms. Modern wizards still chew tiny dried slices or wear pressed stems when entering heavily warded ruins.',
            },
            {
              heading: 'Distinctive Black-and-White Signature',
              detail: 'Moly’s snow-white flowers mirror ordinary meadow garlic or star-of-Bethlehem from above, fooling careless gatherers. Only lifting the surrounding earth reveals the unmistakable ink-black tuberous root where its counter-magic concentrates.',
            },
            {
              heading: 'Stubborn Root Extraction',
              detail: 'Moly anchors itself deep in stony, chalky soil, resisting hasty pulls with surprising tensile strength. Yanking straight up snaps the delicate white flower stem cleanly off the root, ruining the specimen for whole-plant drying.',
            },
            {
              heading: 'Reinforcing Counter-Curse Draughts',
              detail: 'Once dried slowly on shaded cedar racks, Moly reinforces Wiggenweld Potion and specialized counter-enchantment brews. Its steady anti-bewitchment properties stabilize volatile healing bases without overpowering delicate ingredients.',
            },
          ],
          pitfall: {
            mistake: 'Picking ordinary white meadow blossoms without checking the root, or yanking Moly straight up out of rocky dirt.',
            correction: 'Always trench gently around the stem with a dibber to verify the pitch-black root before lifting intact.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Bury Three Samples',
              command: '/me places three white-flowered pots on the slate table—two ordinary meadow lookalikes and one true Moly—under gravel.',
            },
            {
              label: 'Check Extraction Patience',
              command: '/me watches pairs probe carefully around the stems with wooden dibbers, pausing anyone who tugs before loosening the pebbles.',
            },
          ],
          activityTitle: 'Wild Moly Verification & Intact Lift',
          setup: 'Pairs inspect three gravelly pots bearing nearly identical white blossoms, diagnosing which holds genuine Moly without snapping its fragile stem.',
          steps: [
            'Clear gravel gently from the crown of each flower with a narrow wooden dibber rather than pulling on the petals.',
            'Identify which pot contains the true pitch-black root while ruling out the pale-rooted meadow lookalikes cleanly.',
            'Loosen the stones underneath the true Moly root slowly until the entire plant slides out intact—blossom, stem, and black root together.',
          ],
          stretchChallenge: 'Describe how you would dry and pack your harvested Moly stem for an expedition into a darkly enchanted ruin.',
        },
        closing: {
          meCommands: [
            {
              label: 'Press Sample Stem',
              command: '/me lays the intact black-rooted Moly gently onto a linen drying rack and closes the heavy classical folio.',
            },
          ],
          reviewQA: [
            {
              question: 'What two visual traits together identify genuine Moly?',
              answer: 'A delicate white blossom above the soil paired with a stubborn, pitch-black root beneath.',
            },
            {
              question: 'Why must you loosen stony soil around Moly instead of tugging its stem?',
              answer: 'Its black roots cling tightly to rocks, so yanking snaps the delicate stem and ruins the whole-plant cure.',
            },
          ],
          homework: 'Write five inches on Moly’s role in ancient Greek magical lore and how potioneers still refine its dried root today.',
          takeaway: 'Patience with the dibber preserves the black root that has broken dark enchantments for millennia.',
        },
      },
      {
        id: 'he-34-5',
        title: 'Flutterby Bushes & Scent Pruning',
        canon: 'Herbology Grade 3 · Quivering Foliage',
        opening: {
          meCommands: [
            {
              label: 'Part Quivering Leaves',
              command: '/me gestures toward a constantly trembling bush whose soft silver-green leaves shift in a nonexistent breeze.',
            },
            {
              label: 'Hold Silver Shears',
              command: '/me wipes a pair of slim silver pruning shears with oilcloth until the blades catch the greenhouse light.',
            },
          ],
          hook: 'Step closer to that quivering bush, and tell me what you smell—fresh parchment, pine needles, roasted chestnuts, or seaside rain? Every student catches a different fragrance because a Flutterby Bush adapts its scent once a century to draw admirers near.',
          context: 'Third- and fourth-years learn delicate pruning discipline with Flutterby Bushes, protecting living scent glands while gathering blossoms for calming brews.',
          warmupPrompt: {
            question: 'How often does a Flutterby Bush naturally alter its alluring fragrance?',
            answer: 'Once every hundred years, shifting its aromatic oils to match what attracts passersby most.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Snip Dead Outer Twig',
              command: '/me clips a single dry, brownish twig near the outer canopy with clean silver shears, leaving the quivering inner shoots untouched.',
            },
          ],
          points: [
            {
              heading: 'Century-Shifting Aroma',
              detail: 'Flutterby Bushes tremble rhythmically from root to tip as if humming with quiet magic, releasing a custom-seeming fragrance tailored to whoever stands downwind. Botanists record that the plant’s dominant aromatic profile turns over once every century.',
            },
            {
              heading: 'Fragile Inner Scent Glands',
              detail: 'The microscopic glands producing that alluring perfume cluster along fresh green inner shoots and swollen flower buds. Hacking deep into live green wood shocks the plant and leaves its blossoms nearly scentless for years.',
            },
            {
              heading: 'Clean Silver Shears Only',
              detail: 'Iron or rusted steel blades leave metallic residue on cut stems that sours delicate blossom oils. Always sterilize slim silver shears with oilcloth and snip exclusively dead, brittle outer twigs at a clean forty-five-degree angle.',
            },
            {
              heading: 'Aromatic Potions Value',
              detail: 'Shed petals and carefully harvested outer blossoms steep smoothly into calming draughts, sleep balms, and greenhouse scent infusions. Even a single sprig tucked into a greenhouse corridor lowers tension among jumpy neighboring flora.',
            },
          ],
          pitfall: {
            mistake: 'Hacking back vibrant green inner branches with dull iron clippers to "shape" the bush.',
            correction: 'Use polished silver shears strictly on dry, dead outer twigs and leave healthy quivering wood untouched.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Spot Dry Twigs',
              command: '/me points out three brittle brown outer twigs tucked among the trembling green branches of the display bush.',
            },
            {
              label: 'Check Shear Angle',
              command: '/me leans beside each student as they practice lining up silver shears cleanly along a marked dead branch.',
            },
          ],
          activityTitle: 'Precision Scent-Gland Pruning',
          setup: 'Students step near the Flutterby Bush in turns, describe the scent their character notices first, and identify which outer twigs are safe to trim.',
          steps: [
            'Take one calm breath near the quivering leaves and note the personal scent your character perceives before lifting any tool.',
            'Part the foliage gently with gloved fingertips to locate brittle, dull-brown dead twigs without bruising vibrant green scent buds.',
            'Position clean silver shears at a crisp diagonal angle and make one neat trim on a dead twig, placing the clipping into a cloth pouch.',
          ],
          stretchChallenge: 'Explain to a classmate why an overly tidy, boxy hedge trim would destroy five seasons of calming-draught blossom harvests.',
        },
        closing: {
          meCommands: [
            {
              label: 'Sheathe Silver Shears',
              command: '/me wipes the silver blades clean with oilcloth, slides them into leather sheaths, and steps back from the trembling leaves.',
            },
          ],
          reviewQA: [
            {
              question: 'How often does a Flutterby Bush naturally change its scent?',
              answer: 'Once a century, adapting its alluring aroma over long botanical cycles.',
            },
            {
              question: 'Which parts of a Flutterby Bush may be trimmed safely, and with what tool?',
              answer: 'Only dead outer twigs should be clipped, using clean silver shears so healthy scent glands remain unshocked.',
            },
          ],
          homework: 'Draw a pruning diagram of a Flutterby Bush marking the outer dead-twig trim zone and the protected inner scent-gland core.',
          takeaway: 'Sharp silver blades and restraint on dead wood keep the Flutterby Bush humming and fragrant for a century.',
        },
      },
      {
        id: 'he-34-6',
        title: 'Fanged Geraniums & Fang-Trimming',
        canon: 'O.W.L. Herbology · Greenhouse Three',
        opening: {
          meCommands: [
            {
              label: 'Grip Rear Blossom Stem',
              command: '/me holds a bright scarlet geranium steadily from behind its green calyx while tiny white fangs snap hungrily at empty air.',
            },
            {
              label: 'Present Leather Gauntlets',
              command: '/me sets thick reinforced dragon-hide gauntlets beside a small brass bowl lined with cotton.',
            },
          ],
          hook: 'Put this cheerful red pot on a sunny kitchen sill and any Muggle neighbor would envy your green thumb—right up until they lean in to sniff the petals! Fanged Geraniums rank among O.W.L. examiners’ favorite practical traps because one careless reach across the front leaves a bloody reminder.',
          context: 'Third- and fourth-years practice rear-approach trimming in Greenhouse Three, building exact habits tested during O.W.L. Herbology practicals.',
          warmupPrompt: {
            question: 'Where on a Fanged Geranium do its sharp white teeth conceal themselves at rest?',
            answer: 'Tucked inside the bright red petal rings, invisible until something warm moves across the blossom’s face.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate Blind-Spot Hold',
              command: '/me slides two gloved fingers smoothly up the back of the flower’s neck, steadying the head while the fangs snap forward.',
            },
          ],
          points: [
            {
              heading: 'Window-Box Disguise',
              detail: 'At rest, a Fanged Geranium mimics an ordinary crimson window-box bloom with rounded leaves and bright petals. The instant fingers, sleeves, or hovering insects cross the front face, the petals hinge open to reveal rows of needle-sharp white fangs.',
            },
            {
              heading: 'Culinary and Potion Value',
              detail: 'Trimmed geranium fangs are neither wasted nor discarded; wizarding cooks simmer them into punchy sauces while potioneers grind them into energizing draughts. Cleanly clipped fangs keep their potency without tearing the flower’s crown.',
            },
            {
              heading: 'The Rear-Calyx Approach',
              detail: 'Never reach across the open petals toward the stem. Always bring your reinforced dragon-hide hand up behind the green calyx—the plant’s blind spot—and pinch the neck steady before bringing small clippers to the outer tips.',
            },
            {
              heading: 'Why O.W.L. Examiners Love Them',
              detail: 'Practical examiners routinely slip a Fanged Geranium among harmless houseplants to see who checks behind the petals first. Candidates who rush straight for the leaves lose marks—and frequently bandages—within three seconds.',
            },
          ],
          pitfall: {
            mistake: 'Reaching across the front of the red petals to snip dead leaves or pinch off faded blooms.',
            correction: 'Circle behind the stem, brace the green calyx in a thick dragon-hide grip, and trim strictly from the rear angle.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Stage Rear-Approach Pots',
              command: '/me places hinged scarlet practice blooms facing students along the slate bench so every pair must work around the front.',
            },
            {
              label: 'Test Blind-Spot Grips',
              command: '/me walks behind the bench, gently snapping the practice petals whenever a student’s sleeve drifts into the front arc.',
            },
          ],
          activityTitle: 'O.W.L. Practical Fang-Trimming Drill',
          setup: 'Students approach a row of hinged scarlet geranium props wearing dragon-hide gloves, locking the rear calyx cleanly before executing a safe trim.',
          steps: [
            'Check the rear angle of the stem first, keeping your forearm and cloak sleeves completely clear of the front petal arc.',
            'Slide your off-hand smoothly up the back of the stem to brace the green calyx firmly so the blossom cannot whip sideways.',
            'Bring small shears cleanly from behind to trim two mock outer fang tips into the brass bowl, then release backward cleanly.',
          ],
          stretchChallenge: 'Narrate your exact safety inspection steps aloud as if explaining them calmly to a watching Ministry O.W.L. examiner.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cover Fang Bowl',
              command: '/me snaps a wire mesh lid over the scarlet pots and taps the small brass fang bowl neatly shut.',
            },
          ],
          reviewQA: [
            {
              question: 'Why are Fanged Geraniums a favorite trick on O.W.L. Herbology practical exams?',
              answer: 'They resemble harmless houseplants until you reach carelessly across the petals, exposing anyone who skips safe rear-approach habits.',
            },
            {
              question: 'What are harvested Fanged Geranium fangs used for outside the greenhouse?',
              answer: 'They are prized in specialty potions and bold wizarding sauces.',
            },
          ],
          homework: 'Write a short safety checklist detailing glove thickness, sleeve clearance, and rear-calyx grip for trimming Fanged Geraniums.',
          takeaway: 'Approach from behind the calyx in dragon-hide gloves, and the geranium’s snap stays harmlessly ahead of your fingers.',
        },
      },
      {
        id: 'he-34-7',
        title: 'Gurdyroot & Pungent Protective Infusions',
        canon: 'Rural Apothecary Folklore · Gulping Plimpy Repellent',
        opening: {
          meCommands: [
            {
              label: 'Hold Pungent Green Bulb',
              command: '/me hoists a gnarled green bulb resembling an overgrown spring onion, letting its sharp, earthy odor drift across the front row.',
            },
            {
              label: 'Pour Steaming Infusion',
              command: '/me decants a pale, murky green tea from a pewter kettle into a chipped teacup that smells unmistakably of boiled onions.',
            },
          ],
          hook: 'One whiff tells you why polite travelers along Devon marshlanes brace themselves before accepting Gurdyroot tea. Yet behind rural apothecary legends about Gulping Plimpies sits a genuine botanical puzzle: why does Gurdyroot drive away stubborn aquatic pests so effectively?',
          context: 'Third- and fourth-years learn to separate genuine botanical chemistry from folk tradition without mocking regional magical knowledge.',
          warmupPrompt: {
            question: 'What everyday kitchen vegetable does a raw Gurdyroot bulb resemble most closely?',
            answer: 'A swollen, gnarled green spring onion with thick fibrous roots.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Slice Bulb Layer',
              command: '/me halves a spare Gurdyroot bulb with a brass knife, pointing out glistening pale rings beaded with pungent yellow sap.',
            },
          ],
          points: [
            {
              heading: 'Onion-Like Structure and Taste',
              detail: 'Gurdyroot grows easily in damp English riverbanks, forming layered green bulbs with stiff hollow shoots. When steeped in boiling water, it produces a murky, notoriously vile-tasting infusion capable of clearing an entire room of polite company.',
            },
            {
              heading: 'Bog-Country Family Folklore',
              detail: 'Marshland families champion Gurdyroot in local almanacs and brew it for guests, insisting its pungent essence wards off Gulping Plimpies and dark spirits alike. Offering a warm mug of Gurdyroot infusion counts as earnest hospitality.',
            },
            {
              heading: 'Fact Behind the Folklore',
              detail: 'While Ministry magizoologists contend that Gulping Plimpies are harmless—or debate their danger altogether—botanical assays prove Gurdyroot packs potent sulfurous oils. Those natural volatiles genuinely repel biting greenhouse midges, bog gnats, and root aphids.',
            },
            {
              heading: 'Respectful Field Investigation',
              detail: 'Good Herbologists never dismiss rural lore simply because an explanation sounds eccentric. Testing folk remedies in the greenhouse often uncovers real pest-control or medicinal uses beneath colorful storytelling.',
            },
          ],
          pitfall: {
            mistake: 'Drinking strong Gurdyroot infusion on an empty stomach or scoffing at folklore before testing the plant’s actual oils.',
            correction: 'Test pungent botanicals analytically for pest-repellent potency first—and sip unfamiliar bog-country tea sparingly if offered.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass Sealed Sample Jar',
              command: '/me unscrews a cloth-covered specimen jar briefly beside each bench so pairs can examine the pungent oil rings safely.',
            },
            {
              label: 'Moderate Folklore Debate',
              command: '/me leans against the potting lectern, inviting pairs to weigh folk claims against real greenhouse pest trials.',
            },
          ],
          activityTitle: 'Folklore vs. Botany Case Discussion',
          setup: 'Pairs examine a sample Gurdyroot slice and weigh two real questions: observable pest-deterrent efficacy versus polite wizarding hospitality in rural parlors.',
          steps: [
            'Inspect the cut bulb layers and list two observable physical traits (sharp sulfurous oil, tough outer skin) that explain why insects avoid it.',
            'Discuss in character how you would politely handle being handed a steaming mug of Gurdyroot tea during a visit to Ottery St Catchpole.',
            'Draft one respectful experiment to test whether crushed Gurdyroot borders keep aphids off neighboring Greenhouse Two seedlings.',
          ],
          stretchChallenge: 'Name one other folk herb from Muggle or wizarding tradition where colorful superstition turned out to mask real chemical protection.',
        },
        closing: {
          meCommands: [
            {
              label: 'Stopper Pewter Kettle',
              command: '/me seals the pewter kettle tight with a cork stopper so the pungent tea aroma stops lingering over the benches.',
            },
          ],
          reviewQA: [
            {
              question: 'What elusive aquatic creature does rural Gurdyroot folklore claim the infusion wards off?',
              answer: 'They insist it wards off Gulping Plimpies as well as evil household spirits.',
            },
            {
              question: 'What real, verified greenhouse benefit do Gurdyroot’s pungent oils provide?',
              answer: 'They act as an effective natural repellent against biting midges, gnats, and soft-bodied greenhouse pests.',
            },
          ],
          homework: 'Write a half-page comparison separating rural folklore about Gurdyroot from its verified pest-repellent properties.',
          takeaway: 'Even the foulest-smelling folk brew may hide practical greenhouse chemistry—just keep a peppermint ready afterward.',
        },
      },
      {
        id: 'he-34-8',
        title: 'Honking Daffodils & Greenhouse Acoustics',
        canon: 'Herbology Grade 3–4 · Greenhouse Three Specimens',
        opening: {
          meCommands: [
            {
              label: 'Brush Bright Daffodil',
              command: '/me brushes a yellow trumpet blossom lightly with a gloved finger, triggering a comical brass goose-honk across the glasshouse.',
            },
            {
              label: 'Wince with Chuckle',
              command: '/me chuckles warmly as three neighboring blooms join in with staggered horn-blasts before settling quiet again.',
            },
          ],
          hook: 'Every April, first-years sprint past Greenhouse Two convinced a flock of angry geese has broken through the roof—until they spot the Herbology Master grinning beside a bed of bright yellow daffodils. Harmless and cheerful as they are, one misplaced pot can set off acoustic chaos next to jumpy neighbors.',
          context: 'Third- and fourth-years learn greenhouse spatial planning here, understanding how benign noisy flora interact with sensitive or aggressive beds.',
          warmupPrompt: {
            question: 'What simple motion causes a Honking Daffodil to let out its loud brass blast?',
            answer: 'Brushing against its petals, splashing water onto the trumpet, or shaking its pot.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Map Doorway Border',
              command: '/me unrolls a chalked Greenhouse Two floorplan on the workbench showing doorway borders separated from quiet beds.',
            },
          ],
          points: [
            {
              heading: 'Harmless Cheerful Favorites',
              detail: 'Honking Daffodils look almost identical to cheerful spring garden daffodils, apart from slightly thicker, bell-shaped trumpets. They possess zero venom, thorns, or biting magic and remain longtime favorites of Hogwarts greenhouse masters.',
            },
            {
              heading: 'Acoustic Chain Reactions',
              detail: 'A single brushed stem lets out a resonant goose-honk loud enough to rattle neighboring pots. Planted in clusters, one stray gust or clumsy elbow sets off an echoing chorus that lasts half a minute.',
            },
            {
              heading: 'Natural Intruder Alarms',
              detail: 'Because they announce footsteps loudly without injuring anyone, experienced Herbologists plant Honking Daffodils along outer greenhouse doorways and garden gates. No sneaking apprentice crosses the threshold unnoticed.',
            },
            {
              heading: 'Respecting Neighboring Beds',
              detail: 'Never place Honking Daffodils next to noise-sensitive Screechsnaps or aggressive plants triggered by sudden sound, such as Bouncing Bulbs. Good greenhouse layout pairs noisy alert flora strictly with hardy, placid ferns or doorway stones.',
            },
          ],
          pitfall: {
            mistake: 'Tucking Honking Daffodils onto a crowded shelf right beside Screechsnaps or sleeping Mandrakes.',
            correction: 'Station Honking Daffodils strictly along sunlit outer thresholds and buffer them with quiet, sturdy foliage.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Distribute Floorplan Slates',
              command: '/me hands each pair a slate floorplan of Greenhouse Two marked with doors, sunny panes, and five plant icons.',
            },
            {
              label: 'Test Layout Choices',
              command: '/me circulates past the slates, tapping a finger on any Honking Daffodil placed too close to sensitive neighbors.',
            },
          ],
          activityTitle: 'Greenhouse Acoustic Zoning Plan',
          setup: 'Pairs rearrange five potted species on a Greenhouse Two floorplan—Honking Daffodils, Screechsnaps, Bouncing Bulbs, Dittany, and Flitterbloom—to prevent chain-reaction chaos.',
          steps: [
            'Place the Honking Daffodils first where their doorway-alarm honk helps rather than disrupts, noting prevailing drafts.',
            'Locate the Screechsnaps and Bouncing Bulbs as far from the doorway honkers as the slate allows, buffered by quiet Dittany and Flitterbloom.',
            'Share one clever, harmless Hogwarts corridor or staircase spot where a pot of Honking Daffodils would create the funniest non-violent prank.',
          ],
          stretchChallenge: 'Design a winter greenhouse barrier—such as thick moss curtains or stone planters—that muffles daffodil honks inside a smaller glasshouse.',
        },
        closing: {
          meCommands: [
            {
              label: 'Slide Pot to Threshold',
              command: '/me carries the yellow daffodil pot carefully by its base to the greenhouse doorway, where it stays politely quiet.',
            },
          ],
          reviewQA: [
            {
              question: 'Why shouldn’t you plant Honking Daffodils directly beside Screechsnaps?',
              answer: 'Sudden loud honks terrify Screechsnaps into nonstop shrieking, ruining both beds’ calm.',
            },
            {
              question: 'What practical security purpose can Honking Daffodils serve in a wizarding greenhouse or garden?',
              answer: 'Planted near doorways, they act as cheerful, non-violent intruder alarms whenever someone brushes past.',
            },
          ],
          homework: 'Sketch a labeled Greenhouse Two layout showing safe acoustic spacing between Honking Daffodils, Screechsnaps, and Bouncing Bulbs.',
          takeaway: 'A harmless plant still demands thoughtful placement—keep the honkers at the gate and the jumpers out of earshot.',
        },
      },
      {
        id: 'he-34-9',
        title: 'Sopophorous Beans & Pod Harvesting',
        canon: 'Botanical Prep · Draught of Living Death Source',
        opening: {
          meCommands: [
            {
              label: 'Uncover Shaded Tray',
              command: '/me lifts a dark cloth from a cool moss tray, displaying silver-green pods packed with shriveled grey beans.',
            },
            {
              label: 'Show Silver Blade',
              command: '/me lays a flat silver knife beside a padded velvet dish, pointing cleanly to the delicate seam along each pod.',
            },
          ],
          hook: 'Inside these modest silver-green pods sit shriveled grey beans powerful enough to drop an elephant into dreamless sleep—the beating heart of the Draught of Living Death. Yet one heavy thumb during harvest cracks the skin, leaks its juice onto your moss, and wastes weeks of cool-house tending.',
          context: 'Third- and fourth-years bridge Herbology and advanced Potions here, preserving delicate sap before beans ever reach a dungeon workbench.',
          warmupPrompt: {
            question: 'What color and texture tell you a Sopophorous bean is properly ripe inside its pod?',
            answer: 'A shriveled, dull silver-grey skin filled tightly with pale, potent sleeping sap.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Snip Pod on Moss',
              command: '/me clips a cool silver pod cleanly by its woody stem, letting it settle intact onto damp green sphagnum moss.',
            },
          ],
          points: [
            {
              heading: 'Cool Shaded Cultivation',
              detail: 'Unlike Dittany or Abyssinian figs, Sopophorous plants wither under harsh midday glasshouse sun. They flourish in cool, dappled corners watered with misted rainwater until plump silver-green pods hang heavily from pale stems.',
            },
            {
              heading: 'Zero-Bruise Pod Clipping',
              detail: 'Each shriveled bean is little more than a thin skin holding concentrated sedative juice. Pinching the pod wall while cutting splits the fragile beans inside, bleeding precious liquid into the glove leather before bottling.',
            },
            {
              heading: 'Cool Shade Storage Rule',
              detail: 'Exposing freshly harvested pods to bright afternoon heat dries the sap into sticky, useless gum within hours. Always transfer cut pods onto cool, damp moss inside lidded shaded trays.',
            },
            {
              heading: 'Bridge to the Potions Dungeon',
              detail: 'Remind yourself now for upper-year Potions: never slice a Sopophorous bean with a blade edge! Crushing it cleanly beneath the flat side of a silver dagger releases every drop of sleeping juice right into the cauldron.',
            },
          ],
          pitfall: {
            mistake: 'Pinching pods tightly in your palm or leaving harvested trays sitting in warm greenhouse sunlight.',
            correction: 'Hold only the woody stem above the pod, snip cleanly onto damp moss, and store trays immediately under cool shade.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Arrange Velvet Trays',
              command: '/me sets moss-bedded trays and mock silver-pod clusters along the shaded north bench for careful harvesting.',
            },
            {
              label: 'Check Stem Grips',
              command: '/me pauses beside each student, watching fingers grip the thin woody stem rather than the swollen pod belly.',
            },
          ],
          activityTitle: 'Stem-Only Sopophorous Pod Harvest',
          setup: 'Students work along the shaded north bench harvesting three mock Sopophorous pods cleanly without bruising the soft grey props tucked inside.',
          steps: [
            'Check the bench shade cloth first, ensuring no direct sunbeam strikes your velvet-and-moss harvest tray.',
            'Grasp only the thin stem right above the pod, snip neatly with small shears, and lower the pod gently onto damp moss without squeezing.',
            'Crack one mock pod carefully along its natural seam into a padded dish and recall aloud the Potions rule: crush flat, never cut.',
          ],
          stretchChallenge: 'Explain how bruising a bean during Herbology harvest creates silent dosage errors later when a potioneer brews the Draught of Living Death.',
        },
        closing: {
          meCommands: [
            {
              label: 'Latch Shaded Box',
              command: '/me closes the dark wooden lid over the cool moss tray so the harvested Sopophorous pods stay fresh and potent.',
            },
          ],
          reviewQA: [
            {
              question: 'Why must you avoid squeezing or bruising a Sopophorous bean during harvest?',
              answer: 'Damaged skins leak out the potent sleeping juice before the bean ever reaches the Potions cauldron.',
            },
            {
              question: 'When a potioneer finally prepares a Sopophorous bean, should they slice it or crush it flat?',
              answer: 'Crush it beneath the flat side of a silver blade to release the juice cleanly.',
            },
          ],
          homework: 'Write a five-step Sopophorous harvest and storage checklist linking greenhouse shade rules to Potions preparation.',
          takeaway: 'Keep pods cool, grip strictly by the stem, and save the flat silver blade for the cauldron.',
        },
      },
      {
        id: 'he-34-10',
        title: 'Shrivelfig Harvesting & Abyssinian Cultivation',
        canon: 'Grade 4 Herbology · Abyssinian Shrivelfig',
        opening: {
          meCommands: [
            {
              label: 'Mist Warm Cloche',
              command: '/me squeezes a fine brass mister around a warm glass cloche sheltering a gnarled shrub heavy with wrinkled purple figs.',
            },
            {
              label: 'Hold Wrinkled Fruit',
              command: '/me turns a leathery, shrunken purple fruit gently in gloved fingers so students see its thick, deeply creased skin.',
            },
          ],
          hook: 'Don’t let the shrunken, leathery skin fool you into tossing this fruit on the compost heap—it is supposed to look wrinkled! Inside every healthy Abyssinian Shrivelfig hides the bright purple juice that powers Shrinking Solution, provided you keep its roots warm and never drown the soil.',
          context: 'Fourth-years close out O.W.L.-track botany with subtropical cultivation, mastering humidity control and clean pulp peeling.',
          warmupPrompt: {
            question: 'What warm, humid climate do Abyssinian Shrivelfigs require to produce rich purple juice?',
            answer: 'High warmth and gentle leafy humidity mimicking sunlit Abyssinian groves.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Score Leathery Rind',
              command: '/me traces a shallow score line through the tough purple outer skin with a small bronze paring blade, revealing bright juicy pulp.',
            },
          ],
          points: [
            {
              heading: 'Subtropical Glasshouse Climate',
              detail: 'Abyssinian Shrivelfigs hail from warm, sunlit plateaus and drop their leaves promptly each autumn in Hogwarts’s chilly air unless sheltered. Heated glass cloches keep temperatures steady enough for plump fruit to ripen cleanly.',
            },
            {
              heading: 'Misting Over Soil Soaking',
              detail: 'Heavy watering turns Shrivelfig roots mushy with fungal rot within a single week. Mist the broad green leaves lightly with warm water and keep the sandy soil barely damp.',
            },
            {
              heading: 'Peeling the Tough Rind',
              detail: 'Unlike plump orchard figs eaten whole, the Abyssinian Shrivelfig grows a tough, bitter outer leather around its vibrant purple heart. Score the rind lightly without gouging deep, peel it cleanly back, and reserve only the bright interior pulp.',
            },
            {
              heading: 'Cornerstone of Shrinking Solution',
              detail: 'Peeled Shrivelfig pulp gives Shrinking Solution its signature acid-green-to-purple potency, turning toads back into tadpoles when brewed properly. Leaving bitter shreds of outer rind attached ruins the potion’s color and balance.',
            },
          ],
          pitfall: {
            mistake: 'Flooding the pot with heavy watering cans or squashing the fruit violently while tearing off the rind.',
            correction: 'Mist foliage lightly instead of soaking roots, and score just the outer skin gently before peeling back in neat quarters.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass Practice Fruits',
              command: '/me hands out firm clay-wrapped practice figs and blunt bronze scoring tools along the warm steam bench.',
            },
            {
              label: 'Verify Shallow Scores',
              command: '/me leans beside students, checking that bronze blades slice only the outer layer without bruising the inner purple core.',
            },
          ],
          activityTitle: 'Quarter-Score Peeling & Humidity Check',
          setup: 'Students practice misting a subtropical cloche accurately and peeling a mock Shrivelfig cleanly in four quarters without wasting inner juice.',
          steps: [
            'Check the glass cloche condensation and deliver three light brass-mister puffs onto the leaves—zero water poured onto the dry-looking soil.',
            'Brace your mock Shrivelfig gently on a wooden board and score four shallow quarter-lines just through the tough outer skin.',
            'Peel each rind quarter smoothly back from stem to base, placing the clean purple pulp into a crystal dish and discarding the leathery skin.',
          ],
          stretchChallenge: 'Diagnose why an autumn Shrivelfig losing leaves in a chilly draft needs higher ambient heat rather than extra watering.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lower Warm Cloche',
              command: '/me lowers the misty glass bell gently back over the potted shrub and sets the peeled purple dish on the apothecary tray.',
            },
          ],
          reviewQA: [
            {
              question: 'Which major fourth-year potion relies directly on peeled Abyssinian Shrivelfig?',
              answer: 'Shrinking Solution, which requires the bright purple inner juice with every scrap of tough rind removed.',
            },
            {
              question: 'Why do Herbologists mist Shrivelfig leaves instead of soaking the potting soil?',
              answer: 'Soaking the roots triggers rapid fungal rot, while gentle misting recreates warm Abyssinian humidity safely.',
            },
          ],
          homework: 'Write a seven-day cultivation temperature and misting log for a potted Abyssinian Shrivelfig during a cold Scottish November.',
          takeaway: 'Warm air, misted leaves, and a gentle quarter-peel deliver pure Shrivelfig juice fit for Shrinking Solution.',
        },
      },
    ],
    y57: [
      {
        id: 'he-57-1',
        title: 'Snargaluff Pods & Tuber Extraction',
        canon: 'N.E.W.T. Herbology · Greenhouse Three',
        opening: {
          meCommands: [
            {
              label: 'Step Back From Stump',
              command: '/me sets a scarred, dead-looking gnarled stump onto the heavy slate bench and steps briskly two paces backward.',
            },
            {
              label: 'Tap Hollow Warning',
              command: '/me taps the slate two feet from the stump with a willow rod, causing razor-thorned green vines to erupt from the hollow.',
            },
          ],
          hook: 'It looks for all the world like a rotting tree stump left out in the rain—right up until your fingers pass the rim of that central hollow. Welcome to N.E.W.T. Herbology, where Snargaluffs remind even seventh-years that teamwork is not optional when razor-thorned vines strike.',
          context: 'Fifth- through seventh-years begin N.E.W.T. work in Greenhouse Three by coordinating multi-wand containment and live-pod extraction.',
          warmupPrompt: {
            question: 'What prize lies hidden deep inside a Snargaluff’s hollow center behind its whipping vines?',
            answer: 'A pulsing, grapefruit-sized pale-green pod filled with wriggling tubers valued in advanced potions.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Slash Thorned Whip',
              command: '/me snaps a crisp Diffindo toward a thrashing thorn-vine, severing its tip neatly while keeping the hollow exposed.',
            },
          ],
          points: [
            {
              heading: 'Dead-Stump Camouflage',
              detail: 'At rest, a Snargaluff displays dry, knotted bark and zero leaves, resembling harmless deadwood beside Greenhouse Three stone walls. Inside its hollow trunk, however, dozens of muscular, razor-thorned vines coil tightly around ripening pods.',
            },
            {
              heading: 'Three-Person Extraction Protocol',
              detail: 'Never attempt a Snargaluff harvest solo; two hands cannot parry six whipping vines while digging out a slick pod. Standard N.E.W.T. teams assign two spellcasters to stun, sever, or tie back thrashing vines while a third shielded extractor reaches cleanly inside.',
            },
            {
              heading: 'Grapefruit-Sized Green Pods',
              detail: 'Once the outer vines are temporarily pinned, the extractor braces one hand on the stump lip and wrenches free a pale-green, grapefruit-sized pod pulsing warmly against the fingers. Hesitate inside the hollow and fresh vines regrow around your wrist.',
            },
            {
              heading: 'Cracking the Wriggling Tubers',
              detail: 'Pulling the pod free ends only half the job—cracking its tough outer shell over a wide slate bowl releases slippery, worm-like pale-green tubers. Wear tight dragon-hide gloves while scooping them up before they squirm over the table edge.',
            },
          ],
          pitfall: {
            mistake: 'Reaching solo into a quiet Snargaluff hollow or loosening Diffindo guard spells before the extractor’s arm clears the trunk.',
            correction: 'Hold three-person discipline: both guards maintain vine suppression until the extractor calls "Clear!" and steps fully back.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Assign Three-Student Teams',
              command: '/me divides the class into trios—left guard, right guard, and extractor—beside weighted practice stumps with rope vines.',
            },
            {
              label: 'Time Mock Extraction',
              command: '/me flips a fifteen-second brass sandglass as each trio executes synchronized vine suppression and pod extraction.',
            },
          ],
          activityTitle: 'Three-Role Snargaluff Extraction Drill',
          setup: 'Trios execute a timed fifteen-second coordinated extraction on practice stumps: two wing guards suppress whipping vine props while the center extractor retrieves the green pod.',
          steps: [
            'Establish clear vocal cues before starting: "Left clear!", "Right clear!", and "Arm out!" so nobody casts Diffindo near the extractor’s sleeve.',
            'On the sandglass flip, left and right guards sweep wide with crisp Severing or Stunning motions while the center extractor plunges gloved hands straight for the pod.',
            'Withdraw the pod cleanly into a padded slate bowl, call "Clear!" aloud, and rotate roles so every student leads extraction once.',
          ],
          stretchChallenge: 'Repeat the extraction silently using only wand-light taps and eye contact, simulating a high-noise Greenhouse Three storm.',
        },
        closing: {
          meCommands: [
            {
              label: 'Bolt Iron Cover',
              command: '/me drops a heavy bolted iron dome back over the restless Snargaluff stump and brushes severed thorns into an iron bin.',
            },
          ],
          reviewQA: [
            {
              question: 'Why should even an accomplished N.E.W.T. student never harvest a Snargaluff pod alone?',
              answer: 'Multiple razor-thorned vines lash simultaneously from the hollow, requiring two partners to restrain vines while a third extracts the pod.',
            },
            {
              question: 'What is inside the grapefruit-sized green pod once you crack it open?',
              answer: 'Wriggling, pale-green worm-like tubers prized in advanced N.E.W.T. potions.',
            },
          ],
          homework: 'Draw a three-person team extraction diagram showing guard wand angles, extractor stance, and safe clear-calls.',
          takeaway: 'Synchronized guards and brisk, fearless extraction turn a vicious stump into clean N.E.W.T. harvest.',
        },
      },
      {
        id: 'he-57-2',
        title: 'Full-Moon Fluxweed & N.E.W.T. Harvests',
        canon: 'N.E.W.T. Botanical Timing · Full-Moon Potency',
        opening: {
          meCommands: [
            {
              label: 'Open Silver Almanac',
              command: '/me spreads a worn leather Herbology almanac flat on the lectern, pointing to silver-inked lunar windows.',
            },
            {
              label: 'Compare Two Bundles',
              command: '/me lays two identical green bundles of dried Fluxweed side by side—one glowing faintly, one dull and brittle.',
            },
          ],
          hook: 'At O.W.L. level, we ask *how* you cut a plant; at N.E.W.T. level, *when* you draw your shears can turn gold into pond scum. Both of these Fluxweed bundles grew in the very same greenhouse bed, yet only one will ever power Polyjuice Potion.',
          context: 'N.E.W.T. botanists study lunar tides and seasonal bloom alignments, bridging astronomical timing with high-tier Potions supply.',
          warmupPrompt: {
            question: 'Under what exact celestial phase must Fluxweed be harvested to retain its Polyjuice potency?',
            answer: 'Strictly beneath a full moon, when its transformation-binding oils peak.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Adjust Brass Astrolabe',
              command: '/me aligns a small brass lunar dial on the workbench to full phase and sets a silver sickle beside the Fluxweed pot.',
            },
          ],
          points: [
            {
              heading: 'Lunar Sap Surge in Fluxweed',
              detail: 'Fluxweed (a magical knotgrass relative) draws surging sap up into its leafy upper stems strictly under full-moon light. Stems harvested under crescent or new moons look visually identical once dried, yet fail completely during the twenty-one-day Polyjuice stewing stage.',
            },
            {
              heading: 'Cloud Cover vs. Lunar Phase',
              detail: 'A common apprentice mistake is assuming thick Scottish clouds spoil a full-moon harvest. Unless a total lunar eclipse blocks the tide or you cut outside the true full-moon window, lunar gravitational peak—not merely clear skies—drives the sap surge.',
            },
            {
              heading: 'Seasonal Alignment Across Flora',
              detail: 'Fluxweed is far from alone: Knotgrass binds truest when gathered at early spring equinox, while lacewing-hosting shrubs yield strongest leaves during late summer bloom peaks. Every N.E.W.T. glasshouse keeps an Astronomy chart pinned right beside the pruning shears.',
            },
            {
              heading: 'Chain-of-Custody Logging',
              detail: 'Because potency cannot be guessed reliably by eye after drying, reputable Herbologists ink exact harvest dates and lunar phases onto every storage tag. One misdated bundle ruins an entire cauldron of difficult N.E.W.T. potion.',
            },
          ],
          pitfall: {
            mistake: 'Cutting Fluxweed in the afternoon before a full moon or skipping lunar date labels on dried bundles.',
            correction: 'Verify exact full-moon rise on the almanac, harvest with clean silver sickles during the peak window, and tag the date immediately.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Read Harvest Case Cards',
              command: '/me holds up three parchment harvest logs marked with suspicious dates, times, and cloud notes for the class to audit.',
            },
            {
              label: 'Check Almanac Cross-Checks',
              command: '/me paces along the table while students flip through lunar tables to spot which batch spoils a Polyjuice cauldron.',
            },
          ],
          activityTitle: 'N.E.W.T. Harvest Log Audit',
          setup: 'Students act as senior greenhouse auditors reviewing three suspect harvest records—afternoon-cut Fluxweed, eclipse-night Fluxweed, and autumn-cut Knotgrass.',
          steps: [
            'Cross-check each specimen tag against the silver lunar calendar to spot which bundles lost potency before hitting the drying rack.',
            'Identify which bundle fails because of wrong lunar hour, which fails due to eclipse interference, and which fails seasonal alignment.',
            'Draft a corrected harvest schedule for the coming month telling third-year assistants exact nights and tools required.',
          ],
          stretchChallenge: 'Explain how a dishonest apothecary supplier might try to pass off afternoon-cut Fluxweed—and why a Potions Master spots the fraud immediately.',
        },
        closing: {
          meCommands: [
            {
              label: 'Ink Bundle Tags',
              command: '/me ties crisp silver-dated parchment tags onto the potent Fluxweed bundle and locks the dull decoy into a discard bin.',
            },
          ],
          reviewQA: [
            {
              question: 'Why do N.E.W.T. Herbologists keep Astronomy lunar calendars pinned beside their shears?',
              answer: 'Plants such as Fluxweed surge with active magical sap only during exact lunar phases and seasonal alignments.',
            },
            {
              question: 'What happens to Polyjuice Potion brewed with Fluxweed harvested at midday?',
              answer: 'The potion fails completely because the Fluxweed lacks the full-moon sap surge needed to bind human transformation.',
            },
          ],
          homework: 'Draft a twelve-month botanical timing chart noting full-moon windows and peak harvest seasons for Fluxweed and Knotgrass.',
          takeaway: 'In N.E.W.T. botany, the calendar beside your shears decides whether a month of brewing succeeds or turns to sludge.',
        },
      },
      {
        id: 'he-57-3',
        title: 'Essence of Dittany & Splinching',
        canon: 'Healing Flora · Emergency Field Medicine',
        opening: {
          meCommands: [
            {
              label: 'Uncork Amber Dropper',
              command: '/me twists the glass pipette from a small amber bottle of Essence of Dittany, letting clean greenish wisps curl briefly upward.',
            },
            {
              label: 'Place Clean Linen Pad',
              command: '/me sets a folded linen bandage beside the dropper on the slate bench, checking the bottle seal with practiced fingers.',
            },
          ],
          hook: 'When sixth-years step inside the Great Hall hoops for Apparition lessons, one slip of concentration can leave half an eyebrow—or a strip of calf—behind. This tiny amber dropper is the single item no licensed Apparator, Auror, or Healer dares travel without.',
          context: 'N.E.W.T. students revisit first-year Dittany at full clinical potency, mastering Splinching triage and field-kit preservation.',
          warmupPrompt: {
            question: 'What visual sign confirms immediately that Essence of Dittany is actively knitting torn flesh?',
            answer: 'Clean greenish smoke rises from the wound as fresh skin closes rapidly underneath.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Count Three Drops',
              command: '/me tilts the glass dropper steadily over a scratched wooden plank, counting three measured golden-brown drops onto the surface.',
            },
          ],
          points: [
            {
              heading: 'Instant Tissue Regeneration',
              detail: 'Concentrated Essence of Dittany triggers rapid cellular knitting the instant it touches open bleeding wounds. Within seconds, billowing greenish smoke clears to reveal fresh, pale new skin with minimal scarring.',
            },
            {
              heading: 'Primary Splinching Protocol',
              detail: 'During a botched Apparition Splinching, blood loss and shock pose immediate danger before a Healer can arrive. Three drops applied straight to the wound stabilize the injury cleanly while keeping the victim calm and still.',
            },
            {
              heading: 'Measured Three-Drop Restraint',
              detail: 'More is not better—flooding a wound wastes precious essence and causes intense prickling heat across delicate tissue. Steady three-drop application, followed by a brief wait for the green smoke to clear, lets you judge whether a second drop is truly needed.',
            },
            {
              heading: 'Amber-Glass Preservation',
              detail: 'Dittany’s volatile restorative oils oxidize rapidly when left uncorked or stored inside clear crystal exposed to sunlight. Always bottle distilled essence in dark amber glass with tight ground-glass stoppers tucked away in inner pockets.',
            },
          ],
          pitfall: {
            mistake: 'Leaving the amber dropper uncorked on a sunny sill or pouring half a phial wildly onto a panicked patient.',
            correction: 'Keep the victim motionless, count three steady drops directly onto the wound, watch the greenish smoke clear, and recork tightly immediately.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Stage Splinching Triage',
              command: '/me lays red-stained cloth wraps across mock forearm splints along the slate bench to simulate field Apparition injuries.',
            },
            {
              label: 'Coach Calm Triage Voice',
              command: '/me moves beside pairs, checking steady hands on the glass dropper and reminding rescuers to recork before moving.',
            },
          ],
          activityTitle: 'Apparition Field-Medicine Drill',
          setup: 'Pairs simulate an emergency Splinching rescue outdoors, managing shock, calm communication, measured Dittany drops, and tight bottle storage.',
          steps: [
            'Drop to one knee beside your partner, speak calmly to keep their arm completely still, and clear torn sleeve fabric away from the mock wound.',
            'Draw the amber dropper steadily without shaking, apply exactly three measured drops to the center of the injury, and wait five slow counts for green smoke to clear.',
            'Inspect the healed area, wrap lightly with clean linen if traveling, and screw the amber stopper home before tucking the bottle into an inner pocket.',
          ],
          stretchChallenge: 'Handle a double Splinching scenario where your partner is dizzy from shock while you must guard your own supply against bright midday glare.',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal Field Pouch',
              command: '/me slides the dark amber bottle securely into a padded leather field pouch and snaps the brass clasp.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is Essence of Dittany essential equipment for anyone learning or practicing Apparition?',
              answer: 'It halts severe bleeding and knits torn flesh within seconds, making it the primary emergency cure for Splinching.',
            },
            {
              question: 'Why must distilled Essence of Dittany be stored in dark, sealed amber glass?',
              answer: 'Exposure to air and bright sunlight rapidly oxidizes its volatile healing oils.',
            },
          ],
          homework: 'Compile a complete wizard’s field first-aid satchel list explaining why Essence of Dittany sits at the very top beside clean linen and Blood-Replenishing Potion.',
          takeaway: 'Keep it dark, keep it corked, and three steady drops of Dittany turn a terrifying Splinching into a clean scar-free recovery.',
        },
      },
      {
        id: 'he-57-4',
        title: 'Chinese Chomping Cabbage Pruning',
        canon: 'N.E.W.T. Aggressive Flora · Tactical Pruning',
        opening: {
          meCommands: [
            {
              label: 'Lift Long Silver Shears',
              command: '/me hefts heavy long-handled silver shears beside a dented iron clipping bin and a scarred dragon-hide boot.',
            },
            {
              label: 'Crack Iron Bin Lid',
              command: '/me nudges the iron bin lid slightly ajar, revealing yesterday’s severed cabbage scraps still snapping feebly against the metal.',
            },
          ],
          hook: 'Hold up a dragon-hide boot with a neat semicircular bite missing from the toe, and you understand why mature Chinese Chomping Cabbages graduate to N.E.W.T. beds. Even a single severed outer leaf keeps chomping across the flagstones for minutes after you cut it free.',
          context: 'Fifth- through seventh-years graduate from defensive dodging to tactical two-person pruning of full-grown defensive flora.',
          warmupPrompt: {
            question: 'Why do Hogwarts defenders sometimes deploy mature Chinese Chomping Cabbages along castle walls?',
            answer: 'Overgrown specimens become fiercely territorial and aggressively chew through armor, boots, and intruders alike.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Clamp Long-Handle Grip',
              command: '/me extends two-foot long-handled silver shears toward a potted cabbage head while keeping both elbows safely clear of its lunge.',
            },
          ],
          points: [
            {
              heading: 'Boot-Shredding Jaw Strength',
              detail: 'While first-year sprouts merely nip careless knuckles, mature Chinese Chomping Cabbages develop jaw-like leaf ribs strong enough to crunch straight through thick dragon-hide boots. Leaving outer leaves unpruned turns the head unwieldy and hyper-territorial.',
            },
            {
              heading: 'Two-Person Distraction Protocol',
              detail: 'Never prune a full-grown cabbage solo while holding both shears and wand awkwardly. One partner stands opposite to draw its snapping gaze with a decoy stick or crisp Stupefy, while the pruner clips overgrown outer leaves cleanly.',
            },
            {
              heading: 'Long-Handled Silver Shears',
              detail: 'Short hand-clippers pull your knuckles inside the cabbage’s forward lunge arc. Two-foot silver shears keep wrists a safe distance back while cutting cleanly through tough fibrous stalks.',
            },
            {
              heading: 'Sealed Iron Clipping Bins',
              detail: 'Severed Chomping Cabbage leaves retain reflexive nervous magic for several minutes after leaving the core stem, snapping blindly at ankles across the floor. Drop every clipping straight into lidded iron bins rather than wicker baskets.',
            },
          ],
          pitfall: {
            mistake: 'Dropping cut cabbage leaves into open wicker baskets or pruning alone without a partner keeping the head stunned or distracted.',
            correction: 'Work in armed pairs, trim with long-handled silver shears, and seal every severed scrap inside a heavy lidded iron bin.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pair Pruners and Guards',
              command: '/me stations pairs opposite padded cabbage props beside lidded iron bins, setting decoy willow sticks ready.',
            },
            {
              label: 'Test Scrap Reflexes',
              command: '/me tosses a cloth scrap near an open bin edge as a warning, checking that every student latches the iron lid cleanly.',
            },
          ],
          activityTitle: 'Tactical Two-Person Cabbage Trim',
          setup: 'Pairs alternate as Guard (holding the cabbage’s attention or casting Stupefy) and Pruner (clipping two outer leaves cleanly into a sealed iron bin).',
          steps: [
            'Establish opposite bench positions so the Pruner never crosses between the Guard’s wand line and the snapping cabbage head.',
            'The Guard delivers a crisp Stupefy or lures the head forward with a stout decoy rod while the Pruner clips two outer leaves cleanly with long shears.',
            'Scoop the severed leaves directly with the shear tips—never bare gloves—into the iron bin and drop the heavy lid shut immediately.',
          ],
          stretchChallenge: 'Execute an emergency switch when a decoy stick snaps in half, moving instantly to a clean Stunning Spell before trimming.',
        },
        closing: {
          meCommands: [
            {
              label: 'Latch Iron Clipping Bin',
              command: '/me slides the heavy iron bar across the clipping bin lid and racks the long silver shears cleanly on the wall pegs.',
            },
          ],
          reviewQA: [
            {
              question: 'Why must severed Chinese Chomping Cabbage leaves be dropped straight into lidded iron bins?',
              answer: 'Cut leaves retain reflexive biting magic for several minutes and will chew through wicker baskets or bite ankles.',
            },
            {
              question: 'Which spell safely stills a runaway mature Chomping Cabbage prior to pruning?',
              answer: 'A clean Stunning Spell (Stupefy) halts the cabbage safely so outer leaves can be trimmed without injury.',
            },
          ],
          homework: 'Write a five-point N.E.W.T. tactical pruning protocol covering partner spacing, shear length, Stunning intervals, and iron bin disposal.',
          takeaway: 'Long handles, a watchful partner, and bolted iron bins turn a boot-eating hazard into tidy greenhouse upkeep.',
        },
      },
      {
        id: 'he-57-5',
        title: 'Alihotsy & Hysteria Leaves',
        canon: 'N.E.W.T. Botanical Toxins · Glumbumble Counter',
        opening: {
          meCommands: [
            {
              label: 'Unlock Glass Toxin Case',
              command: '/me turns a tiny brass key in a double-locked glass specimen case holding glossy, deep-green Alihotsy leaves.',
            },
            {
              label: 'Set Dark Treacle Jar',
              command: '/me places a thick jar of dark, grey-brown Glumbumble treacle right beside the locked glass case.',
            },
          ],
          hook: 'A single chewed leaf looks no more menacing than kitchen bay—yet ten seconds later, the victim is shrieking with laughter so violent they cannot draw breath or stand upright. N.E.W.T. toxins are rarely dramatic in appearance, which is exactly why double locks exist on this greenhouse wing.',
          context: 'Fifth- through seventh-years master botanical toxicology here, pairing exact plant poisons with counter-balancing magical remedies.',
          warmupPrompt: {
            question: 'What deceptive symptom makes Alihotsy poisoning look harmless for the first ten seconds?',
            answer: 'It begins as sudden, contagious laughter before spiraling into exhausting, uncontrollable hysteria.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Glossy Vein',
              command: '/me points through the locked glass with a silver stylus, highlighting the faint serrated edge distinguishing Alihotsy from culinary bay.',
            },
          ],
          points: [
            {
              heading: 'Hyena Tree Hysteria',
              detail: 'Alihotsy, often nicknamed the Hyena Tree, carries powerful neuro-active alkaloids inside its glossy green leaves. Chewing or steeping even one fresh leaf induces unstoppable, lung-aching hysteria that leaves victims collapsing from exhaustion.',
            },
            {
              heading: 'Glumbumble Treacle Antidote',
              detail: 'Laughter charms and ordinary Calming Draughts fail to override Alihotsy’s chemical grip. The sole reliable antidote is Glumbumble treacle—harvested from grey, furry flying insects—whose natural melancholy balances and extinguishes the hysteria.',
            },
            {
              heading: 'Strict Double-Lock Security',
              detail: 'Because one prankster sneaking leaves into pumpkin juice can send an entire House table to St Mungo’s, Alihotsy beds remain strictly inside locked N.E.W.T. glasshouses. Every leaf clipped for study must be weighed and signed back into storage.',
            },
            {
              heading: 'Avoiding Kitchen Misidentification',
              detail: 'From five paces away, Alihotsy sprigs closely resemble innocent sweet-bay leaves used in castle stews. Never sample an unverified aromatic leaf by taste; check the faint double-serrated margin and bitter, metallic sap scent instead.',
            },
          ],
          pitfall: {
            mistake: 'Confusing glossy Alihotsy clippings for harmless kitchen bay leaves or leaving N.E.W.T. glass locks unfastened.',
            correction: 'Verify leaf margins strictly by sight and ledger tag, wear gloves while handling, and keep Glumbumble treacle within arm’s reach.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Compare Leaf Samples',
              command: '/me sets two sealed glass slides side by side—one culinary bay, one Alihotsy—alongside a jar of Glumbumble treacle.',
            },
            {
              label: 'Quiz Toxin Pairings',
              command: '/me paces the toxin bench, firing quick identification checks at pairs inspecting the sealed glass slides.',
            },
          ],
          activityTitle: 'Botanical Toxin & Antidote Audit',
          setup: 'Pairs examine sealed slides comparing kitchen bay against Alihotsy and verify emergency response readiness using the Glumbumble antidote tray.',
          steps: [
            'Inspect the two sealed leaf slides under bright lantern light, listing two visual traits that separate Alihotsy from safe culinary bay.',
            'Verify the emergency counter-tray beside the toxin lock, checking the seal and dosage spoon on the Glumbumble treacle jar.',
            'Walk through the three-step emergency response if an assistant accidentally inhales crushed Alihotsy fumes during pruning.',
          ],
          stretchChallenge: 'Explain why pairing a melancholy-inducing insect secretion with a hysteria-inducing plant exemplifies wizarding homeostatic medicine.',
        },
        closing: {
          meCommands: [
            {
              label: 'Relock Specimen Case',
              command: '/me shuts the glass toxin case firmly, turns both brass keys twice, and logs the specimen count in the ledger.',
            },
          ],
          reviewQA: [
            {
              question: 'Which creature’s secretion provides the sole known antidote to Alihotsy-induced hysteria?',
              answer: 'Glumbumble treacle, whose natural melancholy counterbalances the uncontrollable laughter.',
            },
            {
              question: 'Why is Alihotsy banned from Hogwarts corridors and kept behind double greenhouse locks?',
              answer: 'Even a single ingested leaf causes exhausting hysteria, and its resemblance to bay leaves invites dangerous pranks or poisonings.',
            },
          ],
          homework: 'Create a poison-and-antidote pairing sheet contrasting Alihotsy and Glumbumble treacle with two other greenhouse hazards.',
          takeaway: 'Respect unassuming green leaves behind locked glass, and always keep the balancing antidote closer than your shears.',
        },
      },
      {
        id: 'he-57-6',
        title: 'Mandrake Restorative Draught Prep',
        canon: 'N.E.W.T. Herbology-Potions Bridge · Maturity Harvest',
        opening: {
          meCommands: [
            {
              label: 'Inspect Pot-Hopping Tray',
              command: '/me tilts a wooden trough gently toward the light, showing two leafy tufts crowded together inside a single terracotta pot.',
            },
            {
              label: 'Set Chilled Silver Blade',
              command: '/me lays a frost-chilled silver slicing blade on folded linen beside heavy pink N.E.W.T. earmuffs.',
            },
          ],
          hook: 'In second year, pulling a noisy Mandrake seedling felt dramatic enough—yet now, one slip of your earmuff means instant death rather than a nap. Today we cross the N.E.W.T. bridge from greenhouse to cauldron: reading full maturity and slicing restorative roots before their potency oxidizes.',
          context: 'Fifth- through seventh-years elevate second-year earmuff safety into high-stakes medical preparation for Basilisk-grade Petrification cures.',
          warmupPrompt: {
            question: 'What unmistakable social behavior signals that Mandrakes have finally reached full botanical maturity?',
            answer: 'They become cheerful and begin climbing out of their own pots to gather together in neighboring pots.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Check Double Seal',
              command: '/me fits reinforced N.E.W.T. earmuffs tightly over both ears and taps the cushioned rim twice before gesturing toward the silver knife.',
            },
          ],
          points: [
            {
              heading: 'Reading True Maturity',
              detail: 'Cutting an adolescent Mandrake yields weak, cloudy juice useless against dark Petrification curses. Herbologists wait patiently through moody teenage phases until the roots grow lively and literally hop into each other’s pots—the exact sign restorative sap has peaked.',
            },
            {
              heading: 'Fatal Adult Cry Discipline',
              detail: 'While a seedling’s wail merely knocks you out, a mature Mandrake’s shriek kills outright in less than a heartbeat. Double-check earmuff cushions for wear, secure leather straps underneath the chin, and verify every student’s seal before lifting a single pot.',
            },
            {
              heading: 'Chilled Silver-Blade Slicing',
              detail: 'Stewed Mandrake loses healing vitality if bruised by warm iron knives. Slice mature roots swiftly with chilled silver blades into crisp, uniform medallions so cellular sap stays intact without browning.',
            },
            {
              heading: 'Zero-Delay Potions Hand-Off',
              detail: 'Fresh Mandrake sap begins oxidizing the moment air hits the cut flesh, dulling its restorative charge. Pack sliced roots inside sealed crystal jars and deliver them straight to the Potions Master’s simmering cauldron.',
            },
          ],
          pitfall: {
            mistake: 'Uncovering your ears right after the Mandrake leaves the soil or waiting until afternoon to deliver sliced roots.',
            correction: 'Keep earmuffs sealed until processing is completely finished, slice quickly with chilled silver, and courier crystal jars straight to the dungeons.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Stage Relay Bench',
              command: '/me lines up earmuffs, chilled silver mock blades, and sealed crystal courier jars along the Greenhouse Three slate.',
            },
            {
              label: 'Time Silent Handoff',
              command: '/me watches teams run the silent maturity-check and slicing relay, verifying zero earmuffs shift before the jar lid clicks.',
            },
          ],
          activityTitle: 'Petrification-Cure Harvest Relay',
          setup: 'Teams coordinate the full N.E.W.T. harvest relay silently—from maturity check and earmuff lock to chilled slicing and crystal-jar sealing.',
          steps: [
            'Inspect the mock trough silently to identify the pot-hopping mature specimens while leaving moody adolescent props untouched.',
            'Confirm partner earmuff seals with crisp hand signals, lift the mature root prop, and execute clean simulated cross-cuts with chilled silver.',
            'Transfer the mock medallions immediately into the crystal courier jar, twist the airtight lid shut, and only then signal "All clear" to remove earmuffs.',
          ],
          stretchChallenge: 'Draft a silent three-part hand-signal code enabling two partners to report blade dullness, cracked jars, or loose earmuffs without speaking.',
        },
        closing: {
          meCommands: [
            {
              label: 'Pack Crystal Courier Box',
              command: '/me nests the sealed crystal jar inside dark wool packing and lifts the courier crate ready for the Potions dungeon.',
            },
          ],
          reviewQA: [
            {
              question: 'What exact behavioral sign tells a Hogwarts Herbologist that Mandrakes are mature enough to brew?',
              answer: 'They move cheerfully out of their own pots into neighboring pots—marking peak restorative sap.',
            },
            {
              question: 'Why must earmuffs remain tightly sealed until the Mandrake is completely processed?',
              answer: 'An adult Mandrake’s cry remains instantly fatal right up until harvest processing ends.',
            },
          ],
          homework: 'Write a timed Herbology-to-Potions preparation timeline covering maturity confirmation, silent harvest, chilled silver slicing, and courier hand-off.',
          takeaway: 'Wait for pot-hopping maturity, keep earmuffs locked until the jar seals, and courier chilled silver slices straight to the cauldron.',
        },
      },
      {
        id: 'he-57-7',
        title: 'Venomous Tentacula Seeds & Class C Trade Law',
        canon: 'Ministry Botanical Regulation · Class C Non-Tradeable',
        opening: {
          meCommands: [
            {
              label: 'Show Ministry Ledger',
              command: '/me opens a heavy leather ledger stamped with Ministry seals beside a numbered glass jar of spiny black Tentacula seeds.',
            },
            {
              label: 'Tap Sealed Seed Lid',
              command: '/me taps a wax-sealed tin lid gently, noting the engraved serial number linking every seed inside to Hogwarts’s Greenhouse Three.',
            },
          ],
          hook: 'A single dusty sack of these black seeds was valuable enough—and dangerous enough—for Mundungus Fletcher to risk Azkaban smuggling them behind the Hog’s Head. At N.E.W.T. level, mastering magical botany means mastering the Ministry laws that keep lethal flora out of careless hands.',
          context: 'Fifth- through seventh-years study Wizarding agricultural regulation here, connecting dark-vine biology with real legal accountability.',
          warmupPrompt: {
            question: 'What Ministry legal category restricts the buying or selling of Venomous Tentacula seeds?',
            answer: 'Class C Non-Tradeable Substances, making private sale or smuggling strictly illegal.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Log Seed Count',
              command: '/me traces an ink quill down a seed-inventory column, matching twelve counted seeds inside the sealed glass jar.',
            },
          ],
          points: [
            {
              heading: 'Class C Non-Tradeable Law',
              detail: 'The Ministry of Magic classifies Venomous Tentacula seeds as Class C Non-Tradeable Substances alongside lethal animal eggs and dark toxins. Buying, trading, or smuggling them privately in pubs or back alleys carries steep fines and Azkaban sentences.',
            },
            {
              heading: 'Explosive Muggle-Soil Risk',
              detail: 'Unlike fragile exotic orchids that die in ordinary gardens, a single dropped Tentacula seed sprouts fiercely in wet British loam. Within weeks, barbed vines can overrun a Muggle hedgerow and strangle unsuspecting neighbors or pets.',
            },
            {
              heading: 'Licensed School Exemptions',
              detail: 'Why does Hogwarts keep mature plants when private trade is banned? Chartered schools, St Mungo’s Healers, and licensed apothecaries hold strict Ministry research permits requiring locked beds and logged propagation counts.',
            },
            {
              heading: 'Seed-by-Seed Accountability',
              detail: 'When a greenhouse Tentacula spits or sheds ripe seeds, N.E.W.T. assistants sweep the stones immediately and log every single grain. Unaccounted seeds—even two lost in floor cracks—trigger mandatory greenhouse lockdown and soil sweeping.',
            },
          ],
          pitfall: {
            mistake: 'Pocketing a stray seed as a souvenir or neglecting to log spilled seeds after pruning mature Tentacula.',
            correction: 'Sweep flagstones thoroughly after every pod harvest, seal all viable seeds in numbered jars, and sign the Ministry ledger.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Scatter Mock Seeds',
              command: '/me scatters ten black pebble props across a dark tray of damp moss to simulate an unexpected pod burst.',
            },
            {
              label: 'Audit Ledger Entries',
              command: '/me peers over students’ shoulders as they tally recovered seeds and draft clear Class C incident entries.',
            },
          ],
          activityTitle: 'Class C Seed Containment & Ledger Audit',
          setup: 'Pairs act as licensed greenhouse stewards responding to a snapped Tentacula seed pod, recovering every stray seed and completing a clean Ministry log.',
          steps: [
            'Sweep the mock moss tray methodically using gloved tweezers—never bare hands—accounting for all ten scattered seed props.',
            'Verify whether any prop cracked open, noting that broken husks still require incineration or neutralization in the iron grate.',
            'Sign a complete Ministry Class C ledger entry recording date, exact seed count recovered, jar seal number, and storage lock.',
          ],
          stretchChallenge: 'Debate briefly why a black-market smuggler claims "I only sold two seeds" holds zero weight under Class C non-tradeable law.',
        },
        closing: {
          meCommands: [
            {
              label: 'Press Wax Seal',
              command: '/me presses a brass Hogwarts crest into warm sealing wax across the seed jar lid and shuts the heavy ledger.',
            },
          ],
          reviewQA: [
            {
              question: 'What Ministry classification applies to Venomous Tentacula seeds?',
              answer: 'Class C Non-Tradeable Substances, forbidding private sale, trade, or unauthorized possession.',
            },
            {
              question: 'Why are the seeds restricted so heavily even though mature Tentacula are studied openly at Hogwarts?',
              answer: 'Hogwarts holds licensed educational permits with locked beds and ledgers, whereas one dropped seed in unregulated soil sprouts a lethal vine.',
            },
          ],
          homework: 'Write a concise Ministry regulatory brief explaining the difference between licensed school custody and illegal Class C seed trafficking.',
          takeaway: 'Every seed logged and sealed is a lethal vine prevented—law and stewardship belong side by side in N.E.W.T. greenhouses.',
        },
      },
      {
        id: 'he-57-8',
        title: 'Dirigible Plums & Rare Botanicals',
        canon: 'Rare Flora · Upside-Down Fruit',
        opening: {
          meCommands: [
            {
              label: 'Show Floating Orange Fruit',
              command: '/me points beneath a weighted green mesh canopy where bright orange, radish-like fruit float serenely upside-down on thin stems.',
            },
            {
              label: 'Tug Lightly at Stem',
              command: '/me nudges one buoyant orange plum lightly, watching it bob back upright like a miniature balloon anchored to the branch.',
            },
          ],
          hook: 'At first glance, you might swear someone glued bright orange radishes upside-down onto a stubborn shrub. Yet Dirigible Plums are entirely real—buoyant enough to tug toward the glass roof in a draft, and prized by eccentric naturalists across Britain for sharpening open-minded curiosity.',
          context: 'N.E.W.T. students explore rare, gravity-defying flora here to break rigid habits and adapt harvesting gear to unconventional physics.',
          warmupPrompt: {
            question: 'What unusual orientation distinguishes Dirigible Plums on their branches from ordinary orchard fruit?',
            answer: 'They grow upside-down like glowing orange radishes buoyed gently upward on slender stems.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Anchor Weighted Net',
              command: '/me clips four lead-weighted hems cleanly around the bush’s wooden pot so no buoyant plum can drift past the rim.',
            },
          ],
          points: [
            {
              heading: 'Buoyant Upside-Down Growth',
              detail: 'Dirigible Plums form round, vivid orange bodies topped by leafy crests pointing downward rather than upward. Their pale inner sap holds mild anti-gravity buoyancy, lifting ripe fruit upward off hardy twigs like small lanterns.',
            },
            {
              heading: 'Eccentric Research Value',
              detail: 'Mainstream Ministry handbooks treat Dirigible Plums as botanical curiosities, whereas independent botanical collectors treasure them as living proofs that nature delights in turning convention upside down. Whether magical or psychological, studying strange plants keeps N.E.W.T. minds alert.',
            },
            {
              heading: 'Weighted Net Outdoor Harvest',
              detail: 'In an open Scottish orchard on a gusty afternoon, severing a buoyant stem sends the ripe plum soaring straight over castle battlements. Always drape weighted mesh netting over the entire crown before snipping a single stalk.',
            },
            {
              heading: 'Gentle Stem-Release Technique',
              detail: 'Yanking a buoyant stem snaps the delicate calyx and bruises the thin orange skin, leaking its airy juice. Cradle the fruit lightly inside your palm while snipping beneath the stem base, then guide it downward into a lidded basket.',
            },
          ],
          pitfall: {
            mistake: 'Snipping Dirigible Plums outdoors without weighted netting or yanking stems downward harshly.',
            correction: 'Secure weighted mesh over the shrub first, cup the floating fruit gently in one palm, and snip cleanly near the woody twig.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Release Buoyant Props',
              command: '/me anchors three bright orange balloon-weighted fruit props beneath a fan breeze to mimic a gusty Highland harvest.',
            },
            {
              label: 'Observe Net Coordination',
              command: '/me circles the windy bench, checking that pairs cradle each fruit cleanly before snipping its tether.',
            },
          ],
          activityTitle: 'High-Wind Dirigible Plum Harvest',
          setup: 'Pairs simulate harvesting buoyant Dirigible Plums in a gusty Highland draft using weighted mesh nets and lidded baskets.',
          steps: [
            'Stretch the weighted mesh canopy smoothly over the swaying shrub prop and clip the rim weights fast before touching any fruit.',
            'Reach beneath the net, cradle one bobbing orange plum softly in your palm so it cannot shoot upward, and snip cleanly at the woody stem.',
            'Lower the harvested fruit straight into a latched wicker basket—never leaving it loose on an open bench—before harvesting the next.',
          ],
          stretchChallenge: 'Explain how rigid textbook expectations might cause a careless Herbologist to miss genuine magical properties in unfamiliar rare plants.',
        },
        closing: {
          meCommands: [
            {
              label: 'Latch Basket Lid',
              command: '/me fastens the leather strap across the lidded harvest basket so the buoyant orange plums stay safely tucked inside.',
            },
          ],
          reviewQA: [
            {
              question: 'What unusual direction do Dirigible Plums grow on their branches?',
              answer: 'They grow upside-down, buoyed gently upward like floating orange radishes.',
            },
            {
              question: 'Why do N.E.W.T. Herbologists drape weighted nets over Dirigible Plum bushes before harvesting?',
              answer: 'Their mildly buoyant sap lifts severed fruit into the air, so weighted nets stop wind gusts from carrying ripe plums away.',
            },
          ],
          homework: 'Sketch a Dirigible Plum branch showing its inverted leaf crest, buoyant upward pull, and weighted harvest net setup.',
          takeaway: 'Weighted nets catch what gravity lets go, and open eyes spot magic wherever textbooks overlook it.',
        },
      },
      {
        id: 'he-57-9',
        title: 'Abyssinian Shrivelfig Distilling',
        canon: 'N.E.W.T. Extraction · Cold-Press vs. Steam',
        opening: {
          meCommands: [
            {
              label: 'Align Cold-Press Screws',
              command: '/me turns the gleaming brass screw of a tabletop cold-press, beside a neat row of dark amber apothecary phials.',
            },
            {
              label: 'Hold Fine Silver Mesh',
              command: '/me holds a delicate woven silver strainer up against the greenhouse glass, checking its mesh for stray residue.',
            },
          ],
          hook: 'Fourth-year students peel Abyssinian Shrivelfigs for Shrinking Solution; N.E.W.T. specialists extract pure, concentrated essence fit for Euphoria elixirs and master-grade brews. One degree too much steam heat scorches those volatile purple oils into bitter brown tar.',
          context: 'Fifth- through seventh-years master cold-extraction and photochemical storage here, raising fourth-year peeling into laboratory precision.',
          warmupPrompt: {
            question: 'Why does excessive boiling or steam heat ruin Abyssinian Shrivelfig essence?',
            answer: 'High heat scorches its delicate volatile oils, turning potent purple liquid bitter and inert.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Strain Violet Essence',
              command: '/me tilts a small glass beaker gently over fine silver mesh, catching dark seeds while rich purple oil drips into an amber phial.',
            },
          ],
          points: [
            {
              heading: 'Cold-Press Preserves Volatiles',
              detail: 'Unlike rugged woody roots that tolerate vigorous boiling, peeled Abyssinian Shrivelfig pulp relies on fragile aromatic esters. Steady mechanical cold-pressing squeezes out vibrant violet juice while preserving every note of potency.',
            },
            {
              heading: 'Two-Stage Silver Filtration',
              detail: 'Raw pressed pulp carries tiny bitter seeds and tough stringy membranes that cloud finished potions. Filtering slowly through fine woven silver mesh removes gritty solids without reactive metal taint.',
            },
            {
              heading: 'Photochemical Degradation Risk',
              detail: 'Freshly distilled Shrivelfig essence reacts rapidly with ultraviolet greenhouse light, fading from deep royal violet to watery grey within days. Leaving fresh distillate in clear crystal bottles destroys half its shrinking and mood-lifting strength.',
            },
            {
              heading: 'Dark Amber Storage Discipline',
              detail: 'Decant strained essence straight into dark amber phials, seal with waxed corks, and rack them inside cool wooden apothecary cabinets. Proper dark storage preserves full N.E.W.T. grade strength for an entire school year.',
            },
          ],
          pitfall: {
            mistake: 'Boiling Shrivelfig pulp in a copper still or pouring strained distillate into clear glass bottles on a sunny shelf.',
            correction: 'Use slow cold-press extraction, strain cleanly through silver mesh, and seal immediately in dark amber glass.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Set Cold-Press Stations',
              command: '/me places tabletop brass presses, silver strainers, and matched clear and amber phials along the stone bench.',
            },
            {
              label: 'Check Press Cadence',
              command: '/me coaches students to turn brass screws smoothly quarter-turn by quarter-turn so pulp never spits sideways.',
            },
          ],
          activityTitle: 'Cold-Press & Amber-Bottling Bench Lab',
          setup: 'Pairs simulate the three-stage N.E.W.T. extraction sequence—cold-pressing peeled purple pulp, silver-mesh straining, and selecting proper light-safe storage.',
          steps: [
            'Load pre-peeled purple pulp neatly into the cold-press cloth sleeve and turn the brass screw slowly without rushing pressure.',
            'Position the fine silver mesh cleanly over a glass funnel and pour the pressed liquid steadily to trap every bitter seed.',
            'Reject the clear glass display bottle on the tray, decant into the dark amber phial instead, and ink batch date and extraction method on the tag.',
          ],
          stretchChallenge: 'Diagnose why a Potions apprentice’s Euphoria Elixir turned flat when their Shrivelfig distillate arrived crystal-clear inside an unshaded glass flask.',
        },
        closing: {
          meCommands: [
            {
              label: 'Rack Amber Phials',
              command: '/me slides the corked dark amber phials into a shaded cedar apothecary box and rinses the silver mesh clean.',
            },
          ],
          reviewQA: [
            {
              question: 'Which extraction method preserves Abyssinian Shrivelfig potency better: cold-pressing or steam?',
              answer: 'Cold-pressing, because steam heat scorches and destroys its volatile purple oils.',
            },
            {
              question: 'Why must distilled Shrivelfig essence be bottled in dark amber glass rather than clear crystal?',
              answer: 'Direct sunlight breaks down the light-sensitive purple oils rapidly in clear glass.',
            },
          ],
          homework: 'Write a clean four-stage distillation sheet comparing cold-pressing against steam heat, including filtration mesh and bottle tint rules.',
          takeaway: 'Cold pressure, silver filtration, and dark amber glass protect every drop of Shrivelfig essence from heat and light.',
        },
      },
      {
        id: 'he-57-10',
        title: 'Deadly Nightshades: Belladonna, Aconite & Containment',
        canon: 'N.E.W.T. Greenhouse Three · Lethal Apothecary Flora',
        opening: {
          meCommands: [
            {
              label: 'Set Bell-Jar Specimen',
              command: '/me places a heavy glass cloche sealed with dark putty over a glossy-black fruiting sprig of Deadly Nightshade',
            },
            {
              label: 'Tap Glove Inspection Board',
              command: '/me taps thick dragon-hide gauntlet cuffs smartly against the potting bench before unlatching any specimen tray',
            },
          ],
          hook: 'Push past the misty glass doors of Greenhouse Three and look at the modest purple bells blooming quietly beneath bolted bell-jars. A single glossy berry of Belladonna stops a heart; one crushed root-drop of Monkshood (Aconite) paralyzes lungs before a careless apprentice finishes a sneeze. Yet in tiny, scrupulously weighed grains, Hogwarts’s own apothecaries keep both right in standard student potions kits! Today we master high-toxicity containment.',
          context: 'Culminating the seventh-year Herbology sequence, N.E.W.T. candidates prove disciplined laboratory containment around Britain’s deadliest real-world and magical nightshade alkaloids.',
          warmupPrompt: {
            question: 'Why are fresh Monkshood (Aconite) roots harvested strictly with intact dragon-hide gauntlets rather than bare fingertips?',
            answer: 'Because concentrated aconitine alkaloids absorb swiftly even through small skin abrasions, causing numbness, heart irregularity, and collapse.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Dual Toxin Ledger',
              command: '/me divides the potting slate cleanly between "ATROPA BELLADONNA (BERRY/SAP)" and "ACONITUM NAPELLUS (MONKSHOOD ROOT)"',
            },
          ],
          points: [
            {
              heading: 'Atropa Belladonna: Standard Kit Paradox',
              detail: 'Every first-year buys Essence of Belladonna inside their starter potions satchel, yet few respect the raw living shrub. Wild Belladonna berries look dangerously sweet like glossy dark cherries; three berries kill an adult through fever, dilated pupils, and seized breath.',
            },
            {
              heading: 'Aconite (Monkshood): Crown of Peril',
              detail: 'Growing wild in damp Scottish glens as tall hooded violet spires, Aconitum napellus—called Monkshood or Devil’s Helmet across old herbal treatises—packs fierce alkaloids concentrated densest in its dark tapering tubers. Never harvest wild tubers beside edible roots without double botanical verification.',
            },
            {
              heading: 'Hermetic Bell-Jars & Decontamination',
              detail: 'In Greenhouse Three, pruned Belladonna and Aconite cuttings move strictly between stone potting trays inside leaded bell-jars or silver-lined specimen tins. After trimming, scrub shears in Scouring solution, inspect dragon-hide seams for micro-tears, and never rub eyes or quills with gloved knuckles.',
            },
            {
              heading: 'Immediate Emergency Antidote Protocol',
              detail: 'If lethal sap ever splashes exposed skin or someone inhales crushed dry pollen, shout cleanly for the Matron at once—stabilize breathing upright, rinse skin furiously with cold Scouring water, and administer a ready Bezoar or Antidote to Common Poisons while awaiting Healer intervention.',
            },
          ],
          pitfall: {
            mistake: 'Mistaking glossy Belladonna berries for harmless greenhouse currants, or adjusting spectacles mid-pruning with sap-damp gauntlet fingers.',
            correction: 'Treat every nightshade shoot under strict bell-jar containment, keep hands completely clear of face and robes, and scrub brass tools immediately after potting.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Check Bench Cloche Seals',
              command: '/me walks steadily behind senior benches inspecting leather gauntlet cuffs and putty-sealed glass jars',
            },
            {
              label: 'Run Spill Response Call',
              command: '/me taps a chalk spill card ("SAP SPLATTER ON BENCH RIM") beside Station Four to time crisp team decontamination',
            },
          ],
          activityTitle: 'Greenhouse Three Lethal Flora Containment',
          setup: 'In disciplined senior pairs wearing inspected dragon-hide gauntlets, audit two sealed toxic specimen kits and rehearse immediate spill decontamination without touching unwarded skin.',
          steps: [
            'Verify gauntlet integrity under bright lamp light (checking thumb seams and wrist folds) before unlatching a sealed glass specimen bell-jar.',
            'Differentiate Atropa Belladonna leaves/berries from harmless garden lookalikes using three structural cues chalked from your flora sheet.',
            'Execute the ninety-second bench-spill protocol: quarantine drop zone, rinse non-porous slate safely with Aguamenti/Scourgify without splashing boots, and log the report.',
          ],
          stretchChallenge: 'Draft a crystal-clear apothecary storage label warning both wizarding Potioneers and accidental Muggle wanderers away from dried Monkshood tubers.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lock Specimen Cabinet',
              command: '/me locks both nightshade bell-jars firmly behind the iron-latticed Greenhouse Three cabinet and pockets the brass key',
            },
          ],
          reviewQA: [
            {
              question: 'Which famous deadly plant yields an essence stocked in standard Hogwarts student potions kits?',
              answer: 'Belladonna (Deadly Nightshade).',
            },
            {
              question: 'What immediate step comes first if raw Monkshood (Aconite) sap touches bare skin?',
              answer: 'Flush skin immediately with copious cold water without smearing, summon the Matron/Healer at once, and ready an emergency Bezoar or antidote.',
            },
          ],
          homework: 'Prepare a complete Greenhouse Three safety chart contrasting Belladonna and Aconite across lethal plant part, symptom signs, and bench containment rules.',
          takeaway: 'The finest N.E.W.T. herbologists treat lethal beauty with iron routine—respecting poison even when it lives in every apothecary cabinet.',
        },
      },
    ],
  },
};
