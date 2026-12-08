import type { SubjectCurriculum } from '../../types/curriculum';

export const BEASTS_CURRICULUM: SubjectCurriculum = {
  id: 'beasts',
  name: 'Beasts',
  shortName: 'Beasts',
  tagline: 'Care of Magical Creatures, Ministry classifications, and respectful field handling',
  years: {
    y12: [
      {
        id: 'be-12-1',
        title: 'Ministry Classification System (X to XXXXX)',
        canon: 'Department for the Regulation of Magical Creatures · Beast Classification',
        opening: {
          meCommands: [
            {
              label: 'Open Beast Registry',
              command: '/me holds open the Ministry Beast Registry leather ledger to the iconic X-to-XXXXX classification table beside the paddock gate.',
            },
            {
              label: 'Set Rating Placards',
              command: '/me lines up five brass-rimmed placards marked X through XXXXX along the timber rail in front of the class.',
            },
          ],
          hook: 'Tap the leather cover of the Ministry Beast Compendium and point toward five simple inked crosses on the first page. Those five little X’s decide whether a young witch walks into a meadow carrying shredded lettuce or backs away while an Auror squad clears the treeline.',
          context: 'First- and second-years must read Ministry hazard ratings at a glance before approaching any paddock, burrow, or Forbidden Forest boundary.',
          warmupPrompt: {
            question: 'What does a single X rating tell you about a creature’s temperament and danger level?',
            answer: 'It means the creature is classified as boring and virtually harmless, requiring no special protective spells or specialist training.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Classification Scale',
              command: '/me chalks five bold tiers onto the field slate, pairing Flobberworms at the bottom with Dragons at the peak.',
            },
          ],
          points: [
            {
              heading: 'X & XX Everyday Care',
              detail: 'A single X marks a creature so placid it is officially labeled boring—such as the mucus-producing Flobberworm—while XX designates harmless beasts that can be safely kept or domesticated, like the affectionate Puffskein. Even at these gentle tiers, routine feeding and clean bedding remain essential to keeping creatures healthy.',
            },
            {
              heading: 'XXX Competent Wizard Standard',
              detail: 'A XXX rating signals that any reasonably trained wizard should manage the beast without calamity, yet carelessness still carries real consequences. Treasure-hunting Nifflers and venomous Streelers sit here because they do not hunt humans, though they will wreck furniture or blister bare skin in seconds.',
            },
            {
              heading: 'XXXX Respect Over Aggression',
              detail: 'Four X’s warn that a creature is dangerous and demands specialist knowledge, skilled handling, or formal Ministry licensing. Crucially, beings and beasts such as Centaurs, Merpeople, and Unicorns carry XXXX not because they are bloodthirsty, but out of reverence for their intellect, sanctity, and fierce independence.',
            },
            {
              heading: 'XXXXX Untrainable Apex Peril',
              detail: 'The highest tier, XXXXX, identifies known wizard-killers that are impossible to train or domesticate under any ordinary circumstance. Acromantulas, Basilisks, Chimaeras, and adult Dragons occupy this bracket, where survival depends on strict avoidance, legal containment, or exact counter-measures.',
            },
          ],
          pitfall: {
            mistake: 'Assuming every XXXX creature is violent or bloodthirsty simply because it sits one tier below XXXXX.',
            correction: 'Check why a creature holds XXXX—many earn it through ancient magical status, extreme shyness, or the high respect wizards owe them rather than hostility.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Call Specimen Names',
              command: '/me holds up painted creature cards one by one across the meadow rail and prompts students to signal the Ministry rating.',
            },
            {
              label: 'Verify Finger Signals',
              command: '/me paces along the line of students, nodding at steady five-finger signals and pausing to clarify tricky XXXX ratings.',
            },
          ],
          activityTitle: 'Five-Finger Ministry Rating Drill',
          setup: 'Students stand in a semicircle along the paddock fence while the professor draws specimen cards from a leather satchel for rapid hazard assessment.',
          steps: [
            'As the professor calls out Flobberworm, Hippogriff, Unicorn, Niffler, and Dragon, raise one to five fingers cleanly at shoulder height to show the X rating.',
            'On the professor’s nod, turn to a partner and state in one sentence what gear or conduct that finger count demands before stepping closer.',
            'For any XXXX card—such as Unicorn or Centaur—explain aloud whether the rating stems from physical peril, specialist respect, or both.',
          ],
          stretchChallenge: 'Predict the rating of a creature you have never met yet—a Graphorn or a Diricawl—using only a two-sentence field description read aloud by the professor.',
        },
        closing: {
          meCommands: [
            {
              label: 'Clasp Field Guide',
              command: '/me snaps the brass clasp shut on the Beast Registry guide and stacks the five rating placards neatly beside the gatepost.',
            },
          ],
          reviewQA: [
            {
              question: 'Why are Unicorns rated XXXX even though they are gentle and non-aggressive?',
              answer: 'They require specialist knowledge and deep respect; harming or mishandling a Unicorn carries grave magical and moral peril.',
            },
            {
              question: 'Which rating applies to a creature a competent Hogwarts graduate can handle, yet not a careless beginner?',
              answer: 'XXX—capable wizards manage them safely, provided they follow proper containment and protective rules.',
            },
          ],
          homework: 'Copy out the X-to-XXXXX scale in your field journal and list two canon creatures under every single tier.',
          takeaway: 'Knowing how many X’s stand beside a creature’s name tells you whether to bring lettuce, patience, or an urgent retreat.',
        },
      },
      {
        id: 'be-12-2',
        title: 'Low-Risk Care: Flobberworms, Bowtruckles & Puffskeins',
        canon: 'Ministry Beast Registry · X & XX Care',
        opening: {
          meCommands: [
            {
              label: 'Arrange Timber Rail Props',
              command: '/me sets shredded lettuce, plump woodlice, and a soft bristle grooming brush neatly along the timber rail beside three wicker crates.',
            },
            {
              label: 'Tap Bark Gently',
              command: '/me taps a mossy oak branch twice with a knuckle until two twig-like Bowtruckles peek between the leaves.',
            },
          ],
          hook: 'Low-risk never means zero rules, and nothing teaches that faster than watching a tiny green Bowtruckle bare its razor fingers at a careless thumb. Even in our calmest paddocks, respectful hands decide whether you leave smiling with a humming Puffskein or sprinting to the Hospital Wing with a scratched eyelid.',
          context: 'First- and second-years build everyday husbandry habits on X and XX creatures long before they ever stand near claws, fangs, or fire.',
          warmupPrompt: {
            question: 'What one mistake can actually kill a sturdy, mucus-producing Flobberworm?',
            answer: 'Overfeeding it—stuffing a Flobberworm with too much shredded lettuce is practically the only way to harm it.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Offer Woodlouse Peaceably',
              command: '/me lowers an open palm holding two wriggling woodlice near the base of the oak bough without touching the bark.',
            },
          ],
          points: [
            {
              heading: 'Flobberworm Minimalist Diet',
              detail: 'Rated X, the ten-inch brown Flobberworm moves scarcely at all and produces thick mucus prized for thickening potions. They thrive in damp ditches on modest portions of shredded lettuce, and overfeeding them is the chief blunder that ruins their sluggish health.',
            },
            {
              heading: 'Bowtruckle Wand-Tree Guardians',
              detail: 'Rated XX, Bowtruckles look like animated twigs with bark-brown eyes and inhabit only trees yielding wand-quality wood. Though shy and peaceful while undisturbed, they leap straight for the eyes with sharp long fingers if anyone threatens their home tree without offering woodlice or fairy eggs first.',
            },
            {
              heading: 'Puffskein Humming Companions',
              detail: 'Custard-colored, spherical Puffskeins carry a XX rating and emit a low, soothing hum whenever brushed or scratched gently beneath their fluff. They have no natural malice toward wizards, happily rolling about dormitories as low-maintenance companions.',
            },
            {
              heading: 'Scavenger Tongue Habits',
              detail: 'Beneath all that soft fur hides a remarkably long, thin pink tongue that darts out to snatch leftover table scraps, stray spiders, and—notoriously—the bogies of soundly sleeping wizards. Keeping Puffskein bedding clean and checking blankets at bedtime spares first-years unwelcome midnight surprises.',
            },
          ],
          pitfall: {
            mistake: 'Grabbing a wand-wood branch bare-handed or dumping an entire head of lettuce into a Flobberworm trough.',
            correction: 'Present woodlice on an open palm to earn a Bowtruckle’s trust before touching bark, and measure Flobberworm greens sparingly.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Open Care Stations',
              command: '/me opens three low wooden care stations—a damp slate tray, a potted twig branch, and a velvet Puffskein cushion.',
            },
            {
              label: 'Coach Hand Posture',
              command: '/me circles behind the stations, reminding students to keep fingers flat and movements slow beside the Bowtruckle twig.',
            },
          ],
          activityTitle: 'Gentle Hands Three-Station Rotation',
          setup: 'Small groups rotate through three safe care stations on the lawn, practicing quiet voices, measured portions, and polite bribery.',
          steps: [
            'At the Flobberworm tray, pinch only two small strips of shredded lettuce per worm and record its sluggish response.',
            'At the Bowtruckle branch, hold two mock woodlice on a flat, steady palm while keeping eyes guarded and movements unhurried until the guardian accepts the peace offering.',
            'At the Puffskein cushion, draw the soft brush smoothly with the grain of the fur while listening for a steady, contented hum.',
          ],
          stretchChallenge: 'Explain to a partner how you would harvest a single wand-wood twig for Ollivander without provoking an entire colony of nested Bowtruckles.',
        },
        closing: {
          meCommands: [
            {
              label: 'Latch Wicker Crates',
              command: '/me settles the humming Puffskeins back into lined wicker baskets and covers the damp lettuce tray with woven sacking.',
            },
          ],
          reviewQA: [
            {
              question: 'What peace offering should you carry in your pocket before approaching a wand-wood tree?',
              answer: 'Plump woodlice or fairy eggs to distract and politely appease any resident Bowtruckle.',
            },
            {
              question: 'Why do Puffskeins make ideal XX starter pets, aside from one comical nocturnal habit?',
              answer: 'They are affectionate, easy to groom, and eat household spiders—though their long pink tongues also fish for sleeping wizards’ bogies.',
            },
          ],
          homework: 'Draw a three-column care chart comparing diet, housing, and handling warnings for Flobberworms, Bowtruckles, and Puffskeins.',
          takeaway: 'Gentle creatures still enforce firm boundaries, and good keepers always bring patience before reaching in.',
        },
      },
      {
        id: 'be-12-3',
        title: 'Nifflers & Kneazles',
        canon: 'Ministry Beast Registry · Rating XXX',
        opening: {
          meCommands: [
            {
              label: 'Empty Cloak Pockets',
              command: '/me turns out empty cloak pockets playfully and drops a brass pocket watch into a locked oak box before unlatching the pen.',
            },
            {
              label: 'Whistle for Kneazle',
              command: '/me gives a soft two-note whistle, prompting a spotted, lion-tailed Kneazle to hop onto the gatepost and eye the class.',
            },
          ],
          hook: 'Before anyone steps one boot inside this paddock, check your sleeves for Galleons, silver buckles, and shiny badge pins—unless you want a furry burglar stuffing them into an impossible belly pouch. Beside him sits a very different XXX creature, one with tufted ears that can tell an honest student from a schemer in three heartbeats.',
          context: 'Learning the difference between treasure-driven mischief and sharp feline judgment helps younger students choose safe companions and protect their belongings.',
          warmupPrompt: {
            question: 'Why do goblin treasure-hunters prize Nifflers despite the chaos they cause inside homes?',
            answer: 'Nifflers have an uncanny nose for buried gold and precious stones, excavating treasures effortlessly without missing a single coin.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Toss Leprechaun Coin',
              command: '/me flicks a gleaming brass button across the turf, watching the sleek black Niffler dive headfirst to pouch it.',
            },
          ],
          points: [
            {
              heading: 'Niffler Burrowing Instinct',
              detail: 'Fluffy, black-furred, and long-snouted, British Nifflers burrow deep underground and possess an enchanted pouch on their bellies that holds far more loot than seems possible. Though gentle and affectionate toward keepers who feed them, they tear carpets, upholstery, and floorboards to splinters chasing any glint of metal.',
            },
            {
              heading: 'Indoor Hazard Warning',
              detail: 'Because a Niffler cannot resist watches, teeth fillings, silverware, or belt buckles, the Ministry strongly discourages keeping one inside a house or Hogwarts dormitory. Leave them in open dirt pits with safe buried copper tokens rather than near trunks or common-room hearths.',
            },
            {
              heading: 'Kneazle Character Radar',
              detail: 'Rated XXX, Kneazles resemble small spotted cats with oversized ears and tufted, lion-like tails. They boast high intelligence, uncanny navigational sense, and a sharp instinct for spotting suspicious, deceitful, or untrustworthy visitors on sight.',
            },
            {
              heading: 'Loyal Feline Hybrids',
              detail: 'Unlike Nifflers, Kneazles make fiercely devoted household guardians once bonded and readily interbreed with ordinary domestic cats—as seen in half-Kneazles like Crookshanks. They do require a Ministry license when purebred, ensuring owners understand their sharp minds and protective streak.',
            },
          ],
          pitfall: {
            mistake: 'Leaving brass uniform buttons, Sickles, or wristwatches exposed around a loose Niffler, or assuming a Kneazle hisses at strangers without reason.',
            correction: 'Stow every shiny trinket in a latched pouch before opening a Niffler pen, and pay close attention whenever a Kneazle flattens its ears at someone new.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Hide Copper Tokens',
              command: '/me buries six dull copper tokens beneath loose topsoil in the sandbox while keeping shiny silver safely locked away.',
            },
            {
              label: 'Observe Pocket Check',
              command: '/me walks down the student row holding a brass tray to collect stray pins and coins before the treasure search begins.',
            },
          ],
          activityTitle: 'Dormitory Guardian Debate & Pocket Sweep',
          setup: 'Students perform a full shiny-object pocket sweep, then debate in pairs which XXX creature belongs in a wizard’s home versus an outdoor expedition.',
          steps: [
            'Check cuffs, collars, and pockets with a partner, placing any watches, coins, or shiny badges onto the safe wooden tray.',
            'Watch the Niffler root through the sandbox for buried copper tokens, noting how quickly it tunnels and inspects bright edges.',
            'Debate for sixty seconds with your partner: would you rather trust a Niffler or a Kneazle to guard your dormitory trunk, and why?',
          ],
          stretchChallenge: 'Draft a quick three-rule safety sign for a wizard jeweler who insists on keeping a Niffler on staff for mining.',
        },
        closing: {
          meCommands: [
            {
              label: 'Retrieve Brass Tray',
              command: '/me ticks off every returned watch and badge from the brass tray and nudges the Niffler gently back toward its straw burrow.',
            },
          ],
          reviewQA: [
            {
              question: 'Why does the Ministry warn wizards against keeping Nifflers as indoor house pets?',
              answer: 'Their obsessive pursuit of anything shiny leads them to shred furniture, curtains, and walls until every coin or trinket is recovered.',
            },
            {
              question: 'What special talent makes a Kneazle—or half-Kneazle cat—valuable to its owner?',
              answer: 'Kneazles instinctively detect suspicious or untrustworthy people and guide lost companions safely home.',
            },
          ],
          homework: 'Write a short side-by-side comparison listing habitat, temperament, and one Ministry rule for both Nifflers and Kneazles.',
          takeaway: 'A Niffler finds what glitters in the dirt, while a Kneazle sees straight through what glitters in a stranger’s smile.',
        },
      },
      {
        id: 'be-12-4',
        title: 'Porlocks & Horse Guardians',
        canon: 'Ministry Beast Registry · Rating XX · Dorset & Ireland',
        opening: {
          meCommands: [
            {
              label: 'Lower Voice at Stall',
              command: '/me raises one finger to his lips and steps silently toward a straw-lined paddock stall beside a calm chestnut mare.',
            },
            {
              label: 'Point to Straw Nest',
              command: '/me gestures toward a subtle hollow tucked deep inside the golden hay where two tiny cloven hooves peek out.',
            },
          ],
          hook: 'Tucked deep inside the warm straw beside the healthiest horses in Britain sleeps a shaggy little guardian barely two feet tall. Most wizards pass right through a stable without ever spotting a Porlock—and if you frighten one out of the rafters, the horses will know it before you do.',
          context: 'First- and second-years learn stable quietness early, because rushing noisily into an animal’s shelter undermines trust with every equine creature at Hogwarts.',
          warmupPrompt: {
            question: 'Which creature’s welfare is a Porlock instinctively devoted to protecting?',
            answer: 'Horses—Porlocks spend their entire lives guarding herds and keeping magical and Muggle steeds calm and healthy.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Set Oats Outside',
              command: '/me sets a shallow bucket of oats three paces outside the stall door rather than crowding the hay bed.',
            },
          ],
          points: [
            {
              heading: 'Dorset & Irish Roots',
              detail: 'Porlocks are native to Dorset in England and southern Ireland, dwelling across rural pastures and drafty farm barns. Standing roughly two feet high, they are covered in coarse shaggy fur, sport large upturned noses, and walk gracefully upon small cloven hooves.',
            },
            {
              heading: 'Extreme Human Shyness',
              detail: 'Rated XX, Porlocks hold zero aggression toward wizards yet distrust human company so deeply that they vanish into haylofts or manger straw at the first creak of boots. Forcing light into their hiding spots only stresses them into fleeing the stable altogether.',
            },
            {
              heading: 'Natural Herd Calmers',
              detail: 'Though Porlocks feed only on grass, their steady presence works wonders on high-strung foals, Abraxans, and Winged Horses. Stables sheltered by a resident Porlock report fewer night panics, steadier coats, and healthier colts.',
            },
            {
              heading: 'Hands-Off Nest Etiquette',
              detail: 'A wise keeper never pokes through deep bedding with a pitchfork without calling out softly first, nor ever disturbs a Porlock’s woven straw nest. Leaving fresh hay undisturbed in dark corners honors the guardian while keeping the whole barn peaceful.',
            },
          ],
          pitfall: {
            mistake: 'Bursting loudly into a stable, banging stall latches, or raking blindly through deep corner straw.',
            correction: 'Pause at the doorway, keep boots quiet, and leave corner hay heaps untouched so the Porlock remains secure beside its horses.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Mark Silent Path',
              command: '/me lays soft burlap strips along the cobblestone aisle to mark a quiet approach path toward the mock stable.',
            },
            {
              label: 'Listen for Footsteps',
              command: '/me stands near the stall latch with eyes closed, raising a hand whenever a student’s footsteps scrape or bang too loudly.',
            },
          ],
          activityTitle: 'Quiet Stable Entry Walkthrough',
          setup: 'Students approach the mock stable stall two at a time as if carrying fresh water and oats without waking a sleeping Porlock in the corner hay.',
          steps: [
            'Pause at the threshold for three slow breaths, keeping voices hushed and lanterns dimmed.',
            'Walk heel-to-toe along the aisle to set down the water pail smoothly without clanking metal handles.',
            'Step backward slowly without poking or peering into the corner straw nest, then close the latch softly.',
          ],
          stretchChallenge: 'Name two signs inside a stable—without ever seeing the Porlock itself—that tell an attentive keeper a Porlock has moved in.',
        },
        closing: {
          meCommands: [
            {
              label: 'Draw Stable Latch',
              command: '/me slides the wooden stall bar gently home without a click and dims the lantern along the paddock wall.',
            },
          ],
          reviewQA: [
            {
              question: 'Where in Britain and Ireland do Porlocks naturally live?',
              answer: 'Across Dorset in southern England and throughout southern Ireland.',
            },
            {
              question: 'Why should keepers never poke around or clear out a Porlock’s nest in the straw?',
              answer: 'Disturbing their shelter drives the shy guardian away, robbing the horses of the calm, healthy presence that protects them.',
            },
          ],
          homework: 'Write three inches of parchment describing Porlock appearance, diet, and three rules for peaceful stable etiquette.',
          takeaway: 'The quietest corner of the barn often holds the best guardian a horse could ask for—leave it in peace.',
        },
      },
      {
        id: 'be-12-5',
        title: 'Mooncalves & Full-Moon Dances',
        canon: 'Ministry Beast Registry · Rating XX · Silver Dung Harvest',
        opening: {
          meCommands: [
            {
              label: 'Raise Silver Phial',
              command: '/me tilts a stoppered crystal phial so pale silver Mooncalf dung catches the morning light above the desk.',
            },
            {
              label: 'Unroll Lunar Chart',
              command: '/me unrolls a chalk-blue lunar calendar showing the single bright circle of the full moon ringed in silver ink.',
            },
          ],
          hook: 'If you ever wake before dawn on the morning after a full moon and creep quietly to the edge of an open wheat field, you might catch a sight Muggles have argued over for centuries. Four spindly legs, huge round eyes on top of a smooth grey head—and a dance so intricate it leaves geometric rings pressed flat in the crops.',
          context: 'First- and second-years connect magical creatures to Herbology and Muggle secrecy early, seeing how one shy creature shapes both gardens and headlines.',
          warmupPrompt: {
            question: 'On which exact phase of the lunar cycle do Mooncalves emerge from their burrows?',
            answer: 'Only during the full moon, remaining hidden underground throughout the rest of the month.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Spiral Diagram',
              command: '/me traces a neat geometric spiral across a tray of pale sand to mirror a Mooncalf courtship pattern.',
            },
          ],
          points: [
            {
              heading: 'Shy Burrow Dwellers',
              detail: 'Rated XX, the Mooncalf is a gentle, smooth-skinned creature with pale grey hide, four flat splayed feet, and round bulging eyes perched atop its head. Deeply shy of daylight and loud crowds, it spends every day—and every dark moon—tucked safely below turf.',
            },
            {
              heading: 'Full-Moon Hind-Leg Dances',
              detail: 'Only beneath the bright silver glow of a full moon do Mooncalves emerge into secluded meadows and grain fields. Rising gracefully onto their hind legs, they perform complex synchronized dances believed to be part of their mating ritual.',
            },
            {
              heading: 'Muggle Crop Circle Mystery',
              detail: 'All that delicate stamping flattens tall stalks of wheat and barley into sweeping spirals, rings, and overlapping crescents before dawn. Muggle newspapers invent wild explanations about weather or flying saucers, completely unaware they are looking at Mooncalf footprints.',
            },
            {
              heading: 'Pre-Sunrise Silver Dung',
              detail: 'Once the dance concludes, Mooncalves leave behind pellets of shimmering silver dung before slipping back underground. If gathered strictly before the first rays of sunrise touch the field, that dung acts as an astonishingly potent fertilizer for magical plants.',
            },
          ],
          pitfall: {
            mistake: 'Sleeping past dawn to collect Mooncalf dung, or tromping loudly into a midnight clearing with bright wand-light.',
            correction: 'Wait quietly in shadow until the dancers retreat at twilight’s edge, then harvest with wooden scoops before sunrise spoils its magic.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Scatter Chalk Rings',
              command: '/me marks three overlapping moon-dance rings in chalk across the grass and sets wooden harvesting scoops beside them.',
            },
            {
              label: 'Check Dawn Timing',
              command: '/me holds up an enchanted brass hourglass tinted amber at the bottom to signal approaching sunrise during the field harvest.',
            },
          ],
          activityTitle: 'Pre-Dawn Observation & Harvest Timing Drill',
          setup: 'Students practice silent meadow observation and timed silver-dung collection before the amber sunrise timer runs out.',
          steps: [
            'Observe the chalk dance rings from behind the treeline line, noting the direction of the footprints without crossing the circle mid-dance.',
            'Wait until the professor announces the dancers have burrowed, then step in swiftly with a wooden scoop and stoppered glass phial.',
            'Collect three mock silver pellets and seal the phial before the professor’s sunrise hourglass hits empty.',
          ],
          stretchChallenge: 'Draft a polite two-line Obliviator’s cover story explaining away a fresh crop circle to a puzzled Scottish farmer.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cork Sample Phials',
              command: '/me checks every corked glass phial for tight seals and rolls up the blue lunar calendar beside the lectern.',
            },
          ],
          reviewQA: [
            {
              question: 'What famous Muggle mystery is actually caused by Mooncalves dancing on full-moon nights?',
              answer: 'Crop circles flattened into wheat and barley fields across the countryside.',
            },
            {
              question: 'Why must keepers collect Mooncalf silver dung strictly before sunrise?',
              answer: 'Once direct sunlight hits the silver dung, its extraordinary plant-growth magic fades away.',
            },
          ],
          homework: 'Write a short field note explaining how Mooncalf fertilizer helps Herbology and why nocturnal silence protects both the herd and secrecy.',
          takeaway: 'Respect the night’s dancers from the shadows, and collect their silver gift before the first sunbeam steals it.',
        },
      },
      {
        id: 'be-12-6',
        title: 'Diricawls & Muggle "Dodos"',
        canon: 'Ministry Beast Registry · Rating XX · Mauritius',
        opening: {
          meCommands: [
            {
              label: 'Compare Bird Sketches',
              command: '/me pins a fluffy, plump Diricawl sketch beside an old Muggle museum print labeled "Extinct Mauritius Dodo."',
            },
            {
              label: 'Fluff Down Feathers',
              command: '/me opens a woven coop lid gently, revealing a round, downy bird blinking calmly from a nest of ferns.',
            },
          ],
          hook: 'Every Muggle textbook tells children a sad story about a clumsy, flightless bird on the island of Mauritius that vanished from the earth forever. Here is a delightful wizarding secret: the Dodo is alive, well, and probably laughing in a puff of feathers right behind you.',
          context: 'Young students discover how wizarding conservation works alongside the International Statute of Secrecy—sometimes by letting Muggles believe a helpful myth.',
          warmupPrompt: {
            question: 'By what magical name do wizards know the bird Muggles call the Dodo?',
            answer: 'The Diricawl—a plump, flightless bird native to the island of Mauritius.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Demonstrate Pop Escape',
              command: '/me snaps fingers beside a stuffed decoy bird wrapped in loose feathers so down bursts cleanly into the air.',
            },
          ],
          points: [
            {
              heading: 'Plump Flightless Mauritius Bird',
              detail: 'Native to Mauritius, the XX-rated Diricawl is a round-bodied, fluffy creature unable to fly on its short stubby wings. Despite looking awkward on flat ground, it is perfectly adapted to island clearings and gentle sanctuary life.',
            },
            {
              heading: 'Instantaneous Vanishing Pop',
              detail: 'Whenever startled by a predator or careless hunter, a Diricawl vanishes on the spot in a sudden puff of loose feathers and reappears safely somewhere else. Because this innate Apparition costs it no strain, fences and open-air nets rarely trouble a spooked Diricawl for long.',
            },
            {
              heading: 'Birth of the Extinction Myth',
              detail: 'Centuries ago, Muggle sailors hunted Mauritius Diricawls relentlessly, watching bird after bird disappear right before their eyes until none remained on the beaches. Believing they had wiped out an entire species, Muggles mourned the loss of the "Dodo."',
            },
            {
              heading: 'ICW Conservation Choice',
              detail: 'The International Confederation of Wizards quietly decided never to tell Muggles the truth about the Diricawl’s escape trick. Seeing the grief over losing the Dodo awakened Muggle awareness about protecting endangered wildlife—a lesson too valuable to spoil.',
            },
          ],
          pitfall: {
            mistake: 'Trying to corner or fence a nervous Diricawl with harsh netting instead of soothing its surroundings.',
            correction: 'Move slowly, speak softly, and keep open fern shelter nearby—trust holds a Diricawl in place far better than walls ever could.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Set Fern Sanctuary',
              command: '/me arranges potted island ferns around a low open pen so students can practice calm sanctuary approaches.',
            },
            {
              label: 'Signal Startle Pop',
              command: '/me claps sharply whenever a student approaches too quickly, whisking the decoy bird behind a cloak to mimic an escape pop.',
            },
          ],
          activityTitle: 'Calm Sanctuary Approach & ICW Policy Council',
          setup: 'Students practice approaching a mock Diricawl nest quietly without triggering a startle vanish, then weigh the ethics of keeping the Dodo secret.',
          steps: [
            'Approach the fern pen slowly at eye level with hands empty and steady until you can set down a dish of berries without startling the bird.',
            'If a partner claps too loudly and triggers a "vanish," reset from outside the fence and identify what startled the bird.',
            'Discuss in pairs for one minute whether the ICW made the right choice by letting Muggles think the Dodo went extinct.',
          ],
          stretchChallenge: 'Imagine a Muggle hiker accidentally glimpses a Diricawl blinking in a forest clearing—outline the quickest non-harmful containment and Obliviator handoff.',
        },
        closing: {
          meCommands: [
            {
              label: 'Lower Fern Screen',
              command: '/me settles the woven reed screen back over the coop and tidies the twin Mauritius bird prints beside the podium.',
            },
          ],
          reviewQA: [
            {
              question: 'How does a Diricawl escape danger despite having wings too small to fly?',
              answer: 'It vanishes instantaneously in a puff of feathers—essentially Apparating out of harm’s way to reappear somewhere safe.',
            },
            {
              question: 'Why did the ICW choose NOT to tell Muggles that Diricawls are still alive?',
              answer: 'Allowing Muggles to believe they caused the Dodo’s extinction sparked lasting concern for protecting other endangered wildlife.',
            },
          ],
          homework: 'Write three inches on how Diricawl sanctuaries keep birds happy without tall cages, and explain why Muggles still call them Dodos.',
          takeaway: 'You cannot cage a bird that vanishes at will—only calm trust keeps a Diricawl close, and sometimes a secret saves an entire species.',
        },
      },
      {
        id: 'be-12-7',
        title: 'Jobberknolls & Memory Feathers',
        canon: 'Ministry Beast Registry · Rating XX · Silent Until Death',
        opening: {
          meCommands: [
            {
              label: 'Lift Blue Feather',
              command: '/me holds up a shimmering speckled blue feather between thumb and forefinger so every pale spot catches the sunlight.',
            },
            {
              label: 'Quiet Perch Sign',
              command: '/me points toward a quiet wooden aviary perch where a tiny blue bird watches the class in complete silence.',
            },
          ],
          hook: 'Listen closely to that little blue bird perched by the window—you could stand beside its branch for fifty years and never hear a single chirp, whistle, or rustle of throat. Yet the moment a Jobberknoll draws its final breath, every word spoken within earshot across its entire lifetime pours back out in haunting reverse.',
          context: 'First- and second-years learn that silent creatures are not unaware creatures—an essential lesson for future potion brewers and careful speakers alike.',
          warmupPrompt: {
            question: 'At what single moment in its entire life does a Jobberknoll finally make a sound?',
            answer: 'Only at the very moment of death, when it emits one long scream containing every sound it ever heard.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Reverse Phrase',
              command: '/me writes "SECRET VAULT KEY" across the slate and reverses it letter by letter beneath a blue bird sketch.',
            },
          ],
          points: [
            {
              heading: 'Northern Silent Songbird',
              detail: 'Rated XX, the tiny speckled blue Jobberknoll inhabits northern Europe and North America, roosting peacefully in wooded glades. Throughout decades of quiet life it never utters a single peep, leading careless travelers to mistake it for an unobservant woodland finch.',
            },
            {
              heading: 'Reverse Death-Cry Archive',
              detail: 'In truth, the Jobberknoll absorbs and stores every spoken word, footstep, and melody it hears without forgetting a syllable. At death, it releases a single piercing scream that replays its entire acoustic memory backward, from its latest sound all the way back to its hatching.',
            },
            {
              heading: 'Potions of Truth & Recall',
              detail: 'Because of this uncanny capacity for flawless recall, naturally shed Jobberknoll feathers are prized by master apothecaries. They form a vital ingredient in potent Truth Serums such as Veritaserum as well as specialized Memory Potions.',
            },
            {
              heading: 'Indiscretion Around Perches',
              detail: 'Wizarding families who keep Jobberknolls near kitchen hearths or private studies sometimes learn the hard way that walls—and silent blue birds—have ears. Speaking confidential passwords or family scandals beside a roost risks broadcasting them backward years later.',
            },
          ],
          pitfall: {
            mistake: 'Assuming a silent bird ignores nearby conversation, or plucking live feathers instead of gathering molted ones.',
            correction: 'Keep sensitive secrets away from Jobberknoll roosts and collect only clean shed feathers from the aviary floor.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Hand Out Memory Cards',
              command: '/me deals short secret phrases printed on blue cards to pairs of students standing near the mock perch.',
            },
            {
              label: 'Listen to Backwards Cry',
              command: '/me leans near each pair with a cupped ear, nodding as students decode reversed spoken memories aloud.',
            },
          ],
          activityTitle: 'Backwards Echo Decoder Challenge',
          setup: 'Pairs play "speaker" and "Jobberknoll," practicing how spoken words near a silent roost return in reverse word order later.',
          steps: [
            'Student A whispers a three-to-five-word wizarding phrase clearly near the blue feather prop while Student B remains completely silent.',
            'On the professor’s cue, Student B delivers a crisp "final cry" repeating those exact words strictly in reverse order from last to first.',
            'Switch roles and check whether any careless secret—such as a vault number—would still be easy to reconstruct once flipped backward.',
          ],
          stretchChallenge: 'Name one ethical rule an apothecary should follow before purchasing shed Jobberknoll feathers from an unknown seller.',
        },
        closing: {
          meCommands: [
            {
              label: 'Store Feather Case',
              command: '/me lays the speckled blue feather back inside a velvet-lined wooden box and latches the aviary curtain softly.',
            },
          ],
          reviewQA: [
            {
              question: 'In what exact order does a dying Jobberknoll repeat every sound it has ever heard?',
              answer: 'Completely in reverse—from the very last sound it heard back to the very first.',
            },
            {
              question: 'Which two families of potions rely on Jobberknoll feathers?',
              answer: 'Truth Serums and Memory Potions.',
            },
          ],
          homework: 'Create a single-page Jobberknoll fact card noting its habitat, unique death cry, potion uses, and one secrecy warning.',
          takeaway: 'Silence does not mean forgetfulness—mind what you say near quiet wings, and treasure the feathers they leave behind.',
        },
      },
      {
        id: 'be-12-8',
        title: 'Streelers & Venomous Trails',
        canon: 'Ministry Beast Registry · Rating XXX · Color-Changing Snails',
        opening: {
          meCommands: [
            {
              label: 'Tap Slate Terrarium',
              command: '/me taps the thick slate wall of a sealed stone terrarium where a giant snail shifts from emerald to violet.',
            },
            {
              label: 'Show Scorched Plank',
              command: '/me holds up a pitted, blackened strip of oak flooring eaten half-through by a single silver trail.',
            },
          ],
          hook: 'Some eccentric wizards keep giant African snails in their parlors just to admire the hourly rainbow rippling across their shells. One glimpse at this charred oak plank tells you what happens the instant an owner forgets to latch the lid and lets a Streeler slither onto bare floorboards.',
          context: 'First- and second-years move into XXX territory here, learning why enclosure materials and protective dragon-hide boots matter just as much as creature temperament.',
          warmupPrompt: {
            question: 'How often does a healthy Streeler shift the color of its shell and body?',
            answer: 'Every hour on the hour, cycling steadily through vivid hues.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Slide Dragon-Hide Glove',
              command: '/me pulls on a heavy dragon-hide glove before lifting the slate cover half an inch to inspect the snail’s moisture.',
            },
          ],
          points: [
            {
              heading: 'Hourly Color-Shifting Giant',
              detail: 'Native to several African countries, the XXX-rated Streeler grows vastly larger than an ordinary garden snail and changes color cleanly every hour. Though slow-moving and peaceful by nature, its vivid shifting shell can mesmerize careless onlookers into leaning too close.',
            },
            {
              heading: 'Corrosive Venomous Slime',
              detail: 'Wherever a Streeler glides, it deposits a gleaming trail of venom powerful enough to shrivel grass, blister bare skin, and eat straight through unprotected floorboards. Never handle a Streeler bare-handed or step near its path without thick dragon-hide boots.',
            },
            {
              heading: 'Natural Horklump Eradicator',
              detail: 'That fierce toxicity makes Streeler venom remarkably useful in magical gardening: it is one of the very few substances capable of killing stubborn Horklumps cleanly. Gardeners sometimes guide captive Streelers carefully across infested stone beds under strict supervision.',
            },
            {
              heading: 'Enchanted Stone Enclosures',
              detail: 'Wood, wicker, and thin glass fail rapidly against Streeler slime, so responsible keepers house them exclusively inside heavy stone or slate terrariums reinforced with containment charms. Every seal must be inspected daily so no venomous trail leaks onto carpets or wooden shelves.',
            },
          ],
          pitfall: {
            mistake: 'Setting a Streeler down on wooden tables, grass lawns you wish to keep, or lifting one without dragon-hide protection.',
            correction: 'Confine every Streeler to charmed slate or stone enclosures and wear full dragon-hide gloves and boots during cleaning.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lay Habitat Materials',
              command: '/me sets four sample materials—oak wood, woven reed, thin glass, and thick carved slate—across the demonstration bench.',
            },
            {
              label: 'Inspect Safety Gear',
              command: '/me checks each student’s imaginary boot and glove checklist as pairs design a safe Streeler paddock.',
            },
          ],
          activityTitle: 'Venom-Proof Terrarium Inspection',
          setup: 'Pairs examine four building samples and design a spill-proof enclosure sketch capable of housing a giant Streeler safely indoors.',
          steps: [
            'Reject the unsafe materials (oak, reed, and thin glass) and explain aloud why each fails against acidic Streeler slime.',
            'Sketch a top-down slate terrarium with double-latched drainage channels and a dedicated Horklump-clearing sand tray.',
            'Call out the three mandatory pieces of protective gear you must put on before lifting the slate lid for feeding.',
          ],
          stretchChallenge: 'Describe a safe, non-wasteful way a Hogwarts groundskeeper could use a single Streeler to clear Horklumps near Greenhouse Three without harming nearby Mandrake beds.',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal Stone Lid',
              command: '/me lowers the heavy slate cover tightly over the Streeler terrarium and wipes the bench with neutralizing damp cloth.',
            },
          ],
          reviewQA: [
            {
              question: 'Which stubborn garden pest is Streeler venom specifically used to eliminate?',
              answer: 'Horklumps—pink, bristly mushroom-like pests that overrun neglected magical gardens.',
            },
            {
              question: 'Why must Streelers never be kept in wooden boxes or loose inside cottages?',
              answer: 'Their trails are so venomous they burn straight through wood, shrivel vegetation, and injure unprotected skin.',
            },
          ],
          homework: 'Draw a labeled cross-section of a Streeler stone terrarium showing safe lid latches, slate walls, and keeper protective gear.',
          takeaway: 'Beauty and peril often travel in the same shell—lock the stone lid tight and respect every drop of the trail.',
        },
      },
      {
        id: 'be-12-9',
        title: 'Crup Care & Muggle Law',
        canon: 'Ministry Beast Registry · Rating XXX · Forked-Tail Terriers',
        opening: {
          meCommands: [
            {
              label: 'Pin Terrier Diagram',
              command: '/me pins a lively ink sketch of a Jack Russell-like terrier sporting an unmistakable forked tail onto the paddock board.',
            },
            {
              label: 'Rattle Biscuit Tin',
              command: '/me shakes a brass biscuit tin gently, drawing eager tail-wags from a playful brown-and-white Crup pup behind the rail.',
            },
          ],
          hook: 'At first glance, you might swear this cheerful little terrier wandered straight out of a Muggle village lane—until it turns around and wags a twin-forked tail. Keep one of these loyal pups carelessly near Muggle neighbors, and you will learn fast why wizarding law watches Crups far closer than ordinary hounds.',
          context: 'First- and second-years discover that caring for magical pets also means upholding Ministry licensing laws and protecting the Statute of Secrecy.',
          warmupPrompt: {
            question: 'What single physical feature instantly sets a purebred Crup apart from a Muggle Jack Russell terrier?',
            answer: 'Its distinctive forked tail.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Hold Ministry Form',
              command: '/me holds up a crisp parchment Crup License stamped by the Committee for the Disposal of Dangerous Creatures.',
            },
          ],
          points: [
            {
              heading: 'Fiercely Wizard-Loyal Breed',
              detail: 'Bred by wizards, Crups resemble sturdy Jack Russell terriers and adore magical folk with boundless devotion. They remain energetic, playful, and quick to learn simple household commands from witches and wizards.',
            },
            {
              heading: 'Hostility Toward Muggles',
              detail: 'That same fierce loyalty turns sharply hostile whenever a Crup catches the scent of a Muggle, leading to barking, snapping, and ankle-nipping chases. Because of this aggression and their obvious magical tail, they carry a firm XXX classification.',
            },
            {
              heading: 'Six-to-Eight-Week Tail Law',
              detail: 'Under strict Ministry regulation, every Crup owner must obtain an official license proving they live clear of dense Muggle towns and pass a basic competency check. Owners are further required to painlessly remove the forked tail with a Severing Charm when the pup is six to eight weeks old.',
            },
            {
              heading: 'Iron-Clad Scavenger Diet',
              detail: 'Crups possess cast-iron stomachs and will cheerfully devour almost anything left within reach—from kitchen scraps and garden gnomes to stray socks and old rubber tires. Locking up potion scraps and yard clutter prevents both tummy trouble and messy chases.',
            },
          ],
          pitfall: {
            mistake: 'Taking an unlicensed, forked-tail Crup out near Muggle streets or leaving toxic herbs within chewing reach.',
            correction: 'Complete Ministry licensing first, ensure the painless tail charm is performed on schedule at six to eight weeks, and walk Crups only in wizarding spaces.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Distribute Mock Licenses',
              command: '/me hands blank parchment Crup inspection cards to pairs acting as Ministry license officers and hopeful young owners.',
            },
            {
              label: 'Question New Owners',
              command: '/me strolls between pairs, posing tricky hypothetical questions about Muggle footpaths and garden gnome diets.',
            },
          ],
          activityTitle: 'Ministry Crup License Interview',
          setup: 'Pairs roleplay a five-question Ministry licensing check before a young wizard is permitted to take a Crup pup home.',
          steps: [
            'The officer asks where the owner lives and confirms whether any Muggle neighbors share gardens or footpaths nearby.',
            'The hopeful owner states the exact age window—six to eight weeks—for painlessly removing the forked tail and explains why.',
            'Both partners name two hazardous household or garden items to lock away from a Crup that eats nearly everything, then swap roles.',
          ],
          stretchChallenge: 'How would you safely calm and relocate a stray, un-charmed Crup spotted barking outside a Muggle post office without alarming passersby?',
        },
        closing: {
          meCommands: [
            {
              label: 'Toss Gnome Toy',
              command: '/me tosses a stuffed leather gnome toy across the straw bed so the eager Crup pup bounds happily back into its kennel.',
            },
          ],
          reviewQA: [
            {
              question: 'Why does the Ministry mandate removing a Crup’s forked tail at six to eight weeks?',
              answer: 'To prevent Muggles from spotting an unmistakably magical creature and breaching the International Statute of Secrecy.',
            },
            {
              question: 'How do Crups behave toward Muggles compared with magical folk?',
              answer: 'They are devoted and affectionate toward wizards, yet fiercely aggressive and suspicious toward Muggles.',
            },
          ],
          homework: 'Write a short licensing checklist covering Crup diet, behavior around Muggles, and the exact Ministry requirements for legal ownership.',
          takeaway: 'Loving a magical dog means obeying the laws that protect both your pet and the wizarding secret.',
        },
      },
      {
        id: 'be-12-10',
        title: 'Fairies & Clabberts',
        canon: 'Ministry Beast Registry · Rating XX · Woodland Pests & Alarms',
        opening: {
          meCommands: [
            {
              label: 'Compare Woodland Prints',
              command: '/me pins a glittering woodland Fairy illustration right beside a smooth green American Clabbert clinging to a branch.',
            },
            {
              label: 'Shake Fairy Glass',
              command: '/me lifts a small screened jar where two irritable tiny Fairies preen their wings and scowl at their own reflections.',
            },
          ],
          hook: 'One of these XX creatures loves sparkling on Yule garlands so much it forgets its own temper, while the other wears a built-in alarm lamp right between its eyes. Put Fairies and Clabberts side by side, and you will see why pretty wings never equal good sense—and why glowing foreheads once broke international law.',
          context: 'Closing out their foundational year band, first- and second-years compare decorative British pests with regulated American tree-dwellers to sharpen judgment.',
          warmupPrompt: {
            question: 'What happens to the pustule on a Clabbert’s forehead when danger approaches?',
            answer: 'It swells and flashes a vivid scarlet warning light visible across the trees.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tap Red Lantern',
              command: '/me flicks a red glass lantern on briefly beside the Clabbert chart to imitate a startled forehead flash.',
            },
          ],
          points: [
            {
              heading: 'Vain & Quarrelsome Fairies',
              detail: 'Rated XX, British Fairies stand only one to five inches tall with insect-like wings glowing white, blue, or gold. They possess tiny intellects, prickly tempers, and overwhelming vanity—making them completely useless as spell helpers despite eagerly posing as living Yule tree ornaments.',
            },
            {
              heading: 'Fairy Bite & Nesting Habits',
              detail: 'Living in woodland glades and meadows, Fairies lay up to fifty eggs on leaf undersides and spend hours bickering or dodging Augureys. Though weak overall, a cornered Fairy will bite sharply with razor-tiny teeth, meaning keepers always handle trees softly.',
            },
            {
              heading: 'Smooth Tree-Dwelling Clabberts',
              detail: 'Native to the southern United States, the Clabbert looks like a cross between a sleek frog and an agile monkey, with webbed digits for leaping between branches. Its mottled green skin helps it blend effortlessly into mossy cypress canopies.',
            },
            {
              heading: 'Banned Muggle-Alarm Yards',
              detail: 'In the middle of a Clabbert’s forehead sits a large pustule that flashes bright scarlet whenever danger nears—including approaching Muggles. American wizards once kept Clabberts in front yards as living burglar alarms until the ICW imposed steep fines to protect the Statute of Secrecy.',
            },
          ],
          pitfall: {
            mistake: 'Expecting Fairies to carry messages reliably, or placing Clabberts in outdoor gardens as decorative warning beacons.',
            correction: 'Treat Fairies strictly as vain woodland wildlife—never assistants—and respect ICW bans against using Clabberts for public security.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Read Scenario Cards',
              command: '/me pulls two woodland scenario slips from a pocket and reads out loud for pairs to classify.',
            },
            {
              label: 'Circulate Comparison Charts',
              command: '/me walks past the meadow benches, scanning students’ quick comparison notes for accurate ICW and habitat details.',
            },
          ],
          activityTitle: 'Pests vs. Alarms Case Study Sort',
          setup: 'Pairs sort four real-world wizarding blunders—two involving Fairies and two involving Clabberts—and identify the canon rule broken in each.',
          steps: [
            'Read each pair’s scenario slip aloud: e.g., inviting Fairies to guard a potion shelf, or hanging a Clabbert cage beside a front porch.',
            'Name whether the mistake stems from Fairy vanity and low intellect or from violating ICW Muggle-secrecy fines.',
            'Swap slips with another pair and propose one lawful, humane fix for each woodland encounter.',
          ],
          stretchChallenge: 'Why might a Muggle neighbor notice a yard Clabbert even faster than an ordinary garden gnome?',
        },
        closing: {
          meCommands: [
            {
              label: 'Release Jar Screen',
              command: '/me unlatches the screened jar near the edge of the hedge, letting the bickering Fairies flutter back into the leaves.',
            },
          ],
          reviewQA: [
            {
              question: 'Why do Fairies make dreadful magical helpers despite their pretty wings?',
              answer: 'They are vain, quarrelsome, and dim-witted, caring far more about preening than following instructions.',
            },
            {
              question: 'Why did the ICW fine American wizards for keeping Clabberts in their gardens?',
              answer: 'Their flashing scarlet forehead pustules drew Muggle attention and violated international secrecy rules.',
            },
          ],
          homework: 'Make a two-sided comparison sheet contrasting Fairies and Clabberts across region, temperament, special feature, and Ministry rules.',
          takeaway: 'Never mistake sparkle for sense or flashing lights for lawful security—respect every woodland creature in its proper home.',
        },
      },
    ],
    y34: [
      {
        id: 'be-34-1',
        title: 'Hippogriff Etiquette',
        canon: 'Ministry Beast Registry · Rating XXX · Pride & Bowing',
        opening: {
          meCommands: [
            {
              label: 'Step With Open Palms',
              command: '/me steps slowly toward the paddock rail with palms open and eyes fixed steadily ahead on an imaginary creature.',
            },
            {
              label: 'Demonstrate Deep Bow',
              command: '/me executes a slow, formal bow from the waist without blinking wildly, holding the posture until an imaginary beak dips.',
            },
          ],
          hook: 'Stand beside a Hippogriff’s paddock for ten seconds and you learn two truths fast: Hippogriffs are among the grandest creatures on earth, and insulting one earns you the shortest route straight to the Hospital Wing Matron. Half eagle, half horse, and fiercely proud, a Hippogriff decides within three heartbeats whether you deserve to breathe near its feathers.',
          context: 'Third- and fourth-years enter O.W.L.-track fieldwork where body language, eye discipline, and restraint determine physical safety.',
          warmupPrompt: {
            question: 'Why must you avoid blinking excessively while holding a Hippogriff’s gaze?',
            answer: 'Rapid blinking looks shifty or untrustworthy to a Hippogriff, which can trigger defensive hostility.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Protocol Steps',
              command: '/me chalks three sequential arrows on the paddock board: Gaze, Bow, Wait—with "Retreat Slowly" underlined beside them.',
            },
          ],
          points: [
            {
              heading: 'Steady Unblinking Eye Contact',
              detail: 'Before taking a single stride toward a Hippogriff, pause at a respectful distance and meet its sharp amber eyes cleanly. Avoid fidgeting, darting glances, or rapid blinking, all of which signal nervousness or sly intent to a proud predator.',
            },
            {
              heading: 'The Formal Bowing Compact',
              detail: 'Keep your gaze steady while bending into a deep, unhurried bow, showing clear respect for the creature’s dignity. Wait completely still until the Hippogriff judges your manners; if it folds its knees and dips its head back, permission to approach is granted.',
            },
            {
              heading: 'What to Do If Refused',
              detail: 'If a Hippogriff remains upright, ruffles its wings, or clicks its steel-hard beak, never push forward or repeat the bow impatiently. Keep facing the creature calmly and back away step by step until clear of the paddock perimeter.',
            },
            {
              heading: 'Zero Mockery or Sudden Moves',
              detail: 'Never shout, laugh loudly, slap a saddle, or throw food at a Hippogriff—their razor talons can shred armor and snap bone in one swipe. Once accepted, stroke the feathered neck gently and speak in an even, calm voice.',
            },
          ],
          pitfall: {
            mistake: 'Striding straight up to pet a Hippogriff’s beak before it bows back, or turning your back to run when refused.',
            correction: 'Hold steady eye contact, wait for the clear return bow, and back away facing forward slowly if permission is withheld.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pair Hippogriff Roles',
              command: '/me divides the meadow into facing pairs, assigning one student to judge posture as the proud Hippogriff.',
            },
            {
              label: 'Evaluate Eye Discipline',
              command: '/me walks between facing pairs, gently tapping any student whose gaze drops or who steps forward before receiving a bow.',
            },
          ],
          activityTitle: 'Silent Eye-Contact & Bowing Court',
          setup: 'Pairs face each other across three paces of grass: one acts as a proud Hippogriff judging manners, while the other performs the full approach protocol.',
          steps: [
            'The visitor steps forward slowly with open hands, holds steady eye contact without blinking wildly, and sinks into a deep bow.',
            'The "Hippogriff" waits two seconds, then either returns a clear nod-and-bow (allowing one gentle imaginary neck stroke) or flares elbows to refuse.',
            'If refused, the visitor backs away smoothly without turning their back; swap roles and critique posture cleanly.',
          ],
          stretchChallenge: 'What should a keeper do if a classmate panics beside you and yells loudly at a Hippogriff whose bow you just earned?',
        },
        closing: {
          meCommands: [
            {
              label: 'Toss Ferret Bucket',
              command: '/me sets a covered tin pail of dead ferrets quietly inside the paddock gate and fastens the iron chain.',
            },
          ],
          reviewQA: [
            {
              question: 'What is the ONLY safe response if a Hippogriff refuses to return your bow?',
              answer: 'Maintain calm posture, do not step closer, and back away slowly while keeping the creature in view.',
            },
            {
              question: 'Why must nobody ever mock, shout at, or rush a Hippogriff?',
              answer: 'They are fiercely proud creatures whose steel-strong talons and beaks inflict severe, bone-breaking injuries on anyone who insults them.',
            },
          ],
          homework: 'Write out the five-step Hippogriff approach sequence from memory and explain why each step prevents injury.',
          takeaway: 'Earn the bow before you earn the trust—pride demands patience, and patience keeps every limb whole.',
        },
      },
      {
        id: 'be-34-2',
        title: 'Unicorns & Thestrals',
        canon: 'Ministry Beast Registry · Rating XXXX · Equine Lore',
        opening: {
          meCommands: [
            {
              label: 'Compare Equine Profiles',
              command: '/me lays a tuft of pale silver Unicorn hair beside a charcoal sketch of a sleek, bat-winged Thestral on the field table.',
            },
            {
              label: 'Set Raw Meat Bucket',
              command: '/me places a covered wooden pail near the edge of the Forbidden Forest path, keeping quiet beside the treeline.',
            },
          ],
          hook: 'One shines pure pearlescent white in the deepest glade and lets golden foals trot only toward gentle hands; the other stands skeletal black, bat-winged, and invisible to half the world. Yet both of Hogwarts’ noblest equine beasts share the same unfair burden: wizards fear the shadows around one and covet the blood of the other.',
          context: 'O.W.L.-track students separate tavern superstition from genuine magical biology, understanding why XXXX equine beasts deserve reverence rather than fear or greed.',
          warmupPrompt: {
            question: 'What terrible magical price falls on anyone who slays a Unicorn to drink its silver blood?',
            answer: 'They gain survival at the cost of a cursed half-life from the very moment the blood touches their lips.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Examine Silver Hair',
              command: '/me lifts a single glowing strand of Unicorn tail hair to show its natural luminescence in daylight.',
            },
          ],
          points: [
            {
              heading: 'Unicorn Purity & Silver Blood',
              detail: 'Rated XXXX out of reverence, pure-white Unicorns boast golden hooves, spiral horns, and silver blood of immense restorative potency. Because slaying something so pure and defenseless curses the drinker to a tormented half-life, only the most desperate dark wizards dare attack one.',
            },
            {
              heading: 'Gentle Approach Protocol',
              detail: 'Unicorn foals are pure gold until age two, turning silver around four and dazzling white by seven, and they are famously shy of boisterous crowds. Keepers move softly, keep voices low, and remember that Unicorns generally prefer the calm, unthreatening touch of gentle hands.',
            },
            {
              heading: 'Thestral Navigation & Loyalty',
              detail: 'Thestrals are carnivorous winged horses whose leathery wings and skeletal frames have wrongly earned them reputations as omens of doom. In truth, they possess an unmatched sense of direction, carry riders swiftly across continents, and pull Hogwarts carriages faithfully every term.',
            },
            {
              heading: 'True Processing of Death',
              detail: 'You can see a Thestral only after witnessing death and truly grasping its permanence in your mind. A wizard who saw tragedy as an infant before understanding mortality still sees nothing pulling the school carriages until grief and comprehension settle in.',
            },
          ],
          pitfall: {
            mistake: 'Repeating tavern rumors that Thestrals bring bad luck, or assuming anyone who witnessed death as an infant sees them automatically.',
            correction: 'Teach truthfully that Thestrals are loyal and gentle, and note that sight requires emotionally processing the permanence of death.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Distribute Myth Slips',
              command: '/me deals folded rumor cards containing tavern myths about Unicorns and Thestrals to small study groups.',
            },
            {
              label: 'Probe Reasoning',
              command: '/me circulates among the groups, asking students to back up their myth corrections with specific Forbidden Forest facts.',
            },
          ],
          activityTitle: 'Forbidden Forest Myth-Busting Council',
          setup: 'Groups of three examine popular wizarding misconceptions about Unicorns and Thestrals and prepare crisp field corrections.',
          steps: [
            'Read your group’s rumor card aloud—for example, "Thestrals curse anyone who rides behind them" or "All Unicorns love noisy crowds."',
            'Replace the rumor with two accurate XXXX canon facts covering behavior, diet, or magical perception.',
            'Explain in one clear sentence why Hogwarts relies on Thestrals to haul school carriages from Hogsmeade Station every September.',
          ],
          stretchChallenge: 'Why is Unicorn tail hair prized by wandmakers like Ollivander while Unicorn blood remains an unspeakable taboo?',
        },
        closing: {
          meCommands: [
            {
              label: 'Wrap Silver Strand',
              command: '/me tucks the luminous Unicorn hair gently into a dark silk envelope and lifts the covered pail by the handle.',
            },
          ],
          reviewQA: [
            {
              question: 'Why did Hogwarts choose Thestrals to pull the school carriages?',
              answer: 'They are gentle, fiercely loyal to the grounds, possess unmatched directional instinct, and obey their handler calmly.',
            },
            {
              question: 'Why might someone who was present at a death as a baby still NOT see Thestrals?',
              answer: 'Because seeing a Thestral requires witnessing death AND truly understanding its finality.',
            },
          ],
          homework: 'Write a four-inch comparison of Unicorn and Thestral temperament, diet, and common wizarding misconceptions.',
          takeaway: 'Never judge a creature by tavern fear or silver shine—look closely at its heart and respect what it asks of you.',
        },
      },
      {
        id: 'be-34-3',
        title: 'Phoenixes & Burning Day',
        canon: 'Ministry Beast Registry · Rating XXXX · Rebirth',
        opening: {
          meCommands: [
            {
              label: 'Display Crimson Feather',
              command: '/me places a warm, glowing crimson-and-gold tail feather delicately onto a dark velvet cushion at the front.',
            },
            {
              label: 'Set Ash Bowl',
              command: '/me sets a clean copper bowl holding fine grey ash beside the cushion without disturbing the dust.',
            },
          ],
          hook: 'When a Phoenix sings, brave wizards feel their hearts lift clear past dread, while dark witches and wizards feel cold terror grip their ribs. Even more astonishing is what happens when the old bird grows heavy and bald—one sudden burst of scarlet flame, a pinch of warm grey ash, and life begins anew.',
          context: 'Third- and fourth-years explore why a gentle, healing creature still holds an XXXX classification and how rare magical loyalty differs from pet ownership.',
          warmupPrompt: {
            question: 'What happens to an aging Phoenix on Burning Day?',
            answer: 'It bursts into flames and rises moments later as a tiny, featherless chick from its own pile of warm ashes.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Phoenix Traits',
              command: '/me writes "Song, Tears, Flame-Travel, Weight" in four columns across the field chalkboard beside the perch.',
            },
          ],
          points: [
            {
              heading: 'Burning Day Cycle',
              detail: 'A scarlet-and-gold swan-sized bird, the Phoenix lives to immense age before its feathers dull and droop. On Burning Day it ignites cleanly in a sudden flash of fire, leaving only warm ash from which a wrinkled newborn chick emerges within moments.',
            },
            {
              heading: 'Tears & Healing Power',
              detail: 'Phoenix tears possess unmatched curative magic, sealing deep punctures and burns in seconds while serving as the sole known antidote to deadly Basilisk venom. Yet a Phoenix weeps only out of genuine grief or compassion—never on command for profit.',
            },
            {
              heading: 'Immense Strength & Flame Travel',
              detail: 'Despite its slender frame, a Phoenix can effortlessly lift immensely heavy loads—carrying multiple wizards straight up steep chasms by its tail feathers. It also vanishes and reappears instantly in bursts of flame, bypassing ordinary anti-Apparition wards effortlessly.',
            },
            {
              heading: 'Unbreakable Independence',
              detail: 'Phoenixes are herbivores that cannot be slain permanently—even absorbing an Avada Kedavra curse triggers immediate rebirth from ash. The Ministry rates them XXXX not for savagery, but because only a tiny handful of wizards in history have ever earned one’s voluntary loyalty.',
            },
          ],
          pitfall: {
            mistake: 'Trying to cage, net, or command a Phoenix for its tears or feathers as though it were a domestic owl.',
            correction: 'Never attempt to trap a Phoenix—they vanish in flame instantly and offer companionship strictly by their own free choice.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Flip Sandglass Timer',
              command: '/me flips a fifteen-second brass sandglass on the podium and cues students to rattle off Phoenix abilities.',
            },
            {
              label: 'Tally Distinct Powers',
              command: '/me ticks off each unique Phoenix power on slate fingers as pairs race the falling sand.',
            },
          ],
          activityTitle: 'Fifteen-Second Phoenix Recall Sprint',
          setup: 'Pairs race a fifteen-second sandglass to name three distinct magical abilities of a Phoenix and explain why each matters in the field.',
          steps: [
            'On the drop of the sand, Partner A calls out three distinct Phoenix powers without repeating any trait—such as healing tears, flame travel, or heavy lifting.',
            'Partner B picks one of those three traits and states in one crisp sentence when it could save a wizard’s life in crisis.',
            'Switch roles for the second fifteen-second sprint, aiming to cover Burning Day rebirth and magical song as well.',
          ],
          stretchChallenge: 'Explain why a wandmaker values a single freely shed Phoenix tail feather far more than dozens of ordinary owl quills.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cover Velvet Cushion',
              command: '/me folds a clean linen cloth gently over the glowing crimson feather and sets the copper ash bowl aside.',
            },
          ],
          reviewQA: [
            {
              question: 'Why are Phoenixes rated XXXX despite being gentle herbivores?',
              answer: 'Because they are nearly impossible to domesticate and only a rare few wizards ever earn their voluntary trust.',
            },
            {
              question: 'Which deadly magical poison can ONLY be cured by Phoenix tears?',
              answer: 'Basilisk venom.',
            },
          ],
          homework: 'Write a four-inch Phoenix field profile covering Burning Day, healing tears, song effects, and why cages fail.',
          takeaway: 'You never own a Phoenix—you only hope your character is worthy when one chooses to stay.',
        },
      },
      {
        id: 'be-34-4',
        title: 'Salamanders & Fire-Feeding',
        canon: 'Ministry Beast Registry · Rating XXX · Pepper-Fed Lizards',
        opening: {
          meCommands: [
            {
              label: 'Shake Pepper Tin',
              command: '/me shakes a brass tin of bright red cayenne pepper beside a glowing brazier grate on the stone hearth.',
            },
            {
              label: 'Point to Hearth Coals',
              command: '/me points with an iron poker toward the orange embers where a small scarlet lizard darts cleanly between flames.',
            },
          ],
          hook: 'Most lizards freeze if you leave them out in the snow—this one literally fades away if you let its hearth go cold. Born straight out of enchanted fire, a Salamander runs happily across your sleeve for hours, provided you keep a pinch of fiery pepper handy in your pocket.',
          context: 'Third- and fourth-years connect beast care directly to O.W.L. Potions prep, learning how sustained heat keeps delicate fire-born creatures—and their valuable ingredients—alive.',
          warmupPrompt: {
            question: 'What common kitchen spice keeps a Salamander alive once it steps out of the fire?',
            answer: 'Pepper—regular pinches of fiery pepper sustain a Salamander outside its native flames.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Pinch Cayenne Gently',
              command: '/me measures a neat pinch of cayenne pepper onto a flat stone saucer beside the brazier.',
            },
          ],
          points: [
            {
              heading: 'Born of Magical Fire',
              detail: 'Rated XXX, magical Salamanders are small white-or-scarlet lizards that emerge spontaneously from enchanted fires. Their skin shimmers bright white in clean flames or glows deep scarlet when thriving on roaring logs.',
            },
            {
              heading: 'Six-Hour Heat Limit',
              detail: 'Outside the warmth of their birth-fire, a Salamander survives for at most six hours before its inner heat gutters out completely. Keepers transporting one between rooms must carry insulated brazier boxes or keep strict track of time.',
            },
            {
              heading: 'Pepper Feeding Schedule',
              detail: 'Pinches of hot pepper act as portable fuel whenever a Salamander explores a stone bench outside the grate. Offering regular small pinches keeps the lizard lively and glowing until it returns safely to the coals.',
            },
            {
              heading: 'Tied to the Birth-Flame',
              detail: 'Crucially, a Salamander’s lifespan remains bound to the survival of the exact fire that birthed it; if that hearth dies cold, the lizard perishes swiftly. Meanwhile, shed or safely collected Salamander blood brings vital curative and strengthening potency to O.W.L. Potions.',
            },
          ],
          pitfall: {
            mistake: 'Dousing the hearth grate at bedtime before securing resident Salamanders, or forgetting the six-hour timer.',
            correction: 'Keep the birth-fire banked warm overnight and set a strict hourly pepper routine whenever handling one outdoors.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Set Fireproof Trays',
              command: '/me places three fireproof slate trays topped with small brass pepper shakers along the demonstration stone.',
            },
            {
              label: 'Check Timekeeping',
              command: '/me calls out simulated elapsed hours—hour two, hour four, hour six—to test students’ pepper-feeding discipline.',
            },
          ],
          activityTitle: 'Six-Hour Hearth Transfer Drill',
          setup: 'Pairs simulate transporting an active Salamander from the Care paddock brazier across the castle to a Potions hearth without letting it cool.',
          steps: [
            'Check the starting hearth state and assign one student to guard the ember spark while the partner watches the pocket watch.',
            'Measure three small, even pinches of pepper onto the stone saucer as the professor calls out simulated travel hours.',
            'Return the Salamander smoothly to a banked grate before the six-hour mark expires, checking that the original fire never goes out.',
          ],
          stretchChallenge: 'What difference in lizard color signals to a sharp keeper that a Salamander’s fire has grown dangerously weak?',
        },
        closing: {
          meCommands: [
            {
              label: 'Bank Hearth Embers',
              command: '/me rakes dry ash carefully over the brazier coals to keep the Salamander’s hearth warm and steady through evening.',
            },
          ],
          reviewQA: [
            {
              question: 'How long can a Salamander survive outside fire if nobody feeds it pepper?',
              answer: 'No longer than six hours.',
            },
            {
              question: 'What happens to a Salamander if the exact fire from which it was born goes out?',
              answer: 'The Salamander dies swiftly unless its birth-flame stays alive.',
            },
          ],
          homework: 'Create a single-page Salamander care sheet detailing flame maintenance, pepper intervals, and Potions uses of its blood.',
          takeaway: 'Never let the birth-fire die cold, and never wander far without fiery pepper in your pocket.',
        },
      },
      {
        id: 'be-34-5',
        title: 'Knarls vs. Hedgehogs',
        canon: 'Ministry Beast Registry · Rating XXX · Suspicious Garden Guests',
        opening: {
          meCommands: [
            {
              label: 'Set Milk Saucer',
              command: '/me sets a tiny porcelain saucer of fresh milk beside a mossy garden stump to stage the classic identification test.',
            },
            {
              label: 'Compare Spiny Models',
              command: '/me places two identical-looking brown spiny creatures side by side on the turf, challenging anyone to spot a difference.',
            },
          ],
          hook: 'Stare at those two spiny little visitors curled up by the rosebush, and even an expert Herbologist cannot tell them apart by eyesight alone. Put down one small saucer of milk, however, and within sixty seconds you will either have a happy Muggle hedgehog or a garden reduced to shredded mulch.',
          context: 'O.W.L.-track students learn behavioral identification—critical when physical anatomy looks identical and a hospitable mistake wrecks an entire greenhouse.',
          warmupPrompt: {
            question: 'Why is visual inspection useless when distinguishing a Knarl from an ordinary Muggle hedgehog?',
            answer: 'Because physically a Knarl looks completely identical to a Muggle hedgehog down to every quill and snout.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Inspect Torn Flowerbed',
              command: '/me holds up a wooden tray filled with uprooted daisies and shredded tulip stems to show Knarl handiwork.',
            },
          ],
          points: [
            {
              heading: 'Identical Spiny Appearance',
              detail: 'Native to northern Europe and America, the XXX-rated Knarl shares every outward mark of an ordinary hedgehog—rounded prickly back, tiny dark eyes, and short snuffling snout. Do not waste precious minutes trying to measure quills when one walks across your lawn.',
            },
            {
              heading: 'Deep Suspicious Temperament',
              detail: 'Inside that prickly frame sits a remarkably paranoid creature convinced that human kindness is always a cunning trap. While an ordinary hedgehog accepts shelter or scraps gladly, a Knarl treats every handout as an ambush in the making.',
            },
            {
              heading: 'The Saucer of Milk Test',
              detail: 'Offer a shallow saucer of milk at twilight and step back quietly behind a hedge to watch. An ordinary hedgehog laps the treat happily, whereas a suspicious Knarl flies into a frenzy, smashing the dish and tearing up prized shrubs and flowerbeds in retaliation.',
            },
            {
              heading: 'Non-Interference Care Rule',
              detail: 'Once you suspect a Knarl has wandered onto castle grounds, never leave trays of food, berries, or milk near vulnerable Herbology plots. Allow the creature to forage naturally for slugs and insects on its own terms, and it will pass harmlessly through.',
            },
          ],
          pitfall: {
            mistake: 'Leaving nightly bowls of milk on a porch out of kindness when Knarls live in the neighborhood.',
            correction: 'Keep garden paths clear of offerings if Knarls are suspected, using the saucer test strictly outdoors away from prized flowerbeds.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Stage Garden Plots',
              command: '/me marks two mock garden plots with potted marigolds and places a small milk dish at the edge of each.',
            },
            {
              label: 'Cue Visitor Reaction',
              command: '/me whispers either "Hedgehog" or "Knarl" to one student in each pair to act out the nocturnal reaction.',
            },
          ],
          activityTitle: 'Twilight Saucer Diagnostic Test',
          setup: 'Pairs stage a quiet garden watch: one acts as the homeowner testing a mystery visitor, while the other plays either a hedgehog or a paranoid Knarl.',
          steps: [
            'The homeowner sets the milk saucer carefully on bare stone away from delicate blooms and retreats two paces into shadow.',
            'The visitor responds according to its secret card—either lapping gently or dramatically overturning the dish and clawing at mock turf.',
            'The homeowner calls out the true species immediately and states the next protective step for nearby flowerbeds.',
          ],
          stretchChallenge: 'Notice what happens in wizarding folklore too—if Muggle children find "fairy-wrecked" gardens after leaving milk out, what creature was really responsible?',
        },
        closing: {
          meCommands: [
            {
              label: 'Clear Milk Saucer',
              command: '/me lifts the clean porcelain saucer off the stump and brushes stray marigold petals neatly from the demonstration tray.',
            },
          ],
          reviewQA: [
            {
              question: 'How do you reliably tell a Knarl from an ordinary Muggle hedgehog?',
              answer: 'Offer a saucer of milk—a hedgehog drinks it happily, while a Knarl treats it as a trap and wrecks the garden.',
            },
            {
              question: 'What is the smartest policy once you know a Knarl is roaming your garden?',
              answer: 'Never leave gifted food out for it; let it forage on its own so your flowerbeds remain untouched.',
            },
          ],
          homework: 'Write an identification note explaining the milk test and why Knarl quills are prized—and tricky—to harvest.',
          takeaway: 'Kindness looks like a trap to a paranoid creature; step back, let it forage alone, and keep your tulips intact.',
        },
      },
      {
        id: 'be-34-6',
        title: 'Demiguises & Invisibility Pelts',
        canon: 'Ministry Beast Registry · Rating XXXX · Far East',
        opening: {
          meCommands: [
            {
              label: 'Display Silver Strand',
              command: '/me holds up a shimmering strand of silky silver fur that seems to blur and fade in the dappled tree shade.',
            },
            {
              label: 'Hang Clouded Cloak',
              command: '/me drapes a weathered, half-opaque travelling cloak over a wooden peg beside a pristine Demiguise sketch.',
            },
          ],
          hook: 'Look closely at that shimmering silver hair—now blink once, and try to swear it is still between my fingers. Gentle as an ape and sad-eyed in the mist, the Demiguise makes every pursuer feel foolish twice over: first by vanishing into thin air, and second by seeing your next move before your boots even lift.',
          context: 'Third- and fourth-years learn how XXXX evasion works, and why magical cloak-making carries both ecological limits and inevitable fading.',
          warmupPrompt: {
            question: 'Besides turning invisible, what mental power lets a Demiguise slip past almost every carefully laid trap?',
            answer: 'Precognitive sight—it perceives the most likely immediate future before its pursuer acts.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Unpredictable Path',
              command: '/me sketches a rigid straight snare beside a wild zigzag chalk line to illustrate breaking future-sight.',
            },
          ],
          points: [
            {
              heading: 'Peaceful Silver Herbivores',
              detail: 'Native to the Far East, the XXXX-rated Demiguise resembles a graceful, ape-like creature draped in long, silky silver hair with large, soulful dark eyes. Deeply peaceful herbivores, they never seek fights and rely purely on evasion when startled or pursued.',
            },
            {
              heading: 'Instantaneous Camouflage & Sight',
              detail: 'The moment threat approaches, a Demiguise turns completely invisible and simultaneously peers briefly forward into the most probable immediate future. Because it sees normal lunges, nets, and Stunning Spells coming seconds ahead, standard capture methods fail hopelessly.',
            },
            {
              heading: 'Outwitting Precognitive Vision',
              detail: 'Because Demiguises read only what you are most likely to do next, only genuinely unpredictable behavior catches one off guard. Keepers trained to locate lost Demiguises act on pure whim or random distraction—never rehearsed tactical steps.',
            },
            {
              heading: 'Fading Cloak Limitations',
              detail: 'Sadly, the gleaming silver pelt draws poachers who weave Demiguise hair into commercial Invisibility Cloaks. Unlike a true Hallows cloak, Demiguise-woven cloaks grow cloudy and opaque over years as the hair loses its natural magic.',
            },
          ],
          pitfall: {
            mistake: 'Approaching a missing Demiguise with a rigid, step-by-step capture plan or trusting an old Demiguise cloak to hide you forever.',
            correction: 'Use spontaneous, harmless distractions—like odd songs or tossed shiny trinkets—to break predictability, and inspect aging cloaks before relying on them.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Play Precog Defender',
              command: '/me stands at the center of a chalk circle ready to sidestep any predictable approach toward a silver scarf.',
            },
            {
              label: 'Call Random Prompts',
              command: '/me claps twice to cue students to swap from planned formations to sudden, harmlessly unpredictable distractions.',
            },
          ],
          activityTitle: 'Breaking Precognition Roleplay',
          setup: 'One student plays an alert Demiguise guarding a silver ribbon while classmates test why planned traps fail compared with harmless spontaneity.',
          steps: [
            'Two students first walk in a tidy, predictable pincer formation—the Demiguise calls out their route ahead of time and steps cleanly aside.',
            'Next, two students approach gently using an odd, non-threatening whim—such as humming backwards or dropping a rolling apple sideways.',
            'Debrief in pairs on why spontaneous kindness works where rigid hunting plans fail, and note why poaching pelts is banned.',
          ],
          stretchChallenge: 'Why does a Demiguise’s peaceful herbivore nature make gentle luring far smarter—and kinder—than aggressive spells?',
        },
        closing: {
          meCommands: [
            {
              label: 'Fold Clouded Cloak',
              command: '/me folds the faded silver-grey cloak carefully over one arm and slips the shimmering hair strand back into a glass tube.',
            },
          ],
          reviewQA: [
            {
              question: 'How can a skilled keeper catch or guide a Demiguise that sees the likely future?',
              answer: 'By doing something completely unpredictable and non-threatening so the creature cannot foresee the move.',
            },
            {
              question: 'What inevitably happens to an Invisibility Cloak woven from Demiguise hair over many years?',
              answer: 'It loses its concealing magic and gradually turns cloudy and opaque.',
            },
          ],
          homework: 'Write four inches describing the Demiguise’s habitat, dual defenses, and why commercial Invisibility Cloaks fade over time.',
          takeaway: 'Predictable plans fail before a creature that reads tomorrow—stay gentle, stay spontaneous, and leave its silver coat untouched.',
        },
      },
      {
        id: 'be-34-7',
        title: 'Occamies & Choranaptyxic Growth',
        canon: 'Ministry Beast Registry · Rating XXXX · Far East & India',
        opening: {
          meCommands: [
            {
              label: 'Compare Teapot & Post',
              command: '/me holds a tiny pewter teapot right beside a towering oak paddock post to illustrate an Occamy’s extreme size range.',
            },
            {
              label: 'Polish Silver Egg',
              command: '/me displays a gleaming pure-silver model egg resting inside a padded wooden nest box.',
            },
          ],
          hook: 'Hold up a pewter teapot in one hand and point toward the ceiling beams of the Great Hall with the other—the very same creature can coil comfortably inside both before you finish blinking. Gorgeous, plumed, and fiercely protective of eggs forged from pure silver, an Occamy turns any cramped cupboard into a roaring trap if you reach blindly.',
          context: 'O.W.L.-track students master spatial containment logic, realizing that fighting size-shifting XXXX beasts head-on fails while shrinking their room succeeds.',
          warmupPrompt: {
            question: 'What metal makes up the shell of an Occamy’s fiercely guarded eggs?',
            answer: 'Pure, soft silver—making Occamy nests prime targets for reckless thieves.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Uncap Small Jar',
              command: '/me twists the wide pewter lid off an empty teacup-sized jar and sets a plump cockroach decoy beside the rim.',
            },
          ],
          points: [
            {
              heading: 'Feathered Two-Legged Serpents',
              detail: 'Native to the Far East and India, the XXXX-rated Occamy sports turquoise-and-indigo plumage along a serpentine body up to fifteen feet long, supported by wings and two clawed legs. It feeds primarily on rats, birds, and insects—plus an occasional unsuspecting monkey.',
            },
            {
              heading: 'Choranaptyxic Space Adaptation',
              detail: 'Occamies are "choranaptyxic," meaning their bodies expand or contract instantaneously to fit whatever enclosed space surrounds them. Release one inside an open ballroom and it towers near the chandelier; coax it inside a kettle and it shrinks cleanly to match.',
            },
            {
              heading: 'Fierce Silver Egg Defense',
              detail: 'Because Occamy eggshells are composed of soft pure silver, poachers constantly raid wild nests—driving Occamies to strike aggressively at anyone approaching their young. Whether teacup-sized or fifteen feet tall, their feathered lunge remains lightning-fast.',
            },
            {
              heading: 'Lure-Not-Wrestle Containment',
              detail: 'Never try to subdue an escaped Occamy with brute strength or Stunning Spells in a huge room where its size gives it every advantage. Instead, bait it with a favorite insect into a tiny vessel—a teapot, kettle, or suitcase—so physics shrinks the problem for you.',
            },
          ],
          pitfall: {
            mistake: 'Trying to corner or wrestle an escaped Occamy inside a wide hall, or reaching bare-handed toward its silver clutch.',
            correction: 'Shrink the available space around the creature by tempting it into a small vessel with food, and keep strict distance from nesting eggs.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Place Containment Vessels',
              command: '/me sets three scaled containers—a wide washbasin, a tall tin canister, and a narrow teapot—along the grass.',
            },
            {
              label: 'Guide Bait Trajectory',
              command: '/me paces behind pairs, nudging students to drop food bait inside the narrowest vessel rather than chasing open air.',
            },
          ],
          activityTitle: 'Teapot Shrinking Containment Drill',
          setup: 'Pairs practice calming and shrinking a simulated escaped "ballroom" Occamy using bait, stillness, and the smallest clean container available.',
          steps: [
            'Assess the three containers and choose the teapot or narrow canister that shrinks the Occamy safely without bruising its wings.',
            'Stand calm without shouting or waving wands, tossing a mock beetle neatly into the open vessel mouth.',
            'Wait until the simulated Occamy coils completely inside to match the teapot’s size before clicking the lid gently shut.',
          ],
          stretchChallenge: 'What disaster happens if you open that same teapot carelessly inside a crowded library instead of a secure sanctuary enclosure?',
        },
        closing: {
          meCommands: [
            {
              label: 'Set Teapot In Crate',
              command: '/me secures the pewter teapot upright inside a cushioned wooden travel crate and covers the silver model egg.',
            },
          ],
          reviewQA: [
            {
              question: 'What does the magical term "choranaptyxic" mean?',
              answer: 'Growing or shrinking rapidly to fill whatever physical space is available.',
            },
            {
              question: 'If an Occamy breaks loose inside a large room, what is the smartest way to contain it?',
              answer: 'Lure it with food into a small container—such as a teapot—so it shrinks neatly to fit inside.',
            },
          ],
          homework: 'Write an Occamy containment note defining choranaptyxic growth and outlining safe transport rules from small vessels to large sanctuaries.',
          takeaway: 'Never fight an Occamy’s size in an open room—offer a teapot, let nature shrink it, and guard its silver nest from afar.',
        },
      },
      {
        id: 'be-34-8',
        title: 'Fwoopers & Silencing Charms',
        canon: 'Ministry Beast Registry · Rating XXX · Monthly License',
        opening: {
          meCommands: [
            {
              label: 'Display Tagged Feather',
              command: '/me holds up a dazzling neon-orange quill stamped with an official red Ministry monthly silencing seal.',
            },
            {
              label: 'Cast Silencing Veil',
              command: '/me sweeps a neat wand arc around a covered brass birdcage, demonstrating a tight protective hush over the bars.',
            },
          ],
          hook: 'One glance at those neon-pink, lime-green, and electric-orange feathers makes every collector want a Fwooper singing cheerfully in the parlor. Only one tiny catch stands in the way: listen to its bright warbling unprotected, and within weeks your thoughts unravel straight into madness.',
          context: 'O.W.L.-track students link Charms maintenance directly to beast welfare, learning how routine spell renewal and Ministry oversight keep exotic pets harmless.',
          warmupPrompt: {
            question: 'What happens to a witch or wizard who listens to an unsilenced Fwooper’s song over time?',
            answer: 'The song gradually drives the listener completely insane.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Monthly Calendar',
              command: '/me marks a bold scarlet circle every thirty days across a parchment wall calendar beside the Fwooper cage.',
            },
          ],
          points: [
            {
              heading: 'Dazzling African Songbirds',
              detail: 'Native to Africa, the XXX-rated Fwooper flashes stunning plumage in neon orange, bright pink, lime green, or canary yellow. Its shed feathers are prized for crafting flamboyant quills, while its patterned eggs fetch high collectors’ attention.',
            },
            {
              heading: 'Uric the Oddball’s Lesson',
              detail: 'Despite early claims by eccentric medieval wizard Uric the Oddball that Fwooper melodies improved health, his infamous experiment ended badly. After listening patiently for three months—and allegedly wearing a badger as a hat by the end—Uric proved beyond doubt that Fwooper song destroys sanity.',
            },
            {
              heading: 'Monthly Silencing Requirement',
              detail: 'Because Silencio weakens gradually against magical vocal chords, Ministry law forbids selling any Fwooper without an active Silencing Charm already in place. Responsible owners must renew that charm punctually every single month without fail.',
            },
            {
              heading: 'Strict Licensing Oversight',
              detail: 'Every buyer must pass basic character checks and hold a valid Fwooper license from the Department for the Regulation and Control of Magical Creatures. Letting a license lapse or ignoring a fading charm risks harming neighbors, house-elves, and guests alike.',
            },
          ],
          pitfall: {
            mistake: 'Assuming a single Silencing Charm lasts indefinitely or delaying monthly renewal by "just a few days."',
            correction: 'Mark strict monthly renewal dates on a visible kitchen calendar and verify the silence around the cage every morning.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Check Mock Quills',
              command: '/me hands bright dyed feathers and mock Ministry license slips to pairs reviewing monthly charm logs.',
            },
            {
              label: 'Inspect Renewal Stamps',
              command: '/me walks past the benches tapping a pocket watch whenever a student’s simulated calendar misses a thirty-day seal.',
            },
          ],
          activityTitle: 'Monthly Charm Audit & License Check',
          setup: 'Pairs inspect sample Fwooper owner logs for expired Silencing Charms and practice crisp charm-renewal etiquette without frightening the bird.',
          steps: [
            'Audit the sample three-month parchment log to spot any gap exceeding thirty days between Silencing Charm renewals.',
            'Practice approaching the covered cage calmly and delivering a steady, clear wand-cast of Silencio without banging the brass bars.',
            'Verify that the owner’s Ministry license number matches the bird’s color tag before signing off the monthly inspection.',
          ],
          stretchChallenge: 'Why is a permanent gag or cruel binding forbidden when Silencio already keeps both owner and Fwooper completely comfortable?',
        },
        closing: {
          meCommands: [
            {
              label: 'Stamp Inspection Card',
              command: '/me presses a crisp red wax seal onto the classroom Fwooper logbook and drapes a breathable linen cover over the brass cage.',
            },
          ],
          reviewQA: [
            {
              question: 'How often must a Fwooper’s Silencing Charm be legally renewed?',
              answer: 'Once every month without exception.',
            },
            {
              question: 'Which eccentric medieval wizard famously tested—and proved—the madness caused by Fwooper song?',
              answer: 'Uric the Oddball, who went thoroughly mad after listening to one for three months.',
            },
          ],
          homework: 'Write a short owner’s compliance guide explaining Fwooper licensing, monthly Silencio renewal, and the story of Uric the Oddball.',
          takeaway: 'Bright feathers never excuse neglected charms—keep your calendar honest and your Silencio sharp every month.',
        },
      },
      {
        id: 'be-34-9',
        title: 'Graphorns & Mountain Trolls',
        canon: 'Ministry Beast Registry · Rating XXXX · Armored Hide',
        opening: {
          meCommands: [
            {
              label: 'Show Scarred Hide',
              command: '/me hefts a heavy, scarred slab of purple-grey hide onto the stone slab—thicker and tougher than dragon leather.',
            },
            {
              label: 'Display Golden Horn',
              command: '/me sets a curved golden cast-off Graphorn horn beside a small mortar full of sparkling antidote powder.',
            },
          ],
          hook: 'Every now and then a twelve-foot Mountain Troll looks at a hunched, purple-grey beast on a rocky ledge and gets the brilliant idea of climbing onto its back. Five minutes later, that Troll limps down the slope covered in fresh scars—because even a dragon’s scales cannot match the armor plating on a furious Graphorn.',
          context: 'O.W.L.-track students examine alpine creature ecology and spell-resistance limits, learning why solo hexes bounce uselessly off armored XXXX beasts.',
          warmupPrompt: {
            question: 'Which magical beast’s hide is actually tougher than dragon skin and repels most ordinary spells?',
            answer: 'The Graphorn—its greyish-purple hide shrugs off nearly every casual curse or hex.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Bounce Red Spark',
              command: '/me fires a harmless red practice spark cleanly against the hanging hide slab, watching it glance off sideways.',
            },
          ],
          points: [
            {
              heading: 'Armored Mountain Dwellers',
              detail: 'Native to rugged European mountains, the XXXX-rated Graphorn is a massive, hump-backed creature with greyish-purple skin, large four-toed feet, and slimy tentacles framing its mouth. Its dense hide resists almost all standard spells, surpassing even dragon hide in sheer deflection.',
            },
            {
              heading: 'Twin Golden Horns',
              detail: 'Extending from its heavy brow are two sweeping, razor-sharp golden horns prized highly across wizarding apothecaries. Ground into fine powder, Graphorn horn forms a rare and tremendously expensive ingredient in elite antidotes—though harvesting from wild adults is perilous.',
            },
            {
              heading: 'Mountain Troll Rivalries',
              detail: 'Twelve-foot Mountain Trolls share those craggy peaks and frequently try to tame Graphorns as mounts, relying on sheer club-wielding stubbornness. Graphorns fiercely resent being ridden, tossing Trolls cleanly into granite boulders and leaving them permanently scarred.',
            },
            {
              heading: 'Respecting Wild Territory',
              detail: 'Because single Stunning Spells or Knockback Jinxes ricochet off a charging Graphorn, straying carelessly into alpine ledges invites disaster. Keepers track hoofprints from downwind, gather only naturally shed horn fragments, and never corner a bull in narrow passes.',
            },
          ],
          pitfall: {
            mistake: 'Assuming a single wand hex will halt a charging Graphorn or mistaking a Mountain Troll’s scars for easy riding practice.',
            correction: 'Keep clear of steep alpine Graphorn trails, avoid direct front-on spell bounces, and source horn powder strictly from licensed reserves.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Sketch Mountain Pass',
              command: '/me chalks a narrow alpine ridge map with wind arrows, Troll tracks, and safe high-ledge observation points.',
            },
            {
              label: 'Test Ricochet Angles',
              command: '/me stands beside the chalk ridge asking pairs where a bounced spell travels if cast recklessly at the hide slab.',
            },
          ],
          activityTitle: 'Alpine Ecology & Ricochet Safety Brief',
          setup: 'Pairs study the chalk mountain pass map to plan a safe field-observation route without triggering a Graphorn charge or Troll clash.',
          steps: [
            'Trace the downwind approach along the upper ridge so neither scent nor rolling gravel alerts the grazing Graphorn below.',
            'Explain aloud why firing a lone Stupefy straight at the creature’s flank endangers both the caster and anyone standing nearby.',
            'Identify how keepers distinguish four-toed Graphorn tracks from heavy Mountain Troll footprints before descending into a valley.',
          ],
          stretchChallenge: 'Why does the price of powdered Graphorn horn stay astronomically high even among wealthy master brewers?',
        },
        closing: {
          meCommands: [
            {
              label: 'Pack Hide Sample',
              command: '/me lifts the heavy purple-grey hide slab back into its iron-bound chest and caps the golden horn sample.',
            },
          ],
          reviewQA: [
            {
              question: 'Why do so many Mountain Trolls walk around covered in deep scars?',
              answer: 'They foolishly attempt to mount and ride wild Graphorns, which fiercely resist taming and gore or fling them away.',
            },
            {
              question: 'What precious Potions ingredient comes from a Graphorn’s horns?',
              answer: 'Powdered Graphorn horn, used in rare and costly antidotes.',
            },
          ],
          homework: 'Write a four-inch mountain ecology note explaining how Graphorns, Mountain Trolls, and high-altitude spell resistance interact.',
          takeaway: 'If a Mountain Troll cannot ride it and your spells bounce off it, give the mountain ledge plenty of room.',
        },
      },
      {
        id: 'be-34-10',
        title: 'Kelpies & Placement Charms',
        canon: 'Ministry Beast Registry · Rating XXXX · Loch Ness Monster',
        opening: {
          meCommands: [
            {
              label: 'Hold Braided Bridle',
              command: '/me holds up a sturdy, braided leather bridle inlaid with brass buckles beside the edge of the Black Lake.',
            },
            {
              label: 'Examine Bulrush Mane',
              command: '/me lifts a tangled tuft of dripping green pondweed and bulrushes, letting cold lake water drip onto the stones.',
            },
          ],
          hook: 'Whenever a Muggle photographer camps beside Loch Ness hoping for a blurry snapshot of a sea monster, they are actually chasing the largest Kelpie on record. Far smaller cousins lurk in ponds all across Britain—and if you climb onto a stray lakeside horse without checking its mane for pondweed, you will not come back up for air.',
          context: 'Wrapping up the O.W.L.-track band, third- and fourth-years combine field observation with quick charmwork to neutralize one of Britain’s deadliest water beasts.',
          warmupPrompt: {
            question: 'What unmistakable natural clue hides tangled inside a horse-shaped Kelpie’s mane?',
            answer: 'Bulrushes and dripping green pondweed woven right through the hair.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Mimic Bridle Placement',
              command: '/me aims a steady wand tip at the braided bridle and sweeps it cleanly onto a wooden horse-head post.',
            },
          ],
          points: [
            {
              heading: 'Shapeshifting Water Demons',
              detail: 'Native to Britain and Ireland, the XXXX-rated Kelpie changes shape freely across lakes and rivers, though it favors appearing as a gleaming horse with bulrushes in its mane. It waits patiently along misty banks to lure exhausted or careless travelers onto its back.',
            },
            {
              heading: 'Underwater Ambush Tactics',
              detail: 'The instant an unwary rider settles astride its sleek coat, the Kelpie plunges straight beneath dark water and dives to the lakebed to drown and devour its victim. Even seasoned swimmers struggle to break free once pulled below cold weeds.',
            },
            {
              heading: 'Placement Charm Taming',
              detail: 'Fortunately, a single precise Placement Charm turns a lethal Kelpie harmless in a heartbeat. Guiding a leather bridle cleanly over its head renders the shapeshifter instantly docile, obedient, and completely safe to lead back to deep water.',
            },
            {
              heading: 'Loch Ness & Secrecy Care',
              detail: 'The world’s largest recorded Kelpie inhabits Scotland’s Loch Ness, happily shapeshifting into a long-necked sea serpent whenever Muggle cameras point toward the waves. Ministry Keepers patrol the shore discreetly to prevent hikers from straying too close while preserving the playful Muggle legend.',
            },
          ],
          pitfall: {
            mistake: 'Mounting a handsome stray horse near a loch or river without inspecting its mane, hooves, and bridle.',
            correction: 'Pause three paces back to inspect the mane for bulrushes and keep a leather bridle plus Placement Charm ready before approaching.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Stage Lakebank Prop',
              command: '/me tucks damp bulrushes into a wooden horse-post mane near the shoreline to stage a sudden Kelpie sighting.',
            },
            {
              label: 'Time Bridle Casts',
              command: '/me watches each student’s wand arc closely, checking that Placement Charms land smoothly without startling the post.',
            },
          ],
          activityTitle: 'Lakeside Spot-Check & Bridle Drill',
          setup: 'Students approach a misty "lakeside" prop in pairs, spot the hidden bulrush clue before stepping near the water, and practice a crisp Placement Charm bridle slip.',
          steps: [
            'Halt three paces from the shore post and call out two visual signs revealing a disguised Kelpie—dripping coat and bulrush-tangled mane.',
            'Raise your leather bridle cleanly with one hand and cast a focused Placement Charm to settle the headstall smoothly over the muzzle.',
            'Demonstrate leading the newly docile Kelpie back toward open deep water while warning a partner never to climb astride unbridled.',
          ],
          stretchChallenge: 'Why does the International Confederation of Wizards keep track of the Loch Ness Kelpie rather than draining or relocating it?',
        },
        closing: {
          meCommands: [
            {
              label: 'Coil Leather Bridle',
              command: '/me unbuckles the braided bridle smoothly from the wooden post and coils the damp leather strap beside his satchel.',
            },
          ],
          reviewQA: [
            {
              question: 'What single spell-and-gear combination renders a dangerous Kelpie instantly docile?',
              answer: 'Slipping a leather bridle neatly over its head using a Placement Charm.',
            },
            {
              question: 'Which famous Muggle monster legend is actually a giant Scottish Kelpie?',
              answer: 'The Loch Ness Monster, which changes into a sea serpent to delight and baffle Muggle onlookers.',
            },
          ],
          homework: 'Create a pocket Kelpie safety card showing three spotting clues, the Placement Charm bridle fix, and the Loch Ness note.',
          takeaway: 'Check the mane for pondweed before you trust the saddle—one clean bridle charm turns a lake demon gentle.',
        },
      },
    ],
    y57: [
      {
        id: 'be-57-1',
        title: 'Dragons (XXXXX) & the 1709 Ban',
        canon: 'Warlocks’ Convention of 1709 · Class A Non-Tradeable',
        opening: {
          meCommands: [
            {
              label: 'Unroll Sanctuary Map',
              command: '/me unrolls a wide parchment map of Europe, pinning brass markers onto the Romanian Dragon Reserve and Welsh hills.',
            },
            {
              label: 'Set Legal Scroll',
              command: '/me lays a heavy red-sealed copy of the 1709 Warlocks’ Convention beside a charred sliver of dragon scale.',
            },
          ],
          hook: 'Every few decades some reckless collector convinces himself he can hide a dragon egg inside a chimney grate and raise a fire-breathing pet on bacon and brandy. Not only does that dream end in scorched roofs, it violates a three-century-old wizarding treaty—and leaves a Class A Non-Tradeable felony on your head.',
          context: 'N.E.W.T. students shift from backyard husbandry to international magical law, apex containment strategy, and reserve breed diagnostics.',
          warmupPrompt: {
            question: 'What landmark 1709 ruling banned private dragon breeding across the wizarding world?',
            answer: 'The Warlocks’ Convention of 1709, enacted primarily to stop Muggles from discovering dragons and shattering secrecy.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Three Breeds',
              command: '/me writes "Welsh Green, Swedish Short-Snout, Hungarian Horntail" across the slate with flame-color notes beside each.',
            },
          ],
          points: [
            {
              heading: '1709 Secrecy Treaty',
              detail: 'Passed at the Warlocks’ Convention of 1709, the ban on private dragon breeding remains one of wizarding Europe’s sternest statutes. Dragon eggs carry Class A Non-Tradeable status because a single airborne adult roaring over a Muggle town would shatter the Statute of Secrecy irreparably.',
            },
            {
              heading: 'Ministry Reserve Network',
              detail: 'To keep wild breeds thriving safely out of Muggle sight, Ministries fund heavily warded sanctuaries such as the Romanian Dragon Reserve and native reserves in Wales and the Hebrides. Trained Dragon Keepers monitor nesting grounds while Obliviators handle rare mountain sightings.',
            },
            {
              heading: 'Distinct Breed Profiles',
              detail: 'Knowing exact breeds saves lives: the Common Welsh Green is the least troublesome and prefers sheep and quiet hills; the silvery-blue Swedish Short-Snout breathes searing blue flame hot enough to reduce timber and bone to ash in seconds; and the spiked Hungarian Horntail ranks fiercest of all.',
            },
            {
              heading: 'Coordinated Eye-Target Defense',
              detail: 'Thick dragon hide deflects almost any lone caster’s Stunning Spell cleanly, leaving solo duelists dangerously exposed. Subduing a rampaging adult demands a synchronized team of skilled Keepers launching simultaneous Conjunctivitis Curses or Stunning Spells straight at the eyes.',
            },
          ],
          pitfall: {
            mistake: 'Attempting to stun an adult dragon solo against its chest scales, or smuggling a dragon egg out of curiosity.',
            correction: 'Alert licensed Reserve Keepers immediately, work solely in coordinated teams aimed at the eyes if cornered, and obey Class A Non-Tradeable law.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Call Breed Trait',
              command: '/me snaps open three brass-tipped cards—blue flame, mild sheep-eater, and spiked tail—across the seminar table.',
            },
            {
              label: 'Verify Team Angles',
              command: '/me steps behind student trios, checking that their simulated spell arcs converge cleanly rather than scattering off flank scales.',
            },
          ],
          activityTitle: 'Breed Match & Keeper Trio Coordination',
          setup: 'Trios match breed traits rapidly, then rehearse a synchronized Reserve Keeper team response to an unwarded dragon breach.',
          steps: [
            'Match each cue aloud within five seconds: "blue flame" (Swedish Short-Snout), "least aggressive" (Welsh Green), and "spiked tail and fiercest" (Hungarian Horntail).',
            'Form a three-keeper triangle facing the chalk target and align simultaneous wand timing on a silent nod—aiming strictly for the eyes, never chest hide.',
            'Assign one student to deliver the immediate post-breach report citing the 1709 Convention and sanctuary handoff.',
          ],
          stretchChallenge: 'Why is dragon liver, heartstring, and blood still legally traded by licensed apothecaries when dragon eggs remain strictly Class A Non-Tradeable?',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Sanctuary Map',
              command: '/me rolls up the European sanctuary map carefully and binds the 1709 Convention scroll with scarlet ribbon.',
            },
          ],
          reviewQA: [
            {
              question: 'Why do Ministries fund remote sanctuaries like the Romanian Dragon Reserve?',
              answer: 'To preserve wild dragon populations safely out of Muggle sight in strict compliance with the 1709 breeding ban.',
            },
            {
              question: 'Why must Keepers work in teams aiming for the eyes rather than casting solo at a dragon’s body?',
              answer: 'Adult dragon hide deflects single spells effortlessly; only coordinated multi-caster strikes to the eyes can bring one down safely.',
            },
          ],
          homework: 'Compile a N.E.W.T. comparison table contrasting five canon dragon breeds across flame, temperament, region, and containment notes.',
          takeaway: 'Dragons belong to remote sanctuaries and skilled teams—never chimneys, solo duels, or black-market pockets.',
        },
      },
      {
        id: 'be-57-2',
        title: 'Quintapeds & the Isle of Drear (XXXXX)',
        canon: 'Ministry XXXXX Quarantine · Clan MacBoon & Drear',
        opening: {
          meCommands: [
            {
              label: 'Unroll Isle of Drear Chart',
              command: '/me pins a salt-stained parchment chart of the northern Scottish coast marked with a stark crimson quarantine ring',
            },
            {
              label: 'Set Down Five-Legged Cast',
              command: '/me sets a heavy plaster cast of a splayed, reddish-brown furred footprint beside five brass hazard flags',
            },
          ],
          hook: 'Off the northernmost tip of Scotland lies an Unplottable rocky island where no Muggle trawler ever drops anchor and even seasoned Aurors keep wands raised on landing. Every creature stalking its misted crags walks on five club-footed legs covered in thick reddish hair—and rumor swears every one of them began as a transfigured human Highlander. Today N.E.W.T. students study the Quintaped: one of Britain’s deadliest XXXXX anomalies.',
          context: 'Upper-years preparing for Department for the Regulation and Control of Magical Creatures postings examine the razor line between magical curse, apex beast, and permanent quarantine.',
          warmupPrompt: {
            question: 'Why does the Ministry classify the Quintaped as untrainable XXXXX and seal the entire Isle of Drear under permanent Unplottability?',
            answer: 'Because Quintapeds hunt humans ruthlessly, cannot be reversed by any known Transfiguration, and show fierce territorial cunning.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Mark Clan Feud Timeline',
              command: '/me chalks "CLAN MacBOON vs. CLAN McCLIVERT" across the slate beside a crisp diagram of an irreversible dark shift',
            },
          ],
          points: [
            {
              heading: 'Legend of the Two Scottish Clans',
              detail: 'Wizarding folklore links the Quintaped’s sole habitat on the Isle of Drear to an ancient, savage feud between two Scottish wizarding septs: the MacBoons and the McCliverts. After a fatal drunken duel killed Dugald McClivert, vengeful rivals allegedly besieged the MacBoon camp and transfigured the entire clan into grotesque five-legged beasts.',
            },
            {
              heading: 'Failed Reversals & Lost Intellect',
              detail: 'Legend adds that too late the perpetrators discovered their five-legged foes had grown exponentially deadlier than armed duelists—and fiercely resisted every counter-transfiguration cast by McClivert hands. Because no surviving MacBoon retained speech or wandgrip, the Isle of Drear fell permanently under nonhuman rule.',
            },
            {
              heading: 'XXXXX Biology & Hunting Behavior',
              detail: 'Known locally as the "Hairy MacBoon," an adult Quintaped weighs several hundred pounds, scrambles vertically up wet sea-cliffs on five clubbed limbs, and hunts human flesh on sight. Ministry teams attempting blood-line verification or humane re-transfiguration met immediate lethal ambushes inside coastal sea caves.',
            },
            {
              heading: 'Unplottable Isle Quarantine Protocol',
              detail: 'Rather than attempt fruitless extermination—or endanger Muggle sailors straying northward from Caithness—the Ministry made the entire Isle of Drear legally Unplottable and ringed its shores with Muggle-Repelling buoys. Quarantine protects both uninformed wizards and nearby coastal parishes.',
            },
          ],
          pitfall: {
            mistake: 'Assuming an ordinary Reparifarge or Finite Incantatem will calmly revert a Quintaped back into a smiling Highlander.',
            correction: 'Treat every Quintaped strictly as an irreversible XXXXX apex predator; never land on the Isle of Drear without Ministry authorization and a full escort.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Assign Coastal Containment Case',
              command: '/me deals weathered Ministry beacon logs showing a drifting fishing cobble sighted two miles south of the Drear barrier',
            },
            {
              label: 'Quiz N.E.W.T. Quarantine Logic',
              command: '/me paces between senior benches, challenging teams on containment priorities versus reckless rescue attempts',
            },
          ],
          activityTitle: 'Isle of Drear Quarantine Tabletop',
          setup: 'Acting as Ministry Creature Containment officers, spend three minutes planning the emergency response when gale winds push an enchanted courier boat toward the Unplottable edge of the Isle of Drear.',
          steps: [
            'Identify the exact jurisdictional hazard: why Unplottability wards stop maps yet physical storms can still push a drifting hull toward rocky reefs.',
            'Outline a three-step recovery maneuver—using Summoning or Tow Charms from safe patrol vessels—without setting boots onto five-legged territory.',
            'Explain in two concise sentences why Ministry law maintains strict preservation quarantine on Drear instead of sending squadrons ashore.',
          ],
          stretchChallenge: 'Debate how Grogan Stump’s 1811 "Being vs. Beast" definition classifies the Quintaped when no witness can prove whether human intellect survives beneath the fur.',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal Isle of Drear Chart',
              command: '/me rolls up the salt-stained Scottish chart, binds it with red Ministry ribbon, and caps the plaster cast tin',
            },
          ],
          reviewQA: [
            {
              question: 'Where is the only known wild habitat of the Quintaped?',
              answer: 'The Unplottable Isle of Drear off the far northern tip of Scotland.',
            },
            {
              question: 'Why have repeated attempts to re-transfigure Quintapeds into humans failed?',
              answer: 'Every specialist expedition has been violently repelled—and no known charm has ever proven reversible.',
            },
          ],
          homework: 'Write a concise five-inch Ministry briefing comparing Quintaped containment on Drear with the Dragon Breeding Ban of 1709.',
          takeaway: 'Where reckless vengeance creates an unbreakable XXXXX hazard, disciplined quarantine protects both worlds better than pride.',
        },
      },
      {
        id: 'be-57-3',
        title: 'Apex XXXXX Threats: Lethifolds, Nundus & Basilisks',
        canon: 'Ministry Beast Registry · Specific Counters',
        opening: {
          meCommands: [
            {
              label: 'Chalk Counter Pairs',
              command: '/me chalks three stark pairs in bold capitals: "Lethifold -> Patronus", "Basilisk -> Rooster / Phoenix", "Nundu -> 100+ Wizards."',
            },
            {
              label: 'Place Silver Mirror',
              command: '/me props an angled handheld mirror carefully along the lectern edge beside a painted rooster feather.',
            },
          ],
          hook: 'At N.E.W.T. level, brute-force dueling gets talented wizards killed the fastest. Against apex XXXXX predators, Stunning Spells, Shield Charms, and fiery hexes mean nothing at all—survival belongs strictly to the witch or wizard who knows the exact biological or magical counter before the shadow glides under the door.',
          context: 'Fifth- through seventh-years drill life-or-death counter-recognition, separating ordinary combat instincts from precise XXXXX survival rules.',
          warmupPrompt: {
            question: 'What is the ONLY known magical defense capable of driving back a hungry Lethifold?',
            answer: 'The Patronus Charm—no ordinary offensive spell affects a Lethifold.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Sweep Cloak Shadow',
              command: '/me lets a black travelling cloak billow low across the stone flags to mimic a gliding Lethifold at midnight.',
            },
          ],
          points: [
            {
              heading: 'Lethifold & Sole Patronus Defense',
              detail: 'Found in tropical climates, the XXXXX-rated Lethifold resembles a half-inch-thick black cloak gliding silently along the ground at night. It suffocates sleeping victims completely before digesting them without a trace—and because Stunners and Impediment Jinxes fail, only a corporeal or misty Patronus repels it.',
            },
            {
              heading: 'Nundu Plague-Breath Terror',
              detail: 'Widely considered the deadliest creature in East Africa, the gigantic spotted Nundu moves silently despite its leopard-like bulk and exhales breath laden with virulent plague. Whole villages have been wiped out by one beast, and no Nundu has ever been subdued by fewer than roughly one hundred skilled wizards working together.',
            },
            {
              heading: 'Basilisk Gaze & Reflection',
              detail: 'The King of Serpents—hatched from a chicken’s egg beneath a toad—kills instantly whenever anyone meets its giant yellow eyes directly. Anyone glimpsing that gaze indirectly through water, glass, ghosts, or mirrors suffers instant Petrification instead, reversible only via Mandrake Restorative Draught.',
            },
            {
              heading: 'Fatal Basilisk Weaknesses',
              detail: 'Despite living centuries and shedding lethal venom, a Basilisk carries two absolute weaknesses: the crowing of an ordinary rooster proves instantly fatal to it, and Phoenix tears cure its deadly venom while Phoenix talons can blind those lethal eyes.',
            },
          ],
          pitfall: {
            mistake: 'Trying to blast a Lethifold with Stupefy, confronting a Nundu with a small Auror trio, or peeking around corners without a mirror near a Basilisk.',
            correction: 'Drill exact threat-to-counter pairings until automatic, and retreat immediately whenever required team numbers or counters are absent.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Fire Threat Cues',
              command: '/me points sharply around the room calling out "Lethifold!", "Nundu!", and "Basilisk!" at rising speed.',
            },
            {
              label: 'Check Instant Counters',
              command: '/me listens keenly to every rapid shout from the benches, correcting any vague "hit it with Stupefy" reflexes on the spot.',
            },
          ],
          activityTitle: 'Apex Threat Rapid-Fire Counter Drill',
          setup: 'The class runs an intense sixty-second survival recall drill pairing sudden XXXXX encounters with their exact canon counter or escape protocol.',
          steps: [
            'When the professor shouts a creature name, shout back its sole verified counter—Patronus, 100+ Wizards, or Rooster Crow and Phoenix/Mirror—within two seconds.',
            'In pairs, practice the indirect corner-check posture using a small pocket mirror without ever looking down an open hallway directly.',
            'Explain in one crisp sentence why conventional dueling habits fail against all three apex creatures.',
          ],
          stretchChallenge: 'Why is the famous wizarding traveler Flavius Belby’s survival account in Papua New Guinea still required reading for every Lethifold briefing?',
        },
        closing: {
          meCommands: [
            {
              label: 'Stow Pocket Mirror',
              command: '/me snaps the handheld mirror shut, wipes the three counter-pairs clean from the board, and tucks the black cloak away.',
            },
          ],
          reviewQA: [
            {
              question: 'Which XXXXX beast shares its single reliable magical defense with Dementors?',
              answer: 'The Lethifold—only the Patronus Charm drives it off.',
            },
            {
              question: 'Why does seeing a Basilisk’s eyes through a mirror or puddle petrify rather than kill?',
              answer: 'Indirect reflection breaks the lethal direct gaze, inflicting rigid Petrification instead of instant death.',
            },
          ],
          homework: 'Produce a laminated-style survival card listing habitat, lethality mechanism, and exact counter for Lethifolds, Nundus, and Basilisks.',
          takeaway: 'When facing XXXXX threats, forget fancy dueling—remember the one counter nature left behind and use it fast.',
        },
      },
      {
        id: 'be-57-4',
        title: 'Acromantulas & Borneo Origins',
        canon: 'Ministry Beast Registry · Rating XXXXX · Man-Eating Colony',
        opening: {
          meCommands: [
            {
              label: 'Tap Pincer Chart',
              command: '/me taps two curved black pincers drawn on a towering anatomical chart of an eight-eyed giant Borneo spider.',
            },
            {
              label: 'Display Venom Phial',
              command: '/me holds up an empty crystal phial labeled "100 Galleons a Pint — Do Not Harvest Live" beside the lectern.',
            },
          ],
          hook: 'Most creatures that speak fluent human English sit safely in the Being Division alongside goblins and house-elves—yet the Acromantula remains locked firmly at XXXXX Beast. Step ten yards into a dark Borneo hollow where hundreds of clicking pincers echo through the mist, and you will never ask why again.',
          context: 'N.E.W.T. students examine the Ministry’s sharpest boundary between speech capacity and violent instinct, plus the deadly economics of illegal venom harvesting.',
          warmupPrompt: {
            question: 'Why does the Ministry classify Acromantulas as Beasts rather than Beings despite their ability to speak human language?',
            answer: 'Because their ferocious, uncontrollable man-eating nature prevents peaceful coexistence under Being laws.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Mimic Pincer Click',
              command: '/me clicks two wooden castanets sharply together to imitate the agitated warning sound of a roused spider.',
            },
          ],
          points: [
            {
              heading: 'Suspected Wizard-Bred Guard Origins',
              detail: 'Native to the dense jungles of Borneo, Acromantulas grow up to fifteen feet in leg-span, sporting thick black hair, eight glossy eyes, and massive curved pincers. Because they guard hoards so fiercely and speak human speech, Magizoologists widely suspect wizards bred them centuries ago to protect treasure.',
            },
            {
              heading: 'Colony Hierarchy & Hollows',
              detail: 'Acromantulas weave vast dome-shaped webs in dark forest hollows and breed rapidly from large soft beachball-sized eggs—which remain Class A Non-Tradeable. Colonies obey a respected patriarch or matriarch, clicking their pincers furiously whenever outsiders step close or threaten young.',
            },
            {
              heading: 'Speech Without Peace',
              detail: 'Despite possessing near-human intelligence and fluent speech, an Acromantula’s overwhelming appetite for human flesh overrides diplomacy the moment its leader is absent or hungry. Only the rarest lifelong compacts with solitary keepers ever restrain a colony’s fangs.',
            },
            {
              heading: '100-Galleon Venom Peril',
              detail: 'Acromantula venom dries quickly after death, making fresh liquid harvest extraordinarily rare and valued at roughly one hundred Galleons a pint. Even so, venturing near live nests to milk pincers is virtually suicidal, so wise apothecaries rely strictly on legally recovered carcasses.',
            },
          ],
          pitfall: {
            mistake: 'Trying to reason with a hungry wild Acromantula or sneaking into a colony at night to harvest high-priced venom.',
            correction: 'Give known Acromantula hollows a wide berth, never expect speech to ensure mercy, and source venom strictly from safe post-mortem recovery.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Assign Council Roles',
              command: '/me hands brief policy cards to pairs representing Ministry Being-Division clerks and Borneo Wildlife Rangers.',
            },
            {
              label: 'Cue Forest Tension',
              command: '/me taps the wooden castanets softly across the seminar room as students weigh diplomacy versus hard XXXXX containment.',
            },
          ],
          activityTitle: 'Beast vs. Being Classification Debate',
          setup: 'Pairs debate why Ministry law denies Acromantulas Being status and plan how Rangers safely handle a discovered illegal colony.',
          steps: [
            'The Being-Division clerk states the strongest case for inclusion—fluent speech, loyalty to a patriarch, and complex social memory.',
            'The Borneo Ranger counters with XXXXX safety evidence—predatory instinct toward humans, rapid egg hatching, and lethal pincer clicks.',
            'Together, outline two non-suicidal rules for tracking colony edges and quarantining Class A Non-Tradeable Acromantula eggs.',
          ],
          stretchChallenge: 'Why does Acromantula venom become easiest to collect immediately after death yet almost worthless if left too many hours?',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Anatomical Scroll',
              command: '/me rolls up the giant Borneo spider scroll and places the labeled crystal venom phial back inside a locked drawer.',
            },
          ],
          reviewQA: [
            {
              question: 'In what region of the world did Acromantulas originate?',
              answer: 'The dense jungles of Borneo.',
            },
            {
              question: 'Why is attempting to harvest fresh Acromantula venom from a live colony considered suicidal?',
              answer: 'Acromantulas are massive, fast, intelligent predators whose colony swarms anyone disturbing their nests.',
            },
          ],
          homework: 'Write five inches evaluating the Ministry’s Beast-vs-Being distinction using Acromantulas, Centaurs, and Merpeople as case studies.',
          takeaway: 'Fluent speech does not make a safe neighbor—respect the clicking pincers from outside the hollow.',
        },
      },
      {
        id: 'be-57-5',
        title: 'Sphinxes & Riddles',
        canon: 'Ministry Beast Registry · Rating XXXX · Egyptian Guardians',
        opening: {
          meCommands: [
            {
              label: 'Chalk Pyramid Gate',
              command: '/me chalks a tall Egyptian sandstone gate guarded by a poised, lion-bodied Sphinx across the classroom slate.',
            },
            {
              label: 'Tap Hourglass Down',
              command: '/me sets a brass minute-glass solidly beside the lectern, waiting for complete silence before reading the riddle.',
            },
          ],
          hook: 'Most deadly beasts give no warning before they lunge; an Egyptian Sphinx politely sits back on her haunches and hands you one fair chance to prove your wits. Solve her riddle cleanly and she steps aside like a gracious sentry—stumble or try to bluff a clever beast, and those lion claws close the gate forever.',
          context: 'N.E.W.T. students study cognitive guardians used for magical vault security, learning calm reasoning and safe retreat under pressure.',
          warmupPrompt: {
            question: 'What distinct cultural trait makes Sphinxes uniquely suited to guarding ancient wizarding vaults?',
            answer: 'Their deep love of complex puzzles and riddles—blocking intruders unless they prove worthy by solving the test.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Riddle Rules',
              command: '/me writes three golden guard rules on the slate: "Listen Fully, Answer Once, Retreat If Unsure."',
            },
          ],
          points: [
            {
              heading: 'Ancient Egyptian Vault Sentries',
              detail: 'Native to Egypt, the XXXX-rated Sphinx blends a proud human head with the muscular body and razor claws of a great lion. For over a millennium, Egyptian witches and wizards have employed Sphinxes to protect priceless tombs, relics, and locked vaults.',
            },
            {
              heading: 'Intellectual Puzzle Passion',
              detail: 'Sphinxes possess sharp human-level intelligence and delight deeply in clever wordplay, paradoxes, and layered riddles. Rather than slaughtering travelers blindly, a guarding Sphinx grows visibly pleased when posed a fair mental challenge.',
            },
            {
              heading: 'All-or-Nothing Answer Contract',
              detail: 'A Sphinx’s riddle carries strict binding etiquette: answer correctly on your chosen attempt and she grants peaceful, unharmed passage past the threshold. Speak a false guess or fumble the answer, and she switches instantly into lethal guardian mode.',
            },
            {
              heading: 'Smart Retreat Over Bluffing',
              detail: 'Crucially, a Sphinx only turns violent when someone attempts to force past her without answering or speaks an incorrect solution. If a riddle stumps you completely, never bluff or guess wildly—bow politely, declare no answer, and retreat before crossing her line.',
            },
          ],
          pitfall: {
            mistake: 'Blurting out a hasty wild guess under pressure or trying to slip behind a Sphinx with a Disillusionment Charm.',
            correction: 'Think through every word silently, test clues with calm logic, and bow out backward without guessing if the solution remains uncertain.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pose Timed Riddle',
              command: '/me folds his hands atop the lectern and delivers a crisp classical riddle while flipping a ten-second sandglass.',
            },
            {
              label: 'Watch Calm Reasoning',
              command: '/me raises an eyebrow steadily at students tempted to blurt quick guesses, reminding them that silence beats fatal bluffs.',
            },
          ],
          activityTitle: 'Ten-Second Vault Gate Riddle Trial',
          setup: 'Students face a timed gatekeeper trial: solve a classic riddle cleanly within ten seconds or declare a polite, disciplined retreat.',
          steps: [
            'Listen cleanly without interrupting to the riddle: "I have keys that open no locks, space but no room—you can enter, yet never go outside. What am I?"',
            'Take five quiet seconds to test your answer (a keyboard or piano) with a partner—or decide aloud to retreat rather than risk a wild guess.',
            'Pairs then compose one crisp two-line riddle of their own worthy of guarding a Hogwarts vault door.',
          ],
          stretchChallenge: 'Why should an explorer or maze contender read a Sphinx’s posture as carefully as her spoken clues?',
        },
        closing: {
          meCommands: [
            {
              label: 'Open Chalk Gate',
              command: '/me erases the chalked barrier lines cleanly across the sandstone gate and lowers the brass sandglass.',
            },
          ],
          reviewQA: [
            {
              question: 'Why have Egyptian wizards employed Sphinxes to guard treasure for over a thousand years?',
              answer: 'They are fiercely strong, incorruptible sentries who faithfully test intruders with fair riddles rather than straying from their posts.',
            },
            {
              question: 'What is the safest choice if you realize you truly cannot solve a Sphinx’s riddle?',
              answer: 'Do not bluff or guess wildly—stay back from the threshold and retreat politely.',
            },
          ],
          homework: 'Write a short analysis of Sphinx guardian etiquette alongside two original riddles designed with fair, solvable wordplay.',
          takeaway: 'A Sphinx respects sharp wits and honest humility—solve cleanly to pass, or step back before a wrong guess seals your fate.',
        },
      },
      {
        id: 'be-57-6',
        title: 'Manticores & Chimaeras',
        canon: 'Ministry Beast Registry · Rating XXXXX · Greek Apex Beasts',
        opening: {
          meCommands: [
            {
              label: 'Unfurl Twin Scrolls',
              command: '/me pins twin Greek beast scrolls side by side, each stamped in bold red ink: "CLASS A NON-TRADEABLE — AVOID."',
            },
            {
              label: 'Point to Scorpion Tail',
              command: '/me traces the barbed scorpion stinger and fierce lion paws sketched along the Manticore parchment.',
            },
          ],
          hook: 'Throughout the entire span of recorded magical history, only one wizard ever managed to slay a Chimaera—and the poor fool fell straight off his winged horse from sheer exhaustion right afterward. Put a Chimaera beside a Manticore—a creature that hums soft lullabies while devouring its prey—and you are staring at Greece’s two deadliest reasons to stay far away.',
          context: 'N.E.W.T. candidates confront the starkest tier of XXXXX apex predators, reinforcing international Class A prohibitions and non-engagement survival.',
          warmupPrompt: {
            question: 'What chilling habit distinguishes a Manticore while it devours unfortunate prey?',
            answer: 'It croons softly and tunefully to itself the entire time it feeds.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Greek Anatomy',
              command: '/me sketches two three-part outlines: "Human + Lion + Scorpion" beside "Lion + Goat + Dragon."',
            },
          ],
          points: [
            {
              heading: 'Crooning Manticore Predators',
              detail: 'Native to Greece, the XXXXX-rated Manticore combines a human head, a massive lion’s body, and a curling scorpion tail whose sting kills instantaneously. Its thick hide repels almost every known spell, and it unnervingly croons softly while tearing prey apart.',
            },
            {
              heading: 'Three-Beast Chimaera Fury',
              detail: 'Equally native to Greece, the Chimaera merges a roaring lion’s head, a stout goat’s body, and a fire-breathing dragon’s tail into one ferocious terror. Bloodthirsty and virtually unstoppable, it treats armored wizards as effortless sport.',
            },
            {
              heading: 'Sole Historical Victory Cost',
              detail: 'Only one wizard in recorded history—armed with swift aerial mount and extraordinary fortune—ever successfully killed a wild Chimaera. Even then, the victory proved Pyrrhic: battered and utterly spent, he toppled from his winged horse to his death moments later.',
            },
            {
              heading: 'Class A Non-Tradeable Eggs',
              detail: 'Chimaera eggs sit firmly on the Class A Non-Tradeable list alongside dragon and Acromantula eggs, carrying heavy Azkaban penalties for trafficking. Because neither Manticores nor Chimaeras respond to taming or solo spells, immediate evasion remains the sole sane policy.',
            },
          ],
          pitfall: {
            mistake: 'Approaching Greek mountain sightings out of bravado, or attempting to trade smuggled Chimaera eggs for trophy value.',
            correction: 'Keep clear of suspected territories immediately, alert international Beast Division squads, and respect absolute Class A bans.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Deal Anatomy Cards',
              command: '/me hands mixed anatomical part cards—scorpion stinger, goat torso, human face, dragon tail—to student pairs.',
            },
            {
              label: 'Time Rapid Sorting',
              command: '/me checks pairs’ sorted beast traits quickly while quizzing them on Class A egg rules and defensive limits.',
            },
          ],
          activityTitle: 'Apex Anatomy Sort & Evasion Protocol',
          setup: 'Pairs sort mixed Greek anatomical traits rapidly between Manticores and Chimaeras, then issue a concise sanctuary evacuation call.',
          steps: [
            'Sort the six body traits cleanly under Manticore (human head, lion body, scorpion tail) versus Chimaera (lion head, goat body, dragon tail).',
            'State aloud why Stunning Spells fail against a Manticore and why no solo Auror is ever sent after a Chimaera.',
            'Draft a crisp two-line emergency notice warning travelers away from a Greek mountain valley while flagging Class A smuggling law.',
          ],
          stretchChallenge: 'Remembering Lesson 2 of this year band, what unlawful catastrophe occurred when someone tried crossing a Manticore with a Fire Crab?',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Greek Warnings',
              command: '/me rolls the twin scarlet-stamped Greek scrolls neatly and secures them inside a locked walnut scroll tube.',
            },
          ],
          reviewQA: [
            {
              question: 'Why are Chimaera eggs strictly classified as Class A Non-Tradeable?',
              answer: 'Because hatching an untrainable, bloodthirsty XXXXX predator endangers entire communities and breaches global magical safety.',
            },
            {
              question: 'What happened to the only wizard in history who managed to slay a Chimaera?',
              answer: 'Exhausted by the battle, he fell off his winged horse to his death immediately afterward.',
            },
          ],
          homework: 'Write a five-inch comparison of Manticores and Chimaeras covering anatomy, spell immunity, historical encounters, and Class A prohibitions.',
          takeaway: 'When even history’s sole victor did not survive the fight, wise wizards turn back at the first shadow.',
        },
      },
      {
        id: 'be-57-7',
        title: 'Erumpents & Explosive Fluid',
        canon: 'Ministry Beast Registry · Rating XXXX · African Rhino-Beast',
        opening: {
          meCommands: [
            {
              label: 'Prop Explosive Placard',
              command: '/me places a heavy iron warning placard reading "ZERO IMPACT OR SPARKS" beside a sketch of a massive rhino-beast.',
            },
            {
              label: 'Measure Horn Blueprint',
              command: '/me taps a three-foot curved horn diagram marked with bright crimson warning arrows at its hollow tip.',
            },
          ],
          hook: 'Never mount an Erumpent horn above your mantelpiece unless you fancy seeing your entire cottage blown to gravel in half a second. Weighing up to a ton across African savannas, this thick-skinned beast carries a horn filled with volatile fluid that makes anything it pierces—stone walls, trees, or careless visitors—explode violently.',
          context: 'N.E.W.T. students learn Class B Tradeable Material hazards and understand why reckless spellfire near volatile creatures causes catastrophic blast damage.',
          warmupPrompt: {
            question: 'What happens to any solid object—stone, tree, or skin—pierced by a wild Erumpent’s horn?',
            answer: 'The horn injects a volatile magical fluid that causes the pierced target to explode violently.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Class B Tag',
              command: '/me writes "CLASS B TRADEABLE — EXTREME CAUTION" across the board above "Zero Stunning Near the Horn."',
            },
          ],
          points: [
            {
              heading: 'Heavy African Rhino-Beast',
              detail: 'Native to Africa, the XXXX-rated Erumpent resembles an enormous grey rhinoceros weighing over a ton, sporting a dense spell-resistant hide and a swinging rope-like tail. Peaceable unless provoked, it charges with devastating momentum once startled or cornered.',
            },
            {
              heading: 'Detonating Horn Fluid',
              detail: 'Sitting atop its snout is a massive, razor-sharp horn containing a glowing orange fluid capable of blasting granite boulders, brick walls, and steel doors apart on injection. Even detached horns keep their volatile potency for years if jolted, heated, or struck by stray sparks.',
            },
            {
              heading: 'Self-Limiting Mating Clashes',
              detail: 'Erumpents bear only a single calf at a time, and wild populations remain naturally scarce across the plains. During mating season, rival bulls clash so violently over territory that they routinely pierce and detonate each other on the spot.',
            },
            {
              heading: 'Class B Material Regulation',
              detail: 'Erumpent horns, tails, and extracted fluid hold Class B Tradeable Material status—legal only under stringent Ministry transport wards and cushioned storage. Never cast fiery hexes, Bombarda, or sharp Stunning Spells anywhere near a horn, mounted or alive.',
            },
          ],
          pitfall: {
            mistake: 'Casting a Stunning Spell directly at a charging Erumpent’s snout or displaying an unwarded horn near a fireplace.',
            correction: 'Use wide non-impact distractions or calming pheromones to divert an Erumpent’s path, and store horns strictly inside cushioned, spell-shielded vaults.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Mark Hazard Radius',
              command: '/me draws a wide twenty-foot chalk blast radius around an empty wooden crate in the center of the yard.',
            },
            {
              label: 'Question Cast Choices',
              command: '/me pauses mid-drill whenever a student suggests a direct impact spell, challenging them to explain the blast outcome.',
            },
          ],
          activityTitle: 'Class B Blast-Radius Assessment',
          setup: 'Pairs evaluate two hazardous situations—a loose charging bull in a paddock and a misplaced horn in an antique shop—and choose non-detonating protocols.',
          steps: [
            'Explain in one clear sentence why casting Stupefy or Reducto toward a charging Erumpent’s horn risks blowing up the whole field.',
            'Propose one gentle, non-impact diversion—such as a soft glowing orb or scent lure—to steer a startled Erumpent clear of stone walls.',
            'List three mandatory safety rules for packing and transporting a Class B Tradeable Erumpent horn legally.',
          ],
          stretchChallenge: 'How might an unsuspecting collector—mistake a mounted Erumpent horn for a harmless antique trophy over the parlor hearth, and what happens next?',
        },
        closing: {
          meCommands: [
            {
              label: 'Clamp Cushioned Box',
              command: '/me sets a padded iron-and-felt specimen box gently onto the shelf and wipes the wide chalk blast circle away.',
            },
          ],
          reviewQA: [
            {
              question: 'Why should you NEVER cast a direct Stunning Spell at a charging Erumpent’s horn?',
              answer: 'Impact or magical sparks near the horn risk detonating its volatile explosive fluid on the spot.',
            },
            {
              question: 'What unusual behavioral factor naturally keeps wild Erumpent populations small?',
              answer: 'Rival males frequently pierce and blow each other up during territorial mating clashes.',
            },
          ],
          homework: 'Write a formal Class B safety protocol covering Erumpent horn storage, home trophy hazards, and safe diversion rules.',
          takeaway: 'Never strike what explodes—give an Erumpent’s horn wide berth, zero sparks, and cushioned vaults.',
        },
      },
      {
        id: 'be-57-8',
        title: 'Thunderbirds & Wampus Cats',
        canon: 'North American Beasts · Ilvermorny Houses',
        opening: {
          meCommands: [
            {
              label: 'Pin Ilvermorny Crests',
              command: '/me pins two vivid North American crests onto the board: a soaring six-winged storm-raptor and a sleek six-legged panther.',
            },
            {
              label: 'Display Raptor Feather',
              command: '/me lifts a long, slate-blue tail feather crackling faintly with static ozone above the timber lectern.',
            },
          ],
          hook: 'Cross the Atlantic to North America, where two of the continent’s noblest wild beasts lent both their names and their fierce traits to the houses of Ilvermorny. One whips up lightning storms with a beat of its multi-tiered wings; the other reads your very thoughts across an Appalachian ridge before you can draw your wand.',
          context: 'N.E.W.T. candidates broaden their global Magizoology fluency beyond Britain, studying MACUSA wildlife protections and North American apex abilities.',
          warmupPrompt: {
            question: 'What dramatic weather phenomenon erupts immediately whenever an Arizona Thunderbird takes flight?',
            answer: 'It whips up sweeping storms—complete with thunder and lightning—with the beat of its multiple wings.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Flight Map',
              command: '/me draws sweeping storm arrows from arid Arizona peaks east toward forested Appalachian ridges on a North American map.',
            },
          ],
          points: [
            {
              heading: 'Storm-Bearing Arizona Thunderbirds',
              detail: 'Native to the arid mountains of Arizona, the Thunderbird is a magnificent raptor closely related to the Phoenix, boasting multiple pairs of shimmering wings. It senses supernatural danger keenly from miles away and generates real storms across open skies as it beats upward.',
            },
            {
              heading: 'Sought-After Wand Core Feathers',
              detail: 'Thunderbird tail feathers form extraordinarily powerful, temperamental wand cores championed by famed American wandmaker Shikoba Wolfe. Because they detect hidden peril early and fire curses preemptively when provoked, Thunderbird wands demand steady, principled wielders.',
            },
            {
              heading: 'Hypnotic Wampus Cat Panthers',
              detail: 'Roaming the misty Appalachian Mountains, the Wampus Cat resembles a sleek, muscular cougar walking swiftly upon six legs. Capable of natural Legilimency and piercing hypnosis, it reads a hunter’s intentions instantly—making ambushes virtually impossible and earning it near-mythic survival status.',
            },
            {
              heading: 'MACUSA Wildlife Protection',
              detail: 'Both Thunderbirds and Wampus Cats stand under fierce legal protection enforced by the Magical Congress of the United States of America. Trafficking feathers, pelts, or captive chicks invites immediate international MACUSA prosecution alongside steep Ministry penalties.',
            },
          ],
          pitfall: {
            mistake: 'Trying to sneak up quietly behind a Wampus Cat or assuming MACUSA borders ignore British collectors.',
            correction: 'Respect international sanctuary treaties cleanly, never attempt stealth ambushes on telepathic beasts, and honor MACUSA wildlife permits.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Compare Regional Traits',
              command: '/me chalks a two-column North American chart comparing "Arizona Sky" with "Appalachian Ridge" across the field slate.',
            },
            {
              label: 'Quiz Ilvermorny Links',
              command: '/me moves along the benches prompting students to connect each creature’s wild talent to the Ilvermorny house it represents.',
            },
          ],
          activityTitle: 'Transatlantic Wildlife & Wand-Core Brief',
          setup: 'Pairs contrast Thunderbird and Wampus Cat habitats, magical defenses, and international legal status as part of a transatlantic Magizoology briefing.',
          steps: [
            'Compare the Thunderbird’s danger-sensing storm wings with the Wampus Cat’s Legilimency and six-legged speed.',
            'Explain in one crisp sentence why trying to ambush a Wampus Cat by sneaking quietly through brush always fails.',
            'Identify the Ilvermorny house traits inspired by each creature (adventurers for Thunderbird, warriors for Wampus) and cite MACUSA protection law.',
          ],
          stretchChallenge: 'Compare Shikoba Wolfe’s Thunderbird-feather wands with Ollivander’s Phoenix-feather cores—how do two close avian cousins differ in temperament?',
        },
        closing: {
          meCommands: [
            {
              label: 'Store Ozone Feather',
              command: '/me seals the crackling slate-blue Thunderbird feather inside a dry cedar box and unpins the two Ilvermorny crests.',
            },
          ],
          reviewQA: [
            {
              question: 'Which innate magical ability makes a Wampus Cat nearly impossible to ambush or capture?',
              answer: 'Its natural Legilimency and hypnotic gaze allow it to read approaching hunters’ intentions instantly.',
            },
            {
              question: 'What happens in the sky whenever a Thunderbird launches into flight?',
              answer: 'Its beating wings summon fierce storms and rolling thunder across the region.',
            },
          ],
          homework: 'Write a five-inch transatlantic fauna report contrasting Thunderbirds and Wampus Cats under MACUSA protection laws.',
          takeaway: 'From storm-lashed Arizona skies to mind-reading mountain ridges, global Magizoology begins with respecting foreign borders and wild gifts.',
        },
      },
      {
        id: 'be-57-9',
        title: 'Runespoors & Three-Headed Lore',
        canon: 'Ministry Beast Registry · Rating XXXX · Burkina Faso',
        opening: {
          meCommands: [
            {
              label: 'Display Serpent Diagram',
              command: '/me pins a vivid orange-and-black three-headed serpent chart labeled neatly: "Left: Planner, Middle: Dreamer, Right: Critic."',
            },
            {
              label: 'Show Spotted Egg',
              command: '/me sets a smooth pale ceramic model egg beside a mortar, illustrating the only snake known to lay eggs through its mouth.',
            },
          ],
          hook: 'Imagine carrying three entirely separate minds on a single six-foot orange-and-black body—one plotting the route, one lost in poetic daydreams, and the third criticizing every move until it snaps off the other two heads in pure spite. Welcome to Burkina Faso’s Runespoor, the only three-headed serpent whose fiercest rival is literally itself.',
          context: 'N.E.W.T. students examine unusual anatomical specialization, venomous safety protocols, and Dark-wizard stigma surrounding XXXX serpents.',
          warmupPrompt: {
            question: 'Through what bizarre anatomical opening does a Runespoor lay its prized eggs?',
            answer: 'Through its mouth—the only magical creature known to lay eggs orally.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Point Three Heads',
              command: '/me taps each painted head on the chart in turn—Left, Middle, and Right—noting the venomous fangs reserved for the Critic.',
            },
          ],
          points: [
            {
              heading: 'Burkina Faso Vivid Serpent',
              detail: 'Native to the tiny African nation of Burkina Faso, the XXXX-rated Runespoor grows six to seven feet long in striking bands of bright orange and black. Because its vibrant scales stand out starkly against dry scrubland, the Ministry there sets aside guarded reserves invisible to Muggle eyes.',
            },
            {
              heading: 'Three Distinct Head Roles',
              detail: 'Each of a Runespoor’s three heads governs an utterly separate personality: the Left head serves as the practical Planner deciding where to slither and hunt; the Middle head functions as the serene Dreamer, sometimes staring entranced for days; and the Right head acts as the irritable Critic.',
            },
            {
              heading: 'Fratricidal Venomous Fangs',
              detail: 'Only the Right head carries deadly venomous fangs, constantly hissing scornful commentary at its siblings’ choices. Runespoors rarely live to old age because the furious Right head routinely bites off the Left or Middle head out of sheer exasperation—sometimes dooming the whole body.',
            },
            {
              heading: 'Oral Eggs & Dark Association',
              detail: 'Runespoor eggs emerge exclusively through the mouth and fetch steep prices for brews stimulating mental agility and quick wit. Although favorite pets of historic Dark wizards—who treasured their dramatic appearance—Runespoors remain protected wildlife, never harmless toys.',
            },
          ],
          pitfall: {
            mistake: 'Treating all three Runespoor heads as equally harmless or ignoring the venomous Right head while calming the Dreamer.',
            correction: 'Always watch and shield against the irritable Right head first—venom lives solely there—and respect reserve protections.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Assign Three-Head Trios',
              command: '/me groups students into tight shoulder-to-shoulder trios facing forward as Left Planner, Middle Dreamer, and Right Critic.',
            },
            {
              label: 'Cue Comic Debate',
              command: '/me points to each trio for a lively fifteen-second debate on crossing a mossy log while keeping Right’s temperament in check.',
            },
          ],
          activityTitle: 'Three-Headed Runespoor Debate Trio',
          setup: 'Trios stand shoulder-to-shoulder as one Runespoor deciding whether to cross a stream, acting out all three distinct head personalities in fifteen seconds.',
          steps: [
            'Left (Planner) states a crisp, practical plan to hunt frogs along the shaded bank.',
            'Middle (Dreamer) drifts calmly off-topic, admiring cloud reflections on the water instead of watching the path.',
            'Right (Critic) interrupts sharply with witty complaints about both siblings—then the trio pauses to point out which head holds actual venom.',
          ],
          stretchChallenge: 'Why is the number three—featured in Runespoor heads and ancient Arithmancy—so strongly linked to magical stability and tension?',
        },
        closing: {
          meCommands: [
            {
              label: 'Cover Serpent Chart',
              command: '/me folds the vivid orange-and-black serpent diagram cleanly and stores the model egg inside a padded specimen tray.',
            },
          ],
          reviewQA: [
            {
              question: 'What are the exact distinct roles of a Runespoor’s Left, Middle, and Right heads?',
              answer: 'Left is the Planner, Middle is the Dreamer, and the venomous Right head is the Critic.',
            },
            {
              question: 'Why do wild Runespoors rarely survive to very old age?',
              answer: 'The irritable Right head frequently grows so annoyed that it bites the other heads right off.',
            },
          ],
          homework: 'Draw a labeled anatomical diagram of a Runespoor marking all three head roles, its Burkina Faso origin, and its potion egg use.',
          takeaway: 'Guard the venomous Critic, respect the Dreamer, and remember why three heads rarely agree for long.',
        },
      },
      {
        id: 'be-57-10',
        title: 'Zouwu & International Reserves',
        canon: 'Ministry Beast Registry · Chinese Elephant-Sized Cat',
        opening: {
          meCommands: [
            {
              label: 'Twirl Feathered Wand',
              command: '/me twirls a bright feathered cat-wand gently beside a vibrant silk scroll showing an elephant-sized striped Chinese cat.',
            },
            {
              label: 'Pin Global Reserve Map',
              command: '/me clips golden sanctuary pins across China, Romania, and South America on a global conservation chart.',
            },
          ],
          hook: 'Picture a wild striped cat the size of a charging elephant, draped in a fiery mane with four long curved fangs and a ruffled tail five times longer than its spine—capable of leaping a thousand miles before sundown. Terrifying enough to clear an entire Paris boulevard, yet wave one bright feather toy softly in front of its nose and watch an apex predator purr like a kitten.',
          context: 'Concluding their N.E.W.T. Magizoology track, fifth- through seventh-years unite fearless fieldcraft with compassionate international conservation.',
          warmupPrompt: {
            question: 'How great a distance can a healthy Zouwu cover in a single day’s leaps?',
            answer: 'Up to one thousand miles in a single day.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Set Feather Toy Down',
              command: '/me lowers the jingling feather wand calmly toward the grass to model non-aggressive de-escalation.',
            },
          ],
          points: [
            {
              heading: 'Thousand-Mile Chinese Giant',
              detail: 'Native to China, the XXXXX-rated Zouwu resembles an enormous striped cat roughly the size of an elephant, crowned with a ragged mane, curved fangs, sharp claws, and a long multi-colored ruffled tail. Using explosive feline power, it bounds effortlessly across mountains—covering up to a thousand miles daily.',
            },
            {
              heading: 'Fearsome Exterior, Kitten Heart',
              detail: 'Despite its monstrous scale and deafening roar when cornered, a frightened Zouwu acts remarkably like a giant, overstimulated housecat. Aggressive hexes, shouts, and bright flashes panic it into destructive rampages, whereas quiet calm and a simple feathered lure soothe it rapidly.',
            },
            {
              heading: 'Rescuing Trafficked Circus Beasts',
              detail: 'Cruel underground magical circuses occasionally smuggle injured Zouwus and other rare XXXXX beasts across borders, keeping them chained in cramped wagons. Cross-border reserve rangers risk steep danger raiding black-market shows to heal scarred captives and carry them home.',
            },
            {
              heading: 'Compassion Anchors Magizoology',
              detail: 'Eastern sanctuary keepers who calm a panicked Zouwu with a simple silken bell-feather toy prove the core truth of advanced Magizoology. True mastery never confuses cruelty or brute force with courage—fearless respect paired with genuine empathy saves both creature and crowd.',
            },
          ],
          pitfall: {
            mistake: 'Meeting a cornered, panicked Zouwu with aggressive Stunning Spells or loud Auror shouts in crowded streets.',
            correction: 'Clear panicked bystanders silently, lower wands, and use calm feline play cues or soothing sanctuaries to guide the giant safely home.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Stage Street Rescue',
              command: '/me lays out chalk street corners representing a crowded city square where a terrified, escaped circus beast has stopped.',
            },
            {
              label: 'Guide Calm De-Escalation',
              command: '/me circles the square testing whether students keep voices low and movements inviting rather than brandishing wands.',
            },
          ],
          activityTitle: 'International Sanctuary De-Escalation Simulation',
          setup: 'Pairs simulate rescuing a panicked, circus-scarred Zouwu in an urban square without hurting bystanders or startling the beast into a thousand-mile bolt.',
          steps: [
            'Clear the chalk boulevard silently by signaling onlookers back without yelling, sirens, or bright wand sparks.',
            'Kneel steadily at eye level with an outstretched feathered lure, moving the wand rhythmically like a harmless bird to catch the Zouwu’s focus.',
            'Guide the calmed giant step by step toward an open sanctuary suitcase or Apparition-warded reserve trailer, then outline one cross-border treaty step.',
          ],
          stretchChallenge: 'Think across all thirty lessons from Flobberworms to Zouwus—what single golden rule connects safe handling at X all the way up to XXXXX?',
        },
        closing: {
          meCommands: [
            {
              label: 'Pack Feather Wand',
              command: '/me rests the feathered silk bell-wand gently atop the sanctuary ledger and rolls up the eastern habitat map.',
            },
          ],
          reviewQA: [
            {
              question: 'How do experienced sanctuary keepers safely calm a panicked Zouwu in open terrain?',
              answer: 'He soothed its feline instincts peacefully using a simple feathered cat toy rather than aggressive spells.',
            },
            {
              question: 'How far can a Zouwu travel in a single day?',
              answer: 'Up to one thousand miles.',
            },
          ],
          homework: 'Write a five-inch N.E.W.T. synthesis essay arguing how international reserves protect trafficked XXXXX beasts through compassion and law.',
          takeaway: 'From tiny Bowtruckles to thousand-mile Zouwus, fearless respect and gentle empathy are the sharpest tools any Magizoologist carries.',
        },
      },
    ],
  },
};
