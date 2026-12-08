import type { SubjectCurriculum } from '../../types/curriculum';

export const MUGGLE_CURRICULUM: SubjectCurriculum = {
  id: 'muggle',
  name: 'Muggle Studies',
  shortName: 'Muggle',
  tagline: 'Non-magical ingenuity, Statute blending, and 1890 Victorian Muggle society without magic',
  years: {
    y12: [
      {
        id: 'mu-12-1',
        title: 'Muggle Gas Lamps & Voltaic Sparks',
        canon: 'Victorian Home Life · Gas Mantles & Early Dynamos',
        opening: {
          meCommands: [
            {
              label: 'Display Unlit Glass Filament Bulb',
              command: '/me sets a fragile evacuated Swan glass-bulb lamp on the lectern beside a brass town-gas sconce without turning either valve',
            },
            {
              label: 'Hold Galvanic Wire Coil',
              command: '/me holds up a spool of silk-wrapped copper wire beside a glass copper-zinc galvanic jar so the class can examine both',
            },
          ],
          hook: 'Imagine waking up in a pitch-black London parlor where no one can murmur "Lumos," boil a kettle with a flick of cedarwood, or warm the hearth with a Bluebell Flame. Rather than shivering in the dark, nineteenth-century Muggles piped illuminating town gas beneath cobblestones and harnessed steam dynamos to send electric sparks glowing through slender carbon threads. Today we examine both wonders—starting with why this delicate glass lamp refuses to glow inside castle walls.',
          context: 'For first- and second-years just beginning Muggle Studies in 1890, understanding coal gas and early electric dynamos builds genuine respect for Victorian ingenuity.',
          warmupPrompt: {
            question: 'Why does a Muggle-born student’s galvanic pocket lantern or electric bell go dead inside Hogwarts?',
            answer: 'Because the castle’s dense ambient magic scrambles delicate electrical circuits and prevents non-magical currents from flowing reliably.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Dynamo & Gas Diagram',
              command: '/me taps a chalk diagram tracing steam-driven dynamo current along insulated copper wires into a wealthy London townhouse parlor',
            },
          ],
          points: [
            {
              heading: 'Steam Dynamos & Copper Conductors',
              detail: 'Electricity is not stray wild magic, but a steady flow of natural charge guided safely through silk- or rubber-insulated copper wires. Coal-fired steam dynamos spin heavy brass magnets inside generating halls to push current into London streetlamps and grand parlors. Turning a brass wall key completes the loop and puts that current straight to work.',
            },
            {
              heading: 'Gas Pipes & Chemical Cells',
              detail: 'Most Victorian homes in 1890 still pair flickering coal-gas jets with brand-new electric filament bulbs for bright evening light. Acid-filled glass galvanic cells store steady chemical charge to ring front-door service bells or tap Morse messages along telegraph lines. Without a single wand movement, Muggles command bright parlors and swift signals.',
            },
            {
              heading: 'Why Castle Magic Interferes',
              detail: 'As Hogwarts chroniclers observe plainly, places saturated with centuries of enchantment scramble delicate electrical coils. Hogwarts’s ancient protective wards and concentrated spellwork overload thin carbon filaments and muddle magnetic compass needles on contact. That is why every light in this castle burns with enchanted wax or oil rather than a dynamo filament.',
            },
            {
              heading: 'Respect Over Condescension',
              detail: 'Pure-blood humor often caricatures electricity as a clumsy parlor trick, yet building city gasworks and steam dynamos required generations of mathematical rigor. Studying Muggle engineering teaches witches and wizards to respect non-magical problem-solving rather than pitying it. Every brass lamp valve reflects patient human curiosity.',
            },
          ],
          pitfall: {
            mistake: 'Mispronouncing the word as "ekeltricity" in public or touching bare copper dynamo leads and open gas cocks without knowing which valve shuts them off.',
            correction: 'Say "electricity" naturally, treat exposed copper dynamo leads with strict respect, and never light a match near an open, hissing gas jet.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Point to Glass Filament',
              command: '/me turns the Swan glass bulb gently toward the front row, pointing to its delicate carbon loop and brass screw cap',
            },
            {
              label: 'Circulate During Desk Drill',
              command: '/me walks down the center aisle, nodding as pairs match household charms beside Muggle gas lamps and dynamo wires',
            },
          ],
          activityTitle: 'Lights On Without Lumos',
          setup: 'Pair up with your bench partner and imagine hosting a pure-blood cousin in a Victorian London townhouse after sunset. Over the next three minutes, trace how a Muggle brightens and warms a parlor without speaking an incantation.',
          steps: [
            'Inspect the sketch of an insulated dynamo cable on the board and identify why copper wires are wrapped in woven silk or gutta-percha rather than left bare.',
            'Explain in plain, everyday English how a Muggle illuminates a dark parlor and lights a front-hall lamp without saying "Lumos" or "Incendio."',
            'List two safety hazards a wizard must avoid around live electric wires, glass galvanic jars, and hissing town-gas valves.',
          ],
          stretchChallenge: 'For pairs who finish early, explain how a Muggle household lights a cellar safely when neither town gas nor electric wires reach it.',
        },
        closing: {
          meCommands: [
            {
              label: 'Pack Filament Bulb Away',
              command: '/me wraps the delicate Swan bulb neatly in velvet and tucks the brass gas sconce back into its felt-lined crate',
            },
          ],
          reviewQA: [
            {
              question: 'Why won’t a Muggle-born’s electric bell or delicate galvanic compass operate reliably inside Hogwarts?',
              answer: 'Dense ambient magic throughout Hogwarts interferes with delicate electrical circuits and prevents them from functioning.',
            },
            {
              question: 'What metal carries electrical current inside Victorian Muggle telegraph and lighting cables?',
              answer: 'Copper wire, wrapped in protective rubber, gutta-percha, or braided silk insulation.',
            },
          ],
          homework: 'Write down three Victorian gas or electric lighting devices found in an 1890 British town and note the wizarding charm each replaces.',
          takeaway: 'Town gas and steam-dynamo electricity show Mugglekind’s patient mastery of natural force—worthy of genuine respect beyond castle wards.',
        },
      },
      {
        id: 'mu-12-2',
        title: 'Muggle Coinage: Pounds, Shillings & Pence',
        canon: 'Victorian Muggle Economics · Pre-Decimal £ / s / d',
        opening: {
          meCommands: [
            {
              label: 'Display Sovereign & Banknote',
              command: '/me lays out a crisp white £5 Bank of England note beside a gold sovereign, a silver crown, sixpences, and heavy copper pennies',
            },
            {
              label: 'Compare Sovereign and Galleon',
              command: '/me places a heavy gleaming gold Galleon beside a smaller gold Muggle sovereign so the whole class can compare their weights and stamps',
            },
          ],
          hook: 'Picture yourself stepping into a bustling Victorian Charing Cross bakery for a warm meat pie and slapping a thick gold Galleon onto the oak counter. Within ten seconds the baker is squinting at the goblin mint stamp, clerks are staring, and a weary Obliviator is rushing down the cobbles. Avoiding that disaster starts with mastering Victorian Muggle coinage: pounds, shillings, and pence.',
          context: 'For first- and second-years preparing for holiday trips through London or visits with Muggle-born kin in 1890, counting shillings and pence cleanly is a vital Statute safeguard.',
          warmupPrompt: {
            question: 'How many pence make one shilling, and how many shillings make one British pound sterling in 1890?',
            answer: 'Twelve pence make one shilling, and twenty shillings make one pound (240 pence in all)—which actually feels remarkably natural to minds raised on 29 Knuts and 17 Sickles!',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Shillings & Pence Ladder',
              command: '/me chalks the Victorian coin ladder across the slate board: farthing, penny (1d), sixpence (6d), shilling (1s), half-crown, crown (5s), and gold sovereign (£1)',
            },
          ],
          points: [
            {
              heading: 'Twelve Pence, Twenty Shillings',
              detail: 'In 1890 Britain, Muggle money uses the historic three-tier system known as £/s/d (pounds, shillings, and pence): twelve copper pence equal one silver shilling, and twenty shillings equal one pound sterling. Just as wizards balance twenty-nine Knuts to a Sickle and seventeen Sickles to a Galleon, Muggles count in twelves and twenties with practiced ease.',
            },
            {
              heading: 'Copper Pennies, Silver Shillings & Gold',
              detail: 'Daily Muggle pockets jingle with copper farthings, halfpennies, and heavy pennies; silver threepences, sixpences, shillings, florins (two shillings), half-crowns, and large five-shilling crowns; plus real gold sovereigns (£1) and crisp white Bank of England £5 notes. Notice that "d" stands for penny (Latin denarius) and "s" for shilling. Checking the coin size and numeral stops embarrassing overpayments.',
            },
            {
              heading: 'Sovereign Purses & Postal Orders',
              detail: 'On London streets, ordinary errands run strictly on physical bronze, silver, and gold coin—with paper postal orders or signed bank cheques used for sending larger sums safely through the post. Gentlemen carry small spring-hinged brass sovereign cases on watch chains while shoppers tuck coppers inside leather coin purses. Never mistake a sovereign case for a wizarding Snitch!',
            },
            {
              heading: 'Gringotts Exchange Before Travel',
              detail: 'Gringotts maintains dedicated currency-exchange tellers who convert Galleons, Sickles, and Knuts into authentic Bank of England notes, sovereigns, and shillings at fair market rates. Never attempt to Transfigure brass coat buttons into silver crowns or spend goblin-minted gold at a Muggle stall. Exchanging coin in Diagon Alley first protects both your purse and the Statute.',
            },
          ],
          pitfall: {
            mistake: 'Tossing a shiny gold Galleon onto a London bakery counter or confusing twenty-nine Knuts per Sickle with twelve pence per shilling.',
            correction: 'Exchange your wizarding coin at Gringotts beforehand and count in twelves and twenties: twelve pence to a shilling, twenty shillings to a pound.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Flip Chalk Bakery Price Board',
              command: '/me flips over a wooden slate sign reading "MUTTON PIE 6d — POT OF TEA 4d — LOAF 3d" at the front of the room',
            },
            {
              label: 'Check Student Coin Sums',
              command: '/me leans over a front-row slate, nodding quietly as students sketch out exact coin combinations for change',
            },
          ],
          activityTitle: 'Corner-Shop Till Practice',
          setup: 'Imagine you are standing at a bustling London tea-shop counter holding a two-shilling silver florin in your palm while customers wait behind you. Settle the bill cleanly in three minutes without drawing a second glance.',
          steps: [
            'Calculate your exact change if a mutton pie (6d) and a pot of tea (4d) cost 10d together and you pay with a two-shilling silver florin (2s = 24d).',
            'Choose the neatest combination of Victorian coins (from 1s shilling, 6d sixpence, 3d threepence, and 1d pennies) that matches that change.',
            'Practice saying a natural, polite Victorian counter thank-you—"Thank you kindly, good day!"—without mentioning Knuts or Gringotts.',
          ],
          stretchChallenge: 'If you buy a half-crown (2s 6d) umbrella and two threepenny apples, calculate what change remains from a five-shilling silver crown.',
        },
        closing: {
          meCommands: [
            {
              label: 'Gather Demo Coins',
              command: '/me sweeps the demonstration banknotes, sovereigns, and copper pennies cleanly back into a brass-clasped leather coin purse',
            },
          ],
          reviewQA: [
            {
              question: 'Where should a witch or wizard exchange Galleons for sovereigns and banknotes before visiting London?',
              answer: 'At Gringotts Wizarding Bank, which maintains discreet Muggle-currency exchange desks.',
            },
            {
              question: 'If a loaf costs 3d and tea costs 4d, how much change should you receive from one silver shilling (12d)?',
              answer: '5d (five pence).',
            },
          ],
          homework: 'Draw a clean conversion table showing farthings, pennies, sixpences, shillings, crowns, and a £1 gold sovereign.',
          takeaway: 'Mastering twelves and twenties—and visiting Gringotts beforehand—turns Victorian Muggle shopping into effortless routine.',
        },
      },
      {
        id: 'mu-12-3',
        title: 'Muggle Attire & Blending In',
        canon: 'Statute of Secrecy Compliance · Highland Excursion Casebook',
        opening: {
          meCommands: [
            {
              label: 'Drape Victorian Street Attire',
              command: '/me drapes a neat charcoal wool waistcoat, tweed trousers, a modest high-collared traveling blouse, and a waxed mackintosh over the lectern chair',
            },
            {
              label: 'Pin Coastal Excursion Sketch',
              command: '/me pins a comical Ministry field sketch of an eccentric warlock strolling through a Yorkshire market in a velvet dressing gown and tall boots',
            },
          ],
          hook: 'Every summer, weary Ministry Obliviators file absurd reports from seaside piers and country fairs: well-meaning elders strolling through Muggle crowds in floral velvet dressing gowns or plum wizard capes because they "fancy a healthy breeze." Within ten paces, every pedestrian stops to stare! Today we learn why unremarkable 1890 street dress is the cheapest, cleanest Invisibility Cloak you will ever own.',
          context: 'First- and second-years often step straight off the Hogwarts Express into crowded King’s Cross Station; choosing ordinary 1890 street garments keeps every head turned politely away.',
          warmupPrompt: {
            question: 'Why do outlandish garments like embroidered velvet robes or dressing gowns alarm Ministry officials on public streets?',
            answer: 'Because wearing wildly inappropriate clothing in broad daylight drew immediate Muggle attention and threatened the Statute of Secrecy.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Hold Up Pointed Hat',
              command: '/me lifts a battered black pointed wizard hat beside a modest wool bowler hat and a straw boater to contrast their silhouettes',
            },
          ],
          points: [
            {
              heading: 'Leaving Robes and Hats Packed',
              detail: 'The International Statute of Secrecy explicitly requires witches and wizards in Muggle spaces to dress so they pass unnoticed as ordinary citizens. Pointed hats, trailing house robes, and heavy velvet travel cloaks immediately announce you as eccentric at best and suspicious at worst. Always fold your Hogwarts robes neatly inside your trunk before crossing the station barrier.',
            },
            {
              heading: 'Classic 1890 Wardrobe Blunders',
              detail: 'Ministry Obliviators keep entire ledgers of comical dressing errors committed by wizards who glance at Muggle tailors without grasping setting. Classic blunders include wearing silk opera tails and white tie to buy morning bread, buckling brass-spurred riding boots inside a tearoom, or stepping out bare-headed in pouring rain while clutching an open parchment folio. Time of day, weather, and company govern every Victorian garment.',
            },
            {
              heading: 'The Unremarkable Everyday Silhouette',
              detail: 'You do not need grand tailoring to vanish into an 1890 street crowd; you need deliberate quietness. Dark wool trousers, a plain buttoned waistcoat and tweed jacket—or a tidy ankle-length wool skirt, high-necked shirtwaist, and practical coat—paired with laced leather boots and a modest bowler or felt hat let you pass a hundred Londoners unnoticed.',
            },
            {
              heading: 'Observing Regional and Seasonal Norms',
              detail: 'Attire that looks natural on a windswept Highland moor looks awkward inside a fashionable Regent Street tearoom. Before stepping out, glance down the street at what local Muggles actually wear—black umbrellas in drizzle, lightweight linen in warm July, and wool scarves in winter frost. Matching local pedestrians keeps you invisible.',
            },
          ],
          pitfall: {
            mistake: 'Throwing an embroidered traveling cloak over house slippers or wearing shiny evening tailcoats to purchase morning newspapers at eight o’clock.',
            correction: 'Match your outfit to weather and hour—plain tweed, neat wool skirts or trousers, laced boots, a modest hat, and zero pointed wizard caps.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Read Disastrous Outfit Card',
              command: '/me holds up a crimson index card reading "PUCE SILK BREECHES, SPURRED SLIPPERS, AND A STAR-SPANGLED VELVET CLOAK"',
            },
            {
              label: 'Inspect Student Wardrobe Fixes',
              command: '/me circulates between the desks, grinning as students cross out ridiculous garments and sketch practical replacements',
            },
          ],
          activityTitle: 'Fix the Market-Day Disaster',
          setup: 'A panicking uncle has dressed himself for a rainy Tuesday morning walk down Oxford Street in "puce silk evening breeches, brass-spurred slippers, and a star-spangled velvet cloak." You have three minutes to rescue his wardrobe.',
          steps: [
            'Circle the three worst secrecy violations in his outfit and state briefly why each one draws immediate Muggle stares.',
            'Replace each blunder with practical, weather-appropriate 1890 British street garments suitable for a damp Tuesday morning.',
            'Write one quick pocket checklist rule you can check in a mirror before walking out of the Leaky Cauldron into Charing Cross.',
          ],
          stretchChallenge: 'Adapt your corrected outfit for two completely different 1890 settings: a sunny July afternoon in Hyde Park and a formal evening concert.',
        },
        closing: {
          meCommands: [
            {
              label: 'Fold Sample Clothes',
              command: '/me folds the wool waistcoat and traveling coat neatly over the lectern arm and unpins the seaside market sketch',
            },
          ],
          reviewQA: [
            {
              question: 'Why do clothing blunders worry the Ministry of Magic even when no spells are cast?',
              answer: 'Outlandish attire makes Muggles stare, ask questions, and remember suspicious strangers, putting the Statute of Secrecy at risk.',
            },
            {
              question: 'What plain combination of everyday garments lets almost any witch or wizard blend effortlessly into an 1890 British street?',
              answer: 'Muted wool trousers and waistcoat (or tidy skirt and shirtwaist), laced leather boots, a dark coat, and a modest bowler or felt hat.',
            },
          ],
          homework: 'Sketch or describe two complete 1890 blend-in outfits—one for rainy autumn London and one for a warm summer stroll—with zero pointed hats or robes.',
          takeaway: 'Good blending clothes never try to impress a crowd; they quietly match the weather, the setting, and everyone else on the pavement.',
        },
      },
      {
        id: 'mu-12-4',
        title: 'Muggle Penny Post, Telegraphs & Telephones',
        canon: 'Everyday Communication · Royal Mail & Electric Wires',
        opening: {
          meCommands: [
            {
              label: 'Show Penny-Red Envelope',
              command: '/me holds up a crisp cream envelope bearing a single tiny Queen Victoria postage stamp neatly affixed in the upper-right corner',
            },
            {
              label: 'Lift Brass Candlestick Receiver',
              command: '/me lifts a heavy wooden and brass early London exchange telephone receiver from its forked hook beside the chalkboard',
            },
          ],
          hook: 'What happens if you need to reach a friend across London, yet there is not a barn owl in sight and your hearth holds no Floo Powder? Victorian Muggles conquer distance effortlessly using three marvels: adhesive Penny Post stamps dropped into cast-iron pillar boxes, urgent clicking telegraph offices, and new voice-carrying city telephone exchanges. Learn all three cleanly, and you will never smother an envelope in stamps or bellow into a brass mouthpiece.',
          context: 'First- and second-years writing to Muggle-born classmates over the summer holidays need both postal and telephone etiquette to stay in touch without blowing cover.',
          warmupPrompt: {
            question: 'Why must you never send a Hogwarts barn owl swooping onto a busy Muggle high street in broad daylight?',
            answer: 'An owl carrying sealed parchment in daylight violates the Statute of Secrecy and invites immediate Muggle attention and Obliviator intervention.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tap Red Pillar Sketch',
              command: '/me taps a bright scarlet drawing of a cylindrical Royal Mail pillar box pinned beside the lectern',
            },
          ],
          points: [
            {
              heading: 'Stamps in the Top-Right Corner',
              detail: 'Royal Mail delivers paper letters anywhere across Britain for a single penny adhesive stamp. That stamp belongs strictly in the top-right corner of the front face—never plastered forty-deep across every inch of parchment! Write the recipient’s name, street number, district, and county clearly across the center in legible ink.',
            },
            {
              heading: 'Red Pillar Boxes & Swift Telegrams',
              detail: 'Once your letter is sealed and stamped, drop it through the brass slot of a scarlet roadside pillar box or hand it over at a town Post Office counter—collecting mail multiple times a day in busy cities! For truly urgent news that cannot wait for trains, clerks tap electric Morse telegrams across copper cables to reach distant cities within the hour.',
            },
            {
              heading: 'London’s Early Telephone Exchanges',
              detail: 'First patented barely fourteen years before 1890, brand-new telephone exchanges in major cities carry human speech directly along copper wires to an operator’s switchboard. Because the horn mouthpiece sits right before your lips, speak clearly in a calm, ordinary indoor tone—never bellowing as though hailing a ship through gale winds.',
            },
            {
              heading: 'Post Office Etiquette & Telegram Brevity',
              detail: 'When dispatching an electric telegram, Post Office clerks charge by the word—teaching Muggles to say "ARRIVING KING CROSS THURSDAY SIX" instead of rambling paragraphs. Whether dropping a penny letter into a scarlet pillar box or asking a telephone exchange operator for a London number, calm courtesy blends right in.',
            },
          ],
          pitfall: {
            mistake: 'Covering an entire envelope in thirty overlapping stamps or screaming "HALLOO! CAN YOU HEAR ME?!" into a brass exchange mouthpiece.',
            correction: 'Place one Queen Victoria stamp cleanly in the top-right corner with a clear street and town address, and speak calmly into the horn.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Model Exchange Greeting',
              command: '/me lifts the brass listening receiver calmly to one ear and speaks steadily toward the front wall-horn at ordinary indoor volume',
            },
            {
              label: 'Check Envelope Addressing',
              command: '/me leans past the second row, tapping the upper-right corner of practice slates where students mark stamp placement',
            },
          ],
          activityTitle: 'Postbox & Telephone Roleplay',
          setup: 'Each pair takes one practice envelope layout on their slate and one turn at the mock exchange receiver. Over the next three minutes, address a Muggle letter cleanly and compose a crisp ten-word telegram.',
          steps: [
            'Draw a rectangular envelope on your slate, mark the exact corner for the Queen Victoria penny stamp, and write a realistic Victorian name, street, district, and city.',
            'Take turns lifting the mock brass receiver and speaking a polite exchange greeting ("Good afternoon, Miss Claridge—shall we meet at Charing Cross at three?") calmly.',
            'Trim a rambling thirty-word owl letter down into a clear, economical eight-word telegram suitable for a Post Office telegraph clerk.',
          ],
          stretchChallenge: 'Compare how Victorian Royal Mail’s multiple daily London deliveries rival regular Hogwarts barn owls—with zero Statute risk.',
        },
        closing: {
          meCommands: [
            {
              label: 'Set Receiver in Cradle',
              command: '/me hangs the brass receiver gently back onto its forked hook and tucks the stamped envelope into a leather folio',
            },
          ],
          reviewQA: [
            {
              question: 'Where on a Muggle envelope does the postage stamp belong?',
              answer: 'Strictly in the top-right corner of the front face of the envelope.',
            },
            {
              question: 'Why do Muggles write short, punchy sentences when sending a telegraph message from a Post Office?',
              answer: 'Because Post Office telegraph clerks charge by every individual word tapped along the wire.',
            },
          ],
          homework: 'Address a mock envelope cleanly to a fictional 1890 London street address—with one stamp square—and compose an eight-word telegram home.',
          takeaway: 'One tidy penny stamp, a crisp telegram, and a calm exchange voice connect Muggle cities swiftly with zero owls required.',
        },
      },
      {
        id: 'mu-12-5',
        title: 'Muggle Kitchens & Non-Magical Cooking',
        canon: 'Victorian Home Life · Cast-Iron Ranges, Copper Kettles & Iceboxes',
        opening: {
          meCommands: [
            {
              label: 'Lift Copper Kettle Lid',
              command: '/me lifts the lid of a heavy burnished copper stovetop kettle, showing its thick hammered base built to sit cleanly atop iron range rings',
            },
            {
              label: 'Open Icebox Cutaway',
              command: '/me unrolls a cross-section parchment chart showing a zinc-lined Victorian oak icebox packed cleanly beneath a block of cellar ice',
            },
          ],
          hook: 'Step into an 1890 Muggle kitchen at dawn and you will see neither self-stirring cauldrons nor house-elves tending the stew. Instead, polished black cast-iron coal ranges radiate steady kitchen warmth, copper kettles sing atop heavy iron plates, and thick zinc-lined iceboxes keep butter firm beside cool stone pantries. Let us see how Muggles feed entire households cleanly without a single "Aguamenti" or Fire-Making Charm.',
          context: 'First- and second-years visiting Muggle relatives or flatting near Muggle neighborhoods later in life must know how everyday kitchen appliances work—and how not to ruin them.',
          warmupPrompt: {
            question: 'Which familiar wizarding charm does a Victorian zinc-lined icebox or cool stone larder replace?',
            answer: 'A Chilling Charm, keeping perishable butter, cream, and meat fresh using delivered ice blocks and insulated stone cellars.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Iron Flue Dampers',
              command: '/me points along cast-iron range damper levers and circular hotplates sketched cleanly across the chalkboard',
            },
          ],
          points: [
            {
              heading: 'Cast-Iron Ranges & Copper Kettles',
              detail: 'A Victorian kitchen centers around a black-leaded cast-iron coal range combining an enclosed firebox, thick iron cooking plates, and side roasting ovens. Resting a heavy copper kettle directly atop the hottest iron ring heats tea water evenly—or boils water faster when a removable iron plate ring exposes red coal heat. Long iron toasting forks hold sliced bread before bright embers without magic.',
            },
            {
              heading: 'Iceboxes & Cool Stone Larders',
              detail: 'Rather than renewing Chilling Charms every morning, 1890 Muggle homes preserve milk, cream, and meat in shady north-facing slate larders and oak iceboxes. Inside an icebox, heavy ice blocks—harvested in winter or shipped in sawdust from Norway—sit in an upper zinc tray, spilling dense cold air downward over the food shelves while meltwater drains cleanly into a drip pan.',
            },
            {
              heading: 'Damper Drafts & Gas Cookers',
              detail: 'Skilled Muggle cooks regulate coal-range heat entirely without wandwork by sliding iron flue dampers—opening vents to draw bright air for searing steaks, or banking ash to bake sponges gently. Modern 1890 town kitchens increasingly install iron gas cookers with brass taps that yield instant blue flames beneath saucepans at the strike of a lucifer match.',
            },
            {
              heading: 'Cardinal Range & Match Safety',
              detail: 'Coal heat, boiling copper, and piped town gas demand clear respect in an 1890 kitchen. Always wrap thick linen pot-holders around scorched kettle handles, never open a roaring firebox damper with your bare face directly above it, and never turn a gas cooker tap on without holding a lit taper or match ready at the burner ring.',
            },
          ],
          pitfall: {
            mistake: 'Grabbing a copper kettle handle straight off the iron range bare-handed, or leaving a gas cooker tap hissing unlit in a closed kitchen.',
            correction: 'Use dry linen oven cloths on every iron latch, keep icebox doors shut tight, and strike a match before turning any gas burner valve.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present Kitchen Scenario Cards',
              command: '/me lays out three illustrated cards depicting a copper stovetop kettle, a zinc-lined oak icebox, and a black cast-iron coal range',
            },
            {
              label: 'Listen to Appliance Matchups',
              command: '/me pauses beside the middle bench, prompting a pair to explain why an icebox door must never be propped open in July',
            },
          ],
          activityTitle: 'Breakfast Without Wandwork',
          setup: 'You are making tea, buttered toast, and scrambled eggs in a Muggle aunt’s kitchen while she steps out to fetch the post. Use the three minutes below to sequence the breakfast safely without magic.',
          steps: [
            'Match each Victorian kitchen fixture (coal range, long iron toasting fork, zinc icebox, gas burner) to the wizarding charm or hearth method it replaces.',
            'Walk through the exact safe steps to fill a copper kettle, set it on the range, and brown two slices of bread cleanly over red embers without burning yourself.',
            'Explain one crucial safety habit for handling hot cast-iron range latches, boiling fat, or town-gas burner valves.',
          ],
          stretchChallenge: 'Explain why Victorian grocers ship natural winter ice packed inside thick sawdust crates all the way from Norwegian fjords.',
        },
        closing: {
          meCommands: [
            {
              label: 'Close Kettle & Roll Chart',
              command: '/me sets the copper kettle lid cleanly shut, rolls up the icebox cutaway, and clears the demonstration cards off the lectern',
            },
          ],
          reviewQA: [
            {
              question: 'Why must a cook never turn on a Victorian kitchen gas tap before having a lit match ready?',
              answer: 'Because leaking unlit coal gas fills the enclosed scullery silently and explodes violently at the first stray spark.',
            },
            {
              question: 'How does a Victorian cook lower the baking temperature inside a cast-iron coal range without magic?',
              answer: 'By sliding the iron chimney damper partly shut to slow the air draft feeding the coal fire.',
            },
          ],
          homework: 'Label three 1890 kitchen fixtures (coal range, icebox, copper kettle) on a simple scullery sketch and write one practical safety rule beside each.',
          takeaway: 'Victorian kitchens trade wandwork for steady iron ranges, delivered ice, and disciplined craft to nourish entire households cleanly.',
        },
      },
      {
        id: 'mu-12-6',
        title: 'Muggle Schools & Universities',
        canon: 'Victorian Society · Board Schools, Grammar & Matriculation',
        opening: {
          meCommands: [
            {
              label: 'Display Brass Compass & Geometry Text',
              command: '/me sets a brass Muggle geometry compass and a clothbound Euclid’s Elements textbook beside a rolled Hogwarts parchment scroll',
            },
            {
              label: 'Tap Exam Comparison Chart',
              command: '/me taps a side-by-side timeline comparing British Muggle school years with Hogwarts’s seven-year calendar',
            },
          ],
          hook: 'When a Muggle child in 1890 turns eleven, no barn owl taps at the nursery window bearing emerald ink—yet they still pack slates and satchels for serious daily schooling. From age five through late teens, British Muggle pupils master Euclid, Latin, natural science, and literature before sitting demanding university entrance papers that rival our O.W.L.s and N.E.W.T.s. Let us trace the quiet discipline forging non-magical scholars.',
          context: 'First- and second-years who grew up in wizarding households often assume Muggle education stops at basic reading; knowing Muggle schooling prevents embarrassing assumptions.',
          warmupPrompt: {
            question: 'Which demanding British university-qualifying Muggle examinations correspond roughly to Hogwarts O.W.L.s and N.E.W.T.s?',
            answer: 'Oxford & Cambridge Local Examinations (Junior at fifteen and Senior around eighteen), along with University Matriculation papers.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Open Student Planner Page',
              command: '/me flips open a clothbound Victorian grammar-school timetable filled with Latin, Euclid, Chemistry, French, and History periods',
            },
          ],
          points: [
            {
              heading: 'Board Schools & Grammar Academies',
              detail: 'Under Britain’s Elementary Education Acts, towns and parishes operate Board Schools where young Muggles learn reading, slate arithmetic, and geography from age five. Boys and girls advancing further attend Grammar Schools or traditional boarding Academies wearing wool blazers and caps, studying classics and mathematics with specialist schoolmasters.',
            },
            {
              heading: 'Core Non-Magical Academic Subjects',
              detail: 'Rather than Potions or Transfiguration, 1890 grammar-school timetables feature Mathematics, Latin, Greek, English Literature, Chemistry, Natural Philosophy (Physics), Botany, History, and French. Practical laboratory rooms teach pupils to weigh reagents on brass scales, inspect pond cells beneath brass microscopes, and test physical laws empirically without a single charm.',
            },
            {
              heading: 'Oxford Locals & Matriculation Exams',
              detail: 'Around ages fifteen to eighteen, ambitious pupils sit Oxford and Cambridge Local Examinations or London University Matriculation papers across broad classical and scientific subjects—much as Hogwarts fifth-years sit O.W.L.s to qualify for seventh-year N.E.W.T.s. High honors win scarce university scholarships or coveted technical engineering apprenticeships.',
            },
            {
              heading: 'Universities & Lifelong Professions',
              detail: 'Centuries-old universities such as Oxford, Cambridge, Edinburgh, and St Andrews train Muggle scholars over years of intense examination in medicine, common law, architecture, history, and civil engineering. Because Muggles cannot lean on healing potions or Repairing Charms, a Victorian surgeon or bridge builder studies tirelessly to command every millimeter of craft.',
            },
          ],
          pitfall: {
            mistake: 'Assuming Muggles stop schooling after basic slate spelling or asking a Muggle-born cousin which Hogwarts House the Sorting Hat gave them at grammar school.',
            correction: 'Remember that scholarly Muggles complete rigorous years of study—culminating in Local Examinations, Matriculation, and ancient university degrees.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Distribute Timetable Slips',
              command: '/me hands out parchment strips contrasting a Hogwarts Tuesday schedule with an 1890 Edinburgh grammar-school timetable',
            },
            {
              label: 'Join Conversation Practice',
              command: '/me pauses beside two benches, acting as a polite Victorian vicar asking a returning pupil about their Scottish boarding school subjects',
            },
          ],
          activityTitle: 'Translating Your School Year',
          setup: 'Suppose a friendly Muggle aunt asks over holiday tea how your Scottish boarding academy works. You have three minutes to describe your Hogwarts studies using safe, believable 1890 school equivalents.',
          steps: [
            'Translate three Hogwarts classes (such as Potions, Herbology, and History of Magic) into realistic 1890 grammar-school subjects like Chemistry, Botany, and British History.',
            'Match Hogwarts O.W.L.s and N.E.W.T.s smoothly to Junior and Senior Oxford/Cambridge Local Examinations and University Matriculation.',
            'Roleplay a twenty-second answer explaining why you do not come home at four o’clock each afternoon (it is a traditional Scottish boarding school).',
          ],
          stretchChallenge: 'Describe what a Muggle university degree in Medicine or Civil Engineering accomplishes without magical Healers or Reducto.',
        },
        closing: {
          meCommands: [
            {
              label: 'Collect Comparison Slips',
              command: '/me gathers the timetable strips neatly back onto the lectern and caps the brass geometry compass',
            },
          ],
          reviewQA: [
            {
              question: 'Name two academic subjects Muggle secondary pupils study that are not taught at Hogwarts.',
              answer: 'Any two such as Mathematics, Physics, Chemistry, Biology, Geography, or modern foreign languages.',
            },
            {
              question: 'Which Muggle examinations around age eighteen correspond roughly to Hogwarts N.E.W.T.s in 1890?',
              answer: 'Senior Local Examinations and University Matriculation Honours papers.',
            },
          ],
          homework: 'Write a short comparison table placing an 1890 grammar-school eleven-year-old’s Tuesday routine beside your own Tuesday at Hogwarts.',
          takeaway: 'Muggle schools and universities forge doctors, builders, and scientists through years of disciplined study—proving scholarship thrives without magic.',
        },
      },
      {
        id: 'mu-12-7',
        title: 'Muggle Sports: Football & Cricket',
        canon: 'Muggle Culture · Grounded Athletics',
        opening: {
          meCommands: [
            {
              label: 'Set Football Beside Quaffle',
              command: '/me sets a stitched black-and-white leather football squarely beside a scarlet leather Quaffle on the oak lectern',
            },
            {
              label: 'Tap Cricket Bat Diagram',
              command: '/me taps a chalk drawing of three wooden cricket stumps beside a flat willow bat',
            },
          ],
          hook: 'Without broomsticks, Enchanted Bludgers, or soaring golden hoops, you might wonder how Muggles ever fill an entire Saturday afternoon. Yet across Britain, forty thousand spectators pack roaring open-air stadiums just to watch twenty-two players sprint across emerald turf chasing a single grounded leather ball—or sip tea peacefully through a five-day cricket Test match! Knowing the rules of football and cricket gives you effortless small talk anywhere in Britain.',
          context: 'For first- and second-years, sports talk is the easiest, safest bridge into casual conversation with Muggle neighbors—provided you never slip and ask about the Beaters.',
          warmupPrompt: {
            question: 'How many players take the pitch for each side in a Muggle football match, and how does that compare to a Quidditch team?',
            answer: 'Football fields eleven players per side (compared to seven on a Quidditch side), all playing firmly on the ground.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Sketch Penalty Box Chalk',
              command: '/me sketches a rectangular football pitch with twin goalposts and a goalkeeper’s crease along the chalkboard',
            },
          ],
          points: [
            {
              heading: 'Football: Feet, Strategy & Goals',
              detail: 'Known simply as football across Britain—and soccer in North America—this fast-paced game pits two eleven-player teams against one another across ninety minutes of two halves. Players pass, dribble, and shoot using feet, knees, and heads to drive a single round ball beneath a white crossbar. Touching the ball deliberately with arms or hands triggers an immediate whistle and free kick.',
            },
            {
              heading: 'The Goalkeeper’s Sole Exception',
              detail: 'Only one player on each eleven-person side—the goalkeeper—is allowed to catch, punch, or cradle the football with their hands, and even then only inside their marked penalty box. Because keepers dive sideways across mud and rain at blistering speed, wizarding commentators often compare their reflexes to agile Quidditch Keepers. Outside that marked box, the goalkeeper must obey foot-only rules just like everyone else.',
            },
            {
              heading: 'Cricket: Patience Across Five Days',
              detail: 'Where football races past in ninety minutes, traditional British cricket unfolds with unhurried strategy over afternoons—or even five full days in international Test matches. A bowler hurls a hard red leather ball down a grassy strip toward three wooden stumps while a batter defends them with a flat willow bat and sprints for runs. Even seasoned Muggles joke fondly about its leisurely tea breaks.',
            },
            {
              heading: 'Instant Natural Small Talk',
              detail: 'Asking a Muggle cabbie or shopkeeper "Did you catch the match on Saturday?" sparks friendly chatter faster than almost any other opening line. Just remember never to express amazement that the players failed to bring broomsticks or inquire where the iron Bludgers are kept. Treating grounded athletics with genuine interest keeps you welcome in any neighborhood.',
            },
          ],
          pitfall: {
            mistake: 'Asking a passionate Muggle football supporter "Where are the Bludgers?" or grabbing a rolling football mid-play with both hands.',
            correction: 'Keep hands strictly off the ball unless you are playing goalkeeper, and describe every match strictly on the ground.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Roll Leather Football',
              command: '/me nudges the leather football lightly with the side of one shoe, stopping it cleanly beside the lectern leg',
            },
            {
              label: 'Coach Two-Sentence Analogies',
              command: '/me strolls past the middle rows, listening closely as students translate Quidditch roles into grounded football terms',
            },
          ],
          activityTitle: 'Quidditch to Football Translation',
          setup: 'Imagine explaining Hogwarts’s favorite sport to a curious Muggle cousin—without revealing magic—by comparing it to football, or explaining football to your pure-blood grandfather. Take three minutes to craft a clear two-sentence bridge.',
          steps: [
            'Identify the single player on a football pitch permitted to handle the ball and state where on the turf that rule applies.',
            'Explain in two crisp sentences how football compares to Quidditch (positions, goal scoring, and why nobody leaves the ground).',
            'Practice one safe, natural Saturday-afternoon opening question about local football or cricket you could ask a Muggle neighbor.',
          ],
          stretchChallenge: 'Write a quick three-line comparison between a Quidditch Seeker’s sudden match-ending catch and a five-day cricket Test match draw.',
        },
        closing: {
          meCommands: [
            {
              label: 'Store Football and Quaffle',
              command: '/me tucks the black-and-white football into a canvas net bag and places the scarlet Quaffle back inside its shelf box',
            },
          ],
          reviewQA: [
            {
              question: 'Which player on a Muggle football team is permitted to touch the ball with their hands?',
              answer: 'Only the goalkeeper, and strictly inside their own marked penalty area.',
            },
            {
              question: 'How long can an international five-day cricket Test match last?',
              answer: 'Up to five full days.',
            },
          ],
          homework: 'Write a brief comparison chart contrasting Quidditch, football, and cricket across players per side, equipment, and match length.',
          takeaway: 'Understanding grounded Muggle sports turns a Saturday match result into effortless, Statute-safe neighborhood conversation.',
        },
      },
      {
        id: 'mu-12-8',
        title: 'Muggle Books & Printing Presses',
        canon: 'Muggle Publishing · Ink That Stays Still',
        opening: {
          meCommands: [
            {
              label: 'Flip Open Paperback Novel',
              command: '/me opens a crisp clothbound Muggle penny-edition novel, holding an engraved frontispiece steady so the class sees nothing moving',
            },
            {
              label: 'Display Brass Printing Type',
              command: '/me sets a wooden tray of tiny reversed metal printing letters beside a freshly inked sheet of wood-pulp paper',
            },
          ],
          hook: 'Hand a Muggle novel or morning newspaper to a young pure-blood, and watch them stare in puzzlement—shaking the pages or squinting closely as if the ink had fallen asleep. None of the portraits wave, no headlines rearrange themselves, and every photograph holds a single frozen instant forever. Yet behind those motionless pages sits one of humanity’s greatest inventions: the mechanical printing press.',
          context: 'First- and second-years transitioning from parchment scrolls and moving Daily Prophet photos learn why Muggle books look and work so differently—and why public libraries deserve admiration.',
          warmupPrompt: {
            question: 'Why do Muggle-born first-years sometimes blink in astonishment at their very first copy of the Daily Prophet?',
            answer: 'Because Muggle newspapers and photographs stay completely still, whereas wizarding photographs and portraits move and react continuously.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare Paper and Parchment',
              command: '/me holds a thin sheet of bleached Muggle book paper beside a thick, cream-colored sheepskin Hogwarts scroll',
            },
          ],
          points: [
            {
              heading: 'Movable Type & Cheap Editions',
              detail: 'Whereas fine wizarding spellbooks are often bound slowly in heavy parchment and leather, Muggle printing houses stamp crisp ink onto wood-pulp paper at astonishing speed. Movable metal type and steam-driven cylinder presses turn out tens of thousands of identical daily newspapers and cheap shilling novels in a single afternoon, making knowledge affordable across whole cities.',
            },
            {
              heading: 'Photographs That Freeze One Instant',
              detail: 'Because 1890 Muggle cameras expose silver-coated glass plates or paper rolls rather than simmering portraits in magical developing potions, printed photographs never blink, yawn, or step out of frame. Instead, a sepia portrait preserves one exact second—an unguarded smile or sunlit mountain ridge—unchanged for a century.',
            },
            {
              heading: 'Free Neighborhood Public Libraries',
              detail: 'In nearly every British town, Muggles maintain public libraries funded by local councils where anyone with a free library card can borrow books for weeks at no charge. Shelves hold novels, history, repair guides, and local maps open to rich and poor alike. Treating a Muggle library quietly and returning books unharmed is basic civic etiquette.',
            },
            {
              heading: 'Respecting Spine & Binding Habits',
              detail: 'Do not cast Duplicating Charms on Muggle books or jam sharp enchanted quills between thin printed pages—wood-pulp sheets tear far more easily than tough Hogwarts sheepskin. Instead, keep a silk ribbon bookmark inside your volume to mark your place respectfully.',
            },
          ],
          pitfall: {
            mistake: 'Tapping or shouting at a Muggle family photograph expecting the people inside to wave back, or demanding to buy a parchment scroll at a high-street bookshop.',
            correction: 'Appreciate still photographs as frozen memories in time, and ask politely for paperbacks, hardcovers, or notebooks.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Show Still Postcard Photo',
              command: '/me holds up a glossy still postcard of Edinburgh Castle, slowly tilting it so everyone confirms the clouds stay motionless',
            },
            {
              label: 'Monitor Library Card Drill',
              command: '/me walks along the back desks, inspecting how students sketch a quiet library borrowing scene without magical quills',
            },
          ],
          activityTitle: 'Frozen Frame & Public Library Etiquette',
          setup: 'Pair up with a classmate and inspect the still postcard and paperback sample at the front. Over three minutes, examine how physical Muggle books and still photos work compared with Hogwarts texts.',
          steps: [
            'List two physical differences between an 1890 Muggle shilling novel and a standard Hogwarts parchment spellbook.',
            'Explain in one clear sentence why a still Muggle photograph has its own quiet beauty compared with a looping magical portrait.',
            'Roleplay asking a Muggle librarian politely for a book on local trains without mentioning Hogwarts, parchment, or owls.',
          ],
          stretchChallenge: 'Explain how a Muggle public library accomplishes for non-magical townsfolk what the Hogwarts Library cannot offer outsiders.',
        },
        closing: {
          meCommands: [
            {
              label: 'Bookmark Paperback Cleanly',
              command: '/me slips a silk ribbon bookmark between the novel’s pages, closes the cloth cover gently, and sets the metal type tray aside',
            },
          ],
          reviewQA: [
            {
              question: 'How do Muggle books differ physically from traditional Hogwarts parchment scrolls?',
              answer: 'Muggle books are mass-printed cheaply with stationary ink on bound sheets of wood-pulp paper rather than thick parchment.',
            },
            {
              question: 'What neighborhood institution lets Muggles borrow books free of charge?',
              answer: 'A local public library.',
            },
          ],
          homework: 'Compare the Hogwarts Library with a British Muggle public library in three sentences, noting one rule shared by both (such as quiet voices).',
          takeaway: 'Printing presses turned ink that stays still into shared knowledge accessible to millions through affordable books and free libraries.',
        },
      },
      {
        id: 'mu-12-9',
        title: 'Muggle Houses & Plumbing',
        canon: 'Victorian Engineering · Water Mains, Piping & Gas Lighting',
        opening: {
          meCommands: [
            {
              label: 'Unroll Plumbing Cutaway',
              command: '/me pins a crisp cutaway diagram of a Victorian brick terrace house showing lead water mains, a kitchen back-boiler, and brass gas sconces',
            },
            {
              label: 'Turn Brass Gas Wall-Cock',
              command: '/me turns a small notched brass gas-lamp tap key cleanly a quarter-turn right and left in one hand',
            },
          ],
          hook: 'Twist a brass tap in a fine 1890 British Muggle kitchen and clear drinking water—or steaming hot bathwater warmed behind the kitchen range—rushes out cleanly without anyone muttering "Aguamenti." Turn a tiny brass wall key beside the parlor fireplace, strike a match, and bright gaslight fills the room! Better yet, Hogwarts itself quietly borrowed Muggle indoor plumbing back in the eighteenth century.',
          context: 'First- and second-years spending holidays in Victorian Muggle houses need to recognize brass taps, hot-water cisterns, and gas wall-keys so everyday errands never cause floods or gas leaks.',
          warmupPrompt: {
            question: 'In what century did Hogwarts itself adopt Muggle-style indoor plumbing across the castle?',
            answer: 'The eighteenth century.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Back-Boiler Cistern',
              command: '/me traces a fingertip along red-painted chalk pipes rising from a scullery range boiler up to a copper hot-water cylinder',
            },
          ],
          points: [
            {
              heading: 'Clean Mains Water & Drainage',
              detail: 'Underneath Muggle streets run vast networks of buried mains pipes delivering pressurized, filtered drinking water into every sink, shower, and toilet cistern. Used water drains safely downward through curved U-bends—trapping sewer odors cleanly—out to municipal treatment works. Turning a tap clockwise shuts the valve tightly and stops the flow.',
            },
            {
              heading: 'Range Back-Boilers & Cast-Iron Cisterns',
              detail: 'Victorian terrace houses warm bedrooms with cozy coal grates, while drawing bathwater from a clever iron "back-boiler" tucked behind the kitchen range fire. As coal burns downstairs all afternoon, heated water rises naturally up copper pipes into an upstairs storage tank—delivering piping-hot baths without carrying buckets up three flights of stairs!',
            },
            {
              heading: 'Gas-Mantle Lights & Main Stopcocks',
              detail: 'Instead of candle-wick trimming in every corridor, 1890 town homes mount delicate Welsbach gas mantles inside frosted glass globes. Turning the small brass stop-key releases metered town gas to glow incandescently against a match flame. Always turn the brass key snugly upright when turning off a lamp so unlit gas never escapes into a sleeping parlor.',
            },
            {
              heading: 'Hogwarts’s 18th-Century Debt',
              detail: 'Pure-blood traditionalists sometimes forget that until the 1700s, wizarding buildings relied on chamber pots and Vanishing Spells rather than piped sanitation. When Hogwarts adopted Muggle-style indoor plumbing in the eighteenth century—famous today in places like the Prefects’ Bathroom—even the fiercest skeptics quietly welcomed hot running water. Practical engineering often crosses between our worlds.',
            },
          ],
          pitfall: {
            mistake: 'Blowing out a hissing gas lamp like a candle instead of turning its brass valve shut, or leaving sink taps dripping unattended.',
            correction: 'Always turn brass gas valves firmly off to extinguish the flame, twist sink taps tightly shut, and learn where the main water stopcock sits.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Tap Brass Sink Valve',
              command: '/me turns a loose brass tap handle clockwise and counterclockwise to demonstrate how a rubber washer seals water pressure',
            },
            {
              label: 'Inspect House Diagram Labels',
              command: '/me moves along the desks, checking that students correctly trace cold mains water versus hot back-boiler pipes',
            },
          ],
          activityTitle: 'Touring a Muggle Terrace House',
          setup: 'Look closely at the cutaway diagram of a two-story 1890 brick terrace house on the board. Over the next three minutes, trace how water, bath heat, and gaslight reach the upstairs landing without magic.',
          steps: [
            'Point out on your sketch which pipe supplies cold mains water to the basin and how heated water rises from the kitchen back-boiler to the bath.',
            'Explain why blowing out a gas mantle like a tallow candle—without shutting the brass stop-key—creates a terrible parlor hazard.',
            'Share one practical etiquette rule for handling Victorian gas-lamp keys and brass water taps respectfully as a weekend houseguest.',
          ],
          stretchChallenge: 'Explain why Hogwarts’s adoption of indoor plumbing in the eighteenth century caused initial controversy among staunch pure-bloods before becoming indispensable.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Up House Cutaway',
              command: '/me unpins the brick house cutaway diagram, rolls it neatly into a cardboard tube, and sets the brass tap aside',
            },
          ],
          reviewQA: [
            {
              question: 'How does an 1890 Muggle terrace house supply piping-hot water to an upstairs bath without a Heating Charm?',
              answer: 'A cast-iron back-boiler behind the kitchen coal range heats water that rises through copper pipes to an upstairs tank.',
            },
            {
              question: 'What happens if you blow out a glowing gas lamp instead of turning its brass valve?',
              answer: 'The flame dies while explosive unlit town gas continues pouring silently into the room.',
            },
          ],
          homework: 'Write a short three-line home-systems note explaining what a mains tap, a range back-boiler, and a brass gas key each do in an 1890 Muggle house.',
          takeaway: 'Mains pipes, kitchen back-boilers, and gas sconces turned 1890 Muggle terraces into warm sanctuaries—so much so that Hogwarts borrowed their plumbing.',
        },
      },
      {
        id: 'mu-12-10',
        title: 'Avoiding Wizarding Slang in Public',
        canon: 'Statute of Secrecy Etiquette · Blend-In Speech',
        opening: {
          meCommands: [
            {
              label: 'Chalk Forbidden Words',
              command: '/me writes "MUGGLE," "GALLEON," and "OWL POST" in bold red chalk across the slate board, then draws a thick X over all three',
            },
            {
              label: 'Open Pocket Phrasebook',
              command: '/me opens a slim leather-bound blend-in phrasebook filled with everyday British street idioms',
            },
          ],
          hook: 'You can wear the plainest tweed waistcoat in London and pay in crisp silver shillings, yet blow your entire cover in three careless syllables while waiting for a hansom cab. Blurting "Merlin’s beard!" or "I’ll send an owl tonight!" in a crowded tea-room makes nearby heads swivel faster than a snapped Bludger. Mastering natural Victorian Muggle speech is the final seal on blending safely beyond Hogwarts.',
          context: 'As our capstone lesson for first- and second-years, fluency in everyday blend-in phrasing protects everything you have learned about money, dress, post, and homes.',
          warmupPrompt: {
            question: 'What is the single worst panic mistake a wizard can make right after accidentally letting slip a wizarding phrase in public?',
            answer: 'Freezing in guilt or reaching for their wand to Obliviate onlookers—turning a harmless verbal slip into an actual Statute breach.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Draw Translation Columns',
              command: '/me divides the chalkboard cleanly into two columns labeled "WIZARDING HABIT" and "EVERYDAY LONDON ENGLISH"',
            },
          ],
          points: [
            {
              heading: 'Words That Blow Cover Fast',
              detail: 'Certain everyday Hogwarts terms carry an unmistakable magical ring to Muggle ears—above all the word "Muggle" itself, alongside "Galleon," "Floo," "Apparate," "Quidditch," and exclamations like "Merlin’s beard!" Even calling someone a "Squib" or saying "Healer" instead of "doctor" sounds odd enough to invite probing questions. Training your ear before leaving the castle breaks those habits early.',
            },
            {
              heading: 'Smooth Everyday Substitutions',
              detail: 'Every wizarding term has an effortless, ordinary 1890 Muggle equivalent ready to slip off your tongue. Say "coin" or "change" instead of Sickles, "the penny post" or "a telegram" instead of owls, "the omnibus" or "the railway" instead of the Floo, and "doctor" or "infirmary" instead of Healer and St Mungo’s. Swapping "Good heavens!" or "Bless my soul!" for Merlin keeps surprise completely unremarkable.',
            },
            {
              heading: 'Laughing Off Verbal Slips',
              detail: 'Even careful adults let an odd word slip occasionally—and Muggles assume odd phrasing is just regional slang, theatre talk, or a bad joke. If you accidentally mutter "Merlin’s beard" over spilled coffee, smile easily and joke "Sorry, been reading too much King Arthur!" Calm humor erases suspicion in two seconds flat.',
            },
            {
              heading: 'Never Reach for a Wand',
              detail: 'Under the Statute of Secrecy, private citizens are strictly forbidden from pulling wands or casting unauthorized Memory Charms on a busy pavement. An awkward sentence is forgotten by teatime; a flash of wandlight draws twenty witnesses and a Ministry fine. Keep your hands in your pockets, smile politely, and walk on.',
            },
          ],
          pitfall: {
            mistake: 'Whispering frantically about "Muggles staring at us" within earshot of actual Muggles, or grabbing your wand over a minor slip of the tongue.',
            correction: 'Use "folks" or "people," swap every magical noun for its dull street equivalent, and laugh off any odd slip with calm good humor.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Flip Slang Trap Cards',
              command: '/me flips up a parchment card reading "Merlin’s beard, I’m short three Sickles for the Owl Post!"',
            },
            {
              label: 'Test Student Improvisation',
              command: '/me weaves down the aisles, throwing sudden "spilled coffee" scenarios at pairs to hear smooth Muggle recoveries',
            },
          ],
          activityTitle: 'Street-Speech Translation Drill',
          setup: 'Imagine standing in a crowded Oxford Street post office queue when your friend nearly blows your cover. Over the next three minutes, translate three wizarding traps into smooth, natural Muggle English.',
          steps: [
            'Translate "Merlin’s beard, I’m short three Sickles for the Owl Post!" into casual British English without a single magical noun.',
            'Convert "My uncle Flooed straight to St Mungo’s after that Bludger hit him" into believable everyday language (mentioning transport, hospital, and sport).',
            'Practice one calm three-second joke to brush off an accidental "Merlin!" slip while keeping both hands out of your pockets.',
          ],
          stretchChallenge: 'Write a natural thirty-second café conversation between two Hogwarts friends discussing their holiday plans in front of curious Muggle strangers.',
        },
        closing: {
          meCommands: [
            {
              label: 'Wipe Red Chalk Words',
              command: '/me wipes the three forbidden red-chalk words completely clean from the board, leaving only the natural English column',
            },
          ],
          reviewQA: [
            {
              question: 'What natural words should replace "Sickles," "Owl Post," and "Healer" in Muggle conversation?',
              answer: '"Change" (or "cash"), "the post," and "doctor."',
            },
            {
              question: 'What should you do—and never do—if you accidentally let a wizarding word slip in public?',
              answer: 'Smile and brush it off casually as a joke or odd saying; never panic or reach for your wand.',
            },
          ],
          homework: 'Compile a ten-entry pocket phrasebook pairing common Hogwarts slang with effortless Muggle English equivalents.',
          takeaway: 'Calm, ordinary phrasing—and a steady smile if you stumble—is the finest secrecy shield you carry off Hogwarts grounds.',
        },
      },
    ],
    y34: [
      {
        id: 'mu-34-1',
        title: 'Muggle Transport: Railways, Omnibuses & Steamships',
        canon: 'Victorian Engineering · Steam Locomotives & Urban Transit',
        opening: {
          meCommands: [
            {
              label: 'Unroll Railway & Metropolitan Map',
              command: '/me unrolls a crisp 1890 London Metropolitan Underground Railway map beside a heavy brass model of a Great Northern steam locomotive',
            },
            {
              label: 'Turn Brass Steam Flywheel',
              command: '/me turns a hand-cranked cutaway model of a double-acting steam cylinder to show how expanding steam drives iron locomotive wheels',
            },
          ],
          hook: 'When a witch needs to cross Britain by dinner, she steps into green Floo flames or cracks through Apparition—yet try moving a million Londoners across town by morning using Portkeys, and St Mungo’s would overflow before nine! In 1890, Muggles speed across counties behind roaring steam locomotives, rattle down gas-lit subterranean railway tunnels built thirty feet beneath busy streets, and cross the Atlantic inside iron steamships. Let us see how non-magical transport trades instant magic for staggering scale.',
          context: 'For third- and fourth-years preparing for O.W.L.-track civics, understanding 1890 steam railways, London horse-omnibuses, and shipping lanes keeps commuters and broom flyers alike out of danger.',
          warmupPrompt: {
            question: 'Why must broomstick flyers stay strictly clear of busy Victorian railway trunk lines, telegraph wires, and sunlit coastal harbors?',
            answer: 'Because thousands of railway passengers gaze steadily from carriage windows and ocean steamers scan horizons constantly, turning daytime low passes into Statute breaches.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Railway Viaduct Sightline',
              command: '/me sketches a tall stone railway viaduct across a Scottish glen on the board and marks safe cloud-level broom clearance high above it',
            },
          ],
          points: [
            {
              heading: 'Hansom Cabs, Omnibuses & Left-Hand Rule',
              detail: 'London’s bustling cobbled thoroughfares swarm with horse-drawn double-deck omnibuses, brisk two-wheeled hansom cabs, heavy brewers’ drays, and a rare scattering of experimental continental motor-carriages. Even without mechanized traffic signals, every British carriage and bicycle strictly keeps to the LEFT side of the road—a rule every wizard must remember before stepping off a curb!',
            },
            {
              heading: 'The Steam-Driven Metropolitan Underground',
              detail: 'Opened back in 1863 as the world’s first underground railway, London’s Metropolitan and District lines haul packed trains of carriages right beneath city pavements using specially condensed steam locomotives. Smoke-vents open cleanly into city cuttings, carrying clerks cleanly from King’s Cross to Westminster in minutes with just a pasteboard ticket.',
            },
            {
              heading: 'Iron Express Trains & Ocean Steamships',
              detail: 'Above ground, gleaming express locomotives race at over sixty miles an hour between London, Edinburgh, and ports where steel-hulled steamships cross the Atlantic in under a week. Even wizarding travelers quietly took cues from Muggle railway engineering when the Ministry commissioned our own crimson Hogwarts Express steam engine!',
            },
            {
              heading: 'Scale Without Splinching',
              detail: 'Apparition and Portkeys are instantaneous for individuals, yet they demand fierce concentration, risk Splinching, and leave many travelers ill. Muggle steam railways and ocean liners trade instant arrival for calm, predictable mass transit anyone can ride with a pasteboard ticket. Engineering rivals magic effortlessly on sheer passenger scale.',
            },
          ],
          pitfall: {
            mistake: 'Stepping off a British curb looking only one way into fast hansom cabs, or swooping low across crowded railway platforms on an unwarded broomstick.',
            correction: 'Always look right then left before crossing British streets, carry pasteboard ticket stubs cleanly, and steer brooms wide of busy railway viaducts.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Trace Metropolitan Rail Card',
              command: '/me taps the Metropolitan & District railway loop from King’s Cross St Pancras around to Westminster on the 1890 London rail map',
            },
            {
              label: 'Evaluate Pros and Cons',
              command: '/me moves between pairs, listening as students weigh underground steam punctuality against the green-flame soot of the Floo Network',
            },
          ],
          activityTitle: 'Railway vs. Floo Commute Debate',
          setup: 'Imagine planning a morning journey from King’s Cross to Westminster for twenty mixed magical and Muggle colleagues in 1890. Over the next three minutes, weigh the Metropolitan Underground railway against Floo travel and omnibus etiquette.',
          steps: [
            'List one clear advantage and one clear drawback of riding London’s steam Underground railway compared with traveling via the Floo Network.',
            'Trace a journey from King’s Cross around the Metropolitan line on the 1890 map, noting polite etiquette for crowded railway compartments and horse-cabs.',
            'Explain in one concise sentence why Ministry broom regulations prohibit flying low above busy Muggle railway lines or harbor piers.',
          ],
          stretchChallenge: 'Compare crossing the Atlantic Ocean aboard an 1890 Cunard iron steamship against an international Portkey for a family with small children and heavy trunks.',
        },
        closing: {
          meCommands: [
            {
              label: 'Fold Map and Store Model',
              command: '/me folds the 1890 London railway map neatly along its creases and sets the brass steam locomotive back inside its wooden cradle',
            },
          ],
          reviewQA: [
            {
              question: 'Why must broom flyers avoid sweeping low near Muggle railway lines, bridges, and coastal steamers?',
              answer: 'Because keen-eyed railway passengers and ships’ lookouts spot airborne figures instantly, sparking Statute breaches.',
            },
            {
              question: 'Name one way Muggle mass transit outperforms Apparition or Portkeys.',
              answer: 'Steam trains, omnibuses, and ocean liners carry huge crowds calmly and predictably with zero risk of Splinching.',
            },
          ],
          homework: 'Write a short two-column comparison of 1890 Muggle transport (railway, omnibus, steamship) versus wizarding travel (broom, Floo, Apparition) across speed, capacity, and safety.',
          takeaway: 'Steam locomotives, Underground rails, and iron steamships prove Muggles conquered distance through collective engineering rather than solitary magic.',
        },
      },
      {
        id: 'mu-34-2',
        title: 'Muggle Press & Telegrams: Fleet Street & Ocean Cables',
        canon: 'Victorian Media · Steam Dailies & the 1866 Atlantic Cable',
        opening: {
          meCommands: [
            {
              label: 'Unfold Morning Times Sheet',
              command: '/me shakes open a crisp, broad-sheet London Times newspaper printed in neat black ink columns from Fleet Street',
            },
            {
              label: 'Hold Ocean Telegraph Cutaway',
              command: '/me holds up a thick heavy slice of copper-and-gutta-percha submarine telegraph cable armored in twisted iron wire',
            },
          ],
          hook: 'When a witch drops a Daily Prophet on breakfast plates, portraits wink and gossip spreads fast through owl-post—yet step down into Fleet Street at five o’clock in the morning, and Muggles pull off a communication miracle of their own! Roaring steam presses stamp hundreds of thousands of crisp London dailies before dawn, carrying news wired straight from Bombay, Cairo, and New York overnight across armored copper cables resting on the icy Atlantic seabed.',
          context: 'Third- and fourth-years moving into Statute risk analysis learn how Victorian newspapers and submarine telegraph cables compress continents—and erase slow cover-up margins.',
          warmupPrompt: {
            question: 'How does an 1890 London newspaper print breaking stories from New York or Calcutta overnight without owls or Floo fireplaces?',
            answer: 'Through submarine electric telegraph cables laid beneath the oceans and rapid Overland telegraph agencies like Reuter.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace 1866 Atlantic Wire Line',
              command: '/me traces a chalk line sweeping from Valentia Island in western Ireland straight across the ocean floor to Newfoundland',
            },
          ],
          points: [
            {
              heading: 'Fleet Street & Steam-Driven Dailies',
              detail: 'Along crowded London alleys off Fleet Street, roaring cylinder presses fed by giant rolls of paper print morning editions for hundreds of thousands of readers in hours. Cheap halfpenny evening sheets follow by afternoon tea—spreading curiosity across entire cities faster than village gossip.',
            },
            {
              heading: 'Reuter’s Wire & the 1866 Atlantic Cable',
              detail: 'After bold iron steamships like the SS Great Eastern laid a durable telegraph cable across the Atlantic seabed in 1866, messages stopped waiting twelve days for fast packets. Signals pulse across continents in minutes, relayed faithfully by telegraph bureaus into every provincial British town.',
            },
            {
              heading: 'Why News Spreads Faster Than Obliviators',
              detail: 'Prior to telegraph wires, a wandering troll sighting in Devon stayed local rumor for a fortnight while slow Obliviators rode out. In 1890, one startled railway clerk tapping a funny dispatch straight to London puts odd sightings onto Fleet Street desks before sunset!',
            },
            {
              heading: 'Journalistic Credibility & Skepticism',
              detail: 'Fortunately for the Statute, Victorian editors fiercely protect factual credibility—dismissing "flying green monsters" as tavern delusions unless solid witnesses or sketches corroborate them. Understanding newspaper skepticism helps Ministry liaison officers bury rumors cleanly behind sober medical or weather corrections.',
            },
          ],
          pitfall: {
            mistake: 'Assuming Muggle villages stay isolated for weeks after a daylight magic slip just because nobody spotted an owl overhead.',
            correction: 'Remember telegraph wires follow every railway embankment across Britain; report Statute breaches immediately before town correspondents wire Fleet Street.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pass Mock Telegraph Dispatch',
              command: '/me slides a yellow Reuter-style telegram slip reading "STRANGE PURPLE SPARKS REPORTED NEAR OXFORD RAIL LINE — WITNESSES QUESTIONED" down the row',
            },
            {
              label: 'Judge Editor Skepticism Craft',
              command: '/me walks down the aisles acting as a flinty Fleet Street sub-editor challenging students to kill a sensational story without spells',
            },
          ],
          activityTitle: 'Fleet Street Dispatch Intercept Simulation',
          setup: 'Imagine a startled railway guard wires Fleet Street about "three hovering cloaks above Cotswold woods." In pairs over three minutes, craft a plausible, grounded natural explanation an editor prefers printing.',
          steps: [
            'Trace how quickly that single telegraph wire travels from the rural station master to London morning editions.',
            'Draft a concise twenty-five-word ordinary explanation—such as escaped carnival paper lanterns or mist refraction over marshes—that satisfies Muggle journalism.',
            'Name two natural limits that still separate 1890 wire journalism from instantaneous wizarding Floo alerts.',
          ],
          stretchChallenge: 'Compare how gutta-percha—a natural tropical tree resin—allows underwater Muggle copper cables to survive ocean pressure without magical Impervious Charms.',
        },
        closing: {
          meCommands: [
            {
              label: 'Fold London Times Cleanly',
              command: '/me folds the crisp Fleet Street newspaper sheet smoothly along its creases and sets the heavy armored cable slice aside',
            },
          ],
          reviewQA: [
            {
              question: 'In what year did a permanent transatlantic submarine telegraph cable first link Britain and North America reliably?',
              answer: '1866.',
            },
            {
              question: 'Why must Ministry Secrecy teams move far faster after rural incidents in 1890 than in 1790?',
              answer: 'Because electric telegraph offices along railway lines carry eyewitness tales straight to Fleet Street editors within hours.',
            },
          ],
          homework: 'Write a short comparison note contrasting Fleet Street telegraph newsrooms against the Daily Prophet across speed, truth verification, and Secrecy pressure.',
          takeaway: 'Submarine copper cables and steam presses shrank the earth into hours—demanding swift, respectful Secrecy awareness across every mile of rail.',
        },
      },
      {
        id: 'mu-34-3',
        title: 'Muggle Medicine: Antiseptic Surgery & Vaccines',
        canon: 'Victorian Science · Antisepsis, Vaccination & Surgery',
        opening: {
          meCommands: [
            {
              label: 'Display Sterile Medical Kit',
              command: '/me arranges a brass-and-wood stethoscope, carbolized linen gauze, a chloroform bottle, and clean silk suture thread on the desk',
            },
            {
              label: 'Pin Stitches Case Note',
              command: '/me pins up an illustrated anatomical chart showing clean surgical sutures closing a cut forearm',
            },
          ],
          hook: 'When a Hogwarts Seeker snaps an arm on the pitch, the castle Matron mends the bone in a heartbeat—or pours out smoking Skele-Gro for an overnight regrowth. In 1890, Muggle surgeons possess not a single drop of Pepperup Potion or dittany, yet they eradicate smallpox through Edward Jenner’s vaccination, banish surgical pain with ether and chloroform, and slash deadly wound fevers using Joseph Lister’s carbolic antisepsis. Pure empirical patience built miracles magic never bothered to imitate.',
          context: 'Third- and fourth-years moving into comparative science learn both where Muggle medicine triumphs brilliantly and why magical injuries still require St Mungo’s Healers.',
          warmupPrompt: {
            question: 'Why do ordinary Muggle silk stitches and carbolic bandages fail dangerously when applied to cursed serpent bites or dragon pox?',
            answer: 'Because thread sutures and carbolic washes cannot neutralize cursed magical venom, which dissolves non-magical tissue repairs unless countered by trained Healers.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Hold Up Carbolic Phial',
              command: '/me holds the amber glass phial up to the window light, reading "Carbolic Acid Solution — Lister Antisepsis" aloud to the class',
            },
          ],
          points: [
            {
              heading: 'Antisepsis & Sterile Surgery',
              detail: 'For centuries, minor wounds often killed Muggle patients through hidden bacterial hospital fever. In the 1860s, Scottish surgeon Joseph Lister proved that misting carbolic acid, boiling surgical steel, scrubbing hands cleanly, and dressing wounds in sterile carbolized gauze slashed post-operation deaths dramatically. Paired with chloroform anaesthesia, Victorian surgeons mend crushed arteries calmly while patients sleep free of pain.',
            },
            {
              heading: 'Jenner & Pasteur: Preventive Vaccines',
              detail: 'Nearly a century before 1890, English physician Edward Jenner pioneered smallpox vaccination—and in this very decade, French chemist Louis Pasteur proved vaccines can defeat cholera, anthrax, and dreaded rabies! By training the human body’s natural defenses before lethal contagion strikes, Muggle doctors save thousands of villages without a single brewed Bezoar or antidote.',
            },
            {
              heading: 'Plaster Splints & Clinical Examination',
              detail: 'Without Skele-Gro, Muggle surgeons train fingertips, eyes, and wooden or brass stethoscopes to listen cleanly to lungs, heartbeats, and bone grates through living tissue. Once aligned gently by hand under chloroform, snapped arms and ankles are wrapped in Plaster of Paris bandages so natural healing knits fractures straight over several weeks.',
            },
            {
              heading: 'Boundaries Around Magical Curses',
              detail: 'As St Mungo’s Healers emphasize, Muggle medicine excels against natural infections, broken bones, and surgical emergencies—not Dark curses, dragon pox, or venomous magical wounds. Conversely, wizards rarely cultivate Pasteur-style cellular vaccines, making mutual respect invaluable. Never seek Muggle stitches for a cursed bite—and never scoff at a Muggle surgeon’s steady hands.',
            },
          ],
          pitfall: {
            mistake: 'Trying ordinary Muggle bandages or stitches on dark magical wounds, or condescendingly calling Muggle doctors "barbaric" in front of Muggle-borns.',
            correction: 'Respect Muggle doctors’ mastery of antisepsis, vaccines, and calm surgery for natural illnesses, while bringing magical curses strictly to qualified Healers.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Trace Stethoscope Tube',
              command: '/me places the steel chest-piece of the stethoscope against the oak desk so front-row students hear how acoustics amplify sound',
            },
            {
              label: 'Check Triage Classifications',
              command: '/me walks behind the desks, checking how accurately pairs separate natural Muggle ailments from cursed magical injuries',
            },
          ],
          activityTitle: 'Healer vs. Doctor Triage',
          setup: 'You are reviewing four emergency cases on a shared London street: a bacterial ear infection, a clean skiing wrist fracture, a Venomous Tentacula rash, and a burst appendix. Spend three minutes deciding where each patient belongs.',
          steps: [
            'Assign each of the four cases either to a London Muggle infirmary like St Thomas’s Hospital or to St Mungo’s Hospital for Magical Maladies, stating your reason in one sentence.',
            'Explain clearly how Joseph Lister’s carbolic antisepsis transformed 1890 Muggle operating rooms without a single Scouring Charm.',
            'State why non-magical stitches fail on cursed magical venom—and when tidy silk sutures work wonders in ordinary injuries.',
          ],
          stretchChallenge: 'Explain how a Muggle vaccine protects a child before illness strikes, and compare that concept briefly to preventive charms or potions.',
        },
        closing: {
          meCommands: [
            {
              label: 'Close Sterile Kit',
              command: '/me packs the stethoscope cleanly back inside its velvet-lined case beside the carbolized gauze and glass phial',
            },
          ],
          reviewQA: [
            {
              question: 'Why should witches and wizards deeply respect Muggle doctors and nurses?',
              answer: 'Through antiseptic hygiene, preventive vaccination, gentle anaesthesia, and intricate surgery, Muggle doctors save millions without magic.',
            },
            {
              question: 'Why must a wizard never try Muggle stitches on a dark curse or venomous magical creature bite?',
              answer: 'Muggle stitches cannot heal cursed magical wounds, which require wizarding antidotes and Healer care.',
            },
          ],
          homework: 'Write four inches of parchment explaining how Lister’s antisepsis and Jenner’s vaccination save lives without Skele-Gro or dittany.',
          takeaway: 'Carbolic antisepsis, vaccination, and steady surgical craft stand among humanity’s noblest triumphs—achieved purely through patience.',
        },
      },
      {
        id: 'mu-34-4',
        title: 'Muggle Photography, Zoetropes & Magic Lanterns',
        canon: 'Victorian Optics · Silver-Gelatin Plates & Persistence of Vision',
        opening: {
          meCommands: [
            {
              label: 'Snap Thumb Flipbook',
              command: '/me flips a thick little thumb-drawn flipbook rapidly with one thumb so a chalk stick-figure appears to sprint smoothly across the corner',
            },
            {
              label: 'Display Mahogany Field Camera',
              command: '/me sets a polished mahogany-and-brass bellows camera on the lectern, uncovering its gleaming ground-glass plate holder',
            },
          ],
          hook: 'Every Hogwarts student knows moving photographs require simmering glass plates in magical developing potion—yet Muggles in 1890 capture lifelike still portraits with silver-halide dry plates and pack lecture halls with gleaming brass magic lanterns! Stranger still, Muggle inventors already turn tiny still drawings inside spinning slotted drums called zoetropes to trick the human eye into seeing galloping horses move without a drop of charmwork.',
          context: 'Third- and fourth-years exploring Victorian visual culture discover non-magical optical craft—and how theatrical stage illusions sometimes rescue Statute secrecy.',
          warmupPrompt: {
            question: 'What optical illusion makes still sequence drawings inside a spinning Victorian zoetrope appear to gallop smoothly?',
            answer: 'Persistence of vision—when rapid still images flash faster than the human eye clears each impression.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Spin Slotted Brass Zoetrope',
              command: '/me spins a painted drum zoetrope gently on its brass spindle so students peering through the narrow slits see a paper horse leap',
            },
          ],
          points: [
            {
              heading: 'Brass Lenses & Silver-Gelatin Plates',
              detail: 'A Victorian camera contains zero enchanted mirrors—only precisely ground brass-mounted glass lenses, leather bellows, a timed mechanical shutter, and glass dry plates coated in light-sensitive silver halides. When the shutter clicks open, sunlight etches an inverted negative image that darkroom trays fix cleanly into sepia prints.',
            },
            {
              heading: 'Zoetropes & Rapid Sequential Plates',
              detail: 'Pioneers like Eadweard Muybridge proved a dozen cameras tripped in rapid order capture every leg-beat of a galloping thoroughbred! Spinning sequential pictures past vertical slits in a zoetrope—or flashing painted glass slides through dual-lens brass magic lanterns—blends motionless frames smoothly through persistence of vision.',
            },
            {
              heading: 'Magic Lanterns & Stage Illusions',
              detail: 'In Victorian theaters, Muggle stage illusionists and magic-lantern showmen grow extraordinarily clever at faking impossible ghosts without a single wand—slanting hidden glass panes in Pepper’s Ghost traps, sliding painted lantern slides, and rigging thin stage wires so audiences gasp in pure delight.',
            },
            {
              heading: 'Accidental Shield for Obliviators',
              detail: 'Oddly enough, Muggle stage trickery and photography retouching often hand Ministry Obliviators convenient alibis! Whenever a faint ghost drifts outside a London alley, witnesses often dismiss it as a clever Pepper’s Ghost lantern prank—though catching real flying beasts on a Muggle glass negative still demands swift Obliviator confiscation.',
            },
          ],
          pitfall: {
            mistake: 'Assuming Muggle mahogany cameras use developing potion or dismissing optical photography as lifeless because painted slides stay still.',
            correction: 'Understand silver-halide dry plates and persistence of vision—and never swoop into range of a Muggle photographer’s open brass lens!',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Inspect Sequence Photo Plates',
              command: '/me passes a crisp folio of twelve sequential galloping-horse plates down the front row so students compare each tiny pose change',
            },
            {
              label: 'Coach Camera-Crew Scenario',
              command: '/me taps a student slate softly, encouraging pairs to trace how a Muggle audience mistakes a faint stray apparition for a stage lantern trick',
            },
          ],
          activityTitle: 'Zoetrope Frames & Stage Alibi',
          setup: 'Inspect the sequential plates and spinning zoetrope at the front, then spend three minutes sketching a tiny three-frame motion strip and assessing Victorian optical alibis.',
          steps: [
            'Draw three tiny sequential squares on your slate showing a ball bouncing or a bird lifting its wings—illustrating how still frames create motion.',
            'Explain in your own words how a mahogany field camera fixes an image onto glass without magical developing potion.',
            'Write a two-line Ministry debrief explaining how a traveling magic-lantern illusionist helps Obliviators explain away a fleeting spectral sighting.',
          ],
          stretchChallenge: 'Contrast a silent, looping Victorian zoetrope sequence with the responsive, speaking nature of an enchanted Hogwarts oil portrait.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cap Camera & Still Drum',
              command: '/me stills the brass zoetrope drum and slips the leather lens cap cleanly back over the mahogany bellows camera',
            },
          ],
          reviewQA: [
            {
              question: 'How does a slotted Victorian zoetrope create the illusion of smooth motion from completely still drawings?',
              answer: 'By spinning slightly altered still poses smoothly past narrow viewing slits faster than the eye clears each image.',
            },
            {
              question: 'How can Victorian magic-lantern shows or stage illusions occasionally assist Ministry Obliviators?',
              answer: 'City audiences often assume brief unexplained apparitions or glowing lights are clever theatrical lantern tricks.',
            },
          ],
          homework: 'Write a short reflection comparing a wizarding moving portrait with an 1890 sepia photograph and zoetrope—noting one unique beauty of each.',
          takeaway: 'Brass lenses, silver glass plates, and persistence of vision turn sunlight and geometry into lasting visual wonder without a drop of potion.',
        },
      },
      {
        id: 'mu-34-5',
        title: 'Muggle Banking & Paper Money',
        canon: 'Victorian Finance · Banknotes, Ledgers & Signed Cheques',
        opening: {
          meCommands: [
            {
              label: 'Set Cheque Beside Galleon',
              command: '/me lays a crisp white Bank of England £5 bearer note and an engraved paper cheque beside a heavy Galleon on the green lectern baize',
            },
            {
              label: 'Open Bank Ledger Book',
              command: '/me opens a leather-bound Muggle bank passbook showing copperplate ink columns of deposits, withdrawals, and interest in £/s/d',
            },
          ],
          hook: 'Down beneath Diagon Alley, goblins guard mountains of physical gold behind roaring dragons and plummeting iron carts—yet step inside an 1890 Lombard Street bank and wealth moves primarily on fine rag paper and copperplate ledgers. Muggles trust signed paper cheques, watermarked Bank of England bearer notes, and telegraph bank drafts to settle estates and buy steamships across oceans. Mastering both systems keeps you from halting a London draper’s counter with loose Sickles.',
          context: 'Third- and fourth-years preparing for travel beyond wizarding villages need practical fluency in Bank of England notes, cheques, and Gringotts currency exchange.',
          warmupPrompt: {
            question: 'Why don’t wealthy 1890 Muggles haul iron chests of gold sovereigns across London to buy a house or cargo ship?',
            answer: 'Because Muggle banks record balances in secure ink ledgers and settle large debts swiftly via signed paper cheques and watermarked bearer notes.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Sketch Cheque Signature Line',
              command: '/me chalks a large 1890 paper cheque on the board, circling the date, written pounds-shillings amount, and crisp ink signature line',
            },
          ],
          points: [
            {
              heading: 'Copperplate Ledgers & Banknotes',
              detail: 'While Gringotts locks physical coin inside private underground family vaults, Victorian high-street banks balance wealth across meticulously inked double-entry ledgers backed by central gold reserves. Watermarked Bank of England £5 notes promise in bold engraved script to pay the bearer on demand in gold sovereigns—letting crisp paper stand safely in for heavy bags of coin.',
            },
            {
              heading: 'Cheques, Bank Drafts & Cable Transfers',
              detail: 'Muggles settle larger bills with signed paper cheques instructing their bank clerk to release an exact pound-shilling sum from their ledger, or cross cheques with two parallel lines so thieves cannot cash them at a counter. Even better, ocean telegraph cables let London bankers wire credit to Bombay or New York the very same afternoon without a single owl!',
            },
            {
              heading: 'Interest, Loans & Mortgages',
              detail: 'Muggle banks do not merely store money for a fee—they lend pooled deposits to families buying houses (mortgages) or opening shops, charging measured interest over decades. Savers in turn earn modest interest simply for leaving funds deposited. That circular system funds hospitals, railways, and family homes across entire nations.',
            },
            {
              heading: 'Gringotts’s Quiet Muggle Counters',
              detail: 'Because opening a Muggle bank account requires parish birth certificates and municipal tax rolls many pure-blood wizards lack, Gringotts maintains discreet currency-exchange desks for travelers. Smart witches planning stays abroad consult goblin brokers early for genuine sovereigns and banker’s drafts—and never cast Geminio on paper notes whose fine watermarks Muggle tellers inspect fiercely.',
            },
          ],
          pitfall: {
            mistake: 'Trying to pay a London bookseller with silver Sickles, or writing a paper cheque where the written words and corner numerals disagree.',
            correction: 'Exchange wizarding currency at Gringotts beforehand, write cheques legibly in permanent ink, and verify words match figures cleanly.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Point to Bank Cross-Line Mark',
              command: '/me draws two neat diagonal lines across the sample cheque saying "ACCOUNT PAYEE ONLY" to prevent theft on the street',
            },
            {
              label: 'Check Mock Cheque Entries',
              command: '/me weaves down the aisles, reviewing students’ practice paper cheques for matching written words and numeral totals',
            },
          ],
          activityTitle: 'Gringotts vs. High Street Comparison',
          setup: 'Imagine a wizarding clockmaker renting an 1890 workshop in Muggle Manchester for six months. Over the next three minutes, compare Muggle banking with Gringotts and fill out a practice cheque cleanly.',
          steps: [
            'Name one clear advantage Victorian paper cheques and telegraph bank drafts hold over hauling physical gold—and one strength Gringotts keeps.',
            'Write out a mock cheque on your slate for £42 10s (Forty-Two Pounds Ten Shillings) payable to "E. Barnaby Booksellers," matching words and numerals cleanly.',
            'Explain in one crisp sentence why a wizard cannot simply cast Geminio on a £20 banknote to pay rent.',
          ],
          stretchChallenge: 'Explain why drawing two parallel lines across an 1890 cheque ("crossing" it) stops a pickpocket from exchanging it directly for gold.',
        },
        closing: {
          meCommands: [
            {
              label: 'Clear Ledger and Brass Coin',
              command: '/me closes the Muggle passbook ledger, tucks the sample £5 bearer note and cheque inside, and pockets the brass Galleon',
            },
          ],
          reviewQA: [
            {
              question: 'How do 1890 Muggle banks move large sums safely without hauling iron chests of gold through crowded streets?',
              answer: 'Through inked double-entry ledgers settled via signed paper cheques, watermarked bearer notes, and telegraph bank drafts.',
            },
            {
              question: 'Why must a witch or wizard never use Geminio to copy Muggle banknotes?',
              answer: 'Counterfeiting Muggle currency violates both Muggle law and the Statute of Secrecy—and modern notes carry strict anti-forgery features.',
            },
          ],
          homework: 'Write a short finance comparison contrasting Gringotts vaults with a British high-street bank across security, convenience, and cross-border travel.',
          takeaway: 'Copperplate ledgers, cheques, and cable drafts move Muggle wealth across empires in hours—no iron mine-cart required.',
        },
      },
      {
        id: 'mu-34-6',
        title: 'Muggle Government & the Prime Minister',
        canon: 'Civics · Parliament & 10 Downing Street',
        opening: {
          meCommands: [
            {
              label: 'Show Downing Street Sketch',
              command: '/me pins a crisp architectural sketch of the glossy black front door of 10 Downing Street beside an ornate gilt picture frame',
            },
            {
              label: 'Point to Westminster Clock',
              command: '/me taps a large map of Westminster highlighting the Houses of Parliament across the Thames from St Thomas’s Hospital',
            },
          ],
          hook: 'Under the International Statute of Secrecy, millions of British Muggles live out their lives believing witches belong strictly to storybooks—except for one single person. The evening a newly elected Muggle Prime Minister steps behind the famous black door of 10 Downing Street, a modest, unremovable portrait in the corner of the office clears its throat and announces a very private guest from the Ministry of Magic. Today we examine how Britain’s two governments coexist without colliding.',
          context: 'Third- and fourth-years moving into magical civics learn how Britain’s parliamentary democracy works—and why the Prime Minister’s secret liaison stays strictly confidential.',
          warmupPrompt: {
            question: 'How does the Minister for Magic discreetly contact the British Muggle Prime Minister when an urgent magical crisis erupts?',
            answer: 'Through an enchanted, permanently affixed wall portrait inside the Prime Minister’s office at 10 Downing Street.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Draw Dual Government Chart',
              command: '/me draws two parallel columns on the board: "WESTMINSTER PARLIAMENT" on the left and "MINISTRY OF MAGIC" on the right',
            },
          ],
          points: [
            {
              heading: 'Parliament & Democratic Elections',
              detail: 'Unlike the Ministry of Magic’s appointed councils and Wizengamot chambers, Britain’s Muggle government operates as a parliamentary democracy. Citizens across 650 local constituencies vote in general elections to send Members of Parliament (MPs) to the House of Commons in Westminster. The leader who commands a majority in the Commons becomes Prime Minister and moves into 10 Downing Street.',
            },
            {
              heading: 'The Downing Street Liaison Portrait',
              detail: 'Every incoming Muggle Prime Minister receives a single, astonishing briefing from the sitting Minister for Magic on their very first evening in office. A small, stubbornly unmovable portrait hanging in the Prime Minister’s private study announces whenever the Minister needs to step through the fireplace by Floo Powder. That link exists solely for emergencies affecting both populations.',
            },
            {
              heading: 'Why Prime Ministers Stay Silent',
              detail: 'Many students wonder why an outgoing Prime Minister never spills the wizarding world’s secret in retirement memoirs. As seasoned Ministers for Magic point out calmly, even if a Prime Minister stood before Parliament and swore dragons existed, not a single voter or Times reporter would ever believe them! Silence guards both their sanity and public order.',
            },
            {
              heading: 'Cooperation During Shared Crises',
              detail: 'The Minister for Magic never bows to Muggle Parliament, nor does the Muggle Prime Minister obey Ministry decrees; each governs their own sphere. Instead, the liaison lets officials coordinate quietly when escaped dragons, Azkaban breakouts, or Dark wizard storms threaten Muggle bridges and towns. Respecting both constitutions prevents needless friction.',
            },
          ],
          pitfall: {
            mistake: 'Assuming the Muggle Prime Minister outranks the Minister for Magic, or believing Muggle voters elect the Wizengamot.',
            correction: 'Keep the two governments distinct: Parliament governs Muggle Britain, the Ministry governs magical Britain, and one private portrait bridges emergencies.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Adopt Portrait Frame Pose',
              command: '/me steps behind an empty gilt wooden frame held upright at the lectern, speaking smoothly as the Downing Street messenger',
            },
            {
              label: 'Observe Prime Minister Roleplays',
              command: '/me walks between pairs, nodding at calm, diplomatic phrasing as students brief a stunned Prime Minister without panic',
            },
          ],
          activityTitle: 'The 10 Downing Street Briefing',
          setup: 'Pair up: one student plays a newly inaugurated Muggle Prime Minister staring at a talking wall portrait; the other plays a calm Ministry liaison explaining an escaped dragon near Wales. Take three minutes to run a steady twenty-second briefing.',
          steps: [
            'Open calmly via the enchanted portrait without frightening the Prime Minister or dropping obscure wizarding jargon.',
            'Explain in two plain sentences why the Ministry is alerting Downing Street—and what natural cover story (for example, a rare gas leak or military drill) local Muggle authorities should release.',
            'State why the Prime Minister will never reveal the conversation to Parliament or newspapers.',
          ],
          stretchChallenge: 'Draft one calm question a skeptical Muggle Prime Minister might ask about the 1692 Statute of Secrecy—and answer it respectfully.',
        },
        closing: {
          meCommands: [
            {
              label: 'Set Gilt Frame Aside',
              command: '/me lowers the gilt wooden frame gently beside the lectern and rolls up the Westminster street map',
            },
          ],
          reviewQA: [
            {
              question: 'How does the Minister for Magic announce an urgent visit to 10 Downing Street?',
              answer: 'Via an enchanted, permanently fixed portrait in the Muggle Prime Minister’s private office.',
            },
            {
              question: 'Why does every British Prime Minister keep the existence of magic secret even after leaving office?',
              answer: 'Because nobody in the Muggle world would ever believe them if they spoke about it.',
            },
          ],
          homework: 'Write a short liaison note comparing how a British Muggle Prime Minister takes office versus how a Minister for Magic is appointed.',
          takeaway: 'Two separate governments share one island peacefully through quiet respect and a single talking portrait behind a glossy black door.',
        },
      },
      {
        id: 'mu-34-7',
        title: 'Muggle Agriculture & Farming',
        canon: 'Victorian Food Production · Steam Ploughs, Crop Rotation & Cold Rail',
        opening: {
          meCommands: [
            {
              label: 'Pin Steam Thresher Sketch',
              command: '/me pins a bright ink-and-watercolor illustration of a chuffing iron steam traction engine belting power into a wooden grain thresher',
            },
            {
              label: 'Display Hybrid Wheat Sheaf',
              command: '/me sets a dry bundle of plump golden wheat ears beside a small glass jar of rich dark compost soil',
            },
          ],
          hook: 'Feed five million Victorian Londoners every single day without a single Growth Charm, weather-warded greenhouse, or basket of Mooncalf dung—how do Muggles possibly pull it off? With puffing iron steam-ploughs and belt-driven threshing engines, clever four-field crop rotation, and ice-cooled railway milk vans that race dawn harvests straight into city depots! Better still, plenty of wizarding pantries quietly rely on Muggle harvests too.',
          context: 'Third- and fourth-years studying Muggle supply chains discover why Gamp’s Law makes food precious to both worlds—and how deeply wizarding kitchens depend on Muggle farms.',
          warmupPrompt: {
            question: 'What roaring iron Muggle machine replaces dozens of manual flails on 1890 Victorian harvest estates?',
            answer: 'A steam traction engine driving a mechanical threshing drum, alongside horse-drawn mechanical reapers.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Crop Rotation Wheel',
              command: '/me draws a four-season crop rotation wheel on the chalkboard showing wheat, clover, turnips, and resting pasture',
            },
          ],
          points: [
            {
              heading: 'Steam Ploughs & Mechanical Reapers',
              detail: 'Where medieval peasants swung hand scythes and flails for weeks, 1890 British estates deploy horse-drawn mechanical reapers and iron steam traction engines pulling steel ploughshares across whole fields by cable. Stationary steam threshers separate golden grain from chaff in hours—helping one parish farm feed hundreds of town households.',
            },
            {
              heading: 'Selective Breeding & Crop Rotation',
              detail: 'Without Herbology potions or Dragon Dung fertilizer, Muggle agronomists still doubled harvests through careful science. By cross-pollinating hardy strains over generations, rotating nitrogen-fixing clover with grain, and designing targeted irrigation canals, farmers protect soil fertility year after year. Even greenhouses capture passive solar warmth to ripen tomatoes weeks early.',
            },
            {
              heading: 'Ice-Cooled Rail Vans & Steam Liners',
              detail: 'Harvesting crops is only half the feat; speeding fresh milk, Somerset butter, and Kentish strawberries into London before they spoil relies on fast railway vans packed with ice—plus newly fitted chilled ammonia-brine holds aboard iron steamships carrying fresh Australian mutton and American apples right across oceans!',
            },
            {
              heading: 'Shared Pantries Across Both Worlds',
              detail: 'Because Gamp’s Law forbids conjuring wholesome food from thin air, wizarding families do not grow every grain of flour or churn every pound of butter themselves. Many wizarding grocers and Hogwarts kitchens quietly source staples—milk, oats, citrus, and sugar—from Muggle agricultural markets. Respecting Muggle farmers honors the hands that help set our own Great Hall tables.',
            },
          ],
          pitfall: {
            mistake: 'Assuming wizards conjure all their dinner out of nowhere or picturing 1890 Muggle farmers solely as quaint villagers with crooked sticks.',
            correction: 'Remember Gamp’s Law of Elemental Transfiguration—food cannot be conjured from nothing—and appreciate Victorian steam machinery and soil science.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Point to Grain Harvest Flow',
              command: '/me taps three sequential sketches on the slate: mechanical reaper, steam grain thresher, and ice-packed railway milk van',
            },
            {
              label: 'Guide Pantry Supply Mapping',
              command: '/me strolls past the benches, asking pairs how fresh Devon cream could reach a village bakery without Chilling Charms',
            },
          ],
          activityTitle: 'Farm-to-Table Supply Chain',
          setup: 'Trace the non-magical journey of two items on your breakfast plate—crisp toast and cold fresh orange juice—from British fields and overseas groves to a London table in three minutes.',
          steps: [
            'Name the 1890 Muggle farm machines and soil rotation habits that replace magical Growth and Harvesting Charms on a large grain estate.',
            'Explain how ice-packed express railway vans and chilled cargo steamers keep milk and overseas meat sweet without Chilling Charms.',
            'State briefly why Gamp’s Law makes agricultural skill vital to both Muggles and wizards.',
          ],
          stretchChallenge: 'Compare a Victorian iron-and-glass Kew conservatory heated by coal boiler pipes with our own Hogwarts Herbology greenhouses—naming one shared botanical principle.',
        },
        closing: {
          meCommands: [
            {
              label: 'Store Wheat and Sketch',
              command: '/me slides the golden wheat bundle into a dry linen sleeve and unpins the iron steam thresher watercolor',
            },
          ],
          reviewQA: [
            {
              question: 'How do Muggles keep fresh fruit and milk from spoiling across long cross-country journeys?',
              answer: 'Through fast ice-packed railway vans and steam-powered chilled cargo holds.',
            },
            {
              question: 'Why do wizarding communities quietly rely on Muggle agricultural staples?',
              answer: 'Under Gamp’s Law, food cannot be conjured out of thin air, and Muggle farms produce staples at vast scale.',
            },
          ],
          homework: 'Write a short agriculture note explaining three non-magical methods Muggle farmers use to boost harvests and keep produce fresh.',
          takeaway: 'Steam threshers, crop rotation, and ice-cooled railways feed millions—and quietly stock wizarding kitchens too.',
        },
      },
      {
        id: 'mu-34-8',
        title: 'Muggle Music & Instruments',
        canon: 'Victorian Culture · Orchestras, Parlour Pianos & Wax Phonographs',
        opening: {
          meCommands: [
            {
              label: 'Pluck Acoustic Lute-Guitar Chord',
              command: '/me draws a thumb gently across the steel strings of an acoustic wooden guitar, letting a warm chord ring across the room',
            },
            {
              label: 'Hold Wax Phonograph Cylinder',
              command: '/me lifts a delicate brown Edison beeswax phonograph cylinder carefully by its lined bore to show the hairline spiral grooves',
            },
          ],
          hook: 'Listen closely to a cello bow humming across gut strings or a brass cornet ringing across a foggy northern square, and magic suddenly feels beside the point. Both our worlds share centuries of acoustic orchestras—yet Victorian Muggles also packed town concert halls for Gilbert & Sullivan operas and just learned to trap human song mechanically inside spinning wax cylinders! Tonight we tune our ears to 1890 Muggle music.',
          context: 'Third- and fourth-years building cultural fluency discover shared artistic heritage—and how Muggles fill concert halls without a single Sonorus Charm.',
          warmupPrompt: {
            question: 'How does an eighty-piece Victorian Muggle orchestra fill an entire gilded concert hall cleanly without casting a Sonorus Charm?',
            answer: 'Through acoustic timber sounding boards, flared brass bells, and vaulted concert-hall architecture tuned to project natural resonance.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Point to Wax Cylinder Grooves',
              command: '/me angles the beeswax phonograph cylinder toward the candlelight so students glimpse tiny vibrating stylus tracks spiraling around it',
            },
          ],
          points: [
            {
              heading: 'Shared Acoustic Orchestra Heritage',
              detail: 'Violins, cellos, flutes, trumpets, concert grand pianos, and kettle drums all make music through pure acoustics—vibrating spruce soundboards, flared brass horns, and taut strings without a drop of magic. Symphony orchestras of eighty Muggle players sight-read intricate scores in London’s Royal Albert Hall and Vienna’s gilded chambers.',
            },
            {
              heading: 'Colliery Brass & Parlour Upright Pianos',
              detail: 'Outside grand London halls, 1890 working towns roar to prideful colliery brass bands matching cornets, trombones, and euphoniums in open-air park bandstands—while modest brick parlors gather family voices around upright rosewood pianos every Sunday evening. Sheet-music publishers spread popular comic-opera airs from Savoy Theatre to Scottish villages within weeks.',
            },
            {
              heading: 'Edison’s Spring-Wound Wax Cylinders',
              detail: 'Barely thirteen years before 1890, inventor Thomas Edison astounded audiences by engraving sound directly into tin and beeswax cylinders! Turning a spring-crank spins the soft wax barrel beneath a jewel stylus linked to a flared brass horn—replaying human voices, cornet solos, and laughter mechanically without an ounce of charmwork.',
            },
            {
              heading: 'Music as a Cultural Bridge',
              detail: 'Whether humming Mozart concertos, Scottish ballads, or lively Savoy comic-opera choruses, music is one subject where Muggles and witches meet on completely equal joyful footing. Never cast Silencio at an organ-grinder or brass band playing in a city square; toss a copper penny cheerfully into the hat instead!',
            },
          ],
          pitfall: {
            mistake: 'Assuming Muggles lack thrilling concerts without magic, or pressing warm bare thumbs directly across the soft wax grooves of a phonograph cylinder.',
            correction: 'Handle phonograph cylinders strictly from the hollow inside rim, and admire how wood, brass, and acoustic chambers carry human song.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Tap Rhythm on Desk',
              command: '/me taps a crisp three-quarter waltz time lightly on the oak lectern while pointing to the flared brass phonograph horn sketch',
            },
            {
              label: 'Listen to Instrument Pairs',
              command: '/me walks down the center aisle, asking pairs which acoustic instruments appear in both Muggle orchestras and wizarding chamber music',
            },
          ],
          activityTitle: 'Acoustic Hall vs. Wax Phonograph',
          setup: 'Examine the acoustic guitar and beeswax phonograph cylinder at the front. Over three minutes, trace how 1890 Muggle sound fills huge halls and gets captured mechanically on wax without magic.',
          steps: [
            'Name three orchestral instruments shared comfortably by both Muggle concert halls and wizarding musical traditions.',
            'Explain in two concise sentences how an Edison wax phonograph cylinder records and replays a voice without casting any Sonorus or Mimicry charm.',
            'Demonstrate carefully how to lift a delicate wax cylinder by its inner hollow bore without smudging its engraved outer sound ridges.',
          ],
          stretchChallenge: 'Compare listening to a live orchestra inside Royal Albert Hall with hearing a short brass cornet solo on a parlor phonograph horn.',
        },
        closing: {
          meCommands: [
            {
              label: 'Case Cylinder in Felt Tube',
              command: '/me slides the beeswax phonograph cylinder carefully into its felt-lined pasteboard tube and leans the guitar safely in its stand',
            },
          ],
          reviewQA: [
            {
              question: 'How does an Edison phonograph replay human singing mechanically without magic?',
              answer: 'A needle traces tiny etched zigzags spiraling along a spinning wax cylinder, vibrating a thin diaphragm into a brass flare horn.',
            },
            {
              question: 'Name two Victorian institutions or gatherings where 1890 Muggles enjoy music communally.',
              answer: 'Concert-hall symphony orchestras, colliery park brass bands, parlor piano evenings, or music halls.',
            },
          ],
          homework: 'Write a short music note explaining how an 1890 concert hall and a wax-cylinder phonograph preserve music cleanly without charmwork.',
          takeaway: 'From wooden violins and colliery brass to spinning beeswax grooves, Victorian Muggles turned breath and resonance into timeless art.',
        },
      },
      {
        id: 'mu-34-9',
        title: 'Muggle Weather Forecasting',
        canon: 'Victorian Science · FitzRoy Barometers & Telegraph Charts',
        opening: {
          meCommands: [
            {
              label: 'Hold Brass Aneroid Barometer',
              command: '/me holds up a round brass barometer, tapping its glass face gently so the slim needle nudges toward "CHANGE"',
            },
            {
              label: 'Pin FitzRoy Storm-Cone Chart',
              command: '/me pins a coastal harbor sketch showing two black canvas storm-cones hoisted up a telegraph signal mast above angry Atlantic waves',
            },
          ],
          hook: 'How can a Victorian clerk in London print a morning newspaper map warning Scottish coastal captains that gale-force sleet is sweeping east from Ireland—without consulting a single crystal ball, tea leaf, or Weather-Modifying Charm? They weigh the sky itself! Using Admiral FitzRoy’s brass barometers and rapid electric telegrams racing between dozens of harbor lighthouses, the Meteorological Office maps approaching storms hours before black clouds crest the horizon.',
          context: 'Third- and fourth-years moving into empirical science learn how Muggle meteorology forecasts storms reliably—without ever mistaking physics for Divination.',
          warmupPrompt: {
            question: 'What precision Muggle instrument measures falling air pressure to warn sailors and towns of approaching storms?',
            answer: 'A barometer.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Draw Isobar Pressure Map',
              command: '/me chalks sweeping concentric pressure rings labeled "HIGH 1024" and "LOW 978" across a map of the British Isles',
            },
          ],
          points: [
            {
              heading: 'Air Pressure & Barometer Needles',
              detail: 'Earth’s atmosphere has real weight pressing down upon hills and oceans, and that weight shifts constantly as warm and cold air masses collide. High pressure usually brings calm, clear blue skies; rapidly dropping pressure signals rising moist air and incoming rainstorms. A simple brass barometer detects those tiny pressure drops hours before the first dark cloud crosses the horizon.',
            },
            {
              heading: 'Telegraph Chains & Daily Weather Maps',
              detail: 'Meteorologists do not guess from one garden thermometer—they link coastal lighthouses from Valencia Island in western Ireland to Aberdeen by electric telegraph! Every morning at eight, harbor keepers wire their exact wind vane direction, thermometer, and barometer readings straight to London, letting clerks ink curved pressure maps faster than any storm wind can blow.',
            },
            {
              heading: 'FitzRoy’s Storm-Cones & Fishing Conscience',
              detail: 'Pioneer Vice-Admiral Robert FitzRoy founded Britain’s Meteorological Office in 1854 and created the famous canvas storm-cone warning signals hoisted along fishing piers whenever telegrams warned of dangerous falling pressure. One triangular black canvas drum told small trawlers to stay safely in harbor—saving thousands of sailors’ lives on sheer measured observation.',
            },
            {
              heading: 'Quidditch Captains’ Secret Weapon',
              detail: 'While wizards can temporarily clear small patches of rain with Weather-Modifying Charms, knowing a day in advance when an Atlantic gale will strike across Scotland saves priceless match preparation. More than a few sharp Hogwarts Quidditch captains quietly check Muggle newspaper barometer forecasts before settling rough-weather broom drills!',
            },
          ],
          pitfall: {
            mistake: 'Calling Muggle weather forecasting "secret Divination" or trusting a clear morning sky when the barometer needle has plunged sharply.',
            correction: 'Understand that forecasting relies on measured air pressure and rapid telegraph networks—never crystal balls or Seer’s sight.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Point to Falling Pressure Ring',
              command: '/me taps the "LOW 978" storm center off Ireland on the chalk map and traces curved arrows sweeping toward Scotland',
            },
            {
              label: 'Coach Match-Day Forecasts',
              command: '/me circulates between benches, checking how accurately students read the pressure map to advise a Saturday Quidditch side',
            },
          ],
          activityTitle: 'Storm-Track Briefing for Captains',
          setup: 'Inspect the Atlantic isobar map on the chalkboard showing a deep "LOW 978" depression rushing northeast toward the Scottish Highlands. You have three minutes to brief your house captain using pure Muggle meteorology.',
          steps: [
            'Read the barometer clue: explain what rapidly falling air pressure tells a forecaster about Saturday’s weather.',
            'Identify two 1890 Muggle instruments or communication tools—one measuring pressure and one speeding readings—that drive the warning.',
            'Give one practical piece of pre-match advice based on the forecast without pretending you used Divination.',
          ],
          stretchChallenge: 'Explain in one crisp sentence why telegraph weather stations posted along western Ireland are vital to forecasting storms reaching Britain.',
        },
        closing: {
          meCommands: [
            {
              label: 'Set Barometer in Velvet Box',
              command: '/me lays the brass aneroid barometer gently inside its padded box and wipes the Atlantic isobar rings off the slate',
            },
          ],
          reviewQA: [
            {
              question: 'Why do 1890 Muggle weather forecasts work reliably hours ahead without Divination?',
              answer: 'Because coastguard stations wire real measured barometer pressure, wind direction, and temperature shifts faster than storms travel.',
            },
            {
              question: 'What does a sudden drop on a barometer needle usually warn is approaching?',
              answer: 'Low air pressure—typically bringing wind, rain, or an incoming storm.',
            },
          ],
          homework: 'Keep a brief three-day weather observation log noting sky cover, wind direction, and whether local pressure feels crisp and dry or heavy and damp.',
          takeaway: 'Weighing the sky with brass barometers and racing warnings along telegraph wires saved countless Muggle ships through honest science.',
        },
      },
      {
        id: 'mu-34-10',
        title: 'Muggle Emergency Services',
        canon: 'Victorian Public Safety · Constables, Steam Pumpers & St John Ambulance',
        opening: {
          meCommands: [
            {
              label: 'Sketch Brass Fire-Bell & Whistle',
              command: '/me sketches a Metropolitan Police brass whistle, a horse-drawn steam fire engine, and a white St John Maltese-cross ambulance flag across the chalkboard',
            },
            {
              label: 'Display St John Armband & Whistle',
              command: '/me holds up a crisp linen St John Ambulance armband beside a tarnished Metropolitan Police brass whistle',
            },
          ],
          hook: 'When trouble strikes Diagon Alley, wizards Disapparate for Aurors or dash through green flames to St Mungo’s—yet Victorian London handles blazing tenement fires, runaway carriage accidents, and street collapses within minutes without a single Portkey. Crisp police whistles echo down foggy lanes, red street fire-alarm pillars clang alarms, and galloping team-horses pull roaring brass steam fire engines through parted traffic! Knowing how to give way cleanly saves both lives and secrecy.',
          context: 'Closing out the third- and fourth-year curriculum, emergency awareness ties civic respect directly to Statute of Secrecy response on British streets.',
          warmupPrompt: {
            question: 'Which three primary public safety brigades respond to fires, crime, and street injuries in 1890 London?',
            answer: 'The Metropolitan Police constables, the Metropolitan Fire Brigade’s horse-drawn steam pumpers, and the St John Ambulance stretcher brigades.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Galloping Engine Lane',
              command: '/me draws two rows of hansom cabs pulling smartly toward the curbstones so galloping steam fire-engine horses hold a clear lane down the cobbles',
            },
          ],
          points: [
            {
              heading: 'Street Fire-Alarm Posts & Police Whistles',
              detail: 'Across 1890 British cities, red cast-iron street fire-alarm pillars stand on busy corners: shattering the little glass disk and pulling the brass handle rings a telegraph bell straight inside the nearest fire station! Foot constables walking beats summon reinforcements with shrill Metropolitan whistles—introduced in the 1880s to carry twice as far as old wooden rattles.',
            },
            {
              heading: 'Galloping Horses & Clanging Fire Bells',
              detail: 'Without Apparition, every lost minute through dense London fog costs lives. Firemen light roaring coal boilers on their horse-drawn steam pumpers as team horses thunder down cobbles behind clanging brass gongs and shouting brigade helmets! Never freeze mid-crossing when bells ring down the street—step straight back onto the curb.',
            },
            {
              heading: 'Brass Steam Pumpers & St John Stretchers',
              detail: 'Victorian rescue crews deploy remarkably effective non-magical equipment: horse-drawn steam boilers pumping roaring canvas water jets four stories high, tall wheeled escape ladders, and St John Ambulance litters manned by volunteers trained in clean splinting and tourniquets—without a single Flame-Freezing Charm or Skele-Gro drop.',
            },
            {
              heading: 'Discreet Ministry Coordination',
              detail: 'Whenever an unlawful magical mishap—such as an exploding cauldron inside a Muggle lodging house—draws constables and steam pumpers, both worlds collide fast. Ministry Accidental Magic Reversal Squads and Obliviators liaise discreetly with senior Muggle inspectors, attributing smoke or scorches safely to burst town-gas pipes without ever blocking Muggle medics aiding the injured.',
            },
          ],
          pitfall: {
            mistake: 'Standing frozen on the cobblestones gawking at galloping fire-engine horses, or flashing unauthorised wandwork near St John stretcher bearers.',
            correction: 'Clear the street onto the pavement the instant fire bells ring, pull the nearest corner alarm or blow for a constable, and leave Statute cleanup strictly to Ministry squads.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Inspect Street Alarm & Beat Map',
              command: '/me taps a corner London parish map showing the nearest red fire-alarm pillar, police station, and St Thomas’s horse ambulance post',
            },
            {
              label: 'Evaluate Street Step-Aside',
              command: '/me paces the central aisle, checking students’ response plans for a house fire beside a mixed magical-Muggle terrace',
            },
          ],
          activityTitle: 'Cobblestone Street Crisis Response',
          setup: 'You are walking past an 1890 London bakery when thick black smoke pours from an upstairs garret and a bystander collapses coughing on the pavement. Spend three minutes mapping safe, lawful steps.',
          steps: [
            'State clearly which street-corner alarm you pull—and how you summon a nearby constable and ambulance stretcher—using purely Muggle means.',
            'Show in one quick action what every pedestrian and cabdriver must do the instant clanging fire gongs and galloping steam pumpers round the corner.',
            'Explain why a nearby wizard should summon Ministry Obliviators quietly only if clear magical residue is involved—without blocking St John stretcher crews from saving a life.',
          ],
          stretchChallenge: 'Draft a calm thirty-word spoken alert to a breathless fire-station captain giving street, flame location, and trapped lodgers without a single wizarding term.',
        },
        closing: {
          meCommands: [
            {
              label: 'Clean Chalk Traffic Lane',
              command: '/me wipes the chalk street diagram clean and tucks the brass constable whistle and St John armband back inside the lectern shelf',
            },
          ],
          reviewQA: [
            {
              question: 'Why must pedestrians and hansom cabs clear the cobbles immediately when a horse-drawn steam fire engine clangs round the corner?',
              answer: 'Without Apparition, galloping team-horses carry heavy boilers that cannot brake suddenly, and seconds save trapped lives.',
            },
            {
              question: 'How does a London citizen summon the Metropolitan Fire Brigade rapidly from a street corner in 1890?',
              answer: 'By breaking the glass disk on a red street fire-alarm post and pulling the telegraph bell handle, or calling the nearest police constable.',
            },
          ],
          homework: 'Write a crisp safety note listing London’s three main Victorian rescue brigades, how each is summoned, and two golden rules for clearing the cobbles.',
          takeaway: 'Clearing the cobbles for fire bells and stretcher crews honors Muggles who save lives on sheer grit and precious seconds.',
        },
      },
    ],
    y57: [
      {
        id: 'mu-57-1',
        title: 'Misuse of Muggle Artifacts Office',
        canon: 'Muggle Protection Act · Legal Boundaries',
        opening: {
          meCommands: [
            {
              label: 'Set Toy Doorknob on Act',
              command: '/me sets a wind-up chattering brass doorknob squarely atop a bound Ministry copy of the Muggle Protection Act',
            },
            {
              label: 'Display Raid Inventory Slip',
              command: '/me pins up an official Department of Magical Law Enforcement seizure tag listing regurgitating toilets and shrinking keys',
            },
          ],
          hook: 'A wizard enchants an ordinary brass tea kettle to pour endless scalding water whenever someone reaches for the milk—or charms a safety bicycle to pedal itself up steep Devon hills—and laughs it off as harmless shed tinkering. Yet when that kettle winds up in a Muggle secondhand market and scalds a retired grandmother, dawn raids from the Misuse of Muggle Artifacts Office follow swiftly. At N.E.W.T. level, we dissect the sharp legal line between private curiosity and endangerment.',
          context: 'Fifth- through seventh-years preparing for Ministry, DMLE, or International Cooperation careers must master statutory definitions, loopholes, and enforcement ethics.',
          warmupPrompt: {
            question: 'Why does the Ministry take seemingly "harmless" prank enchantments on Muggle keys, teapots, or toilets so seriously?',
            answer: 'Because everyday enchanted items inevitably migrate into Muggle hands, risking physical injury, panic, and sweeping Statute of Secrecy breaches.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tap Statutory Clause Line',
              command: '/me taps a bold underlined statutory clause on the parchment reading "WITHOUT INTENT TO USE IN MUGGLE TERRITORY"',
            },
          ],
          points: [
            {
              heading: 'Statutory Ban on Bewitching Items',
              detail: 'Under Ministry Artifacts regulations, enchanting any non-magical everyday object—from pocket watches and doorknobs to parlor bicycles and carriages—is strictly prohibited. Offenders face heavy fines, confiscation, and Wizengamot prosecution if enchanted goods enter public circulation. The law exists because objects outlive their owners and drift unpredictably into estate auctions and rag-and-bone carts.',
            },
            {
              heading: 'The Infamous Intent Loophole',
              detail: 'Carefully sympathetic drafters inserted narrow wording penalizing bewitching Muggle goods specifically when done with "intent to use" them—allowing curious tinkerers to study clocks or velocipedes quietly behind garden sheds without prison. Yet fierce legal debates inside the DMLE warn that one runaway self-steering carriage or bewitched parlor clock shatters that exemption instantly.',
            },
            {
              heading: 'Dawn Raids & Charity-Shop Hazards',
              detail: 'Biting doorknobs, shrinking house keys that vanish from Muggle coat pockets, and regurgitating tavern basins fill real Misuse Office ledgers—not mere gossip. When elderly wizards pass away or careless heirs sell dusty trunks at Muggle estate stalls, charmed relics wind up directly in unsuspecting kitchens.',
            },
            {
              heading: 'Stewardship Over Petty Curiosity',
              detail: 'True fascination with how Muggle steam engines, clocks, or bicycles work never requires slapping illegal charms across them. Studying mechanical gears cleanly—on their own scientific terms—respects both Muggle invention and magical law. If you want to test hovering charms, enchant a licensed broomstick, never your neighbor’s dogcart.',
            },
          ],
          pitfall: {
            mistake: 'Assuming "it’s just sitting in my shed" guarantees legal immunity if a charmed Muggle appliance ever escapes or gets sold.',
            correction: 'Respect the full scope of the Muggle Protection Act: keep Muggle artifacts completely unbewitched, and report stray charmed objects immediately.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Present Legal Case Cards',
              command: '/me lays out three DMLE case-study slips detailing a self-pedaling safety bicycle, a shrinking brass larder key, and a biting parlor kettle',
            },
            {
              label: 'Cross-Examine Legal Rulings',
              command: '/me pauses beside senior tables, challenging students to defend their verdict using statutory wording rather than personal sympathy',
            },
          ],
          activityTitle: 'Misuse Office Legal Tribunal',
          setup: 'Act as senior Misuse of Muggle Artifacts assessors reviewing a tricky complaint: "A wizard charms a Muggle bicycle to pedal itself up steep village lanes so his elderly aunt saves her knees." You have three minutes to rule.',
          steps: [
            'Determine whether the bicycle enchantment is lawful or unlawful under Ministry regulations—and evaluate whether the old "intent to use" loophole could even apply.',
            'Identify two downstream hazards if the bicycle is stolen, lent to a neighbor, or donated after the aunt’s passing.',
            'Draft a two-sentence enforcement order detailing confiscation, memory checks, and a clear fine or warning.',
          ],
          stretchChallenge: 'Debate briefly whether the "intent to use" loophole should be repealed outright or narrowed—citing one strong policy argument on either side.',
        },
        closing: {
          meCommands: [
            {
              label: 'File Act and Toy Doorknob',
              command: '/me clasps the chattering brass doorknob inside a padded evidence tin beside the bound Muggle Protection Act',
            },
          ],
          reviewQA: [
            {
              question: 'Which historical statutory phrase once allowed enthusiasts to tinker privately with Muggle items at home?',
              answer: 'The clause penalizing enchantment only when carried out with "intent to use" the altered object.',
            },
            {
              question: 'What happens whenever a charmed Muggle artifact accidentally reaches Muggle hands?',
              answer: 'The Misuse Office confiscates the object, Obliviators wipe witness memories, and the original enchanter faces fines or prosecution.',
            },
          ],
          homework: 'Write a concise legal brief summarizing the purpose of the Muggle Protection Act and explaining why secondhand donations pose a special enforcement hazard.',
          takeaway: 'Good law protects unsuspecting Muggles from dangerous "jokes" while reminding wizards that true curiosity respects boundaries.',
        },
      },
      {
        id: 'mu-57-2',
        title: 'Dismantling Pure-Blood Myths',
        canon: 'Comparative Scholarship · Heredity & Shared Parish Ancestry',
        opening: {
          meCommands: [
            {
              label: 'Unroll Intertwined Family Scroll',
              command: '/me unrolls a sprawling genealogical chart tracing intertwined branches linking ancient wizarding surnames directly to Muggle parishes',
            },
            {
              label: 'Hold Storybook Beside Scroll',
              command: '/me places a worn Muggle book of European fairy tales directly beside an official pre-1692 magical chronicle',
            },
          ],
          hook: 'Open any Muggle nursery storybook and read aloud: fire-breathing dragons, enchanted spindles, witches riding broomsticks beneath full moons. Those tales were not invented out of thin air—they are blurred, centuries-old echoes from the era before 1692, when our ancestors walked openly beside Muggle neighbors and married across every village parish. Today we dismantle pure-blood supremacy myths using cold genealogy, Squib inheritance, and shared human history.',
          context: 'At N.E.W.T. seminar level, students examine how biological fact and historical Obliviation expose blood-purity ideology as both scientifically false and socially destructive.',
          warmupPrompt: {
            question: 'How do Muggle-born witches and wizards inherit genuine magical ability according to magical genealogy?',
            answer: 'Through dormant magical ancestry inherited from distant Squibs who integrated into Muggle families generations earlier.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Point to Pruned Parchment Branch',
              command: '/me points to a scorched blank gap on a mock family tapestry where inconvenient Muggle marriages were deliberately erased',
            },
          ],
          points: [
            {
              heading: 'Pruned Tapestries & Shared Roots',
              detail: 'Pure-blood supremacists boast of "unbroken" magical lineages only by burning Muggle cousins and Squib siblings right off ancestral tapestries. Every honest genealogist examining medieval parish rolls confirms that Britain’s wizarding population is far too small to have survived a millennium without steady Muggle marriage. Virtually every proud crest carries non-magical roots.',
            },
            {
              heading: 'Dormant Squib Inheritance',
              detail: 'Victorian natural philosophy and careful wizarding heredity studies both confirm that rare traits pass down along deep family lines rather than theft or accident. When Squibs born into wizarding houses marry into Muggle parishes, their descendants carry quiet magical potential that reawakens generations later in Muggle-born children. Far from "stealing" magic, Muggle-borns reclaim a shared birthright.',
            },
            {
              heading: 'Identical Magical Range and Talent',
              detail: 'Across centuries of Hogwarts O.W.L. rolls, Auror ledgers, and Ministry archives, Muggle-born witches and wizards display the exact same height of brilliance as the oldest magical houses—several serving proudly as Hogwarts faculty and Ministers. Wandlore confirms that holly, ash, and phoenix feather answer character and spirit, never ancestral pedigree.',
            },
            {
              heading: 'Pre-1692 Folklore & Obliviation',
              detail: 'Prior to the International Statute of Secrecy in 1692, wizards and Muggles shared medieval towns, courts, and folklore directly. After secrecy took effect, centuries of selective Obliviation softened real magical memories—dragons, cauldrons, enchanted frogs, and broom flights—into Muggle fairy tales. Every bedtime dragon story proves our two peoples grew up under one roof.',
            },
          ],
          pitfall: {
            mistake: 'Repeating blood-status clichés as harmless castle tradition or believing Muggle-borns possess lesser magical capacity.',
            correction: 'Ground every discussion in historical genealogy, Dormant Squib inheritance, and measurable Hogwarts achievement.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Highlight Fairy-Tale Parallels',
              command: '/me circles "FLYING BROOMSTICK," "SLEEPING SPINDLE," and "DRAGON" on the chalkboard beside real pre-1692 magical records',
            },
            {
              label: 'Moderate Seminar Table Debate',
              command: '/me leans quietly near the seminar ring, prompting students to trace how pruned family trees distort historical memory',
            },
          ],
          activityTitle: 'Genealogy & Folklore Evidence Audit',
          setup: 'Working in seminar trios, inspect the shared ancestry chart and Muggle fairy-tale book. Over three minutes, assemble three concrete historical and biological arguments dismantling pure-blood superiority.',
          steps: [
            'Name one real magical creature or artifact preserved inside Muggle fairy tales and trace how post-1692 Obliviation reshaped it into folklore.',
            'Explain clearly how a Muggle-born child’s magic connects to distant Squib ancestors—refuting claims of "stolen" magic.',
            'Cite one piece of measurable evidence from Hogwarts classes or wandlore proving talent ignores blood pedigree.',
          ],
          stretchChallenge: 'Analyze why erasing inconvenient relatives from family tapestries creates false political narratives—and suggest one historical parallel in Muggle societies.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Up Shared Ancestry Chart',
              command: '/me rolls the intertwined genealogical scroll carefully and closes the worn storybook beside the lectern',
            },
          ],
          reviewQA: [
            {
              question: 'How does studying pre-1692 history dismantle claims that Muggles and wizards are entirely separate peoples?',
              answer: 'Records show centuries of shared towns, intermarriage, and common folklore before secrecy and Obliviation separated memory.',
            },
            {
              question: 'Why does wandlore refute pure-blood superiority?',
              answer: 'Wands select witches and wizards based on temperament and magical affinity, never ancestral pedigree.',
            },
          ],
          homework: 'Write a six-inch analytical essay showing how heredity, parish records, and pre-1692 folklore combine to disprove pure-blood supremacy myths.',
          takeaway: 'Every wizarding branch shares deep Muggle roots—making blood-purity superiority not merely cruel, but historically impossible.',
        },
      },
      {
        id: 'mu-57-3',
        title: 'Muggle Science vs. Wizarding Laws',
        canon: 'Comparative Philosophy · Physics, Chemistry & Magic',
        opening: {
          meCommands: [
            {
              label: 'Draw Balanced Venn Diagram',
              command: '/me draws a sweeping chalk Venn diagram linking "PHYSICS & CHEMISTRY" on the left with "TRANSFIGURATION & POTIONS" on the right',
            },
            {
              label: 'Set Brass Balance Scale',
              command: '/me sets a precision brass laboratory balance scale on the desk, placing identical iron weights evenly in both pans',
            },
          ],
          hook: 'Does magic shatter the laws of Muggle physics—or simply pull deeper levers that non-magical instruments cannot yet detect? Look closely at Gamp’s Five Principal Exceptions to Elemental Transfiguration alongside Lavoisier’s Conservation of Mass, or compare precise molecular chemistry with the volatile simmering of a cauldron. At N.E.W.T. level, we ask whether magic and science are rivals at all—or twin languages describing one stubborn universe.',
          context: 'Senior scholars preparing for Magical Theory or Unspeakable research explore how empirical science illuminates limits that even powerful spellwork must obey.',
          warmupPrompt: {
            question: 'Which core Hogwarts subject shares the closest conceptual foundations with Muggle laboratory chemistry?',
            answer: 'Potions—both study how exact proportions, heat, and timing transform separate substances into entirely new compounds.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Place Periodic Chart Beside Scroll',
              command: '/me unrolls a Muggle Periodic Table of the Elements beside an ancient parchment listing the Five Exceptions to Gamp’s Law',
            },
          ],
          points: [
            {
              heading: 'Conservation & Gamp’s Law',
              detail: 'Muggle physics holds that matter and energy can never be created out of nothing or erased into void—only rearranged across forms. Wizarding Transfiguration mirrors that truth through Gamp’s Law: you cannot conjure wholesome food out of thin air, though you can summon, multiply, or reshape existing matter. Both traditions acknowledge stubborn cosmic bookkeeping.',
            },
            {
              heading: 'Chemistry & Precision Potioneering',
              detail: 'Where Muggle chemists measure pure atoms, acids, and catalysts in glass beakers to predict exact reactions, potioneers combine magical roots, venom, and silver stir-counts over steady cauldron heat. In both labs, sloppy measurement, wrong temperatures, or impatience produce toxic fumes instead of remedies. Magic adds mystical potency, yet never excuses careless craft.',
            },
            {
              heading: 'Tools vs. Directed Human Intent',
              detail: 'The sharpest divide between science and magic lies in their instrument of action. Science insists any experimenter anywhere—given identical glassware, heat, and pure reagents—must observe identical repeatable results regardless of mood. Magic channels focused human intent, emotion, and wand geometry to bend physical thresholds that inert Muggle machines must labor step by step to cross.',
            },
            {
              heading: 'Empirical Patience & Mystery',
              detail: 'Because wizards can mend glass with a flick of "Reparo," we rarely stop to ask why silica shatters along crystalline fault lines—yet Muggles asked that question and built telescopes capable of peering across galaxies. Studying Muggle physics cures magical complacency. True mastery respects both repeatable physical law and the living mystery of spellwork.',
            },
          ],
          pitfall: {
            mistake: 'Dismissing Muggle physics as "ignorant guessing" or claiming magic lets a witch violate every natural limit effortlessly.',
            correction: 'Recognize shared boundaries like Conservation of Mass and Gamp’s Law, and value empirical inquiry alongside spellcraft.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Tap Overlap Center Circle',
              command: '/me taps the overlapping center of the chalkboard Venn diagram where "CONSERVATION" and "PRECISION MEASUREMENT" meet',
            },
            {
              label: 'Probe Philosophical Comparisons',
              command: '/me strolls behind the seminar desks, pressing pairs to articulate why intent matters in Charms yet disappears in Chemistry',
            },
          ],
          activityTitle: 'Twin Languages Seminar Matrix',
          setup: 'Examine the brass balance scale and Venn diagram. Over the next three minutes, compare two pairs of disciplines—Chemistry vs. Potions, and Conservation of Mass vs. Gamp’s Law—for an interdisciplinary essay.',
          steps: [
            'Identify one genuine parallel between Gamp’s Law of Elemental Transfiguration and the Muggle Law of Conservation of Mass.',
            'Contrast how a Muggle chemist tests an unknown compound versus how a skilled potioneer tests an unstable brew.',
            'State in one sharp sentence why Muggles often push technical knowledge deeper precisely because they cannot rely on "Reparo."',
          ],
          stretchChallenge: 'Propose one natural phenomenon—such as light, gravity, or memory—that Department of Mysteries Unspeakables and Muggle physicists might study from opposite angles.',
        },
        closing: {
          meCommands: [
            {
              label: 'Remove Brass Weights Evenly',
              command: '/me lifts both iron weights cleanly off the balance pans and rolls up the Periodic Table beside Gamp’s scroll',
            },
          ],
          reviewQA: [
            {
              question: 'How does Gamp’s Law mirror the Muggle Law of Conservation of Mass?',
              answer: 'Both recognize that real substance—such as nourishing food—cannot simply be conjured out of absolute nothingness.',
            },
            {
              question: 'What fundamental role distinguishes magical spellcraft from repeatable Muggle laboratory science?',
              answer: 'Magic depends directly on focused human intent and willpower, whereas scientific reactions repeat independently of the observer’s mood.',
            },
          ],
          homework: 'Create a detailed Venn diagram comparing Muggle Science (Physics & Chemistry) with Wizarding Magic (Transfiguration & Potions), with three entries in every section.',
          takeaway: 'Science maps the rules of matter with relentless precision; magic bends those thresholds through focused will—and both humble the wise scholar.',
        },
      },
      {
        id: 'mu-57-4',
        title: 'Victorian Industry: Iron Bridges & Steam Foundries',
        canon: '1890 Structural Wonder · The Forth Bridge & Heavy Ironwork',
        opening: {
          meCommands: [
            {
              label: 'Unroll Forth Bridge Blueprint',
              command: '/me pins a breathtaking brand-new March 1890 steel engraving of Scotland’s towering Forth Railway Bridge over gleaming water',
            },
            {
              label: 'Set Riveted Steel Sample',
              command: '/me thuds a heavy four-inch square of riveted Bessemer structural steel onto the oak lectern with a solid metallic ring',
            },
          ],
          hook: 'Only a short train ride south of Hogwarts sits one of the proudest non-magical monuments ever raised by human hands—opened right here in March 1890! Spanning a mile and a half of stormy Firth winds on three titanic steel cantilevers, the Forth Bridge carries express locomotives effortlessly over salty tides with zero Levitation Charms, zero magical braces, and zero wands. Today N.E.W.T. candidates dissect the steel mastery of Victorian Britain.',
          context: 'Fifth- through seventh-years examine 1890 industrial metallurgy and civil structural geometry—learning why Muggle precision challenges every lazy prejudice about non-magical craft.',
          warmupPrompt: {
            question: 'What newly opened 1890 Scottish engineering triumph proved Bessemer steel could span huge gale-swept firths without a single magical brace?',
            answer: 'The Forth Bridge (cantilever steel railway bridge opened near Edinburgh in March 1890).',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Sketch Balanced Cantilever Truss',
              command: '/me draws two seated workers extending clasped sticks toward a center suspended plank—illustrating pure cantilever tension and compression',
            },
          ],
          points: [
            {
              heading: 'The March 1890 Forth Bridge',
              detail: 'Containing over fifty-four thousand tons of rolled open-hearth steel and six and a half million hand-driven red-hot rivets, Scotland’s Forth Bridge stands among the grandest structural achievements of 1890. Its three diamond cantilever towers balance massive train loads purely through calculated compression and tension triangles.',
            },
            {
              heading: 'Bessemer Furnaces & Precision Lathes',
              detail: 'Instead of magically shrinking or mending crooked iron, Sheffield and Glasgow foundries blast molten iron with air to forge uniform structural steel, slicing girders to fractions of a millimeter with steam-driven lathes and giant drop-hammers. Precision measurement replaces charmwork completely.',
            },
            {
              heading: 'Brunel’s Foundations & Deep Caissons',
              detail: 'Building upon giants like Isambard Kingdom Brunel, 1890 Victorian engineers sink pressurized iron caisson chambers down into muddy riverbeds so masons lay solid granite footings far beneath cold water—work demanding fearless human coordination without Bubble-Head Charms.',
            },
            {
              heading: 'Respecting Load & Material Truth',
              detail: 'Wizards often carelessly assume magic overrides structural stress—only to watch clumsily enlarged stone towers crack overnight. Studying Victorian truss geometry reminds spell-architects that even charmed stone answers gravity faithfully.',
            },
          ],
          pitfall: {
            mistake: 'Dismissing Muggle railway bridges as crude iron heaps or flying carelessly through steel girder trusses during thick Scottish firth fog.',
            correction: 'Respect calculated cantilever physics and maintain generous altitude clear of soaring bridge towers and suspended train spans.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Demonstrate Cantilever Load',
              command: '/me invites two volunteers to brace opposing wooden broomsticks cleanly holding a suspended brass scale-pan between their hands',
            },
            {
              label: 'Audit Bridge Flight Risks',
              command: '/me taps coastal Scottish charts beside the Forth Bridge, questioning senior teams on gale turbulence and Secrecy blindspots',
            },
          ],
          activityTitle: 'Cantilever Balance & Structural Respect Audit',
          setup: 'Observe how opposing human compression and tension support the center pan cleanly, then analyze both the structural triumph of the 1890 Forth Bridge and its wizarding airspace implications.',
          steps: [
            'Identify which structural struts carry pushing compression versus pulling tension inside a cantilever span.',
            'Explain in two sentences how uniform steel rolling allows Muggles to build bridges spanning mile-wide waters without magical reinforcement.',
            'Write one practical Scottish Ministry caution for broom flyers crossing the Firth of Forth in dense autumn sea-fog.',
          ],
          stretchChallenge: 'Contrast how a Hogwarts stone arch resists collapse through keystone gravity compression versus how a Bessemer steel lattice achieves lighter mile-wide spans.',
        },
        closing: {
          meCommands: [
            {
              label: 'Store Riveted Steel Block',
              command: '/me rolls up the March 1890 Forth Bridge engraving carefully and slides the heavy riveted steel block back into its tray',
            },
          ],
          reviewQA: [
            {
              question: 'What historic Scottish steel bridge opened to trains in March 1890 right near Hogwarts’s own home country?',
              answer: 'The Forth Bridge.',
            },
            {
              question: 'How does an unenchanted steel cantilever bridge bear massive express locomotives cleanly over wide waters?',
              answer: 'Through balanced triangular steel trusses channeling heavy weight cleanly down piers via tension and compression forces.',
            },
          ],
          homework: 'Write a short engineering reflection contrasting how Muggle metallurgists solve immense structural spans versus how wizards build tall castles like Hogwarts.',
          takeaway: 'Six million hot steel rivets and disciplined mathematics carried express trains across Scottish seas—proving courage and precision rival magic.',
        },
      },
      {
        id: 'mu-57-5',
        title: 'Muggle Exploration: Balloons, Steamships & Cartography',
        canon: '1890 Mapping & Expeditions · Prime Meridian & Unplottability',
        opening: {
          meCommands: [
            {
              label: 'Display Brass Theodolite & Sextant',
              command: '/me sets a gleaming brass surveying theodolite beside an 1884 Greenwich Meridian world globe on the lectern',
            },
            {
              label: 'Pin Montgolfier & Balloon Engraving',
              command: '/me pins a detailed print of a striped Victorian gas survey balloon rising calmly over green English hedge-rows',
            },
          ],
          hook: 'Two centuries ago, mapping a hidden wizarding valley took little more than an Unplottable boundary stone—because few Muggle cartographers ever climbed rugged Highland peaks with chains and brass lenses. In 1890, however, Muggle ships probe Arctic ice packs, Ordnance Survey engineers triangulate every British hillock to the yard, and hydrogen balloons drift silently overhead with field-glasses and glass cameras! Today we study how shrinking horizons test ancient Secrecy.',
          context: 'At N.E.W.T. seminar level, students confront how relentless nineteenth-century Muggle exploration, cartography, and Greenwich timekeeping challenge pure-blood assumptions of invisible isolation.',
          warmupPrompt: {
            question: 'What global Muggle geographic standard—agreed upon internationally in 1884—anchors world longitude maps squarely in London?',
            answer: 'The Prime Meridian at the Royal Observatory in Greenwich.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Draw Triangulation Sightlines',
              command: '/me chalks sharp surveying triangles stretching from three Scottish mountain peaks directly across an enchanted valley gap',
            },
          ],
          points: [
            {
              heading: 'Ordnance Survey & Trigonometric Precision',
              detail: 'Britain’s Ordnance Survey teams march relentlessly across bogs and mountains bearing brass theodolites—measuring precise triangles between hilltops to map every farmhouse, brook, and stone wall across whole counties. Whenever an Unplottable valley leaves an unexplainable blank hole inside surrounding triangles, keen surveyors notice.',
            },
            {
              heading: 'Hydrogen & Hot-Air Survey Balloons',
              detail: 'Though Muggles possess zero broomsticks in 1890, daredevil aeronauts lift wicker baskets thousands of feet beneath coal-gas and heated silk envelopes to chart rivers, study upper winds, and snap vertical dry-plate bird’s-eye photographs. Unconcealed castle roofs risk sudden overhead exposure unless vertical wards mirror hillside heather cleanly.',
            },
            {
              heading: 'Iron Steam Expeditions & Global Sea Charts',
              detail: 'Reinforced polar steamships chart Arctic channels while British hydrographic vessels sound ocean trenches and map remote island chains—narrowing the hidden refuges where rare XXXXX beasts like Nundus or sea-serpents once roamed unrecorded.',
            },
            {
              heading: 'Greenwich 1884 & Synchronized World Clocks',
              detail: 'Six years before 1890, delegates anchored zero longitude at Greenwich Observatory, unifying marine chronometers, railway schedules, and global atlases. Recognizing Muggle cartographic rigor lets future Ministry Warders disguise hidden lands smoothly inside plausible bog or scree.',
            },
          ],
          pitfall: {
            mistake: 'Assuming tall stone hedges hide an open wizarding estate cleanly when Ordnance Survey angles and drifting balloons look straight down from above.',
            correction: 'Layer visual illusions (mist, scree, empty moor) downward onto rooftops alongside Unplottability charms so trigonometric checks pass seamlessly.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Unroll Triangulated Highland Map',
              command: '/me spreads a crisp parish survey map showing blank white distortion across one suspiciously circular Highland bowl',
            },
            {
              label: 'Test Concealment Geometry',
              command: '/me walks behind senior pairs asking how to blend a hidden village realistically into Ordnance contour lines',
            },
          ],
          activityTitle: 'The Unplottable Triangle Audit',
          setup: 'Inspect the mismatched Ordnance Survey triangulation map: two honest surveyors on twin ridges notice their calculated valley distance misses by two miles! Over three minutes, fix the Secrecy flaw intelligently.',
          steps: [
            'Explain in clear geographic terms why creating a blank white smudge on a map invites stubborn Ordnance Survey re-inspection rather than quiet disinterest.',
            'Design a believable natural cover illusion—empty peat bog or sheer uncrossable scree—that satisfies sightlines cleanly without raising questions.',
            'Name one precaution wizard event organizers must maintain overhead against drifting recreational Muggle gas balloons.',
          ],
          stretchChallenge: 'Compare how maritime sextants determine exact latitude from Polaris and the noon Sun against Hogwarts Astronomy charts.',
        },
        closing: {
          meCommands: [
            {
              label: 'Cap Surveying Theodolite Brass',
              command: '/me slips the protective leather cap smoothly over the brass theodolite lens and stills the Greenwich globe',
            },
          ],
          reviewQA: [
            {
              question: 'Why does a crude "blank space" on a map work poorly against skilled 1890 Muggle Ordnance Survey teams?',
              answer: 'Because precise triangulation from surrounding hilltops detects missing acreage immediately, prompting stubborn re-surveying.',
            },
            {
              question: 'Where was the world’s Prime Meridian formally fixed in 1884?',
              answer: 'At the Royal Observatory in Greenwich, London.',
            },
          ],
          homework: 'Write a concise geographic briefing explaining how Muggle balloon surveys and coastal steamships force smarter wizarding concealment practices in 1890.',
          takeaway: 'Every mountain Muggles measure and ocean they map reminds our world that Secrecy relies on subtlety—not pretending outsiders stay blind.',
        },
      },
      {
        id: 'mu-57-6',
        title: 'The Industrial Revolution & Victorian Urban Growth',
        canon: '1890 Social History · Steam Factories, Suburbs & Enclaves',
        opening: {
          meCommands: [
            {
              label: 'Compare 1700 vs. 1890 London Maps',
              command: '/me pins two stark ink maps side by side: green pasture villages encircling 1700 London next to dark sprawling 1890 streets',
            },
            {
              label: 'Hold Lump of Steam Coal',
              command: '/me sets a gleaming black lump of Welsh anthracite steam coal neatly beside a delicate hand-spun cotton spindle',
            },
          ],
          hook: 'When wizards signed the International Statute of Secrecy in 1692, London ended near quiet Westminster pastures and Britain held barely five million rural souls. Look two centuries forward to 1890: smoke stacks crowd Lancashire valleys, millions pack gleaming terrace suburbs around London’s sprawling docks, and railway lines carve straight past once-lonely magical hamlets like Ottery St Catchpole or Tinworth! Today we examine how Britain’s Industrial Revolution reshaped our shared island forever.',
          context: 'Fifth- through seventh-years synthesize economics, geography, and social history to see how booming Victorian cities forced wizarding Britain to protect its hidden villages and alleys.',
          warmupPrompt: {
            question: 'Why did Britain’s rapid nineteenth-century population shift from rural cottages into booming rail cities pose an unprecedented test for the 1692 Statute?',
            answer: 'Because crowded new suburbs, factories, and rail corridors swallowed up quiet countryside buffers that once kept wizarding families unseen effortlessly.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Trace Demographic Shift Line',
              command: '/me draws a steep climbing chalk curve labeled "VICTORIAN CITIES" rising past stagnant medieval parish walls',
            },
          ],
          points: [
            {
              heading: 'From Cottage Looms to Steam Mills',
              detail: 'Within a single century, coal-fired steam engines transformed quiet spinning cottages into towering brick textile mills, ironworks, and railway workshops across Birmingham, Manchester, and Glasgow. Goods once taking artisans weeks rolled out daily by the wagonload.',
            },
            {
              heading: 'Booming Suburbs & Swelling Crowds',
              detail: 'Driven by steady factory wages and public health improvements, Britain’s Muggle population multiplied relentlessly while wizarding demographics remained tiny and rural. London swelled past five million souls—turning hidden lanes like Charing Cross and Diagon Alley into islands surrounded by brick streets.',
            },
            {
              heading: 'Enclave Survival: Hogsmeade & Hidden Hamlets',
              detail: 'As spreading suburbs swallowed quiet pastures, pure-blood strongholds faced stark choices: cluster inside Britain’s sole all-magical village of Hogsmeade, shrink inward behind heavy Muggle-Repelling manor hedges, or adapt calmly to mixed semi-rural parishes like Godric’s Hollow.',
            },
            {
              heading: 'Understanding Labor, Grit & Change',
              detail: 'Romanticizing quaint medieval villages blinds wizards to both the harsh sweat of Victorian mills and the monumental energy that transformed Britain’s roads, harbors, and schools. True Muggle literacy respects both Muggle struggle and triumph.',
            },
          ],
          pitfall: {
            mistake: 'Treating 1890 Muggles as quiet countryside peasants when millions already ride city railways, read daily papers, and power global trade.',
            correction: 'Recognize how radically Victorian industry reshaped Britain—explaining why discreet mixed-village living and smart Statute vigilance matter more than ever.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Highlight London Sprawl Ring',
              command: '/me traces the sprawling grey ink ring of 1890 Greater London edging closer to once-rural Surrey and Kent hills',
            },
            {
              label: 'Moderate Enclave Strategy Debate',
              command: '/me walks behind senior seminar chairs testing how families defend mixed-village homes without hostile isolation',
            },
          ],
          activityTitle: 'Mixed-Parish Coexistence Planning (1890)',
          setup: 'A proud pure-blood family’s quiet Devon cottage suddenly sits half a mile from a brand-new 1890 railway station and bustling brick market town. Over three minutes, advise them wisely.',
          steps: [
            'Identify two concrete risks posed when fast commuter trains bring dozens of curious Muggle weekend walkers past neglected garden wards.',
            'Contrast two options—panic-driven retreat into isolation versus practical Muggle Studies literacy and subtle Muggle-Repelling borders.',
            'Draft one calm neighborly cover story explaining why the quiet stone cottage never hangs electric wires or buys gas lamps.',
          ],
          stretchChallenge: 'Trace how Muggle industrial prosperity quietly benefited wizarding life too—bringing cheaper paper, clean plumbing, and precision glass lenses into magical workshops.',
        },
        closing: {
          meCommands: [
            {
              label: 'Set Coal Aside Beside Maps',
              command: '/me clears the lump of Welsh coal back into its brass dish and rolls both comparative London maps cleanly together',
            },
          ],
          reviewQA: [
            {
              question: 'Why did Britain’s nineteenth-century Industrial Revolution surround ancient wizarding enclaves so dramatically?',
              answer: 'Rapid urban expansion, railways, and swelling city populations multiplied Muggle density across once-empty rural parishes.',
            },
            {
              question: 'What historic British village remains Britain’s only completely all-wizarding settlement in 1890?',
              answer: 'Hogsmeade.',
            },
          ],
          homework: 'Write a concise seven-inch historical essay assessing how Britain’s Industrial Revolution altered the geographic balance between Muggle cities and magical enclaves.',
          takeaway: 'While magic stood still in ancient habits, Victorian steam remade an entire island—making respectful understanding of Muggle society indispensable.',
        },
      },
      {
        id: 'mu-57-7',
        title: 'Muggle Law vs. Wizarding Justice',
        canon: 'Comparative Jurisprudence · Juries & Appeals',
        opening: {
          meCommands: [
            {
              label: 'Compare Courtroom Floorplans',
              command: '/me pins a schematic of a twelve-seat Muggle jury courtroom directly beside a circular map of the Wizengamot dungeon benches',
            },
            {
              label: 'Set Wooden Gavel Aside',
              command: '/me places a smooth walnut courtroom gavel beside a rolled Wizengamot trial summons sealed in purple wax',
            },
          ],
          hook: 'Imagine standing accused of a grave crime before the Wizengamot—chained in the center of fifty roaring officials, with no defense barrister at your elbow and a terrified Minister eyeing the press gallery. Now step across London into a British Crown Court: an independent judge guards strict rules of evidence, a defense lawyer cross-examines every witness, and twelve ordinary citizens must weigh proof beyond reasonable doubt. Today we ask what wizarding justice sorely needs to borrow from Muggle law.',
          context: 'Fifth- through seventh-years eyeing DMLE, Wizengamot, or Ministry reform careers examine legal safeguards that protect the innocent when political panic strikes.',
          warmupPrompt: {
            question: 'How many ordinary citizens sit on a standard British Crown Court criminal jury?',
            answer: 'Twelve citizens.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Circle Four Legal Pillars',
              command: '/me writes and circles four pillars on the board: "INDEPENDENT JUDGE," "DEFENSE COUNSEL," "STRICT EVIDENCE," and "RIGHT OF APPEAL"',
            },
          ],
          points: [
            {
              heading: 'Presumption of Innocence & Counsel',
              detail: 'English common-law courts rest upon one bedrock rule: the Crown prosecutor must prove guilt beyond reasonable doubt, never forcing the accused to disprove tavern gossip. Since early Victorian reforms, felony defendants enjoy trained barristers to cross-examine witnesses and challenge hearsay. In contrast, rushed seventeenth- and eighteenth-century wizarding lockups without trials reveal the peril of skipping defense advocates.',
            },
            {
              heading: 'Twelve-Citizen Juries & Judges',
              detail: 'Rather than letting politicians who write laws also hand down verdicts, Muggle justice separates powers cleanly. A professional judge explains strict legal boundaries without voting on guilt, while twelve randomly selected ordinary jurors deliberate in private. Even high-ranking cabinet ministers cannot simply pack a Crown Court jury to settle political scores.',
            },
            {
              heading: 'Rules of Evidence Over Panic',
              detail: 'During fierce dark-wizard panics or goblin uprisings of centuries past, rushed wizarding decrees repeatedly allowed detention without hearing or full bench trials skewed by rumor. Muggle courts demand strict evidence rules: verified witness corroboration and strict bans on coerced confessions. Even in magic—where memories can be altered or Imperiused—proof matters more than ever.',
            },
            {
              heading: 'Formal Appeals & Modern Reform',
              detail: 'Human courts still make tragic errors—yet Muggle jurisprudence builds formal Courts of Appeal specifically to overturn wrongful convictions when new proof emerges. Thoughtful wizarding reformers study Muggle legal procedure to champion mandatory defense lawyers, smaller impartial juries, and humane alternatives to Dementor-guarded Azkaban. Justice must stay calmest precisely when society feels most afraid.',
            },
          ],
          pitfall: {
            mistake: 'Assuming Veritaserum alone replaces fair legal process, or defending "lock them up fast" trials during crises.',
            correction: 'Remember Veritaserum can be resisted with Occlumency or skewed by false memories—making independent counsel, strict evidence, and appeals indispensable.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Distribute Trial Reform Briefs',
              command: '/me passes crisp parchment summaries of a hasty Wizengamot hearing to each table for constitutional critique',
            },
            {
              label: 'Challenge Reform Proposals',
              command: '/me walks along the desks, probing how students would adapt a twelve-person jury for a magical community of smaller size',
            },
          ],
          activityTitle: 'Wizengamot Reform Drafting Table',
          setup: 'Imagine you sit on an 1890 Ministry Justice Reform Committee reviewing past Wizengamot abuses alongside English common law. Over three minutes, select and defend core safeguards borrowed from Muggle courts.',
          steps: [
            'Identify the single Muggle courtroom safeguard (independent judge, defense counsel, jury, or formal appeal) that would most improve Wizengamot fairness, and defend why.',
            'Explain in two sentences why relying on Veritaserum or political majority votes fails as a substitute for strict evidence rules.',
            'Note one practical challenge when adapting a twelve-citizen impartial jury inside a small, interconnected magical society—and suggest a fair fix.',
          ],
          stretchChallenge: 'Compare how a Muggle appeals court reviews new evidence with how the Ministry historically handled wrongly imprisoned citizens.',
        },
        closing: {
          meCommands: [
            {
              label: 'Store Courtroom Schematics',
              command: '/me unpins the jury courtroom schematic and Wizengamot map, placing both smoothly beneath the walnut gavel',
            },
          ],
          reviewQA: [
            {
              question: 'Name three core safeguards that protect defendants inside a British Muggle criminal court.',
              answer: 'Presumption of innocence, right to trained defense counsel, independent judges, twelve-person juries, strict evidence rules, and formal appeals.',
            },
            {
              question: 'Why did historical Wizengamot trials sometimes produce severe injustices?',
              answer: 'Lack of independent defense counsel, political pressure during wartime panic, and missing appeal safeguards.',
            },
          ],
          homework: 'Write a structured justice comparison contrasting a British Crown Court trial with a traditional full-Wizengamot hearing, recommending two permanent reforms.',
          takeaway: 'True justice is measured not by how harshly it punishes enemies, but by the calm safeguards protecting the accused.',
        },
      },
      {
        id: 'mu-57-8',
        title: 'Muggle-Born Integration at Hogwarts',
        canon: 'Wizarding Education · Bridging Two Worlds',
        opening: {
          meCommands: [
            {
              label: 'Hold Emerald-Inked Envelope',
              command: '/me lifts a heavy cream Hogwarts acceptance envelope addressed in emerald ink to "42 Laburnum Crescent, Sheffield"',
            },
            {
              label: 'Set Diagon Alley List Beside It',
              command: '/me sets a first-year supply list—cauldron, pewter scales, brass telescope—beside a bewildered Muggle family’s tea saucer',
            },
          ],
          hook: 'Picture being eleven years old in a quiet suburban kitchen when a professor knocks at the front door to tell your stunned parents that magic is real, dragons exist, and you belong at a hidden castle in Scotland. Within three weeks you must find a secret brick wall behind a London pub, trade crisp pounds for heavy gold Galleons, and decipher why everyone around you assumes you know what a Quaffle is. Today we look at Hogwarts through brand-new Muggle-born eyes.',
          context: 'Fifth- through seventh-years—especially future Prefects, Head Students, and Hogwarts staff—bear real responsibility for making Muggle-borns feel welcomed as full equals.',
          warmupPrompt: {
            question: 'How does Hogwarts deliver acceptance letters and explain magic safely to Muggle-born children and their parents?',
            answer: 'A Hogwarts professor visits the Muggle-born family personally to deliver the letter, demonstrate magic gently, and guide them into Diagon Alley.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'List First-Week Culture Shocks',
              command: '/me chalks five daunting September mysteries on the board: "MOVING STAIRS," "QUIDDITCH RULES," "QUILLS & INK," "GHOSTS," and "29 KNUTS"',
            },
          ],
          points: [
            {
              heading: 'The Professor’s Home Visit',
              detail: 'Unlike wizarding households where owls drop letters straight onto the breakfast porridge, sending a barn owl to a Muggle suburban crescent would invite panic and secrecy breaches. Instead, Hogwarts dispatches a senior professor in person to meet the child and their parents, answer anxious questions calmly, and offer a modest demonstration of safe magic. That visit lays the foundation of trust between a family and the school.',
            },
            {
              heading: 'Navigating September Culture Shock',
              detail: 'Imagine arriving on September 1st having never held a feathered quill, never heard of House ghosts drifting through walls, and wondering why stairs suddenly swing sideways while you are late for Potions. Everything pure-bloods absorb by age five—broom brands, Chocolate Frog cards, Floo travel—is brand-new vocabulary to a Muggle-born first-year. Patience in those first three weeks shapes an entire seven-year journey.',
            },
            {
              heading: 'Fresh Curiosity & Dual Fluency',
              detail: 'Muggle-born students do not arrive at Hogwarts empty-handed; they bring mathematical precision, scientific questioning, humor, and rich non-magical culture into castle life. When Muggle-borns ask "Why doesn’t anyone use fountain pens instead of dripping inkwells?" they spark healthy questioning of dusty habits. Hogwarts grows stronger every generation precisely because new ideas walk through the Great Hall doors.',
            },
            {
              heading: 'Welcoming Equals, Not Novices',
              detail: 'Mocking an eleven-year-old who asks what a Beater does exposes the mocker’s ignorance, never superiority. Senior students—especially Prefects—set the tone in common rooms by explaining unwritten castle habits kindly and pairing newcomers with reassuring study partners. True Hogwarts pride welcomes every witch and wizard regardless of their street address.',
            },
          ],
          pitfall: {
            mistake: 'Laughing when a first-year confuses a Snitch with a Gobstone, or leaving Muggle-born parents baffled without guidance on Gringotts exchange.',
            correction: 'Take sixty seconds to explain unfamiliar castle traditions warmly and remember how lost you would feel dropped suddenly onto the London Underground alone.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Adopt Anxious Parent Role',
              command: '/me folds arms like a skeptical suburban parent at the kitchen table, asking why their eleven-year-old needs a pewter cauldron',
            },
            {
              label: 'Coach Prefect Welcome Speeches',
              command: '/me circulates around the tables, sharpening students’ friendly first-night explanations of moving staircases and quill care',
            },
          ],
          activityTitle: 'Home Visit & First-Night Welcome',
          setup: 'Pair up for two quick roleplays over three minutes: first, reassuring a nervous Muggle-born parent at their kitchen table; second, guiding a bewildered first-year through common-room basics.',
          steps: [
            'Roleplay answering one genuine Muggle parent question ("Wait—will she still learn maths, or is she safe around all those stairs?") calmly and honestly.',
            'Identify the single castle tradition most likely to puzzle a brand-new Muggle-born on September 1st and explain it in two friendly sentences.',
            'Name one practical habit or fresh perspective Muggle-born students contribute to castle life.',
          ],
          stretchChallenge: 'Draft a three-bullet "First-Week Pocket Guide" tucked inside every Muggle-born acceptance packet to ease Diagon Alley shopping.',
        },
        closing: {
          meCommands: [
            {
              label: 'Slip Supply List Into Envelope',
              command: '/me folds the supply list neatly back inside the emerald-inked envelope beside the Sheffield street address',
            },
          ],
          reviewQA: [
            {
              question: 'Why does Hogwarts send a professor in person to Muggle-born families rather than relying solely on owl post?',
              answer: 'To explain magic respectfully to stunned parents, answer safety questions, and show them how to access Diagon Alley.',
            },
            {
              question: 'How do Muggle-born students enrich Hogwarts beyond academic marks?',
              answer: 'They bring fresh curiosity, analytical habits, humor, and living cultural bridges between the magical and Muggle worlds.',
            },
          ],
          homework: 'Write a warm one-page Welcome Guide for brand-new Muggle-born first-years covering Gringotts exchange, Platform Nine and Three-Quarters, and common-room life.',
          takeaway: 'Every great castle thrives when newcomers are met with kindness rather than mockery—turning two worlds into one home.',
        },
      },
      {
        id: 'mu-57-9',
        title: 'Protecting Muggles from Dark Pranks',
        canon: 'DMLE Ethics · Muggle-Baiting Laws',
        opening: {
          meCommands: [
            {
              label: 'Display Prosecution Case File',
              command: '/me holds up a thick parchment DMLE dossier stamped across the front in crimson ink: "MUGGLE-BAITING — PROSECUTED"',
            },
            {
              label: 'Set Cracked Teacup on Desk',
              command: '/me places a chipped porcelain teacup with tiny filed tooth-marks sketched beside it on a labeled evidence cloth',
            },
          ],
          hook: 'Some cruel fools still try to pass off "Muggle-baiting"—hexing garden hoses to strangle gardeners, slipping biting teacups onto shop shelves, or levitating bystanders upside down for a laugh—as harmless high spirits. Yet when a victim cannot fight back against invisible spells and ends up terrified in a hospital ward with their own memories scrubbed afterward, there is nothing funny about it. Today we study why Muggle-baiting sits squarely under criminal prosecution.',
          context: 'Fifth- through seventh-years confronting ethical leadership examine why bullying defenseless non-magical citizens rots the moral heart of wizarding society.',
          warmupPrompt: {
            question: 'Why is Muggle-baiting prosecuted as a serious crime even when a victim recovers without permanent physical scars?',
            answer: 'Because terrorizing defenseless people with magic causes genuine trauma, violates human dignity, and erodes the moral foundation of the Statute of Secrecy.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Ethical Accountability Line',
              command: '/me underlines three words across the board: "POWER WITHOUT CONSENT IS COWARDICE"',
            },
          ],
          points: [
            {
              heading: 'Cruelty Disguised as Humor',
              detail: 'Muggle-baiting covers every malicious prank aimed at non-magical people or their property—from biting nose-chasing teacups and recoiling garden hoses to cowardly public levitations aimed at unarmed villagers walking home from market fairs. Because Muggles carry no wands to cast Shield Charms, turning magic on them is an asymmetrical ambush, never a jest.',
            },
            {
              heading: 'Real Injury & Hidden Trauma',
              detail: 'Even after Accidental Magic Reversal Squads heal physical bruises and Obliviators scrub conscious terror, victims often suffer lingering confusion, distrust, or unexplained nightmares. Treating living people as props or toys strips away empathy. History shows repeatedly how casual mockery of Muggles escalates quickly into darker violence when left unchecked.',
            },
            {
              heading: 'Eroding the Statute’s Moral Promise',
              detail: 'When the International Statute of Secrecy was signed in 1692, wizards did not promise merely to stay invisible so they could bully neighbors unseen; they pledged peaceful non-interference. Every Dark prank spits on that compact and tempts witnesses toward fear and hatred if secrecy ever slips. Protecting Muggles is every ethical witch and wizard’s civic duty.',
            },
            {
              heading: 'Bystander Courage & DMLE Reporting',
              detail: 'Cruelty thrives whenever witnesses snicker nervously and walk past. Stepping forward to disarm a cursed prank item, aid an injured Muggle calmly, and report Muggle-baiting swiftly to the Misuse of Muggle Artifacts Office or DMLE breaks the cycle. Real strength protects those who cannot counter-curse.',
            },
          ],
          pitfall: {
            mistake: 'Laughing along with "minor" Muggle-baiting jinxes to fit in socially, or trying to hush up a friend’s cruel prank.',
            correction: 'Refuse to normalize bullying magic against defenseless bystanders, stabilize any immediate hazard safely, and report offenses to the proper Ministry office.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lay Out Three Ethics Prompts',
              command: '/me places three numbered scenario slips along the lectern edge detailing street pranks, shop shelves, and bystander silence',
            },
            {
              label: 'Guide Ethical Intervention Drills',
              command: '/me paces the senior benches, pressing students to practice firm, calm bystander intervention phrases without losing composure',
            },
          ],
          activityTitle: 'Bystander Courage & Ethics Audit',
          setup: 'Suppose two older acquaintances boast over butterbeer about sneaking a biting teacup onto a quiet Muggle charity table "just to watch the panic." Take three minutes to plan an ethical response.',
          steps: [
            'Identify which specific Ministry office investigates and confiscates charmed prank goods intended for Muggle hands.',
            'Articulate in two firm sentences why calling such an act "harmless" ignores real harm, power imbalance, and Statute ethics.',
            'Practice a crisp ten-second intervention you could speak aloud to stop the prank before the teacup ever leaves the pub.',
          ],
          stretchChallenge: 'Connect the escalation of casual Muggle-baiting pranks to wider historical outbreaks of anti-Muggle extremism in wizarding Britain.',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal Evidence Cloth and Dossier',
              command: '/me wraps the chipped teacup carefully inside its evidence cloth and locks the crimson-stamped DMLE dossier inside the lectern',
            },
          ],
          reviewQA: [
            {
              question: 'Which Ministry office holds primary responsibility for investigating and seizing cursed Muggle prank objects?',
              answer: 'The Misuse of Muggle Artifacts Office within the Department of Magical Law Enforcement.',
            },
            {
              question: 'Why does laughing off Muggle-baiting pranks endanger wizarding society itself?',
              answer: 'Normalizing cruelty toward defenseless Muggles erodes empathy and fuels wider anti-Muggle prejudice and Dark extremism.',
            },
          ],
          homework: 'Write a concise ethics note examining why the imbalance of magical power places a higher moral duty of restraint on every witch and wizard.',
          takeaway: 'True magical maturity is measured by how fiercely we protect those who hold no wand to defend themselves.',
        },
      },
      {
        id: 'mu-57-10',
        title: 'Cultural Exchange & Secrecy Ethics',
        canon: 'N.E.W.T. Seminar · The Future of the Statute',
        opening: {
          meCommands: [
            {
              label: 'Chalk 1692 Forever Question',
              command: '/me writes "1692 — FOREVER?" in crisp white letters across the center of the chalkboard to open the final seminar',
            },
            {
              label: 'Place Two Worlds Scrolls',
              command: '/me lays a pristine scroll of the 1692 International Statute of Secrecy beside a bound copy of the London Royal Society’s charter on natural inquiry',
            },
          ],
          hook: 'For nearly two centuries since 1692, the International Statute of Secrecy has kept witches and wizards hidden behind charmed pub doors and Unplottable hills—sparing both worlds from witch-hunts and mutual panic. Yet in 1890, as Victorian Muggle steam locomotives lace every valley, telegraph cables link every continent, and iron ships span every sea, senior scholars must weigh a sharp question: is permanent hiding a timeless shield, or must coexistence one day rest on compassion rather than distance?',
          context: 'Concluding our entire seven-year Muggle Studies journey, N.E.W.T. candidates weigh the moral future of the Statute with rigor, humility, and diplomatic foresight.',
          warmupPrompt: {
            question: 'In what year was the International Statute of Secrecy formally enacted across the global wizarding community?',
            answer: '1692.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Draw Statute Tension Scales',
              command: '/me sketches balanced scales on the board weighing "MUTUAL PROTECTION & PEACE" against "ISOLATION & WITHHELD HEALING"',
            },
          ],
          points: [
            {
              heading: 'The 1692 Shield Against Panic',
              detail: 'When seventeenth-century persecution, suspicion, and chaotic local conflicts made peaceful coexistence nearly impossible, the 1692 Statute of Secrecy saved countless magical families—and spared frightened townsfolk from exploitation by reckless warlocks. Even today, supporters point out that abrupt global revelation would trigger immediate military paranoia, panic, and greed on both sides. Secrecy buys everyday peace.',
            },
            {
              heading: 'The Cost of Withheld Compassion',
              detail: 'Critics of rigid isolation pose an equally piercing ethical challenge: by vanishing completely, wizards withhold life-saving healing potions from suffering Muggles while sealing themselves off from Muggle advances in antiseptic medicine and engineering. Traditionalists warn anxious neighbors might endlessly demand magical cures for every woe—yet shutting every door forever carries its own moral weight.',
            },
            {
              heading: 'Steam Age Speed & Growing Proximity',
              detail: 'Hiding behind a lonely hillside Mist Charm worked effortlessly in 1720; keeping whole enchanted valleys unseen when Ordnance Survey cartographers, daily steam trains, and transoceanic telegraphs knit Britain tight in 1890 demands far smarter vigilance. Future Ministry leaders cannot survive on frantic memory wipes alone; real cultural literacy must match modern speed.',
            },
            {
              heading: 'Stewardship Without Arrogance',
              detail: 'Whether the Statute endures unchanged for centuries or opens gradually through careful, principled dialogue, one truth stands firm: secrecy must rest on respect, never contempt. Studying Muggle ingenuity—from cast-iron ranges to Pasteur’s vaccines and steam ships—proves we share one bright, resourceful world.',
            },
          ],
          pitfall: {
            mistake: 'Treating the Statute of Secrecy as a license for arrogant superiority over "clueless Muggles," or advocating reckless instant exposure without protecting either world.',
            correction: 'Weigh both safety and compassion seriously, recognizing that any future path requires patience, consent, and deep mutual respect.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Open Oxford Seminar Debate',
              command: '/me steps clear of the lectern, gesturing toward opposing benches to open a structured final-year policy debate',
            },
            {
              label: 'Take Notes on Both Sides',
              command: '/me records sharp arguments from both preservationists and gradual-exchange advocates cleanly down opposite halves of the slate',
            },
          ],
          activityTitle: 'The 1692 Future Seminar Debate',
          setup: 'Divide into two seminar sides for our closing three-minute N.E.W.T. debate: one side argues for firmly upholding the 1692 Statute of Secrecy; the other argues for gradual, careful openness and cultural exchange.',
          steps: [
            'Deliver one crisp forty-second opening statement defending your assigned position using concrete evidence from Muggle history, technology, or healing.',
            'Listen to the opposing side’s strongest point and offer one respectful rebuttal acknowledging a genuine dilemma they raised.',
            'Draft one shared closing principle both sides endorse—such as ending Muggle-baiting, respecting Muggle science, or updating modern secrecy training.',
          ],
          stretchChallenge: 'Propose one small, realistic cultural bridge—such as expanded Muggle-born family liaison offices or shared academic study—that honors the Statute today.',
        },
        closing: {
          meCommands: [
            {
              label: 'Rest Scrolls Side by Side',
              command: '/me lays the 1692 Statute scroll gently beside the Royal Society inquiry charter and bows slightly to the graduating seminar',
            },
          ],
          reviewQA: [
            {
              question: 'What remains the strongest historical and practical argument for maintaining the Statute of Secrecy today?',
              answer: 'It protects both magical and non-magical populations from mutual panic, exploitation, persecution, and reckless power struggles.',
            },
            {
              question: 'What ethical cost do thoughtful critics raise against permanent, absolute secrecy?',
              answer: 'Withholding healing magic from suffering Muggles while isolating wizarding society from Muggle scientific and cultural progress.',
            },
          ],
          homework: 'Write an eight-inch N.E.W.T. seminar essay evaluating whether the 1692 Statute of Secrecy should remain absolute—or evolve gradually over the next century.',
          takeaway: 'Knowing how Muggles build, heal, govern, and dream without wands transforms secrecy from arrogant hiding into respectful stewardship of two intertwined worlds.',
        },
      },
    ],
  },
};
