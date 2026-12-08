import { SubjectCurriculum } from '../../types/curriculum';

export const HISTORY_CURRICULUM: SubjectCurriculum = {
  id: 'history',
  name: 'History of Magic',
  shortName: 'History',
  tagline: 'Wizarding statutes, goblin treaties, and the turning points of magical society',
  years: {
    y12: [
      {
        id: 'hi-12-1',
        title: 'The Founding of Hogwarts (c. 990 AD)',
        canon: 'Hogwarts: A History · The Four Founders',
        opening: {
          meCommands: [
            {
              label: 'Tap Founders Crest',
              command: '/me taps a brass rubbing of the four-quartered Hogwarts crest mounted beside the chalkboard, letting its lion, serpent, eagle, and badger glint in torchlight.',
            },
            {
              label: 'Point to Castle Walls',
              command: '/me sweeps one hand toward the ancient dressed stone of the classroom walls as if listening to a thousand years of footsteps.',
            },
          ],
          hook: 'Look closely at the mortar between these stones—because more than a thousand years ago, four witches and wizards laid these foundations while Muggle suspicion burned outside the valleys. Imagine building a sanctuary in the remote Scottish Highlands with no Ministry to protect you and no map to follow. Tonight we step back to circa 990 AD to see how unity built Hogwarts—and how one bitter argument left a shadow beneath the dungeons.',
          context: 'For first- and second-years just learning your House traditions, knowing why the Four Founders joined forces—and why they eventually split—makes every staircase and banner in this castle make sense.',
          warmupPrompt: {
            question: 'Why did the Four Founders choose the remote Scottish Highlands instead of a busy town like London?',
            answer: 'Muggle hostility and witch-hunts made open magical teaching dangerous, so they needed an isolated valley shielded from prying eyes.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Four Virtues',
              command: '/me writes Gryffindor, Ravenclaw, Hufflepuff, and Slytherin in four neat columns, underlining each Founder beside the virtue they prized.',
            },
            {
              label: 'Circle Slytherin Rift',
              command: '/me draws a jagged chalk line between Gryffindor and Slytherin while lowering his voice to recount the departure.',
            },
          ],
          points: [
            {
              heading: 'Sanctuary Against Persecution',
              detail: 'Founded circa 990 AD, Hogwarts emerged during an era when fear of magic turned neighbors against witches and wizards across Britain. Godric Gryffindor, Rowena Ravenclaw, Helga Hufflepuff, and Salazar Slytherin pooled their finest protective enchantments to raise a castle Muggles saw only as a crumbling ruin. Their shared goal was simple: give magical children a safe place to learn without hiding their gifts.',
            },
            {
              heading: 'Four Distinct House Ideals',
              detail: 'Rather than teaching every student identically, each Founder selected pupils who mirrored the qualities they valued most. Gryffindor prized daring and chivalry, Ravenclaw sought sharp wit and curiosity, Hufflepuff championed loyalty and tireless fairness, and Slytherin favored cunning and ambition. Even the Sorting Hat still carries their combined judgment from a millennium ago.',
            },
            {
              heading: 'Helga Hufflepuff’s Open Door',
              detail: 'While her companions debated which traits deserved special cultivation, Helga Hufflepuff famously declared she would teach the lot and treat them all alike. She also brought house-elves to Hogwarts so they would have safe work away from harsh manor masters, and her recipes still grace Great Hall feasts. Her inclusivity stood as the clearest counterbalance to blood prejudice.',
            },
            {
              heading: 'Slytherin’s Departure and Legend',
              detail: 'Over time, Salazar Slytherin grew convinced that magical education should belong strictly to pure-blood families, distrusting Muggle-born students. After a furious quarrel with Godric Gryffindor, Slytherin abandoned the school, leaving behind whispered rumors of a hidden Chamber of Secrets beneath the castle. Historians remind us that the castle began in friendship before prejudice tore that alliance apart.',
            },
          ],
          pitfall: {
            mistake: 'Treating Slytherin’s departure as proof that the Four Founders were enemies from day one.',
            correction: 'They were devoted friends who cooperated for years to build Hogwarts; the rift grew gradually over Muggle-born admissions.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Assign Founder Voices',
              command: '/me gestures across the four rows of desks, assigning each group one of the Four Founders to speak for during the council.',
            },
            {
              label: 'Moderate Highland Council',
              command: '/me leans forward against the oak lectern, nodding gravely as young voices debate what makes a worthy Hogwarts student.',
            },
          ],
          activityTitle: 'Council of c. 990 AD',
          setup: 'For three minutes, the class becomes the Founders’ first admissions council deciding how the new castle will welcome young witches and wizards.',
          steps: [
            'Divide into four corners representing Gryffindor, Ravenclaw, Hufflepuff, and Slytherin, each preparing one crisp sentence stating their Founder’s ideal.',
            'Each group presents its admissions pitch aloud while the rest of the class listens for whether it favors courage, intellect, fairness, or blood purity.',
            'Discuss briefly how Hufflepuff’s open-door stance and Gryffindor’s defiance clashed with Slytherin’s demand to exclude Muggle-borns.',
          ],
          stretchChallenge: 'Have one student play the Sorting Hat trying to summarize all four Founders’ wishes into a single compromise rhyme.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Up Crest',
              command: '/me rolls up the brass-rubbing scroll of the Founders’ crest and sets a piece of Highland slate beside the inkwell.',
            },
          ],
          reviewQA: [
            {
              question: 'Which Founder famously promised to teach all magical children equally without special preference?',
              answer: 'Helga Hufflepuff, who welcomed every pupil regardless of trait or lineage.',
            },
            {
              question: 'What disagreement finally drove Salazar Slytherin to leave Hogwarts?',
              answer: 'His insistence that Muggle-born students be barred from the school, sparking a bitter rift with Godric Gryffindor.',
            },
          ],
          homework: 'Write four inches of parchment explaining which Founder’s ideal matters most in modern Hogwarts life and why.',
          takeaway: 'Hogwarts began circa 990 AD as a shared sanctuary of four ideals before Salazar Slytherin’s demand for blood exclusion fractured the Founders’ unity.',
        },
      },
      {
        id: 'hi-12-2',
        title: '14th-Century Witch-Burnings & Wendelin the Weird',
        canon: 'Hogwarts Historical Archives · Flame-Freezing Charm',
        opening: {
          meCommands: [
            {
              label: 'Unroll Medieval Woodcut',
              command: '/me unrolls a yellowing 14th-century parchment woodcut showing a grinning witch perched calmly atop a roaring bonfire.',
            },
            {
              label: 'Mimic Gentle Tickle',
              command: '/me wiggles his fingers lightly over a flickering candle flame without flinching, illustrating how harmless enchanted fire felt to Wendelin.',
            },
          ],
          hook: 'Every Muggle textbook paints the 14th century as an age when terrified crowds built towering pyres to destroy magic forever. Yet look at this old woodcut—does that witch look terrified, or does she look like someone enjoying a warm bath? Meet Wendelin the Weird, who turned medieval witch-burnings into her favorite afternoon hobby—even as danger still stalked those who could not defend themselves.',
          context: 'Understanding both the comedy of Wendelin’s disguises and the real peril faced by wandless children lays the foundation for every secrecy law you will study at Hogwarts.',
          warmupPrompt: {
            question: 'Why did trained 14th-century witches and wizards rarely suffer harm when Muggle mobs lit a bonfire beneath them?',
            answer: 'They cast a Flame-Freezing Charm on the pyre, turning scorching flames into a gentle, tickling warmth.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Tally Forty-Seven Disguises',
              command: '/me chalks forty-seven tidy tally marks across the slate to record every time Wendelin let herself be captured.',
            },
            {
              label: 'Underline Wandless Danger',
              command: '/me taps the chalk firmly under the phrase "wandless children" to shift the mood from laughter to sober history.',
            },
          ],
          points: [
            {
              heading: 'Mechanics of Flame-Freezing',
              detail: 'As Hogwarts Historical Archives record, witches and wizards faced fourteenth-century pyres with a simple counter-measure: the Flame-Freezing Charm. Once cast upon the kindling, the spell stripped the fire of its searing heat while preserving dramatic smoke and leaping orange light. To onlookers, a witch appeared consumed by flames, whereas the caster felt only a pleasant, tingling breeze.',
            },
            {
              heading: 'Wendelin the Weird’s Forty-Seven',
              detail: 'Few figures embodied medieval eccentricity like Wendelin the Weird, who adored that tickling sensation so much she deliberately sought capture. Wearing an assortment of wigs, cloaks, and false noses, she allowed Muggle witch-hunters to tie her to stakes no fewer than forty-seven times. Each time, she shrieked dramatically for show before Disapparating or slipping away once the smoke cleared.',
            },
            {
              heading: 'Peril for the Vulnerable',
              detail: 'Although seasoned spellcasters laughed off the bonfires, not every magical person carried a wand or knew advanced charms. Young magical children experiencing accidental bursts of magic and elderly hedge-witches caught off guard could still suffer genuine injury or death at the hands of suspicious crowds. Furthermore, Muggles who mistakenly accused their own non-magical neighbors caused real tragedy.',
            },
            {
              heading: 'Fueling Calls for Secrecy',
              detail: 'Wendelin’s theatrics actually worsened tensions because surviving a public burning convinced furious townsfolk that witches were unstoppable monsters. Rather than calming fear, repeated escapes drove witch-hunters to search harder, raid homes, and target families by surprise. Centuries of escalating suspicion eventually convinced wizarding leaders that living openly beside Muggles was unsustainable.',
            },
          ],
          pitfall: {
            mistake: 'Assuming 14th-century witch-burnings were purely a harmless joke for all magical people.',
            correction: 'Trained witches used Flame-Freezing Charms safely, but wandless children and surprised families faced real danger, driving the push for secrecy.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Stage Town Inquiry',
              command: '/me drapes a weathered wool cloak over a chair to mark the witness stand for a mock 14th-century village council.',
            },
            {
              label: 'Question Disguised Witness',
              command: '/me narrows his eyes thoughtfully at the student playing Wendelin, noting each exaggerated shriek and suspiciously cheerful grin.',
            },
          ],
          activityTitle: 'The Trial of Disguise #48',
          setup: 'Run a crisp three-minute courtroom scene examining how Wendelin’s harmless-seeming pranks made life harder for ordinary magical neighbors.',
          steps: [
            'One volunteer plays Wendelin explaining why she keeps returning in new disguises, while two classmates play anxious neighboring wizards whose cottages keep getting searched.',
            'The neighbors argue how Wendelin’s escapes stir up local witch-hunters against wandless families and young children.',
            'Together, the class drafts one short warning from the medieval Wizards’ Council telling Wendelin why reckless flaunting endangers everyone.',
          ],
          stretchChallenge: 'Challenge fast finishers to compare how a modern Ministry Obliviator would handle Wendelin’s forty-seventh stunt.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Woodcut Away',
              command: '/me ties the 14th-century woodcut with linen twine and snuffs the demonstration candle with a flick of his wand.',
            },
          ],
          reviewQA: [
            {
              question: 'Which spell made medieval bonfires feel like a gentle tickle rather than burning heat?',
              answer: 'The Flame-Freezing Charm.',
            },
            {
              question: 'Why did Wendelin’s forty-seven captures ultimately harm wizarding-Muggle relations?',
              answer: 'Her dramatic escapes terrified Muggles further and prompted harsher raids against vulnerable, wandless witches and magical children.',
            },
          ],
          homework: 'Write three inches of parchment describing one disguise Wendelin might have worn and explaining why the Wizards’ Council disapproved.',
          takeaway: 'While the Flame-Freezing Charm turned bonfires into a tickle for Wendelin the Weird, ongoing peril to wandless families made complete wizarding secrecy inevitable.',
        },
      },
      {
        id: 'hi-12-3',
        title: 'International Statute of Wizarding Secrecy (1689/1692)',
        canon: 'Hogwarts Historical Archives · The Great Separation',
        opening: {
          meCommands: [
            {
              label: 'Chalk Key Dates',
              command: '/me writes "1689 SIGNED · 1692 ENFORCED" in tall chalk numerals across the center of the board, tapping the slate twice for emphasis.',
            },
            {
              label: 'Hold Sealed Charter',
              command: '/me lifts a heavy wax-sealed facsimile of the 1689 international charter so every desk can see its silver ribbons.',
            },
          ],
          hook: 'Hard as it is to picture today, there was a time when wizards walked London streets in full robes, chatted with Muggle bakers, and bought dragon horn in open markets. Then came 1689—and by 1692, the curtain fell across the entire globe in a single stroke. Tonight we witness the Great Separation, the moment wizarding society chose to vanish from Muggle eyes forever.',
          context: 'As first- and second-years, you live under this Statute every day you ride the Hogwarts Express or buy books in Diagon Alley—making 1692 the most important year in wizarding civics.',
          warmupPrompt: {
            question: 'What diplomatic failure in Britain helped push the International Confederation of Wizards to enforce the Statute in 1692?',
            answer: 'A Wizards’ Council delegation failed to win legal protection for wizards under King William and Queen Mary.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Sketch Hidden Enclaves',
              command: '/me draws a brick wall beside the Leaky Cauldron and circles Diagon Alley and Hogsmeade in bright colored chalk.',
            },
            {
              label: 'Point to Global Pact',
              command: '/me sweeps a wooden pointer across Europe, Asia, and the Americas on the classroom globe to show the treaty’s worldwide reach.',
            },
          ],
          points: [
            {
              heading: 'William and Mary’s Refusal',
              detail: 'Throughout the seventeenth century, persecution escalated even as wizarding leaders hoped Muggle monarchs might guarantee their safety. When a British Wizards’ Council delegation petitioned newly crowned King William III and Queen Mary II for official legal protection, the appeal was flatly rejected. That diplomatic defeat proved Muggle governments would never shield magical citizens.',
            },
            {
              heading: '1689 Signing, 1692 Enforcement',
              detail: 'In response, the International Confederation of Wizards drafted and signed the International Statute of Wizarding Secrecy in 1689. Three years were granted so families, schools, and creature handlers worldwide could relocate, cast concealment wards, and sever open ties with non-magical neighbors. Full global enforcement began in 1692, permanently dividing the two worlds.',
            },
            {
              heading: 'Birth of Hidden Hubs',
              detail: 'To sustain daily life out of sight, wizards created enchanted enclaves tucked invisibly inside or beyond Muggle geography. In Britain, merchants clustered behind a pub wall to form Diagon Alley, Hogsmeade thrived under concealment, and St Mungo’s eventually slipped behind a dilapidated storefront. Across the world, ministries organized Obliviator squads and regulated magical beasts so dragons and pixies stayed hidden.',
            },
            {
              heading: 'Every Wizard’s Legal Duty',
              detail: 'From 1692 onward, every witch and wizard bore personal responsibility for keeping magic secret, leading eventually to strict rules against underage magic outside school. Even sporting events like Quidditch required deserted moorland pitches and heavy Muggle-Repelling Charms. Without the Statute, the world you know inside Hogwarts could not exist openly.',
            },
          ],
          pitfall: {
            mistake: 'Mixing up 1689 and 1692 as if the Statute began and ended on the same afternoon.',
            correction: '1689 was the year the treaty was signed; 1692 was the year full worldwide enforcement officially took effect.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Open Relocation Ledger',
              command: '/me spreads a 1690 relocation map across the front desk showing pubs, hills, and alleyways waiting for concealment charms.',
            },
            {
              label: 'Check Student Proposals',
              command: '/me strolls past the desks, tapping his quill beside any plan that forgets how Muggles might stumble onto flying owls or smoke.',
            },
          ],
          activityTitle: 'The 1692 Concealment Plan',
          setup: 'Imagine it is 1690 and your table serves on a local British committee racing to prepare your neighborhood before the 1692 enforcement deadline.',
          steps: [
            'Name two hidden British wizarding sites established or sealed to serve wizards after 1692, explaining how each keeps Muggles away.',
            'Choose one everyday magical activity—owl post, potion brewing, or broom travel—and devise a rule so Muggles never spot it.',
            'Share your concealment rule with the class while peers test whether a curious Muggle neighbor could still uncover the secret.',
          ],
          stretchChallenge: 'Explain why concealing magical creatures like dragons required far more international coordination than hiding a single shop.',
        },
        closing: {
          meCommands: [
            {
              label: 'Tuck Charter Away',
              command: '/me slides the wax-sealed 1689 charter back into its oak folio and taps the two dates on the board one final time.',
            },
          ],
          reviewQA: [
            {
              question: 'Why are both 1689 and 1692 tested together on History exams?',
              answer: 'The Statute of Secrecy was signed in 1689 and came into full enforcement worldwide in 1692.',
            },
            {
              question: 'Which failed British diplomatic effort helped convince wizards to go permanently into hiding?',
              answer: 'The Wizards’ Council’s failed petition asking King William and Queen Mary for legal protection.',
            },
          ],
          homework: 'Draw a neat two-step timeline covering 1689 to 1692, listing three changes wizards made to hide daily life in Britain.',
          takeaway: 'Signed in 1689 and enforced in 1692 after William and Mary refused protection, the Statute of Secrecy built the hidden wizarding world we inhabit today.',
        },
      },
      {
        id: 'hi-12-4',
        title: 'Merlin & the Order of Merlin',
        canon: 'Medieval Wizarding History · Slytherin Alumnus · First/Second/Third Class',
        opening: {
          meCommands: [
            {
              label: 'Pin Emerald Ribbon',
              command: '/me pins a crisp emerald-green silk ribbon replica of the Order of Merlin beside the chalkboard, smoothing its gilded clasp.',
            },
            {
              label: 'Show Frog Card',
              command: '/me holds up a well-worn Chocolate Frog Card bearing the bearded portrait of Merlin himself.',
            },
          ],
          hook: 'Ask any Muggle to name one wizard, and they will almost certainly say Merlin—though they get nearly everything else wrong. Here is a surprise for anyone new to Hogwarts: Britain’s most celebrated medieval wizard was sorted right here into Slytherin House! Even more astonishing to some, he spent his life fighting to protect Muggles and build peace between our peoples.',
          context: 'As first- and second-years learning what each House stands for, Merlin’s story shows you early on that House stereotypes never tell the whole truth about a witch or wizard’s heart.',
          warmupPrompt: {
            question: 'Why is the ribbon of the Order of Merlin colored emerald green?',
            answer: 'To honor Merlin’s own Hogwarts House, Slytherin.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Outline Three Classes',
              command: '/me draws three medal outlines on the slate labeled First Class, Second Class, and Third Class beneath Merlin’s name.',
            },
            {
              label: 'Tap Wizengamot Seal',
              command: '/me taps a small silver stamp marked Wizengamot onto a mock citation scroll.',
            },
          ],
          points: [
            {
              heading: 'Slytherin’s Most Famous Scholar',
              detail: 'Merlin attended Hogwarts during its early centuries and was sorted into Slytherin, where his ambition and brilliance quickly set him apart. He later joined the court of King Arthur, earning fame as one of the greatest enchanters ever to wield a wand. Known informally as the Prince of Enchanters, he remains a towering symbol of magical mastery.',
            },
            {
              heading: 'Founding the Original Order',
              detail: 'Deeply troubled by hostility between magical folk and non-magical people, Merlin founded the original Order of Merlin as a society dedicated to harmony. Its earliest members promoted clear laws restraining wizards from using magic to bully or harm Muggles. Far from seeking conquest, Merlin championed peaceful coexistence long before the Statute of Secrecy.',
            },
            {
              heading: 'Modern Wizengamot Honors',
              detail: 'Over the centuries, the Order evolved from an advocacy society into Britain’s highest civic decoration, awarded by the Wizengamot. First Class honors extraordinary bravery or distinction, Second Class recognizes notable achievement beyond the ordinary, and Third Class rewards lasting contributions to magical knowledge or entertainment. Recipients receive a gold medal suspended from that unmistakable green ribbon.',
            },
            {
              heading: 'Beyond House Stereotypes',
              detail: 'Merlin’s legacy reminds young students that Slytherin ambition can serve justice and compassion just as fiercely as any other House’s virtues. Even though later centuries saw dark wizards rise from the same common room, Merlin himself fought prejudice with law and diplomacy. Whenever you hear the oath "Merlin’s beard," remember the peacemaker behind the legend.',
            },
          ],
          pitfall: {
            mistake: 'Assuming Slytherin alumni have always opposed Muggle protection or coexistence.',
            correction: 'Merlin himself was a proud Slytherin who founded the Order specifically to champion laws protecting Muggles.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Open Nomination Scroll',
              command: '/me unrolls a blank Wizengamot nomination parchment across the lectern and dips a peacock quill in ink.',
            },
            {
              label: 'Review Candidate Merits',
              command: '/me walks between the desks listening as students weigh bravery, invention, and public service for their awards.',
            },
          ],
          activityTitle: 'The Wizengamot Medal Board',
          setup: 'For three minutes, your table sits as a junior Wizengamot committee deciding which class of the Order of Merlin fits three historical deeds.',
          steps: [
            'Read three short deeds aloud with your partner: defending a village from a rogue dragon, inventing a safer potion cauldron, and organizing a community spell-library.',
            'Assign First, Second, or Third Class to each deed and prepare one sentence justifying why it matches the award’s criteria.',
            'Share one nomination with the class and explain how Merlin’s original ideals of service and restraint connect to modern awards.',
          ],
          stretchChallenge: 'Debate whether the Wizengamot should ever revoke an Order of Merlin if a recipient later turns against Muggle protection.',
        },
        closing: {
          meCommands: [
            {
              label: 'Unpin Emerald Ribbon',
              command: '/me unpins the emerald ribbon from the board and folds it carefully beside the Chocolate Frog Card.',
            },
          ],
          reviewQA: [
            {
              question: 'What was Merlin’s original purpose in founding the Order of Merlin?',
              answer: 'To promote Muggle-wizard harmony and establish laws protecting Muggles from magical harm.',
            },
            {
              question: 'Which body awards the modern Order of Merlin, and in how many classes?',
              answer: 'The Wizengamot awards it in First, Second, and Third Class.',
            },
          ],
          homework: 'Write three inches of parchment summarizing Merlin’s Hogwarts House, his work in Arthurian Britain, and why his medal ribbon is green.',
          takeaway: 'Slytherin alumnus Merlin founded the Order of Merlin to champion Muggle-wizard harmony, inspiring the emerald-ribboned honors still awarded by the Wizengamot.',
        },
      },
      {
        id: 'hi-12-5',
        title: 'Godric’s Hollow & Ancient Wizarding Villages',
        canon: 'Post-1692 Settlements · Hogsmeade vs. Mixed Villages',
        opening: {
          meCommands: [
            {
              label: 'Trace Map of Britain',
              command: '/me traces a careful finger up an aged parchment map of Britain, pausing at a cluster of villages from the West Country to the Scottish Highlands.',
            },
            {
              label: 'Set Brass Compass',
              command: '/me rests a small brass compass directly over Hogsmeade’s tiny ink spire near the edge of Hogwarts.',
            },
          ],
          hook: 'When the 1692 Statute forced witches and wizards out of public view, most families did not vanish into caves—they formed cozy pockets inside ordinary countryside villages. Only one settlement in all of Britain kept Muggles out completely, right up the road from this castle. Tonight we travel from Hogsmeade’s cobblestone lanes to quiet Godric’s Hollow to see how magical communities learned to live side by side with Muggles.',
          context: 'First- and second-years often hear older students brag about Hogsmeade weekends, so knowing why Hogsmeade is unique compared to mixed villages gives your wizarding travels real grounding.',
          warmupPrompt: {
            question: 'Which settlement is Britain’s only all-wizarding village, and who founded it?',
            answer: 'Hogsmeade, founded by the medieval wizard Hengist of Woodcroft.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Compare Two Columns',
              command: '/me draws two neat boxes on the slate—one labeled "All-Wizarding" for Hogsmeade, and one labeled "Mixed Villages" beside it.',
            },
            {
              label: 'Note Famous Families',
              command: '/me chalks the ancient names Peverell, Abbot, and Bowman Wright beneath Godric’s Hollow while speaking quietly of West Country history.',
            },
          ],
          points: [
            {
              heading: 'Hogsmeade’s Unique Status',
              detail: 'Founded in the Middle Ages by Hengist of Woodcroft—who reportedly fled Muggle persecution—Hogsmeade remains the only completely all-wizarding village in Britain. Because no Muggle residents live there, shopkeepers display cauldron cakes, broomsticks, and Sneakoscopes openly in storefront windows. Only Hogwarts students from third year onward with signed permission may visit on designated weekends.',
            },
            {
              heading: 'Godric’s Hollow Heritage',
              detail: 'Located in the West Country and named after Hogwarts co-founder Godric Gryffindor, Godric’s Hollow became one of Britain’s oldest mixed wizarding settlements. Its graveyard and cottages sheltered famous magical lineages including the Peverells, the Dumbledores, and the Potters. Unlike Hogsmeade, magical families there shared church bells, lanes, and village squares with Muggle neighbors.',
            },
            {
              heading: 'Other Quiet Mixed Enclaves',
              detail: 'Beyond Godric’s Hollow, wizarding families gathered in rural hamlets such as Ottery St Catchpole in Devon, Tinworth in Cornwall, and Upper Flagley in Yorkshire. Clustering together gave magical children safe playmates and let neighbors swap healing remedies or Floo access without crossing miles of Muggle countryside. Still, every chimney and broom shed had to stay invisible to non-magical eyes.',
            },
            {
              heading: 'The Art of Neighborly Discretion',
              detail: 'Living in a mixed village required steady vigilance: Disillusionment on flying pets, soundproofing around loud potions, and polite everyday small talk at the Muggle post office. Whenever an accident slipped past a garden hedge, neighbors relied on quick charms or discreet Ministry Obliviators before rumors spread. Coexistence worked because wizards respected quiet boundaries.',
            },
          ],
          pitfall: {
            mistake: 'Calling Godric’s Hollow an all-wizarding village because so many famous wizards lived there.',
            correction: 'Godric’s Hollow is a mixed village shared with Muggles; Hogsmeade is the only all-wizarding village in Britain.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Set Village Markers',
              command: '/me places wooden tokens across the tabletop map to mark cottages, a Muggle bakery, and an owl-post barn.',
            },
            {
              label: 'Test Concealment Plans',
              command: '/me leans over each desk to ask how the local Muggle postman would explain away a singing garden gnome.',
            },
          ],
          activityTitle: 'Mixed-Village Neighbor Watch',
          setup: 'For three minutes, pairs design a discreet street corner in a post-1692 mixed village where three wizarding families live beside three Muggle households.',
          steps: [
            'Pick one hazard of mixed-village life—an overheating cauldron, an impatient owl, or a child’s floating toy—and decide how to hide it before Muggles notice.',
            'Contrast what your wizarding family must conceal in Godric’s Hollow with what they could do openly down the road in Hogsmeade.',
            'Present one quick "cover story" to the class explaining away any strange noise or spark to a curious Muggle neighbor.',
          ],
          stretchChallenge: 'Discuss why Hengist of Woodcroft’s choice to build near Hogwarts made Hogsmeade easier to shield than a coastal town.',
        },
        closing: {
          meCommands: [
            {
              label: 'Fold Britain Map',
              command: '/me folds the weathered map of Britain along its creases and pockets the brass compass.',
            },
          ],
          reviewQA: [
            {
              question: 'Who was the West Country village of Godric’s Hollow named after?',
              answer: 'Godric Gryffindor, one of the Four Founders of Hogwarts.',
            },
            {
              question: 'Name two other mixed wizarding villages in Britain besides Godric’s Hollow.',
              answer: 'Any two of Ottery St Catchpole, Tinworth, or Upper Flagley.',
            },
          ],
          homework: 'Write a short comparison contrasting Hogsmeade with a mixed village like Godric’s Hollow in four clear sentences.',
          takeaway: 'After 1692, wizards either gathered in Britain’s sole all-wizarding village of Hogsmeade or mastered quiet discretion inside mixed villages like Godric’s Hollow.',
        },
      },
      {
        id: 'hi-12-6',
        title: 'Early Hogwarts Headmasters & the Castle’s Growth',
        canon: 'Hogwarts: A History · Dilys Derwent & Everard',
        opening: {
          meCommands: [
            {
              label: 'Gesture to Portrait',
              command: '/me gestures politely toward an oil-painted portrait of a stern medieval scholar watching calmly from the stone wall.',
            },
            {
              label: 'Tap Parchment Ledger',
              command: '/me rests a hand on a thick leather-bound register of former Hogwarts Headmasters and Headmistresses.',
            },
          ],
          hook: 'Have you ever noticed how the portraits outside the Headmaster’s office do not merely wave—they argue, advise, and even walk between frames across London? Long after the Four Founders passed into legend, generations of Headmasters and Headmistresses expanded Hogwarts’s wards, shaped your exams, and left painted counsels behind. Tonight we uncover how those early leaders built the school you walk through today.',
          context: 'First- and second-years pass talking portraits on every staircase, so learning how Headmasters’ portraits are trained helps you understand who actually guides Hogwarts in a crisis.',
          warmupPrompt: {
            question: 'Why do Headmasters’ portraits know far more about school history and magic than ordinary painted portraits?',
            answer: 'Future subjects spend years conversing with and teaching their painted likenesses before death so the portrait absorbs their wisdom and habits.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Draw Exam Milestones',
              command: '/me chalks "Castle Wards · O.W.L.s & N.E.W.T.s · Portrait Network" across the board in three linked brackets.',
            },
            {
              label: 'Trace St Mungo Link',
              command: '/me sketches a tiny St Mungo’s emblem beside the name Dilys Derwent and draws an arrow back to Hogwarts.',
            },
          ],
          points: [
            {
              heading: 'Strengthening Wards and Standards',
              detail: 'Over the centuries following 990 AD, early Headmasters layered fresh protective charms over Hogwarts—shielding the grounds from Apparition, Muggle intrusion, and uninvited dark magic. They also unified Britain’s scattered magical schooling into the standardized O.W.L. and N.E.W.T. examinations you will one day sit. Every classroom wing reflects centuries of careful stewardship.',
            },
            {
              heading: 'Dilys Derwent’s Dual Service',
              detail: 'Among the most revered figures on the Headmasters’ roll is Dilys Derwent, who served as a skilled Healer at St Mungo’s Hospital from 1722 to 1741 before becoming Hogwarts Headmistress until 1768. Her career bridged magical medicine and education, proving leadership at Hogwarts valued compassion alongside scholarly command. Portraits of her hang in both institutions to this day.',
            },
            {
              heading: 'Everard and Shared Frames',
              detail: 'Another celebrated former Headmaster, Everard, appears not only in the Headmaster’s office at Hogwarts but also in a frame inside the Ministry of Magic. Because a magical portrait can travel between different paintings of the same subject, figures like Everard and Dilys Derwent served as vital, discreet messengers during emergencies. Their mobility made past Headmasters active guardians rather than dusty relics.',
            },
            {
              heading: 'How Headmaster Portraits Learn',
              detail: 'A Hogwarts Headmaster’s portrait is painted while the witch or wizard is still alive and locked safely in a cupboard so the subject can visit it privately. By teaching the canvas their favorite phrases, memories, and cast of mind, they train a loyal adviser for future Heads. Yet a portrait remains a magical echo of personality—never a ghost or a living soul.',
            },
          ],
          pitfall: {
            mistake: 'Believing a Headmaster’s portrait contains the dead witch or wizard’s actual ghost or soul.',
            correction: 'Portraits are enchanted likenesses imprinted during life; they carry trained memories and personality, entirely distinct from ghosts.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Frame Portrait Interview',
              command: '/me holds an empty gilded picture frame upright at the front of the room to turn a volunteer’s seat into a Headmaster’s portrait.',
            },
            {
              label: 'Prompt Portrait Advice',
              command: '/me leans near the gilded frame, prompting students to ask clear historical questions the portrait can actually answer.',
            },
          ],
          activityTitle: 'Ask the Headmaster’s Frame',
          setup: 'Spend three minutes staging a quick consultation between a newly appointed Hogwarts Head and two trained portraits—Dilys Derwent and Everard.',
          steps: [
            'Two volunteers stand behind the gilded frame as Dilys Derwent and Everard, while classmates act as the new Head asking for counsel.',
            'Ask one question about student safety (using Dilys’s St Mungo’s background) and one about urgent messages to the Ministry (using Everard’s dual frame).',
            'Identify one thing a trained portrait can answer easily and one deeply personal regret a portrait could never truly replace.',
          ],
          stretchChallenge: 'Explain why Hogwarts insists portraits be trained in secret while the Headmaster is still alive rather than painted afterward.',
        },
        closing: {
          meCommands: [
            {
              label: 'Set Frame Aside',
              command: '/me lowers the gilded picture frame gently beside the wall portrait and closes the thick Headmasters’ ledger.',
            },
          ],
          reviewQA: [
            {
              question: 'Which famous 18th-century Hogwarts Headmistress also served as a Healer at St Mungo’s Hospital?',
              answer: 'Dilys Derwent, who healed at St Mungo’s before leading Hogwarts from 1741 to 1768.',
            },
            {
              question: 'How could a portrait like Everard’s carry news quickly from the Ministry of Magic to Hogwarts?',
              answer: 'Subjects with multiple portraits can step between their own frames wherever those paintings hang.',
            },
          ],
          homework: 'Write three inches of parchment explaining the difference between a trained Headmaster’s portrait and a castle ghost like Nearly Headless Nick.',
          takeaway: 'Early Headmasters fortified Hogwarts’s wards and exam standards, while trained portraits like Dilys Derwent and Everard preserve living counsel across frames.',
        },
      },
      {
        id: 'hi-12-7',
        title: 'The Wizards’ Council & Burdock Muldoon',
        canon: 'Pre-Ministry Governance · Burdock Muldoon (14th c.)',
        opening: {
          meCommands: [
            {
              label: 'Sketch Two-Legged Stickman',
              command: '/me chalks a comical two-legged stick figure on the board with the caption "BEING?" underlined in jagged strokes.',
            },
            {
              label: 'Rattle Brass Bell',
              command: '/me gives a small brass council bell one sharp ring to imitate a 14th-century presiding chief begging desperately for order.',
            },
          ],
          hook: 'Before the Ministry of Magic existed in 1707, British wizards relied on an older, far looser assembly called the Wizards’ Council—and its fourteenth-century chief Burdock Muldoon made one of the worst legal blunders in magical history. Hoping to be fair, he declared that every creature walking on two legs counted as a "Being" and invited them all to a grand council summit. Within minutes, the chamber was reduced to splinters.',
          context: 'First- and second-years studying magical creatures and laws need to see how early bad definitions caused real chaos before later reformers fixed them.',
          warmupPrompt: {
            question: 'What single physical rule did Burdock Muldoon use to decide who counted as a "Being" in the fourteenth century?',
            answer: 'He decreed that any creature walking on two legs was a "Being."',
          },
        },
        core: {
          meCommands: [
            {
              label: 'List Summit Guests',
              command: '/me writes "Goblins · Trolls · Pixies · Fairies" in rising, crooked chalk letters to capture the mounting mayhem.',
            },
            {
              label: 'Cross Out Muldoon Rule',
              command: '/me draws a crisp X across the two-legged stick figure and notes "1707 Ministry" below as the eventual successor.',
            },
          ],
          points: [
            {
              heading: 'Life Before the Ministry',
              detail: 'Long before the British Ministry of Magic formed in 1707, the Wizards’ Council served as the nearest thing to national wizarding leadership. It had no permanent bureaucracy, no specialized Auror office, and little consistent enforcement across distant counties. As a result, the wisdom—or foolishness—of a single Council Chief could throw the entire realm into confusion.',
            },
            {
              heading: 'Muldoon’s Two-Legged Decree',
              detail: 'In the fourteenth century, Chief Burdock Muldoon tried to settle fierce disputes over which magical creatures deserved legal representation. Seeking an easy rule everyone could spot at a glance, he proclaimed that any creature capable of walking on two legs would henceforth be classified as a "Being." He promptly summoned all two-legged species to attend an official Wizards’ Council summit.',
            },
            {
              heading: 'Trolls, Pixies, and Wreckage',
              detail: 'Muldoon had completely overlooked how many wildly different creatures stand upright—and how bitterly goblins resented wizards’ narrow rules. Furious goblins arrived bringing every two-legged creature they could round up, including club-swinging Trolls, shrieking Pixies, and fluttering Fairies. Trolls smashed the furniture, Pixies pelted dignitaries with inkpots, and the summit collapsed before a single law was passed.',
            },
            {
              heading: 'Why Definition Matters',
              detail: 'Muldoon’s fiasco left Council leaders gun-shy for generations, though a later Chief named Elfrida Clagg tried redefining Beings by speech—only to end up listening to Jarveys hurl rude insults all afternoon. Those painful failures proved that anatomy or noise could never measure legal understanding. It would take Minister Grogan Stump’s 1811 reform to build a workable classification.',
            },
          ],
          pitfall: {
            mistake: 'Treating Burdock Muldoon’s blunder as a harmless joke disconnected from modern Ministry law.',
            correction: 'Muldoon’s chaos—and Elfrida Clagg’s speech rule after him—directly taught lawmakers why Grogan Stump later based Being status on understanding law.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Set Council Chairs',
              command: '/me arranges three empty chairs at the front of the room to serve as Burdock Muldoon’s doomed 14th-century council chamber.',
            },
            {
              label: 'Judge Creature Petitions',
              command: '/me folds his arms with an amused frown as students test whether a creature belongs at a lawmaking table.',
            },
          ],
          activityTitle: 'Fix Burdock’s Summit Rule',
          setup: 'In a three-minute rapid audit, examine why Muldoon’s "two legs" rule failed and test a better rule for a medieval council.',
          steps: [
            'Name three two-legged creatures that wrecked or disrupted Muldoon’s summit—and one four-legged creature (such as a Centaur) his rule wrongly excluded.',
            'Explain in one sentence why goblins deliberately invited Trolls and Pixies to prove Muldoon’s law ridiculous.',
            'Propose one fairer rule your medieval Council could use to invite creatures who can genuinely negotiate treaties.',
          ],
          stretchChallenge: 'Compare Muldoon’s two-legged rule with Elfrida Clagg’s later "human speech" rule and explain why a Jarvey broke Clagg’s rule too.',
        },
        closing: {
          meCommands: [
            {
              label: 'Erase Crooked Chalk',
              command: '/me wipes the crooked chalk list of Trolls and Pixies clean from the slate and sets the brass bell quietly aside.',
            },
          ],
          reviewQA: [
            {
              question: 'Who led the chaotic 14th-century Wizards’ Council summit that ended with Trolls and Pixies wrecking the hall?',
              answer: 'Council Chief Burdock Muldoon.',
            },
            {
              question: 'Why did defining a "Being" by two legs fail immediately at the summit?',
              answer: 'It included destructive creatures like Trolls and Pixies while excluding intelligent four-legged beings such as Centaurs.',
            },
          ],
          homework: 'Write three inches of parchment describing Burdock Muldoon’s summit blunder and explaining why anatomy is a poor test for magical rights.',
          takeaway: 'Burdock Muldoon’s disastrous fourteenth-century "two-legged Being" summit proved the Wizards’ Council needed clearer legal standards—setting the stage for later Ministry reforms.',
        },
      },
      {
        id: 'hi-12-8',
        title: 'Medieval Apothecary Guilds & Ingredient Trade',
        canon: 'Wizarding Economics · Diagon Alley Roots',
        opening: {
          meCommands: [
            {
              label: 'Set Brass Weight',
              command: '/me sets a heavy antique brass apothecary weight squarely onto the front ledger, letting it thud softly against the wood.',
            },
            {
              label: 'Display Pewter Sample',
              command: '/me places a small tarnished pewter ladle beside a vial of dried beetle eyes for students to inspect from their seats.',
            },
          ],
          hook: 'Every time you measure a dram of powdered moonstone or set your pewter cauldron over a flame in the dungeons, you are following rules written five hundred years ago. Before 1692, medieval apothecaries traded dragon liver, boomslang skin, and fluxweed openly at bustling market fairs. Tonight we trace how secret medieval guilds protected potioneers from fraud—and then slipped neatly behind a London brick wall.',
          context: 'First- and second-years just learning potion safety in Hogwarts’s lower dungeons will discover that standardized cauldron bottoms and honest scales were hard-won historical victories.',
          warmupPrompt: {
            question: 'Why did medieval apothecary guilds care so deeply about standardizing cauldron sizes and brass weights?',
            answer: 'Because inconsistent weights or thin, shoddy cauldrons could ruin delicate brews or trigger dangerous explosions.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Guild Standards',
              command: '/me writes "Pewter Gauge · Brass Scales · Ethical Harvest" on the board beneath a sketch of a medieval balance.',
            },
            {
              label: 'Trace Leaky Cauldron',
              command: '/me taps an old London street diagram showing apothecary stalls shifting behind the Leaky Cauldron after 1692.',
            },
          ],
          points: [
            {
              heading: 'Open Fairs to Guild Halls',
              detail: 'During the Middle Ages, apothecaries gathered at regional market fairs alongside herbalists and traveling peddlers to buy rare roots and creature parts. Because unscrupulous sellers sometimes watered down unicorn blood or passed off common toadstool as billywig sting, reputable brewers formed protective guilds. Membership required proving mastery over ingredient purity and fair dealing.',
            },
            {
              heading: 'Weights, Silver, and Pewter',
              detail: 'Guild masters established uniform brass scale weights, standard cauldron thicknesses, and rules governing silver knives used to slice delicate roots. Many modern Potions instructions—such as measuring by the ounce, dram, or standard Size Two pewter cauldron—survive directly from those guild ledgers. Without reliable vessels, even a master brewer risked melting metal mid-boil.',
            },
            {
              heading: 'Ethical Harvesting Rules',
              detail: 'Guild charters also regulated how dangerous or rare ingredients were gathered so suppliers did not wipe out wild habitats or draw Muggle suspicion. Collectors had to document where beetle eyes, jobentknoll feathers, or dragon liver were sourced and store volatile powders in sealed jars. Good economics meant preserving magical supply lines for the next generation.',
            },
            {
              heading: 'Relocation to Diagon Alley',
              detail: 'When the International Statute of Secrecy took effect in 1692, London’s apothecary guilds could no longer display pickled eyes or smoking crucibles on public streets. Rather than collapsing, they moved smoothly behind the Leaky Cauldron into the shielded expanse of Diagon Alley. Centuries later, Slug & Jiggers Apothecary still carries forward that unbroken medieval trade tradition.',
            },
          ],
          pitfall: {
            mistake: 'Assuming cauldron gauges and guild weights are fussy historical trivia with no real safety purpose.',
            correction: 'Ignoring uniform guild standards lets cheap, thin-bottomed cauldrons enter the market—a hazard still debated by Ministry inspectors.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Inspect Mock Stalls',
              command: '/me places three sealed specimen jars and a small balance scale at the edge of the front bench for guild inspection.',
            },
            {
              label: 'Audit Student Guilds',
              command: '/me moves slowly between desks with a quill checklist, testing whether each student guild catches shoddy goods.',
            },
          ],
          activityTitle: 'Medieval Guild Inspection',
          setup: 'For three minutes, each row acts as a medieval Apothecary Guild inspector auditing a suspicious merchant cart right before the move to Diagon Alley.',
          steps: [
            'Spot two dangers in the cart: an unmarked pewter cauldron with paper-thin sides and a jar of "dragon liver" sold at half the normal price.',
            'Explain what guild standard each item violates and what could go wrong inside a student or healer’s potion lab.',
            'Write one crisp two-line guild seal guarantee promising buyers honest weight, safe pewter, and concealed delivery behind the Leaky Cauldron.',
          ],
          stretchChallenge: 'Predict how hiding trade inside Diagon Alley after 1692 changed the price and secrecy of imported ingredients like boomslang skin.',
        },
        closing: {
          meCommands: [
            {
              label: 'Pack Brass Weights',
              command: '/me packs the antique brass weight and tarnished pewter ladle neatly back into a velvet-lined apothecary box.',
            },
          ],
          reviewQA: [
            {
              question: 'Where did London’s apothecary guilds relocate after the 1692 Statute of Secrecy?',
              answer: 'Behind the Leaky Cauldron into the concealed wizarding thoroughfare of Diagon Alley.',
            },
            {
              question: 'Name two everyday Potions tools whose standards came directly from medieval guilds.',
              answer: 'Brass apothecary scales (and weights) and standardized pewter cauldrons (or silver cutting knives).',
            },
          ],
          homework: 'Write a short trade note listing three rules a Diagon Alley apothecary must follow to keep both customers safe and Muggles unaware.',
          takeaway: 'Medieval apothecary guilds forged the cauldron standards and honest weights still used in Potions today before relocating safely into Diagon Alley after 1692.',
        },
      },
      {
        id: 'hi-12-9',
        title: 'Morgan le Fay & the Dark Ages',
        canon: 'Famous Wizard Cards · Dark Sorceress & Animagus',
        opening: {
          meCommands: [
            {
              label: 'Display Morgana Card',
              command: '/me holds up a gleaming pentagonal Chocolate Frog Card depicting dark-haired Morgan le Fay framed in silver stars.',
            },
            {
              label: 'Sketch Raven Silhouette',
              command: '/me sketches the sharp wings of a soaring bird in black chalk beside the name "AVALON."',
            },
          ],
          hook: 'Muggle storybooks remember Morgan le Fay as a fairy-tale wicked stepmother waving a wand from a misty castle—yet real wizarding records tell a far sharper story. She was a brilliant medieval Healer, an accomplished Animagus who took the shape of a bird, and the fierce Dark-magic rival of Merlin himself. Tonight we examine the Dark Ages, when the line between healing lore and Dark Arts could turn on a single choice.',
          context: 'First- and second-years collecting Chocolate Frog Cards see Morgana’s face between peppermint toads, so learning the true history behind the card reveals how complex medieval magic really was.',
          warmupPrompt: {
            question: 'What animal shape could Morgan le Fay take as a skilled medieval Animagus?',
            answer: 'She could transform into a bird.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Split Chalkboard Arc',
              command: '/me divides the board down the middle—writing "Healer & Queen" on the left and "Dark Sorceress" on the right.',
            },
            {
              label: 'Link Rival Portraits',
              command: '/me sets the Chocolate Frog Card of Morgan le Fay face-to-face with Merlin’s card upon the lectern.',
            },
          ],
          points: [
            {
              heading: 'Healer and Queen of Avalon',
              detail: 'Active during the early Middle Ages, Morgan le Fay was half-sister to King Arthur and ruled the magical isle of Avalon. Far from being born a mindless villain, she possessed extraordinary skill in healing charms and herbal lore. Early chronicles acknowledge her formidable intellect alongside Britain’s greatest medieval figures.',
            },
            {
              heading: 'Wings of an Animagus',
              detail: 'Morgana mastered the notoriously difficult Animagus transformation, turning effortlessly into a bird whenever she wished to spy, escape, or cross stormy seas. In an era centuries before Ministry registration records existed, her winged form made her nearly impossible for rivals to track. That rare gift cemented her reputation as a shape-shifting sovereign.',
            },
            {
              heading: 'Rivalry With Merlin',
              detail: 'As political strife tore through Arthur’s realm, Morgana turned her immense talent toward the Dark Arts, becoming Merlin’s deadliest magical adversary. While Merlin championed lawful restraint and Muggle-wizard harmony, Morgana embraced curses and bitter ambition against her half-brother’s court. Their clashes echoed across Britain long before Hogwarts’s own walls rose in 990 AD.',
            },
            {
              heading: 'Thin Medieval Line',
              detail: 'Morgana’s life teaches historians how fragile the boundary was between revered healing magic and Dark sorcery during the Dark Ages. With no standardized wizarding schools or Ministry laws in pre-Hogwarts Britain, prodigies answered only to their own pride. Today, Chocolate Frog Cards preserve her likeness as both a caution and a reminder of ancient magical power.',
            },
          ],
          pitfall: {
            mistake: 'Dismissing Morgan le Fay as a fictional Muggle fairy-tale witch with no real magical legacy.',
            correction: 'She was a historical medieval Dark witch, gifted Healer, and avian Animagus whose real rivalry with Merlin shaped Dark Ages lore.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Hold Two Cards',
              command: '/me holds Merlin’s and Morgana’s Chocolate Frog Cards side by side so the class can compare their contrasting reputations.',
            },
            {
              label: 'Guide Historical Debate',
              command: '/me paces calmly between the rows as students argue what turned a brilliant Healer toward the Dark Arts.',
            },
          ],
          activityTitle: 'Write the Missing Card Note',
          setup: 'Chocolate Frog Cards only fit a tiny summary on the back; for three minutes, rewrite Morgana’s biography to fix common Muggle myths.',
          steps: [
            'List three verified wizarding facts about Morgan le Fay that Muggle fairy tales leave out (her healing skill, her bird Animagus form, and her rivalry with Merlin).',
            'Discuss in pairs why the lack of a school like Hogwarts in the Dark Ages left gifted young witches and wizards vulnerable to unchecked Dark Arts.',
            'Draft a punchy two-sentence Chocolate Frog Card caption that captures both her brilliance and her fall.',
          ],
          stretchChallenge: 'Compare Morgana’s avian Animagus freedom with how the modern Ministry requires every Animagus to register on an official roll.',
        },
        closing: {
          meCommands: [
            {
              label: 'Slide Card Back',
              command: '/me slides Morgan le Fay’s silver-bordered card neatly into a velvet sleeve beside Merlin’s.',
            },
          ],
          reviewQA: [
            {
              question: 'Who was Morgan le Fay’s most famous magical rival in the Dark Ages?',
              answer: 'Merlin, the renowned enchanter and adviser to King Arthur.',
            },
            {
              question: 'Besides Dark sorcery, what two rare abilities made Morgana legendary in wizarding chronicles?',
              answer: 'Her talent as a Healer and her skill as an Animagus who could transform into a bird.',
            },
          ],
          homework: 'Write three inches of parchment comparing Merlin and Morgan le Fay—highlighting one shared talent and one sharp difference in how they used magic.',
          takeaway: 'Historical Dark sorceress, Healer, and avian Animagus Morgan le Fay proved through her rivalry with Merlin how thin the line between light and Dark magic stood in the Dark Ages.',
        },
      },
      {
        id: 'hi-12-10',
        title: 'St Mungo Bonham & the Hospital’s Founding',
        canon: 'Wizarding Medicine · St Mungo Bonham (1560–1659)',
        opening: {
          meCommands: [
            {
              label: 'Draw Wand-and-Bone',
              command: '/me draws a neat crossed wand-and-bone emblem in crisp white chalk squarely in the center of the board.',
            },
            {
              label: 'Knock on Glass',
              command: '/me taps three knuckles lightly against the classroom windowpane as if addressing an invisible shop-window dummy in London.',
            },
          ],
          hook: 'If you ever catch dragon pox or sprout extra ears in central London, do not go looking for a shining marble clinic—look for an ugly red-brick department store marked "Closed for Refurbishment." Behind the chipped glass of Purge & Dowse Ltd. stands St Mungo’s Hospital for Magical Maladies and Injuries, founded centuries ago by a tireless seventeenth-century Healer. Tonight we learn how Mungo Bonham built Britain’s greatest house of healing—and how 1692 hid it in plain sight.',
          context: 'First- and second-years occasionally end up in the Hospital Wing Matron’s Hospital Wing after a broom mishap, so knowing where serious magical cases go—and how to enter St Mungo’s—is essential practical history.',
          warmupPrompt: {
            question: 'How do witches and wizards actually pass from a busy London street into St Mungo’s Hospital?',
            answer: 'They lean close to the dusty display glass of Purge & Dowse Ltd. and speak to the ugly mannequin inside before stepping straight through the window.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Healing Wards',
              command: '/me lists "Artefact Accidents · Creature Bites · Magical Bugs · Poisoning · Spell Damage" in five tidy tiers along the board.',
            },
            {
              label: 'Set Green Healer Badge',
              command: '/me pins a lime-green cloth badge marked with a silver wand-and-bone beside Mungo Bonham’s dates (1560–1659).',
            },
          ],
          points: [
            {
              heading: 'Mungo Bonham’s Vision',
              detail: 'Born in 1560 and living until 1659, celebrated Healer Mungo Bonham saw that household remedies could never cure severe dragon pox, curse backfires, or venomous creature wounds. In the early 1600s, he founded St Mungo’s Hospital for Magical Maladies and Injuries in London so trained Healers could treat patients systematically. His dedication earned him lasting fame on Chocolate Frog Cards and gave the hospital its name.',
            },
            {
              heading: 'Emblem of Lime-Green Robes',
              detail: 'St Mungo’s staff wear distinctive lime-green robes bearing the hospital’s official emblem: a wand crossed cleanly with a bone. That symbol honors the twin halves of wizarding medicine—magical counter-charms and physical anatomical repair. Unlike Hogwarts’s single Hospital Wing under the Hospital Wing Matron, St Mungo’s spans five specialized floors.',
            },
            {
              heading: 'Hiding Behind Purge & Dowse',
              detail: 'When the Statute of Secrecy took full force in 1692, a towering magical hospital in the heart of London could no longer greet patients openly. Healers shielded the building behind the dreary, dilapidated facade of Purge & Dowse Ltd., complete with dusty curtains and "Closed for Refurbishment" signs. Muggles walk straight past without giving the ugly storefront a second glance.',
            },
            {
              heading: 'Stepping Through the Glass',
              detail: 'To enter, a patient or visitor approaches the front display window, leans toward the frayed nylon-clad dummy inside, and states their business clearly. The mannequin gives a tiny nod and beckons, allowing the visitor to walk seamlessly through the solid glass into a bustling, sunlit reception hall. Inside, Healers tackle everything from splinching to long-term spell damage.',
            },
          ],
          pitfall: {
            mistake: 'Trying to find a traditional front door or ringing a bell at Purge & Dowse Ltd.',
            correction: 'Visitors must speak directly to the display mannequin in the shop window so she nods them safely through the glass.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Play Window Mannequin',
              command: '/me freezes stiffly beside the lectern like a wooden shop mannequin, holding up one finger until a student states the right entry request.',
            },
            {
              label: 'Triage Student Cases',
              command: '/me checks off each student’s imaginary ailment against the five hospital floor names chalked on the board.',
            },
          ],
          activityTitle: 'Purge & Dowse Admissions Desk',
          setup: 'For three minutes, practice admitting patients discreetly from a crowded London street into the right St Mungo’s ward.',
          steps: [
            'One student plays the reception dummy checking that incoming visitors keep their voices low near passing Muggles before nodding them through.',
            'Classmates present one mock emergency—such as a cauldron burn, a venomous tentacula bite, or a backfired Memory Charm—and state which ward floor they need.',
            'Explain why Mungo Bonham’s 17th-century hospital needed separate wards rather than one general sickroom.',
          ],
          stretchChallenge: 'Discuss why St Mungo’s chose a rundown central London storefront instead of relocating to an isolated Highland valley like Hogwarts.',
        },
        closing: {
          meCommands: [
            {
              label: 'Wipe Emblem Clean',
              command: '/me unpins the lime-green badge and wipes the wand-and-bone chalk diagram neatly from the board.',
            },
          ],
          reviewQA: [
            {
              question: 'What is the emblem of St Mungo’s Hospital, and what color robes do its Healers wear?',
              answer: 'A crossed wand and bone on lime-green robes.',
            },
            {
              question: 'Under what fake storefront name does St Mungo’s hide in London?',
              answer: 'Purge & Dowse Ltd.',
            },
          ],
          homework: 'List the five main patient categories treated at St Mungo’s and note which floor Mungo Bonham’s emblem represents.',
          takeaway: 'Founded by Healer Mungo Bonham in the early 1600s and concealed behind Purge & Dowse Ltd. after 1692, St Mungo’s remains the heart of British wizarding medicine.',
        },
      },
    ],
    y34: [
      {
        id: 'hi-34-1',
        title: 'Goblin Rebellions (1612 & 1752) & Ownership',
        canon: 'Hogwarts Historical Archives · Battle of Hogsmeade / 1631 Wand Ban',
        opening: {
          meCommands: [
            {
              label: 'Tap Broomsticks Sketch',
              command: '/me taps an antique charcoal sketch of Hogsmeade’s Three Broomsticks Inn—wizarding headquarters during the bloody 1612 uprising.',
            },
            {
              label: 'Set Silver Goblet',
              command: '/me places a finely hammered goblin-wrought silver goblet gently on the desk, turning its engraved rim toward the class.',
            },
          ],
          hook: 'If you stepped into the Three Broomsticks on a snowy weekend, you might think only of warm butterbeer—yet in 1612, that very inn served as wizarding command headquarters while bloodstained goblin battles raged outside Hogsmeade. More than a century later, in 1752, another fierce goblin uprising forced Minister Albert Boot to resign in disgrace. Tonight we move past memorization to ask the hard question behind centuries of conflict: who truly owns a goblin-made treasure?',
          context: 'For third- and fourth-years entering O.W.L. preparation, Goblin Rebellions are tested not just by dates like 1612, 1631, and 1752, but by the legal clash between wizarding inheritance and goblin craft.',
          warmupPrompt: {
            question: 'How does the 1631 Wand Ban connect the 1612 rebellion to later uprisings like 1752?',
            answer: 'By barring all non-human creatures from carrying wands, the 1631 law turned resentment over unequal rights into centuries of bitter rebellion.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Three Dates',
              command: '/me writes "1612 Hogsmeade · 1631 Wand Ban · 1752 Albert Boot" in bold chalk across the slate.',
            },
            {
              label: 'Point to Makers Mark',
              command: '/me traces the tiny maker’s stamp beneath the silver goblet to illustrate goblin concepts of lifetime rental.',
            },
          ],
          points: [
            {
              heading: 'The 1612 Hogsmeade Campaign',
              detail: 'During the notorious 1612 Goblin Rebellion, the village of Hogsmeade became a contested battleground, with wizards fortifying the Three Broomsticks as their field headquarters. Clashes between armed goblin fighters and spellcasters left deep scars across northern Scotland. Even centuries later, third-years visiting Hogsmeade walk directly over ground contested in that bloody year.',
            },
            {
              heading: 'The 1631 Wand Ban',
              detail: 'In 1631, the Wizards’ Council enacted Clause Three of the Code of Wand Use, forbidding any non-human creature from owning or carrying a wand. While intended to secure wizarding supremacy, the ban humiliated goblins—who possess potent wandless magic of their own—and denied them legal equality. Every rebellion that followed carried the sting of 1631.',
            },
            {
              heading: 'Maker Versus Buyer Law',
              detail: 'At the heart of wizard-goblin friction sits an irreconcilable clash over property law. Wizards assume that buying a goblin-forged sword, tiara, or goblet transfers ownership permanently to their family heirs. Under goblin law, however, the smith remains the true owner forever; a wizard’s gold buys only a single lifetime’s rental, making inheritance feel like outright theft.',
            },
            {
              heading: 'The 1752 Crisis and Boot',
              detail: 'When the 1752 Goblin Rebellion erupted—often led by fierce strategists such as Vargot and later figures—Ministry responses stumbled badly. Unable to quell the violence or negotiate fair terms, Minister for Magic Albert Boot resigned in disgrace, succeeded by Basil Flack. O.W.L. essays expect you to connect legal exclusion directly to those recurring explosions of unrest.',
            },
          ],
          pitfall: {
            mistake: 'Reducing Goblin Rebellions to mindless greed or stubbornness on the goblins’ part.',
            correction: 'Centuries of legal exclusion—especially the 1631 Wand Ban and wizarding refusal to respect goblin ownership law—drove repeated uprisings.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Split Negotiation Table',
              command: '/me slides the silver goblet directly to the center of the desk, turning the front row into a treaty table.',
            },
            {
              label: 'Listen to Legal Pleas',
              command: '/me raises a single finger to signal each thirty-second rebuttal while keeping notes on legal arguments.',
            },
          ],
          activityTitle: 'The Heirloom Treaty Debate',
          setup: 'Host a brisk three-minute treaty hearing between wizarding heirs and Gringotts envoys over a priceless goblin-wrought goblet.',
          steps: [
            'Pair up: Partner A argues wizarding inheritance law ("our family paid full galleons three generations ago"), while Partner B argues goblin maker-law ("we rented it for one lifetime only").',
            'Introduce the 1631 Wand Ban into your exchange—explaining how unequal wand rights make goblin smiths distrust wizarding courts.',
            'Draft one realistic compromise clause (such as a renewal fee or museum loan) that might have prevented the 1752 crisis.',
          ],
          stretchChallenge: 'Explain why Godric Gryffindor’s famous sword remains one of the fiercest modern flashpoints between Hogwarts and Gringotts.',
        },
        closing: {
          meCommands: [
            {
              label: 'Secure Silver Goblet',
              command: '/me wraps the goblin-wrought goblet carefully in green baize cloth and lowers it into a locked chest.',
            },
          ],
          reviewQA: [
            {
              question: 'Why did Minister Albert Boot resign during the 1752 Goblin Rebellion?',
              answer: 'Because he mishandled and failed to contain the fierce 1752 goblin uprising.',
            },
            {
              question: 'How does goblin law view an heirloom purchased by a wizard’s ancestor?',
              answer: 'As a rental for one lifetime only; after the buyer’s death, true ownership reverts to the goblin maker.',
            },
          ],
          homework: 'Write five inches of parchment comparing the 1612 rebellion around Hogsmeade with the 1752 crisis, citing the 1631 Wand Ban.',
          takeaway: 'Goblin rebellions like 1612 and 1752 stemmed not from blind greed, but from the 1631 Wand Ban and an unresolved clash between wizarding inheritance and goblin maker-ownership.',
        },
      },
      {
        id: 'hi-34-2',
        title: 'Grogan Stump’s 1811 Being vs. Beast Definition',
        canon: 'Ministry Archives (1811) · Minister Grogan Stump',
        opening: {
          meCommands: [
            {
              label: 'Draw Three Divisions',
              command: '/me rules three tall vertical columns across the board labeled "BEINGS," "BEASTS," and "SPIRITS" above the year 1811.',
            },
            {
              label: 'Hold Star Chart',
              command: '/me holds a gleaming brass celestial astrolabe symbolizing the ancient astronomical wisdom of Forbidden Forest Centaurs.',
            },
          ],
          hook: 'Ask a third-year a riddle that trips up half the Ministry: how can Centaurs—scholars who read fate in the stars and speak better English than half the Wizengamot—be officially classified by the Ministry as "Beasts"? The answer lies in 1811, when newly appointed Minister Grogan Stump finally cleaned up centuries of embarrassing Council blunders. Tonight we unpack why Centaurs and Merpeople chose the Beast Division out of sheer pride.',
          context: 'As you begin O.W.L.-track History and Care of Magical Creatures, understanding Grogan Stump’s 1811 reform stops you from making insulting mistakes about Centaur and Merperson status.',
          warmupPrompt: {
            question: 'What core legal test did Minister Grogan Stump introduce in 1811 to define a "Being"?',
            answer: 'Any creature possessing sufficient intelligence to understand the laws of the magical community and bear part of the responsibility in shaping them.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Underline Lawful Intellect',
              command: '/me underlines the words "understand and shape law" twice in bright yellow chalk beneath the Being column.',
            },
            {
              label: 'Shift Centaur Token',
              command: '/me moves a carved wooden horse-and-bow token deliberately from the Being column over to the Beast column.',
            },
          ],
          points: [
            {
              heading: 'Cleaning Up Centuries of Chaos',
              detail: 'Before 1811, definitions based on leg count (Burdock Muldoon) or human speech (Elfrida Clagg) had left the Department for the Regulation and Control of Magical Creatures in turmoil. Minister Grogan Stump realized physical traits could never distinguish legal citizens from dangerous fauna. His 1811 statute swept away those clumsy tests for good.',
            },
            {
              heading: 'Stump’s Legal Threshold',
              detail: 'Under Stump’s landmark definition, a "Being" is any creature intelligent enough to grasp magical law and share responsibility in forming it. Wizards, goblins, house-elves, vampires, and hags all met this intellectual standard, earning representation in the Being Division. Yet passing the test did not mean every intelligent species wanted to sit in the same waiting room.',
            },
            {
              heading: 'Centaurs and Merpeople’s Protest',
              detail: 'Although Centaurs and Merpeople easily qualified as Beings under Stump’s rule, both proud nations flatly refused the classification. They objected strongly to being grouped alongside creatures like Hags and Vampires and insisted on managing their own affairs away from Ministry interference. At their explicit request, both were placed in the Beast Division.',
            },
            {
              heading: 'Creation of the Spirit Division',
              detail: 'One group remained furious with Stump’s draft: the ghosts. Appearing in protest, ghostly delegates argued it was tactless and inaccurate to classify them as living "Beings" when they were manifestly "Has-Beens." Grogan Stump wisely added a third category—the Spirit Division—giving ghosts their own respectful home in Ministry records.',
            },
          ],
          pitfall: {
            mistake: 'Assuming Centaurs sit in the Beast Division because they lack human-level intelligence.',
            correction: 'Centaurs qualify intellectually as Beings; they requested Beast status as a political protest against sharing a category with Hags and Vampires.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Open 1811 Hearing',
              command: '/me sets three parchment nameplates—Goblin, Centaur, and Ghost—across the front bench to reenact Grogan Stump’s 1811 hearing.',
            },
            {
              label: 'Record Division Choices',
              command: '/me checks students’ classification diagrams, questioning why Acromantulas or Leprechauns fall on one side of the 1811 line.',
            },
          ],
          activityTitle: 'The 1811 Ministry Hearing',
          setup: 'For three minutes, run a mini-hearing testing Grogan Stump’s 1811 definition on four very different magical groups.',
          steps: [
            'Place Goblins, Centaurs, Ghosts, and Acromantulas into Beings, Beasts, or Spirits—explaining the exact reason for each placement.',
            'Roleplay one brief statement from a Centaur envoy explaining why refusing Being status is an act of dignity, not ignorance.',
            'Note why intelligent creatures that cannot curb aggressive instincts (like Acromantulas) remain classified as Beasts despite speaking human language.',
          ],
          stretchChallenge: 'Debate how modern Ministry diplomats should respectfully consult Centaur herds despite their formal placement in the Beast Division.',
        },
        closing: {
          meCommands: [
            {
              label: 'Set Astrolabe Down',
              command: '/me sets the brass astrolabe gently beside the lectern and circles the year 1811 one last time on the board.',
            },
          ],
          reviewQA: [
            {
              question: 'In what year did Minister Grogan Stump establish the modern Being, Beast, and Spirit divisions?',
              answer: '1811.',
            },
            {
              question: 'Why did ghosts receive their own Spirit Division under Grogan Stump’s reform?',
              answer: 'They protested being lumped in with living "Beings," insisting they were "Has-Beens."',
            },
          ],
          homework: 'Draw a neat three-column classification diagram (Beings, Beasts, Spirits) with three accurate examples in each and a one-sentence rule beneath each heading.',
          takeaway: 'Grogan Stump’s 1811 law defined Beings by their capacity to understand and shape law, while respecting Centaur, Merperson, and Ghost requests for distinct divisions.',
        },
      },
      {
        id: 'hi-34-3',
        title: 'Medieval Cautionary Tales: Emeric, Uric & Elfric',
        canon: 'O.W.L. History Staples · Hubris & Eccentricity',
        opening: {
          meCommands: [
            {
              label: 'Chalk Three Epithets',
              command: '/me chalks three dramatic medieval nicknames side by side across the board: "THE EVIL," "THE ODDBALL," and "THE EAGER."',
            },
            {
              label: 'Hold Velvet Hat',
              command: '/me lifts a comical purple plush hat ringed with dangling silk ribbons to stand in for Uric the Oddball’s infamous headwear.',
            },
          ],
          hook: 'Every O.W.L. student eventually hits a wall trying to tell medieval wizards apart—especially when all three names start with a vowel and sound like tongue-twisters. Yet behind those rhyming nicknames sit three unforgettable cautionary tales: a ruthless tyrant brought down by hubris, an eccentric researcher undone by a poisonous birdsong, and a rebel who sparked an infamous uprising. Tonight we lock Emeric, Uric, and Elfric into your memory for good.',
          context: 'Third- and fourth-years constantly lose easy O.W.L. marks by mixing up Emeric the Evil with Elfric the Eager—so mastering their distinct stories now saves headaches in fifth year.',
          warmupPrompt: {
            question: 'What bizarre headpiece did Uric the Oddball famously mistake for a badger-fur cap?',
            answer: 'A live jellyfish, which he wore as a hat.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Link Duel Rivals',
              command: '/me draws a crossed-wands icon between "Emeric the Evil" and "Egbert the Egregious" on the left side of the board.',
            },
            {
              label: 'Sketch Fwooper Cage',
              command: '/me sketches a small ornate birdcage beside Uric’s name and adds jagged musical notes radiating outward.',
            },
          ],
          points: [
            {
              heading: 'Emeric the Evil’s Tyranny',
              detail: 'Active during the early Middle Ages, Emeric the Evil was a short-lived yet exceptionally vicious Dark wizard who terrorized southern England. Armed with the notorious Elder Wand, he slaughtered rivals and intimidated entire villages before hubris overtook him. His reign ended abruptly when another wizard, Egbert the Egregious, bested and slew him in a fierce duel.',
            },
            {
              heading: 'Uric the Oddball’s Madness',
              detail: 'Uric the Oddball earned immortality in textbooks through sheer, baffling eccentricity—most famously sleeping in a room filled with fifty pet augureys and wearing a jellyfish as a hat. Determined to prove that listening to a Fwooper’s song benefited mental health, he listened without a Silencing Charm for three straight months. By the end, Uric marched into the Wizards’ Council wearing nothing but a toupee—actually a dead badger.',
            },
            {
              heading: 'Elfric the Eager’s Uprising',
              detail: 'Easily confused in hurried notes with Emeric, Elfric the Eager led a notorious medieval rebellion remembered across O.W.L. revision guides. Unlike Uric’s harmless absurdity, Elfric’s uprising pitted restless wizards against established authority and disrupted entire regions of Britain. Examiners love pairing Emeric and Elfric on short-answer papers precisely to catch careless reading.',
            },
            {
              heading: 'Lessons for Researchers',
              detail: 'Taken together, these three lives show two opposing perils of unchecked magic: ruthless violence and reckless curiosity. Emeric proved no dark wand guarantees invincibility against a determined challenger, while Uric became a warning to every magical researcher who ignores safety charms. Even eccentric comedy leaves serious lessons in wizarding history.',
            },
          ],
          pitfall: {
            mistake: 'Mixing up Emeric the Evil (duelled Egbert the Egregious) with Elfric the Eager (led a medieval uprising).',
            correction: 'Tie the letters together: EmeRic terrorized southern England until EgbeRt slew him; Elfric the Eager led the rebellion.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Deal Clue Cards',
              command: '/me fans out six crisp parchment clue cards face down across the desk for a rapid-fire medieval matching round.',
            },
            {
              label: 'Time Rapid Match',
              command: '/me taps the desk lightly with his wand tip every fifteen seconds as pairs race to match clues to the right wizard.',
            },
          ],
          activityTitle: 'Medieval Identity Snap',
          setup: 'Run a brisk three-minute matching drill separating Emeric, Uric, and Elfric without peeking at your textbook.',
          steps: [
            'Listen to six one-line clues read aloud—including "jellyfish hat," "duelled Egbert," "three months of Fwooper song," "southern England," "badger toupee," and "medieval uprising"—and tag each with the right wizard.',
            'Write one memory trick with your partner to keep Emeric the Evil, Egbert the Egregious, and Elfric the Eager permanently distinct.',
            'Answer in one crisp sentence what Uric’s Fwooper experiment teaches modern Hogwarts researchers about magical safeguards.',
          ],
          stretchChallenge: 'Recall why wizards today are legally required to renew Silencing Charms on pet Fwoopers every single month.',
        },
        closing: {
          meCommands: [
            {
              label: 'Tuck Plush Hat',
              command: '/me sets the ridiculous purple hat back inside its trunk and wipes the three nicknames cleanly off the board.',
            },
          ],
          reviewQA: [
            {
              question: 'Who finally defeated Emeric the Evil in a duel after his reign of terror in southern England?',
              answer: 'Egbert the Egregious.',
            },
            {
              question: 'What lesson does Uric the Oddball’s three-month Fwooper experiment teach magical researchers?',
              answer: 'Never ignore established magical safety charms (like Silencing Charms on Fwoopers) out of stubborn pride or eccentricity.',
            },
          ],
          homework: 'Complete a one-page match-up sheet linking Emeric, Egbert, Uric, and Elfric to their dates, deeds, and cautionary morals.',
          takeaway: 'Emeric the Evil, Uric the Oddball, and Elfric the Eager remain O.W.L. staples because they illustrate the twin perils of violent hubris and unguarded magical eccentricity.',
        },
      },
      {
        id: 'hi-34-4',
        title: 'The Giant Wars & Mountain Exile',
        canon: 'Magical Creature History · Mountain Colonies',
        opening: {
          meCommands: [
            {
              label: 'Tap Mountain Ridge',
              command: '/me taps a jagged ring of northern European mountain peaks drawn in charcoal across a sprawling parchment wall map.',
            },
            {
              label: 'Set Heavy Stone',
              command: '/me sets a fist-sized piece of rough grey granite onto the lectern to stand for the desolate highland camps of exiled Giants.',
            },
          ],
          hook: 'Long ago, nearly a hundred distinct tribes of Giants roamed valleys across Britain and Europe—yet today, only a dwindling handful survive huddled in bitter northern mountains. Most students assume wizards simply chased them away, when in truth Giants fought devastating wars both against Aurors and against one another. Tonight we examine the Giant Wars and why sending a diplomatic envoy into a mountain colony is among the deadliest assignments in Ministry history.',
          context: 'For third- and fourth-years moving into international wizarding politics, understanding Giant culture explains why peaceful diplomacy fails so quickly when dark powers come offering blood.',
          warmupPrompt: {
            question: 'What title does the ruling chieftain of a Giant tribe hold?',
            answer: 'The Gurg.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Decline Curve',
              command: '/me draws a steep downward chalk line labeled "c. 100 Tribes -> Handful Left" across the corner of the slate.',
            },
            {
              label: 'Sketch Envoy Camp',
              command: '/me circles a tiny camp symbol below the mountain ridge to show how wizards must wait outside a colony before dawn.',
            },
          ],
          points: [
            {
              heading: 'Wars Without and Within',
              detail: 'For centuries, Giant populations plummeted not only from bitter clashes with Auror forces, but also from ferocious bloodshed between rival Giant tribes. Possessing colossal strength and fierce territorial pride, warring tribes tore each other apart across Europe. By the modern era, their numbers had shrunk to a fragile fraction of what they once were.',
            },
            {
              heading: 'Exile to Bleak Mountains',
              detail: 'Defeated and hunted after the Giant Wars—especially following alliances with Dark wizards—surviving tribes retreated into remote, freezing mountain valleys far north of Britain. Packing dozens of restless Giants from hostile clans into cramped rock bowls only bred fresh resentment and infighting. Life in exile stayed harsh, hungry, and unforgiving.',
            },
            {
              heading: 'Rule of the Gurg',
              detail: 'Every Giant colony obeys a supreme chieftain known as the Gurg, who rules through sheer physical dominance and intimidation. Because leadership passes violently whenever a challenger strikes the Gurg down in combat, treaties signed on Monday can be torn apart by Wednesday. Diplomatic memory lasts only as long as the current Gurg survives.',
            },
            {
              heading: 'Perils of Giant Diplomacy',
              detail: 'Ministry envoys—or seasoned wizarding negotiators—must approach colonies slowly at dawn, bearing striking magical gifts such as Gubraithian everlasting fire rather than weapons. Even then, an envoy can only speak briefly before retreating to the ridges while the Gurg sleeps, lest bored warriors attack. Dark wizards often exploit this volatility by promising Giants freedom to rampage.',
            },
          ],
          pitfall: {
            mistake: 'Assuming Giant colonies work like Goblin banks or Centaur herds with stable, long-term councils.',
            correction: 'Giant leadership under a Gurg changes through sudden violence, making sustained diplomacy far harder and more dangerous.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Stage Mountain Parley',
              command: '/me clears a wide space in front of the chalkboard to represent the rocky valley rim overlooking a Giant colony.',
            },
            {
              label: 'Test Gift Strategy',
              command: '/me narrows his eyes critically as student envoys pitch what gifts and promises they would offer a suspicious Gurg.',
            },
          ],
          activityTitle: 'The Gurg’s Dawn Parley',
          setup: 'For three minutes, plan a realistic diplomatic mission to a northern mountain colony during rising tensions across Europe.',
          steps: [
            'Compare why negotiating with a Goblin spokesperson at Gringotts follows strict rules, whereas approaching a Giant Gurg risks sudden attack.',
            'Choose one thoughtful magical gift (such as everlasting fire or enchanted metalwork) and explain why brute threats or shiny trinkets fail.',
            'Draft a two-sentence opening greeting that shows respect without inviting a lethal brawl—and note when your envoys must withdraw for safety.',
          ],
          stretchChallenge: 'Explain why promises of territory and revenge make Giants vulnerable to Dark wizard recruiters compared to Ministry offers of quiet peace.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Mountain Map',
              command: '/me rolls up the charcoal map of northern Europe and lifts the slab of granite back onto its shelf.',
            },
          ],
          reviewQA: [
            {
              question: 'What two forces combined to shrink Giant numbers so dramatically over the centuries?',
              answer: 'Conflicts with wizarding Aurors alongside ferocious territorial warfare among rival Giant tribes themselves.',
            },
            {
              question: 'Why must envoys re-establish trust almost from scratch whenever a colony’s Gurg changes?',
              answer: 'Because a new Gurg takes power violently and feels no obligation to honor deals struck by a slain predecessor.',
            },
          ],
          homework: 'Write four inches of parchment explaining why diplomatic outreach to exiled Giant tribes demands patience, careful gifts, and constant caution.',
          takeaway: 'Driven into bleak northern mountains by external wars and internal tribal bloodshed, Giants remain perilous to negotiate with under the volatile rule of a Gurg.',
        },
      },
      {
        id: 'hi-34-5',
        title: 'The 1637 Werewolf Code of Conduct',
        canon: 'Ministry Legislative History · Failed Self-Policing',
        opening: {
          meCommands: [
            {
              label: 'Show Stamped Code',
              command: '/me holds up a mocked-up 1637 parchment decree stamped squarely across its middle with bold crimson ink reading "FAILED."',
            },
            {
              label: 'Chalk Full Moon',
              command: '/me draws a hollow white circle representing a full moon beside the year 1637 on the slate.',
            },
          ],
          hook: 'On parchment, the 1637 Werewolf Code of Conduct sounded neat, orderly, and reassuring to frightened officials: every werewolf in Britain simply had to sign a public register and promise to lock themselves safely away once a month. In reality, it collapsed on the very afternoon it was proclaimed—because almost nobody stepped forward to sign it. Tonight we uncover why well-intentioned laws shatter when lawmakers ignore prejudice and survival.',
          context: 'Third- and fourth-years preparing for O.W.L. civics questions will see this 1637 failure cited again and again as the textbook example of legislation undone by social stigma.',
          warmupPrompt: {
            question: 'What two things did the 1637 Werewolf Code of Conduct demand every werewolf do?',
            answer: 'Sign an official public register and lock themselves securely away at home every full moon.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Underline Blank Lines',
              command: '/me taps the empty signature lines along the bottom of the 1637 mock scroll to show how few names ever appeared.',
            },
            {
              label: 'Contrast Compassionate Reform',
              command: '/me chalks "1637 Register" on one side of the moon diagram and "Parish Aid & Shelters" on the other.',
            },
          ],
          points: [
            {
              heading: 'Ambition of the 1637 Code',
              detail: 'Alarmed by monthly attacks and rising panic during the early seventeenth century, the Wizards’ Council drafted the 1637 Werewolf Code of Conduct. Its authors imagined that polite self-policing would protect innocent villages without requiring costly Ministry patrols. Every afflicted witch or wizard was instructed to declare their status and secure themselves each lunar cycle.',
            },
            {
              heading: 'Why Nobody Signed',
              detail: 'The Code suffered from one glaring blind spot: registering publicly as a werewolf meant instant social ruin. Employers dismissed registered sufferers on sight, neighbors shunned their cottages, and families lost all income overnight. Faced with starvation or secrecy, virtually every werewolf chose to hide rather than sign a confession.',
            },
            {
              heading: 'Cycle of Mutual Fear',
              detail: 'Because frightened people hid their condition, they also avoided seeking safe wards, healing supplies, or fortified shelters before each full moon. Worse still, later discriminatory laws—such as harsh anti-werewolf employment bans—only deepened that underground isolation. Instead of reducing danger, punitive paperwork actually pushed vulnerable people further into the shadows.',
            },
            {
              heading: 'Textbooks’ Classic Lesson',
              detail: 'Nineteenth-century historians and O.W.L. examiners hold up 1637 as proof that laws written without empathy or practical support always fail in practice. Replacing punitive shaming with protected full-moon shelters and fair employment reduces wandering risks far more than parchment threat lists.',
            },
          ],
          pitfall: {
            mistake: 'Claiming the 1637 Code failed because werewolves preferred to stay dangerous.',
            correction: 'It failed because public registration guaranteed job loss and social exile, giving sufferers no realistic or safe way to comply.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lay Out Draft Parchment',
              command: '/me lays a clean sheet of blank legislative parchment across the front bench beside a pot of green correcting ink.',
            },
            {
              label: 'Review Policy Revisions',
              command: '/me leans over students’ drafts, challenging any rule that would still force an ordinary shopkeeper or clerk out of work.',
            },
          ],
          activityTitle: 'Rewrite the 1637 Statute',
          setup: 'For three minutes, your table serves as an emergency reform committee rewriting the doomed 1637 Code so people can actually follow it safely.',
          steps: [
            'Identify the exact trap inside the original 1637 pledge that kept honest sufferers from signing.',
            'Draft two practical guarantees—such as confidential Healer records, paid monthly leave, or secure Ministry-funded wards—that protect both neighbors and afflicted citizens.',
            'Explain in one crisp sentence how protected full-moon sanctuary succeeds where the 1637 Register failed.',
          ],
          stretchChallenge: 'Discuss why recurring reactionary bills banning werewolf employment predictably repeat the exact legislative mistakes of 1637.',
        },
        closing: {
          meCommands: [
            {
              label: 'Tuck Stamped Scroll',
              command: '/me folds the crimson-stamped 1637 decree inside its archive folder and erases the chalk full moon.',
            },
          ],
          reviewQA: [
            {
              question: 'Why did virtually no werewolves step forward to sign the 1637 Code of Conduct?',
              answer: 'Because admitting lycanthropy on a public register led directly to job loss, homelessness, and social ostracism.',
            },
            {
              question: 'What broad lesson do O.W.L. History papers draw from the failure of 1637?',
              answer: 'Legislation that relies on self-reporting without empathy, legal protection, or practical medical support inevitably collapses.',
            },
          ],
          homework: 'Write a four-inch critique evaluating the 1637 Werewolf Code and proposing two realistic safeguards that protect both citizens and sufferers.',
          takeaway: 'The 1637 Werewolf Code of Conduct collapsed on arrival because demanding public registration without protection against prejudice pushed sufferers deeper into hiding.',
        },
      },
      {
        id: 'hi-34-6',
        title: 'House-Elf Enslavement History & Emancipation Petitions',
        canon: 'Wizarding Social History · Ancient Manor Bindings',
        opening: {
          meCommands: [
            {
              label: 'Set Knitted Hat',
              command: '/me sets a slightly lopsided knitted wool hat gently onto the oak lectern, letting silence settle over the front row.',
            },
            {
              label: 'Point Downward Floor',
              command: '/me gestures lightly toward the stone floor beneath their boots, reminding the room of the vast kitchens humming far below.',
            },
          ],
          hook: 'Every feast you eat in the Great Hall appears on golden plates as if by magic—yet more than a hundred house-elves toil in the Hogwarts kitchens below our feet without a single Galleon in wages. Centuries ago, wealthy pure-blood families bound elves to ancestral manors so thoroughly that most wizards barely notice their servitude anymore. Tonight we examine the long history of house-elf bondage, why breaking a bond is so tangled, and why young reformers still challenge ancient custom.',
          context: 'Third- and fourth-years often first encounter house-elf labor around Hogwarts—making this the right moment to examine the social history behind wizarding privilege and reform.',
          warmupPrompt: {
            question: 'What single symbolic act by a master or mistress magically breaks a house-elf’s bond of servitude?',
            answer: 'Presenting the house-elf with a piece of clothing.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Manor Bond',
              command: '/me writes "Ancestral Manor Bond · Clothes = Freedom · Conditioning · Reform Petitions" in four descending steps.',
            },
            {
              label: 'Tap Kitchen Note',
              command: '/me taps an archival parchment note recording Helga Hufflepuff’s original sanctuary agreement for Hogwarts elves.',
            },
          ],
          points: [
            {
              heading: 'Centuries of Manor Bindings',
              detail: 'For hundreds of years, old wizarding families bound house-elves magically to ancestral estates, passing their unpaid labor down alongside silver and heirlooms. Elves possess formidable wandless magic of their own, yet ancient enchantments compel them to obey every command of their masters, even punishing themselves if they disobey. Helga Hufflepuff originally brought elves to Hogwarts to spare them cruel masters, though she never broke the custom of unpaid service.',
            },
            {
              heading: 'The Paradox of Clothes',
              detail: 'Under centuries-old magical law, presenting a house-elf with any garment—even a single discarded sock—snaps the ancestral binding immediately. Yet freedom offers no automatic pension, legal rights, or safe housing in a society that scorns unemployed elves. For haughty pure-blood estates, mistreating bound elves became a casual display of inherited power.',
            },
            {
              heading: 'Deep Psychological Conditioning',
              detail: 'Because generations of elves were raised to equate unpaid obedience with honor, many fiercely fear freedom as a mark of shame or exile. Deeply conditioned elves collapse in shame upon forced dismissal, whereas isolated free elves who choose wages still shock traditional peers. Understanding that conditioning explains why well-meaning shortcuts rarely work overnight.',
            },
            {
              heading: 'Grassroots Ethics & Early Petitions',
              detail: 'Throughout the eighteenth and nineteenth centuries, small groups of idealistic Hogwarts apprentices quietly debated why Helga Hufflepuff’s protective kitchen refuge coexisted beside harsh private manor customs. Though elders dismissed reform as eccentricity, quiet ethical questioning eventually challenges habits everyone else calls "normal."',
            },
          ],
          pitfall: {
            mistake: 'Assuming every house-elf eagerly welcomes being tricked into picking up stray socks.',
            correction: 'Generations of conditioning make sudden unwanted freedom terrifying to many elves; lasting reform requires consent, legal rights, and fair wages.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Place Reform Petition Ledger',
              command: '/me opens a mock society charter notebook beside the knitted wool hat for students to test reform proposals.',
            },
            {
              label: 'Hear Elf Perspectives',
              command: '/me nods thoughtfully as pairs weigh why Hogwarts kitchen elves take deep pride in service while fiercely fearing sudden dismissal.',
            },
          ],
          activityTitle: 'Reforming the Charter',
          setup: 'For three minutes, discuss why tricking kitchen elves with hidden clothes in house common rooms backfires—and how a reformer could win genuine trust.',
          steps: [
            'Explain in your pair why Hogwarts elves felt insulted rather than rescued when clothes were left hidden under rubbish.',
            'Contrast why one emancipated elf might seek paid wages while another suffers acute shame from forced dismissal under ancestral conditioning.',
            'Draft two realistic steps—such as fair-wage options, wand-safety protections, or days off—that empower elves without stripping their consent.',
          ],
          stretchChallenge: 'Consider why pure-blood households clung so fiercely to house-elf bondage even though house-elf magic often outperformed wizard charms.',
        },
        closing: {
          meCommands: [
            {
              label: 'Fold Knitted Hat',
              command: '/me folds the knitted wool hat neatly beside the oak lectern and closes the society ledger.',
            },
          ],
          reviewQA: [
            {
              question: 'What act breaks a house-elf’s magical bond to an ancestral family?',
              answer: 'Being presented with clothes by their master or mistress.',
            },
            {
              question: 'Why do most Hogwarts house-elves react with distress if handed unexpected garments without prior consent?',
              answer: 'Centuries of conditioning taught them to view dismissal with clothes as a shameful punishment rather than a gift.',
            },
          ],
          homework: 'Write a short social-history reflection explaining why lasting reform for house-elves requires legal protection and consent, not just tricking masters into dropping socks.',
          takeaway: 'Centuries of unpaid manor bondage and deep conditioning bound house-elves to wizarding pride until courageous reformers began challenging society to respect consent, wages, and dignity.',
        },
      },
      {
        id: 'hi-34-7',
        title: 'The Triwizard Tournament (1294)',
        canon: 'European Magical Diplomacy · Hogwarts, Beauxbatons & Durmstrang',
        opening: {
          meCommands: [
            {
              label: 'Chalk Three Crests',
              command: '/me draws the glowing outline of the Triwizard Cup flanked by the crests of Hogwarts, Beauxbatons, and Durmstrang.',
            },
            {
              label: 'Mark Three-School Circle',
              command: '/me traces three interlocking chalk crests across the lectern slate representing Hogwarts, Beauxbatons, and Durmstrang.',
            },
          ],
          hook: 'More than seven hundred years ago—circa 1294—Europe’s three largest magical schools invented a daring contest meant to turn distant rivals into lifelong friends. Champions faced perilous tasks for eternal glory and a gleaming cup, until the death toll mounted so high that even three fiercely proud Headmasters called a halt. Tonight we trace the Triwizard Tournament from its idealistic 1294 launch to its near-fatal 1792 suspension—and why those ancient safety debates still echo across Hogwarts halls in 1890.',
          context: 'Third- and fourth-years study why European school diplomacy collapsed in 1792 before protective tournament age wards existed.',
          warmupPrompt: {
            question: 'Which three European schools of magic compete in the Triwizard Tournament?',
            answer: 'Hogwarts, Beauxbatons Academy of Magic, and Durmstrang Institute.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk 1294–1792 Ledger',
              command: '/me writes "c. 1294 Founded · Quinquennial Cycle · 1792 Cockatrice Halt" across the top of the board.',
            },
            {
              label: 'Sketch Cockatrice Hazard',
              command: '/me chalks a dramatic feathered serpent beside 1792 to mark the escaped beast that ended the classic era.',
            },
          ],
          points: [
            {
              heading: 'Medieval Diplomacy Since 1294',
              detail: 'Established around 1294, the Triwizard Tournament rotated every five years among Hogwarts in Scotland, Beauxbatons in France, and Durmstrang in northern Europe. Rather than letting national rivalries harden into mistrust, students lived together for a school year and cheered one champion per school. For five centuries, it stood as Europe’s proudest monument to young magical diplomacy.',
            },
            {
              heading: 'Rising Toll and 1792 Suspension',
              detail: 'Because medieval tasks tested champions against wild beasts, dark waters, and lethal curses, casualties grew steadily over the centuries. The final straw came in 1792 during a task involving a captured Cockatrice, which broke loose and tore through the arena. All three Heads of school were injured, forcing Europe to suspend the Tournament indefinitely.',
            },
            {
              heading: 'Failed Revival Attempts',
              detail: 'Throughout the nineteenth and twentieth centuries, nostalgic ministries repeatedly tried to restart the Tournament, only to abandon plans when safety boards balked. Organizers faced a persistent dilemma: tame tasks bored crowds, while traditional tasks threatened underage students’ lives. Only cross-ministry supervision could bridge that gap.',
            },
            {
              heading: 'Dormancy & Unheeded Warnings',
              detail: 'Nearly a century after 1792, the Tournament remains officially suspended across Europe. Yet diplomats in the Department of International Magical Cooperation still debate whether strict entrant age boundaries and warded perimeter circles could ever make a safe revival possible.',
            },
          ],
          pitfall: {
            mistake: 'Forgetting why the Tournament was suspended in 1792 when explaining modern safety rules.',
            correction: 'The 1792 Cockatrice rampage—which injured all three school Heads—directly halted the Tournament because medieval bravery had outpaced safety.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Convene Safety Board',
              command: '/me sets three school crest cards along the lectern to convene a mock 1890 international safety committee.',
            },
            {
              label: 'Critique Task Designs',
              command: '/me leans forward to test each student committee’s planned task for both excitement and 1792-style hazards.',
            },
          ],
          activityTitle: 'International Safety Committee',
          setup: 'For three minutes, represent Hogwarts, Beauxbatons, and Durmstrang designing one thrilling yet survivable task that avoids a 1792 repeat.',
          steps: [
            'Recall why the 1792 Cockatrice disaster injured all three Heads and forced a two-century pause.',
            'Design one magical obstacle involving water, mazes, or puzzle creatures, plus two concrete safety measures (such as rescue Healers or age limits).',
            'Explain in one sentence why keeping the Tournament alive strengthens European unity beyond a single silver cup.',
          ],
          stretchChallenge: 'Design what magical age safeguard and Healer perimeter you would demand in 1890 if European Heads ever voted to revive the Tournament.',
        },
        closing: {
          meCommands: [
            {
              label: 'Erase Glowing Cup',
              command: '/me wipes the chalk Triwizard Cup cleanly away while leaving the three school names linked at the top.',
            },
          ],
          reviewQA: [
            {
              question: 'Which rampaging creature injured all three school Heads in 1792 and halted the Tournament?',
              answer: 'A Cockatrice.',
            },
            {
              question: 'Why did Hogwarts, Beauxbatons, and Durmstrang suspend the Triwizard Tournament indefinitely after 1792?',
              answer: 'An escaped Cockatrice injured all three school Heads during a chaotic task, halting the centuries-old contest indefinitely.',
            },
          ],
          homework: 'Draw a clean timeline from 1294 to the 1792 suspension and propose three mandatory safety reforms before any future revival.',
          takeaway: 'Founded circa 1294 for European unity, the Triwizard Tournament remains frozen since 1792 as a stern monument to champion safety.',
        },
      },
      {
        id: 'hi-34-8',
        title: 'Quidditch Ban Debates & Muggle Sightings',
        canon: 'Department of Magical Games and Sports · Secrecy Struggles',
        opening: {
          meCommands: [
            {
              label: 'Sketch Soaring Quaffle',
              command: '/me chalks a speeding Quaffle soaring high above a wide-eyed Muggle farmer leaning on his pitchfork.',
            },
            {
              label: 'Tap Stadium Plan',
              command: '/me unrolls a sprawling parchment blueprint dotted with Muggle-Repelling charm icons around a hundred-thousand-seat stadium.',
            },
          ],
          hook: 'Ask any broomstick fan what would happen if the Ministry banned Quidditch tomorrow, and they would think you had lost your mind—yet right after 1692, banning the sport came dangerously close to reality. Open-moor matches kept sending bright red Quaffles, Iron Bludgers, and diving Seekers straight across Muggle skylines. Tonight we look inside the Department of Magical Games and Sports to see how clever moorland wards—and an army of exhausted Obliviators—saved wizarding sport.',
          context: 'Third- and fourth-years cheer on House Quidditch pitches every season, so learning how closely your favorite game clashed with the Statute of Secrecy ties sport directly to O.W.L. civics.',
          warmupPrompt: {
            question: 'Why did Quidditch nearly face an outright Ministry ban immediately after 1692?',
            answer: 'Open-moor matches caused repeated Muggle sightings of flying players and enchanted balls, threatening the brand-new Statute of Secrecy.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Draw Dome Wards',
              command: '/me arches sweeping green chalk domes over the sketched stadium and writes "Muggle-Repelling + Portkeys" inside.',
            },
            {
              label: 'Note World Cup Scale',
              command: '/me chalks "World Cup Logistics · Advance Secrecy Prep" beside a calendar showing months of mooring and tent coordination.',
            },
          ],
          points: [
            {
              heading: 'Post-1692 Open-Moor Crises',
              detail: 'For centuries before secrecy, villages simply cleared a flat field or heath and cheered on local Quidditch sides in broad daylight. Once the 1692 Statute forbade displaying magic to Muggles, every high-flying Chaser or stray Bludger became an international security breach. Strict Ministry traditionalists seriously argued that banning Quidditch was safer than risking exposure.',
            },
            {
              heading: 'Official Moorland Pitches',
              detail: 'Rather than outlaw Britain’s beloved pastime, the Department of Magical Games and Sports carved out official deserted moorland pitches far from Muggle towns. Players faced stiff fines for flying near roads, while every official stadium received thick layers of Muggle-Repelling Charms. Any wandering hiker suddenly remembered an urgent dentist appointment and turned straight back down the hill.',
            },
            {
              heading: 'World Cup Logistics Nightmare',
              detail: 'Hiding an everyday club match is child’s play compared to concealing a Quidditch World Cup for one hundred thousand arriving witches and wizards. Organizers must stage staggered Portkeys, conceal sprawling campsites, and clear vast tracts of moorland months ahead of kickoff. Every wand spark, singing tent, or overeager merchant threatens the cover.',
            },
            {
              heading: 'Exhausted Obliviator Squads',
              detail: 'During every modern Quadrennial World Cup—not least after the disastrously wiped memories of the 1877 tournament—Ministry Obliviators remain stationed on permanent standby. Even one Muggle landowner spotting flamboyant wizard robes demands swift, humane Memory Charm cleanup.',
            },
          ],
          pitfall: {
            mistake: 'Assuming hiding a Quidditch World Cup works just like hiding a permanent street like Diagon Alley.',
            correction: 'World Cup stadiums require months of temporary Portkey scheduling, campsite camouflage, and constant Obliviator sweeps for massive moving crowds.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Open Operations Map',
              command: '/me spreads a numbered moorland sector map across the lectern showing two Muggle campsites just three miles away.',
            },
            {
              label: 'Audit Crowd Security',
              command: '/me taps red ink marks onto the map wherever student planners forget staggered Portkeys or Muggle dress codes.',
            },
          ],
          activityTitle: 'World Cup Secrecy Ops',
          setup: 'For three minutes, act as a Ministry crisis team preventing a repeat of the post-1692 ban during a massive championship.',
          steps: [
            'Explain why hiding one hundred thousand moving sports fans on a temporary moor is far trickier than shielding a permanent hidden village.',
            'Assign two jobs to your team: one managing Muggle-Repelling wards and staggered Portkeys, and one enforcing plain Muggle clothing at campsites.',
            'Craft one realistic cover story if a nearby Muggle hiker spots glowing green shamrock sparks above the treeline.',
          ],
          stretchChallenge: 'Discuss why banning Quidditch in the 1690s might actually have caused worse secrecy breaches by driving rogue matches underground.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll Stadium Blueprint',
              command: '/me rolls up the stadium blueprint cleanly and sets the chalk beside the sketch of the soaring Quaffle.',
            },
          ],
          reviewQA: [
            {
              question: 'How did the Ministry save Quidditch from being banned after 1692?',
              answer: 'By restricting matches to official deserted moorland pitches protected by heavy Muggle-Repelling wards and strict secrecy rules.',
            },
            {
              question: 'Why must thousands of arriving Quidditch spectators wear convincing Muggle travel attire near remote World Cup moorlands?',
              answer: 'To blend smoothly around Muggle farms and railways so Obliviators do not have to erase hundreds of roadside sightings.',
            },
          ],
          homework: 'Write a short secrecy logistics memo explaining three rules every Quidditch fan must follow to keep moorland matches safe from Muggle eyes.',
          takeaway: 'Protected moorland pitches, layered Muggle-Repelling wards, and tireless Obliviators saved Quidditch from a post-1692 ban—even when concealing 100,000 World Cup fans.',
        },
      },
      {
        id: 'hi-34-9',
        title: 'International Confederation of Wizards & Pierre Bonaccord',
        canon: 'Global Magical Governance · First Supreme Mugwump',
        opening: {
          meCommands: [
            {
              label: 'Chalk Supreme Title',
              command: '/me writes "SUPREME MUGWUMP" in crisp uppercase chalk across the top of a global map linking ministries worldwide.',
            },
            {
              label: 'Set Silver Gavel',
              command: '/me taps a small silver ceremonial gavel once onto the lectern to open an international session.',
            },
          ],
          hook: 'Every country has its own Ministry of Magic, yet a dragon does not stop at border posts—and neither does a breach of the Statute of Secrecy. That is why nations formed the International Confederation of Wizards, led by a figure bearing the unforgettable title of Supreme Mugwump. Yet its very first leader, French wizard Pierre Bonaccord, sparked an international uproar over an unlikely cause: protecting Trolls!',
          context: 'Third- and fourth-years need to look beyond Britain’s Ministry to see how global ICW treaties govern Hogwarts’s own world—an international assembly whose Supreme Mugwump sits atop global diplomatic law.',
          warmupPrompt: {
            question: 'What official title is held by the elected leader of the International Confederation of Wizards?',
            answer: 'Supreme Mugwump.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Circle Liechtenstein Rift',
              command: '/me circles tiny Liechtenstein on the European map and draws a sharp double-headed arrow toward France.',
            },
            {
              label: 'List ICW Duties',
              command: '/me writes "Statute Enforcement · Beast Reserves · Cross-Border Crime" in three tidy bullets beside the globe.',
            },
          ],
          points: [
            {
              heading: 'Birth of Global Coordination',
              detail: 'Created to unite separate national magical authorities under shared standards, the International Confederation of Wizards (ICW) oversees rules no single country can enforce alone. Whenever an enchanted storm, dark cartel, or secrecy breach crosses frontiers, the ICW steps in as a clearinghouse for treaties and diplomacy. Without it, a single careless nation could expose every witch and wizard on Earth.',
            },
            {
              heading: 'Pierre Bonaccord’s Contested Start',
              detail: 'The Confederation’s first Supreme Mugwump was the French wizard Pierre Bonaccord, chosen to shepherd early global cooperation. Almost immediately, Liechtenstein’s wizarding delegation contested his appointment in fury. Even at the dawn of international unity, regional pride and fierce local grievances threatened to splinter the assembly.',
            },
            {
              heading: 'The Mountain Troll Dispute',
              detail: 'Bonaccord enraged Liechtenstein by proposing a sweeping international ban on troll-hunting, arguing Trolls deserved humane protection. Because Liechtenstein was then plagued by fierce, aggressive mountain trolls rampaging through alpine passes, its delegates refused to disarm. The clash proved early global treaties only survive when lawmakers listen to local realities.',
            },
            {
              heading: 'Modern ICW Authority',
              detail: 'Centuries later, the ICW still upholds the International Statute of Secrecy, sanctions international Quidditch tournaments, and coordinates protected magical creature reserves. Distinguished statesmen—from founder Pierre Bonaccord onward—have worn the golden sash of Supreme Mugwump during global crises. National Ministers remain bound by ICW agreements whenever global concealment is at stake.',
            },
          ],
          pitfall: {
            mistake: 'Assuming Britain’s Ministry of Magic answers only to itself on dragon borders or secrecy breaches.',
            correction: 'Binding ICW treaties oblige every member Ministry to uphold global Statute rules, creature protections, and international sanctions.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Assign Envoy Seats',
              command: '/me places small country placards—France, Liechtenstein, Britain, and Brazil—across the four corners of the classroom.',
            },
            {
              label: 'Mediate Troll Treaty',
              command: '/me moves calmly between national delegations, reminding delegates to balance creature welfare with alpine village safety.',
            },
          ],
          activityTitle: 'The First ICW Summit',
          setup: 'For three minutes, resolve Pierre Bonaccord’s troll-hunting deadlock without splitting the brand-new International Confederation.',
          steps: [
            'One group speaks for Pierre Bonaccord’s ban on hunting Trolls; a second group speaks for Liechtenstein defending mountain passes from savage raids.',
            'Britain and Brazil weigh in on why breaking up the ICW over one dispute would endanger the global Statute of Secrecy.',
            'Propose one compromise—such as establishing guarded troll reserves away from alpine villages—that keeps Liechtenstein inside the Confederation.',
          ],
          stretchChallenge: 'Explain why an international body like the ICW can suspend or censure a national Ministry that covers up a dragon breach.',
        },
        closing: {
          meCommands: [
            {
              label: 'Set Gavel Down',
              command: '/me sets the silver gavel gently beside the global map and underlines "Supreme Mugwump" one final time.',
            },
          ],
          reviewQA: [
            {
              question: 'Who served as the ICW’s first Supreme Mugwump, and which country contested him?',
              answer: 'French wizard Pierre Bonaccord, whose appointment was contested by Liechtenstein.',
            },
            {
              question: 'Why did Liechtenstein’s delegation oppose Bonaccord’s proposed troll-hunting ban?',
              answer: 'Because their alpine region suffered frequent raids from aggressive mountain trolls.',
            },
          ],
          homework: 'Sketch a brief ICW overview chart showing the Supreme Mugwump at the top and three core international duties beneath.',
          takeaway: 'Led by its Supreme Mugwump since Pierre Bonaccord’s contested troll-ban summit, the ICW binds national ministries together to enforce secrecy and cross-border treaties.',
        },
      },
      {
        id: 'hi-34-10',
        title: 'British-French Wizarding Relations',
        canon: 'European Diplomatic History · Nicolas Flamel & Anglo-French Treaties',
        opening: {
          meCommands: [
            {
              label: 'Place Flamel Portrait',
              command: '/me sets a framed parchment portrait of French alchemist Nicolas Flamel right beside a silk crest of Beauxbatons Academy.',
            },
            {
              label: 'Trace English Channel',
              command: '/me draws a swooping dotted arrow across the English Channel on the slate between London and southern France.',
            },
          ],
          hook: 'Students often assume British and French wizards only meet once a decade to boo each other across a Quidditch pitch or trade glares at a Triwizard banquet. Yet look closer at the Channel: for more than six centuries, British and French scholars, Ministries, and Healers have depended on one another to survive wars and keep dragons out of sight. Tonight we trace a partnership built on alchemy, treaties, and playful school rivalry.',
          context: 'As third- and fourth-years wrap up O.W.L.-foundation international history, seeing how friendly rivalries mask deep diplomatic trust sharpens how you read wizarding alliances.',
          warmupPrompt: {
            question: 'Which legendary fourteenth-century French alchemist strengthened scholarly ties between Paris and London?',
            answer: 'Nicolas Flamel, creator of the Philosopher’s Stone.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Link Scholars Together',
              command: '/me writes "Paris Academy + Hogwarts · Since 14th Century" under a shared chalk arch labeled "Alchemy & Trust."',
            },
            {
              label: 'Note Joint Patrols',
              command: '/me ticks off "Channel Smuggling · Beast Reserves · Wartime Aid" along the Channel line.',
            },
          ],
          points: [
            {
              heading: 'Flamel and Cross-Channel Scholarship',
              detail: 'Born in fourteenth-century France, Nicolas Flamel crafted the legendary Philosopher’s Stone alongside his wife Perenelle, achieving extraordinary longevity across five centuries. Even in 1890, English and French alchemists alike revere the Flamels’ quiet letters and shared transmutation notes.',
            },
            {
              heading: 'Shared Statute Enforcement',
              detail: 'Because only twenty-one miles of sea separate Dover from Calais, a careless flying carpet or escaped dragon on one shore threatens both nations within the hour. British and French Ministries therefore coordinate tightly on customs inspections, illegal beast trafficking, and coastal Obliviator patrols. Keeping the Channel quiet protects both countries’ secrecy.',
            },
            {
              heading: 'Beauxbatons and Friendly Rivalry',
              detail: 'Culturally, British and French wizards love trading sharp remarks over everything from weather and soup to Quidditch tactics. Beauxbatons students arriving in powder-blue silk famously shiver at Scottish drafts while Hogwarts students scoff at delicate ice sculptures. Yet beneath that teasing sits centuries of shared Triwizard history and mutual respect.',
            },
            {
              heading: 'Wartime Solidarity Against Tyranny',
              detail: 'Through centuries of cross-Channel treaties, magical diplomats have coordinated Channel broom patrols, shared Beauxbatons-Hogwarts alchemy treatises, and protected fragile coastline wards together. Friendly sporting banter always yields smoothly to mutual treaty aid whenever storms gather.',
            },
          ],
          pitfall: {
            mistake: 'Mistaking playful Triwizard or Quidditch banter between Hogwarts and Beauxbatons for genuine national hostility.',
            correction: 'Beneath lighthearted cultural teasing, Britain and France share vital alchemical scholarship, Channel security treaties, and wartime loyalty.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Pair Two Ministries',
              command: '/me hands each desk pair one Channel crisis card marked either "London Ministry" or "Paris Ministry."',
            },
            {
              label: 'Review Joint Dispatch',
              command: '/me walks down the center aisle checking that students drop sporting teasing immediately when a secrecy crisis hits the coast.',
            },
          ],
          activityTitle: 'Channel Crisis Dispatch',
          setup: 'For three minutes, act as British and French Ministry liaisons handling an emergency mid-Channel sighting together.',
          steps: [
            'Respond to the scenario: an illegal enchanted carpet carrying baby Antipodean Opaleyes has blown off course midway between Calais and Dover.',
            'Each envoy names one action their Ministry takes immediately (French trackers tracing launch, British Obliviators clearing coastal shipping lanes).',
            'Identify one historical tradition—from Flamel’s scholarly correspondence to joint Channel patrols—that proves cross-Channel trust works.',
          ],
          stretchChallenge: 'Explain how Beauxbatons and Hogwarts exchanges help young diplomats learn to cooperate before a real crisis strikes.',
        },
        closing: {
          meCommands: [
            {
              label: 'Pack Flamel Portrait',
              command: '/me slips Nicolas Flamel’s portrait carefully back beside the Beauxbatons crest and wipes the Channel diagram away.',
            },
          ],
          reviewQA: [
            {
              question: 'Why is strict British-French coordination essential for upholding the Statute of Secrecy?',
              answer: 'Because the English Channel is narrow enough that smugglers, rogue beasts, or broom sightings quickly affect both nations’ skies.',
            },
            {
              question: 'How do playful rivalries like the Triwizard Tournament relate to wartime British-French alliances?',
              answer: 'They reflect healthy cultural pride on the surface while reinforcing deep personal friendships that hold firm during war.',
            },
          ],
          homework: 'Write a short essay explaining how shared alchemical scholarship and joint Channel patrols sustain peaceful Anglo-French magical ties.',
          takeaway: 'From medieval alchemists to joint Channel patrols, British-French wizarding diplomacy turns friendly rivalry into enduring alliance.',
        },
      },
    ],
    y57: [
      {
        id: 'hi-57-1',
        title: 'Artemisia Lufkin (1798) & Wizarding Diplomacy',
        canon: 'Ministry History · First Witch Elected Minister (1798–1811)',
        opening: {
          meCommands: [
            {
              label: 'Pin Lufkin 1798 Proclamation',
              command: '/me unrolls an illuminated Ministry archive scroll bearing the silver seal "ARTEMISIA LUFKIN — 1798" over the lectern',
            },
            {
              label: 'Set Quidditch Treaty Map',
              command: '/me lays a tarnished brass map compass atop an 1811 European Quidditch World Cup hospitality charter',
            },
          ],
          hook: 'When Artemisia Lufkin walked up the Wizengamot steps in 1798 to take the oath as Britain’s very first female Minister for Magic, several stiff-necked old warlocks walked straight out of the chamber in protest. Yet within a decade she had forged Britain’s first Department of International Magical Cooperation, quieted cross-border smuggling, and persuaded fierce rivals from Transylvania to Peru to play the 1811 Quidditch World Cup cleanly on British turf! Tonight N.E.W.T. historians trace how diplomacy reshaped the Ministry.',
          context: 'At N.E.W.T. level, studying Artemisia Lufkin’s landmark tenure (1798–1811) shows how institutional reform and patient foreign diplomacy stabilize wizarding Britain.',
          warmupPrompt: {
            question: 'Which enduring Ministry department did Minister Artemisia Lufkin pioneer shortly after taking office in 1798?',
            answer: 'The Department of International Magical Cooperation.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk 1798 Reform Pillars',
              command: '/me writes three diplomatic pillars across the slate: "DEPARTMENT BUILDING · ELDER RESISTANCE · 1811 CUP DIPLOMACY"',
            },
          ],
          points: [
            {
              heading: 'Breaking the 1798 Wizengamot Barrier',
              detail: 'Despite witches exercising full magic and Hogwarts leadership since the Founders, ninety years of post-1707 Ministers had been exclusively wizards. Born in Hufflepuff and trained inside diplomatic archives, Artemisia Lufkin overcame sharp conservative walkouts through unflappable procedural mastery.',
            },
            {
              heading: 'International Magical Cooperation',
              detail: 'Prior to 1798, British envoys handled foreign potion bans, wand-wood tariffs, and dragon disputes haphazardly through ad-hoc owls. Lufkin established the permanent Department of International Magical Cooperation—building formal translator pools, treaty clerks, and shared Secrecy coordination across Europe.',
            },
            {
              heading: 'Securing the 1811 Quidditch World Cup',
              detail: 'Hosting a World Cup requires delicate security agreements across dozens of proud Ministries terrified of Muggle sightings. Lufkin’s tireless quiet lobbying persuaded reluctant foreign delegates to trust Britain’s Concealment charms—making the 1811 tournament a triumphant showcase.',
            },
            {
              heading: 'Resigning With Principles Intact (1811)',
              detail: 'Serving thirteen exhausting years until 1811, Lufkin left a stronger, fairer Ministry framework behind her without ever pandering to extremist prejudice. Her portrait still reminds senior officials that soft-spoken persistence outlasts chamber shouting.',
            },
          ],
          pitfall: {
            mistake: 'Assuming the Department of International Magical Cooperation existed automatically alongside the 1707 founding of the Ministry.',
            correction: 'Trace it directly to Artemisia Lufkin’s landmark tenure after 1798—nearly a full century after the Ministry itself formed.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Distribute 1798 Walkout Notes',
              command: '/me slides archival copies of a fictional 1798 Wizengamot walkout petition across senior seminar tables',
            },
            {
              label: 'Moderate Treaty Bargaining',
              command: '/me paces the floor acting as a skeptical Continental delegate demanding proof of British Secrecy guarantees for 1811',
            },
          ],
          activityTitle: '1811 World Cup Diplomatic Envoy Table',
          setup: 'Acting as Artemisia Lufkin’s newly appointed International Cooperation clerks in 1810, spend three minutes answering three sharp objections from skeptical European envoys.',
          steps: [
            'Draft one calm reply assuring a continental delegate that British Unplottability and Muggle-Repelling domes will shelter a 100,000-wizard moor safely.',
            'Explain in two sentences why creating a permanent Ministry diplomacy office beats trusting emergency owls during cross-Channel creature disputes.',
            'Identify the exact leadership trait that helped Lufkin outwork traditionalist Wizengamot walkouts without triggering civil fracture.',
          ],
          stretchChallenge: 'Compare Lufkin’s institutional diplomacy with Pierre Bonaccord’s early 17th-century Confederation reforms—noting one recurring European tension.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll 1798 Archive Scroll',
              command: '/me secures the Artemisia Lufkin scroll cleanly with yellow-and-black ribbon and sets the treaty compass aside',
            },
          ],
          reviewQA: [
            {
              question: 'Who became Britain’s first female Minister for Magic, and in what year did her term begin?',
              answer: 'Artemisia Lufkin, elected in 1798 (serving until 1811).',
            },
            {
              question: 'What major international sporting triumph crowned her diplomatic work before stepping down in 1811?',
              answer: 'Winning agreement for Britain to host the 1811 Quidditch World Cup.',
            },
          ],
          homework: 'Write a concise constitutional assessment explaining why Artemisia Lufkin’s creation of the International Cooperation department permanently modernized the Ministry.',
          takeaway: 'Steady institutions outlast loud prejudice—Artemisia Lufkin turned skepticism into lasting international cooperation.',
        },
      },
      {
        id: 'hi-57-2',
        title: 'Founding of the Ministry of Magic (1707)',
        canon: 'Ministry Constitutional History · Ulick Gamp',
        opening: {
          meCommands: [
            {
              label: 'Chalk 1707 Charter',
              command: '/me writes "1707 · ULICK GAMP" squarely atop a branching chalk diagram of the British Ministry of Magic.',
            },
            {
              label: 'Contrast Two Dates',
              command: '/me taps "c. 990 Hogwarts" on the left and "1707 Ministry" on the right to fix seven centuries of distance in students’ minds.',
            },
          ],
          hook: 'Students spend years complaining about Ministry red tape as if the Ministry of Magic rose out of the mists alongside Merlin—yet Hogwarts is more than seven hundred years older than Whitehall’s underground halls. In truth, the British Ministry of Magic was born in 1707 out of sheer panic: fifteen years after the 1692 Statute of Secrecy, the loose old Wizards’ Council was cracking under the strain of hiding an entire nation. Tonight we trace how Ulick Gamp forged modern Ministry government—and why its founding priority was law enforcement.',
          context: 'At N.E.W.T. level, constitutional history requires knowing not just who Ulick Gamp was, but why the pressures of 1692 forced Britain to invent a permanent civil service in 1707.',
          warmupPrompt: {
            question: 'Which older governing assembly did the British Ministry of Magic formally replace in 1707?',
            answer: 'The Wizards’ Council.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Circle DMLE Root',
              command: '/me circles "Department of Magical Law Enforcement" in bright blue chalk right beneath Ulick Gamp’s name.',
            },
            {
              label: 'Trace Statute Pressure',
              command: '/me draws thick arrows linking "1692 Secrecy" to "1707 Bureaucracy" to show cause and effect.',
            },
          ],
          points: [
            {
              heading: 'Collapse of the Wizards’ Council',
              detail: 'Once the International Statute of Wizarding Secrecy went into force in 1692, Britain’s informal Wizards’ Council proved hopelessly inadequate. Coordinating Memory Charms, concealing magical beasts, and policing rogue broom flights required salaried officials rather than occasional summit meetings. By the turn of the eighteenth century, hiding society demanded permanent institutions.',
            },
            {
              heading: 'Ulick Gamp’s First Term',
              detail: 'Established in 1707, the brand-new Ministry of Magic appointed Ulick Gamp—formerly the final Chief Warlock of the Wizards’ Council—as Britain’s first Minister for Magic. Stepping into a frightened, newly hidden community, Gamp faced the daunting task of uniting suspicious regional families under one authority. His steady leadership prevented early secrecy fractures from tearing the realm apart.',
            },
            {
              heading: 'Birth of the DMLE',
              detail: 'Gamp’s most enduring institutional legacy was founding the Department of Magical Law Enforcement (DMLE). Knowing that Dark witches and reckless secrecy breakers would exploit the transition, he created trained officers to enforce statutes fairly and maintain public confidence. Every Auror, Hit Wizard, and Improper Use of Magic clerk still operates inside the framework Gamp built.',
            },
            {
              heading: 'Seven Centuries Younger Than Hogwarts',
              detail: 'Because the Ministry appeared in 1707—over seven hundred years after Hogwarts opened circa 990 AD—the castle retained fierce traditional autonomy. Tension between Hogwarts Headmasters and ambitious Ministers for Magic traces straight back to the fact that the school predated the state by centuries. N.E.W.T. constitutional essays hinge on remembering that timeline.',
            },
          ],
          pitfall: {
            mistake: 'Assuming the Ministry of Magic already existed in medieval Britain or before Hogwarts.',
            correction: 'The Ministry was founded in 1707 under Ulick Gamp specifically to enforce the 1692 Statute of Secrecy—over 700 years after Hogwarts.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lay Out 1707 Org Chart',
              command: '/me spreads a blank 1707 organizational scroll across the table bearing only Ulick Gamp’s seal at the top.',
            },
            {
              label: 'Question Cabinet Priorities',
              command: '/me paces slowly behind the seminar chairs, challenging students to justify why Law Enforcement outranked Games or Trade in 1707.',
            },
          ],
          activityTitle: 'Ulick Gamp’s First Cabinet',
          setup: 'For three minutes, sit as Ulick Gamp’s 1707 transition team choosing which three departments Britain must fund first after the Wizards’ Council.',
          steps: [
            'Defend why the Department of Magical Law Enforcement (DMLE) was the single most urgent pillar in 1707.',
            'Choose two additional priorities (such as Magical Accidents/Obliviators or Magical Creatures) and tie each directly back to enforcing the 1692 Statute.',
            'Explain in one crisp sentence why Hogwarts’s 990 AD heritage limited how far early Ministers could interfere inside the castle.',
          ],
          stretchChallenge: 'Consider how the 1707 move underground (eventually beneath Whitehall) reshaped British wizarding politics for the next three centuries.',
        },
        closing: {
          meCommands: [
            {
              label: 'Roll 1707 Chart',
              command: '/me rolls up the 1707 organizational scroll and wipes the branching Ministry diagram cleanly from the slate.',
            },
          ],
          reviewQA: [
            {
              question: 'Who served as Britain’s very first Minister for Magic in 1707?',
              answer: 'Ulick Gamp.',
            },
            {
              question: 'What crucial Ministry department stands as Ulick Gamp’s greatest institutional legacy?',
              answer: 'The Department of Magical Law Enforcement (DMLE).',
            },
          ],
          homework: 'Write a concise constitutional profile of Ulick Gamp explaining how the 1692 Statute forced the 1707 creation of the Ministry.',
          takeaway: 'Born in 1707 out of the pressure to enforce the 1692 Statute, the Ministry of Magic under Ulick Gamp stabilized hidden Britain through the newly forged DMLE.',
        },
      },
      {
        id: 'hi-57-3',
        title: 'Azkaban’s Founding (1718): Ekrizdis to Damocles Rowle',
        canon: 'Penal History · Unplottable Fortress & Diggory Inquiry',
        opening: {
          meCommands: [
            {
              label: 'Unroll North Sea Fortress Sketch',
              command: '/me pins a bleak charcoal elevation of a triangular stone sea-fortress rising out of foaming grey North Sea waves',
            },
            {
              label: 'Place Black Prisoner Ledger',
              command: '/me sets a heavy iron-clasped historical Azkaban inquiry ledger squarely beside the lectern candle',
            },
          ],
          hook: 'Long before any Ministry warrant ever sent a convicted warlock across icy waters, an Unplottable North Sea island held a dark sorcerer named Ekrizdis whose twisted experiments bred horrors Ministry officers later could scarcely bear to name. When Aurors finally dismantled his concealment wards in the early eighteenth century, horrified investigators wanted to seal the island forever—until an authoritarian Minister asked a darker question in 1718: why build new prisons when dread itself guards free of charge?',
          context: 'Fifth- through seventh-years confront the grim moral compromise behind Britain’s infamous prison—weighing Damocles Rowle’s cold 1718 bargain against Eldritch Diggory’s reform warning.',
          warmupPrompt: {
            question: 'What tragic consequence forced eighteenth-century reformers like Eldritch Diggory to question housing human prisoners inside Azkaban?',
            answer: 'Continuous exposure to Dementors drove prisoners swiftly into despair, starvation, and irreversible madness—often turning punishment into silent torture.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chart Three Penal Eras',
              command: '/me writes "EKRIZDIS LAIR -> 1718 ROWLE CONVERSION -> 1733 DIGGORY COMMITTEE" across the chalkboard',
            },
          ],
          points: [
            {
              heading: 'Ekrizdis’s North Sea Horror',
              detail: 'Unplottable and concealed from wizarding maps for generations, Azkaban originally served as the fortress of Ekrizdis—a dark wizard who lured Muggle sailors ashore for grotesque torture. When he died and his wards decayed, Ministry investigators found teeming Dementors festering inside dark corridors.',
            },
            {
              heading: 'Damocles Rowle’s 1718 Bargain',
              detail: 'Rather than purge the fortress or build costly mainland dungeons near Muggle towns (risking Secrecy breaches whenever Dark wizards escaped), newly elected hardline Minister Damocles Rowle insisted on converting Azkaban into Britain’s official prison in 1718—using Dementors as unpaid, inescapable jailers.',
            },
            {
              heading: 'Eldritch Diggory’s Reform Alarm',
              detail: 'When humane Minister Eldritch Diggory actually toured Azkaban during the 1730s–1740s, he emerged shaken to the bone by inmates wasting away in mute hopelessness and cemetery mounds rising beside the cliffs. His commission sought an island free of Dementors—until sudden Dragon Pox claimed Diggory before reforms passed.',
            },
            {
              heading: 'Unanswered Legacy Through 1890',
              detail: 'Because Dementors demanded no salaries and threatened mainland terror if evicted from the island fortress, successive nineteenth-century Ministers left Azkaban standing as an uneasy truce. History forces N.E.W.T. citizens to ask when convenience crosses into cruelty.',
            },
          ],
          pitfall: {
            mistake: 'Assuming Azkaban was always built intentionally by the 1707 Ministry of Magic as an official courthouse dungeon.',
            correction: 'Remember Ekrizdis built the dark lair first; Damocles Rowle controversially repurposed it as Britain’s prison only in 1718.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Read Diggory Inquiry Excerpt',
              command: '/me holds up a parchment summary of Eldritch Diggory’s 1740 committee report questioning Dementor custody',
            },
            {
              label: 'Moderate Penal Ethics Debate',
              command: '/me moves between senior desks challenging defenders of security to answer the despair and madness toll',
            },
          ],
          activityTitle: 'The 1740 Azkaban Reform Committee',
          setup: 'Imagine sitting on Minister Eldritch Diggory’s reform committee in 1740 after inspecting the North Sea island firsthand. Take three minutes to weigh security against humane justice.',
          steps: [
            'Identify the two practical security fears (mainland breakout Secrecy risk and Dementor retaliation) that stopped timid Ministers from closing Azkaban.',
            'Explain clearly why Dementor guarding violates humane justice even for guilty convicts.',
            'Draft one realistic alternative safeguarding both Statute Secrecy and human sanity—such as charmed island auror patrols instead of soul-draining creatures.',
          ],
          stretchChallenge: 'Analyze why fear of "where will Dementors go if fired?" trapped later Ministers for over a century in morally compromised policy.',
        },
        closing: {
          meCommands: [
            {
              label: 'Close Inquiry Ledger',
              command: '/me shuts the iron-clasped Azkaban inquiry ledger cleanly and turns the bleak sea-fortress sketch face-down',
            },
          ],
          reviewQA: [
            {
              question: 'Which Minister for Magic converted Ekrizdis’s North Sea island into Britain’s official wizarding prison in 1718?',
              answer: 'Damocles Rowle.',
            },
            {
              question: 'Why did Eldritch Diggory’s promising 1730s–1740s reform drive fail to close Azkaban?',
              answer: 'Diggory died tragically of Dragon Pox before his committee could replace Dementor custody cleanly.',
            },
          ],
          homework: 'Write a structured legal essay debating whether any state is justified in using creatures like Dementors to guard prisoners, citing Rowle and Diggory.',
          takeaway: 'Cheap cruelty is never free—Rowle’s 1718 shortcut saddled wizarding justice with an enduring moral shadow.',
        },
      },
      {
        id: 'hi-57-4',
        title: 'Ottaline Gambol & the Hogwarts Express (1830s)',
        canon: 'Ministry History · Crewe Engine & Mass Memory Charms',
        opening: {
          meCommands: [
            {
              label: 'Set Scarlet Engine Model',
              command: '/me places a gleaming brass-and-crimson model of an 1830s steam locomotive squarely across the lectern map',
            },
            {
              label: 'Display Crewe Rail Diagram',
              command: '/me pins a yellowed railway schematic running north from King’s Cross London toward misty Hogsmeade hills',
            },
          ],
          hook: 'Before the scarlet Hogwarts Express ever puffed past Scottish pines, getting several hundred excited eleven-year-olds to castle gates each September was an annual Ministry disaster. Brooms dropped trunks onto Yorkshire villages, Portkeys bruised ribs across damp pastures, and Muggles watched enchanted carriages soar past church steeples! Then Minister Ottaline Gambol hatched the boldest Statute heist of the nineteenth century: borrowing a brand-new Muggle steam train right off Crewe sidings.',
          context: 'Upper-years study how 1830s Ministry pragmatism pulled off Britain’s largest coordinated Mass Concealment and Memory Charm operation to solve school transit permanently.',
          warmupPrompt: {
            question: 'Why did earlier pre-1830 student travel methods (Portkeys, brooms, and rogue carriages) break down once enrollments swelled?',
            answer: 'Because one in three students missed fixed Portkey departures or drifted off-course, while soaring brooms and trunks drew terrifying Muggle attention.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Circle Three Transit Failures',
              command: '/me circles "MISSED PORTKEYS," "EXPOSED BROOMS," and "CONCEALED KING’S CROSS" on the chalkboard transport chart',
            },
          ],
          points: [
            {
              heading: 'Pre-Express September Chaos',
              detail: 'Following the 1692 Statute of Secrecy, the Ministry outlawed visible broom swarms and tried scattered Portkeys at enchanted ruins—yet teenagers routinely arrived Splinched, stranded in Somerset fields, or trailed by furious Muggle villagers watching leather trunks drop out of clouds.',
            },
            {
              heading: 'Ottaline Gambol’s Audacious Blueprint',
              detail: 'Serving as Minister in the late 1820s–1830s, visionary Ottaline Gambol noticed newly built Muggle steam railways uniting industrial towns swiftly and calmly. Despite fierce pure-blood outrage against riding "filthy Muggle iron," Gambol backed a sleek locomotive rebuilt by Ministry charmers into the Hogwarts Express.',
            },
            {
              heading: 'The Night Raid & 167 Memory Charms',
              detail: 'Secretly requisitioning the engine from Crewe required the largest coordinated operation of its century: Obliviators performed roughly one hundred and sixty-seven Mass Memory Charms alongside deep structural Concealment Wards to hide both an extra platform inside London’s rail network and a spotless branch line north to Hogsmeade.',
            },
            {
              heading: 'King’s Cross & Unseen Scottish Track',
              detail: 'Once the scarlet locomotive steamed safely northward, strict Ministry decrees declared it the sole lawful transport to Hogwarts—binding wizard and Muggle-born alike into shared red-plush carriages and turning a nine-hour rail climb into an unforgettable school ritual.',
            },
          ],
          pitfall: {
            mistake: 'Assuming Hogwarts always used a steam train since 990 AD, or forgetting that Muggles invented railways centuries after the Founders.',
            correction: 'Remember the castle relied on chaotic brooms, carts, and Portkeys for over eight centuries until Ottaline Gambol’s daring 1830s steam solution.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lay Out Pure-Blood Protest Scroll',
              command: '/me holds up an angry 1830s parchment protest declaring "NO HEIR OF NOBLE LINE SHALL RIDE IRON AND SOOT"',
            },
            {
              label: 'Audit Rail Secrecy Checkpoints',
              command: '/me traces fingers along the route north from London, quizzing seniors on where Concealment wards must never flicker',
            },
          ],
          activityTitle: 'The 1830s Express Commission Hearing',
          setup: 'Imagine testifying alongside Minister Ottaline Gambol before reluctant Hogwarts governors in the 1830s. Over three minutes, defend both the safety and secrecy of the scarlet steam rail.',
          steps: [
            'Rebut a purist governor’s objection by listing two disasters caused by scattered Portkeys and overloaded brooms.',
            'Explain what two distinct wizarding departments had to cooperate cleanly around Crewe and London to keep the train invisible on Muggle timetables.',
            'State why making Platform Nine and Three-Quarters mandatory unified first-years across all blood statuses.',
          ],
          stretchChallenge: 'Trace why no Muggle stationmaster notices a scarlet express vanishing onto an Unplottable Highland spur beyond Yorkshire.',
        },
        closing: {
          meCommands: [
            {
              label: 'Set Brass Engine Beside Bell',
              command: '/me sets the gleaming scarlet steam locomotive gently back inside its velvet box beside the Crewe track schematic',
            },
          ],
          reviewQA: [
            {
              question: 'Which Minister for Magic orchestrated the daring adoption of the Hogwarts Express in the 1830s?',
              answer: 'Ottaline Gambol.',
            },
            {
              question: 'What staggering magical effort masked the acquisition and routing of the locomotive around Crewe and London?',
              answer: 'Roughly 167 coordinated Memory Charms alongside extensive Concealment and Unplottability enchantments.',
            },
          ],
          homework: 'Write a balanced historical briefing assessing Ottaline Gambol’s decision to fuse Muggle steam engineering with Ministry transport.',
          takeaway: 'Great leaders borrow brilliance wherever it lives—Ottaline Gambol’s scarlet train protected secrecy and knit every generation together.',
        },
      },
      {
        id: 'hi-57-5',
        title: 'Department of Mysteries Origins',
        canon: 'Ministry Level Nine · Unspeakables',
        opening: {
          meCommands: [
            {
              label: 'Sketch Circular Hall',
              command: '/me chalks a stark black-ringed circle ringed with twelve identical handleless doors across the middle of the slate.',
            },
            {
              label: 'Tap Sealed Wax',
              command: '/me taps a small featureless black wax seal onto an otherwise blank folio titled simply "LEVEL NINE."',
            },
          ],
          hook: 'Step out of the Ministry lift at Level Nine, follow a silent black-tiled corridor, and you reach an institution older than the British Ministry of Magic itself. Nobody outside knows the full list of experiments inside, and the witches and wizards who work there take oaths so binding they are known only as Unspeakables. Tonight we explore the origins of the Department of Mysteries, its six primal domains of magic, and why even the Minister receives only guarded summaries.',
          context: 'At N.E.W.T. level, understanding Level Nine’s constitutional autonomy explains how fundamental magical research operates outside ordinary politics—and why sealed historical disasters stay classified.',
          warmupPrompt: {
            question: 'Why do employees of the Department of Mysteries bear the title "Unspeakables"?',
            answer: 'Because their binding secrecy oaths forbid them from ever discussing their work outside Level Nine.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'List Six Domains',
              command: '/me writes "Time · Space · Thought · Death · Prophecy · Love" neatly around the twelve-doored chalk circle.',
            },
            {
              label: 'Mark Autonomy Line',
              command: '/me draws a thick double barrier separating "Minister’s Brief" from "Level Nine Archives."',
            },
          ],
          points: [
            {
              heading: 'Older Than the 1707 Ministry',
              detail: 'Long before Ulick Gamp structured the British Ministry of Magic in 1707, early magical scholars maintained secret subterranean chambers beneath London to probe nature’s deepest riddles. When the Ministry formed around and above those vaults, Level Nine kept extraordinary independence. Even today, the Minister for Magic receives broad briefings rather than open access to every lock and record.',
            },
            {
              heading: 'Oaths of the Unspeakables',
              detail: 'Recruits invited into the Department of Mysteries bind themselves under strict secrecy oaths, earning the formal title "Unspeakables." They do not boast of breakthroughs in the Daily Prophet or publish wand-recipes for public sale. Because careless tampering with time or death can devastate whole populations, silence itself serves as a primary safety ward.',
            },
            {
              heading: 'Six Fundamental Research Rooms',
              detail: 'Beyond the spinning circular entrance hall lie chambers dedicated to six primal mysteries: Time (housing glowing temporal artifacts), Space, Thought (with floating brains), Death (housing the ancient veiled archway), Prophecy (rows of glass orbs), and the permanently locked room of Love. Every domain examines forces far older and more dangerous than ordinary spellwork.',
            },
            {
              heading: 'Lessons of Time Disasters',
              detail: 'Sealed departmental records—hinted at in strict temporal vault warnings—recount catastrophic accidents when early researchers pushed temporal magic too far. Department of Mysteries Unspeakables spent generations studying why careless time-meddling risks tearing both the traveler and timeline apart. Those hidden failures justify why Level Nine’s vaults remain tightly shut.',
            },
          ],
          pitfall: {
            mistake: 'Assuming the Minister for Magic knows or personally directs every project inside the Department of Mysteries.',
            correction: 'Level Nine predates the 1707 Ministry and operates with strict autonomy; even Ministers receive only brief summaries of Unspeakable work.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Hold Domain Cards',
              command: '/me places six black-bordered cards—Time, Space, Thought, Death, Prophecy, and Love—around the seminar table.',
            },
            {
              label: 'Probe Ethical Limits',
              command: '/me circles the table slowly, challenging each student Unspeakable to explain where curiosity ends and catastrophic danger begins.',
            },
          ],
          activityTitle: 'The Unspeakable Ethics Review',
          setup: 'For three minutes, imagine your seminar group serves as senior Unspeakables reviewing which risks justify total secrecy on Level Nine.',
          steps: [
            'Each student selects one of the six domains (Time, Space, Thought, Death, Prophecy, or Love) and states one reason it could help—or ruin—wizarding society if leaked.',
            'Recall why historical temporal disasters led Department of Mysteries Unspeakables to enforce strict temporal containment laws and sealed archives.',
            'Debate briefly: should the elected Minister for Magic ever have power to overrule Unspeakable secrecy during a national crisis?',
          ],
          stretchChallenge: 'Discuss why the Department keeps the room studying Love permanently locked while rooms of Time and Prophecy remain accessible to authorized staff.',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal Black Folio',
              command: '/me slides the six domain cards inside the black-sealed Level Nine folio and wipes the twelve-doored circle clean.',
            },
          ],
          reviewQA: [
            {
              question: 'Name the six fundamental magical forces studied behind the doors of the Department of Mysteries.',
              answer: 'Time, Space, Thought, Death, Prophecy, and Love.',
            },
            {
              question: 'Why does the Department of Mysteries operate with far greater autonomy than other Ministry departments?',
              answer: 'Level Nine predates the 1707 Ministry itself and handles primal, hazardous forces bound by strict Unspeakable secrecy oaths.',
            },
          ],
          homework: 'Write a short ethics paper weighing public transparency against necessary secrecy in dangerous research like temporal artifacts and Prophecy.',
          takeaway: 'Predating the 1707 Ministry, the Department of Mysteries guards Britain’s six deepest magical enigmas behind Unspeakable oaths to keep perilous knowledge from reckless hands.',
        },
      },
      {
        id: 'hi-57-6',
        title: 'The Deathly Hallows & Peverell Brothers',
        canon: 'The Tales of Beedle the Bard · Antioch, Cadmus & Ignotus',
        opening: {
          meCommands: [
            {
              label: 'Chalk Triangular Sign',
              command: '/me chalks the stark triangular mark of the Deathly Hallows—vertical line, circle, triangle—in three crisp strokes.',
            },
            {
              label: 'Set Beedle Volume',
              command: '/me places an aged leather-bound copy of The Tales of Beedle the Bard beside a genealogy scroll from Godric’s Hollow.',
            },
          ],
          hook: 'Every wizarding child knows the bedtime fable of three brothers who cheated a river, met Death on a lonely bridge, and claimed three impossible gifts. Yet look past the nursery moral into graveyard stones at Godric’s Hollow, and real names emerge: Antioch, Cadmus, and Ignotus Peverell. Tonight we separate folklore from thirteenth-century reality to trace how three brilliant inventors forged the Elder Wand, Resurrection Stone, and true Invisibility Cloak.',
          context: 'At N.E.W.T. level, historians treat Beedle’s tales as coded primary sources—showing how legend preserves real inventions and famous family lines.',
          warmupPrompt: {
            question: 'Who do most wizarding historians believe the "Three Brothers" of Beedle the Bard actually were?',
            answer: 'Antioch, Cadmus, and Ignotus Peverell, three gifted medieval magical inventors.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Match Brothers to Hallows',
              command: '/me labels the vertical line "Antioch (Wand)," the circle "Cadmus (Stone)," and the triangle "Ignotus (Cloak)."',
            },
            {
              label: 'Trace Two Bloodlines',
              command: '/me draws branching centuries-old family lines down from Antioch, Cadmus, and Ignotus beneath Godric’s Hollow.',
            },
          ],
          points: [
            {
              heading: 'Folk Tale Versus History',
              detail: 'In The Tales of Beedle the Bard, Death himself fashions three unmatched artifacts to punish three clever brothers. Sharp historical scholars argue instead that Antioch, Cadmus, and Ignotus Peverell were real, exceptionally gifted thirteenth-century wizards who crafted those three relics themselves. Beedle’s fable simply wrapped their extraordinary skill in an unforgettable moral parable.',
            },
            {
              heading: 'Bloody Trail of the Wand',
              detail: 'Oldest brother Antioch crafted an unbeatable wand—later traced through history as the Elder Wand, Deathstick, or Wand of Destiny. Far from bringing security, its reputation invited betrayal: Antioch boasted of it in a tavern and had his throat slit that very night. From Emeric the Evil to Egbert the Egregious and Godelot, the bloodstained wand left a grim crimson streak across European lore.',
            },
            {
              heading: 'Grief of the Resurrection Stone',
              detail: 'Middle brother Cadmus forged a stone capable of recalling cold, sorrowful echoes of the dead from beyond the veil. Unable to bring his lost love fully back to the living world, Cadmus spiraled into despair and took his own life. Centuries later, the cracked Stone sat mounted inside the Gaunt family ring, waiting to tempt even wise minds.',
            },
            {
              heading: 'Ignotus’s Quiet Wisdom',
              detail: 'Only youngest brother Ignotus chose humility over power, crafting a true Invisibility Cloak whose enchantment never faded with age or tears. Living quietly in Godric’s Hollow until old age, he passed the Cloak safely to his son and greeted death as an equal. Quiet parish genealogists trace proud medieval lineages across West Country villages directly back to those ancient Peverell stones.',
            },
          ],
          pitfall: {
            mistake: 'Taking Beedle the Bard’s bridge meeting purely literally—or dismissing the Hallows as total fiction.',
            correction: 'Both extremes miss the historical truth: the Peverell brothers were real medieval inventors whose genuine artifacts inspired Beedle’s cautionary tale.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Lay Symbol Pieces',
              command: '/me sets a slender twig, a cracked dark pebble, and a square of silver silk along the seminar desk.',
            },
            {
              label: 'Probe Historical Parallels',
              command: '/me leans against the chalkboard as students weigh why power-seekers chased the Wand while wisdom protected Ignotus’s Cloak.',
            },
          ],
          activityTitle: 'Dissecting the Peverell Myth',
          setup: 'For three minutes, evaluate the three Hallows both as real medieval magical engineering and as a moral mirror of wizarding ambition.',
          steps: [
            'Match Antioch, Cadmus, and Ignotus to their respective creations and summarize the historical fate of each brother.',
            'Explain in your pair why Ignotus’s Invisibility Cloak differs magically from ordinary Disillusioned demiguise-hair cloaks—and why it proved wisest to choose.',
            'Contrast Antioch’s boastful quest for power against Ignotus’s humble wish to pass through life unobserved—how did each brother’s relic shape his fate?',
          ],
          stretchChallenge: 'Debate why Beedle’s moral claims that only one who greets death humbly as an old friend truly masters life over power.',
        },
        closing: {
          meCommands: [
            {
              label: 'Gather Hallow Props',
              command: '/me clears the twig, dark pebble, and silver silk off the desk and shuts Beedle’s leather volume.',
            },
          ],
          reviewQA: [
            {
              question: 'Why did Antioch and Cadmus Peverell both meet grim ends despite possessing legendary magic?',
              answer: 'Antioch’s bragging over the Elder Wand invited murder, while Cadmus’s Stone brought hollow echoes of the dead that drove him to despair.',
            },
            {
              question: 'Which two famous twentieth-century wizards descended from the Peverell line?',
              answer: 'Antioch (the Elder Wand), Cadmus (the Resurrection Stone), and Ignotus (the true Invisibility Cloak).',
            },
          ],
          homework: 'Write an essay examining the symbolism of the three Deathly Hallows and explaining how historical evidence links them to the Peverell family of Godric’s Hollow.',
          takeaway: 'Behind Beedle’s bridge fable stood the real Peverell brothers, whose Wand, Stone, and Cloak proved how pride destroys while quiet humility endures.',
        },
      },
      {
        id: 'hi-57-7',
        title: 'Secrecy Breaches & the Obliviator Corps',
        canon: 'Ministry Crisis Management · Preserving the 1692 Statute',
        opening: {
          meCommands: [
            {
              label: 'Tap Devon Coastline',
              command: '/me taps a red wax marker pinned to Ilfracombe on a coastal Devon map while tossing a tiny toy green dragon onto the sand.',
            },
            {
              label: 'Show Obliviator Badge',
              command: '/me holds up a crisp bronze Ministry badge embossed with an eye and a sweeping feather from the Accidental Magic Reversal Squad.',
            },
          ],
          hook: 'Imagine dozens of coastal townsfolk glancing up from their nets as an untamed Hebridean dragon sweeps low through storm clouds—or a whole village mistaking a runaway broom race for flying demons. Since the 1692 Statute of Secrecy began, only swift, ethical response by the Obliviator Corps keeps such shocks from shattering our hidden world. Tonight we audit emergency secrecy containment.',
          context: 'N.E.W.T. candidates preparing for Ministry careers need to see how rapid crisis response, plausible cover stories, and mass Memory Charms hold the Statute together.',
          warmupPrompt: {
            question: 'Which specialized Ministry branch holds immediate legal authority to repair accidental Muggle memories after a public magical breach?',
            answer: 'The Obliviator Corps alongside the Accidental Magic Reversal Squad.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Map Breach Timeline',
              command: '/me writes "Alert -> Containment -> Mass Obliviate -> Grounded Cover Story" across the board.',
            },
            {
              label: 'Circle One Witness',
              command: '/me draws a ring around one stray stick figure slipping unnoticed past the containment perimeter along a tavern lane.',
            },
          ],
          points: [
            {
              heading: 'Sudden Coastal & Village Breaches',
              detail: 'Throughout the eighteenth and nineteenth centuries, rogue wild dragons, blown mist charms, and careless flying stunts repeatedly threatened crowded Muggle seaside cliffs and market squares. Every extra minute before first containment multiplies eyewitnesses exponentially.',
            },
            {
              heading: 'Coordinated Mass Obliviation',
              detail: 'Before an entire market crowd disperses with wild rumors or newspaper sketches, trained Obliviators work calmly along exits in coordinated waves, lifting raw terror from frightened minds while preserving peaceful afternoon routines.',
            },
            {
              heading: 'Speed of the Obliviator Corps',
              detail: 'Minutes after an alert sounds, Ministry Obliviators and the Accidental Magic Reversal Squad Apparate onto the scene to secure every witness, scorched object, and wet-plate photograph. Seasoned Obliviators plant dull, believable Victorian cover stories—coal-gas leaks, squall winds, or runaway circus balloons—so nobody questions missing minutes.',
            },
            {
              heading: 'Peril of One Stray Witness',
              detail: 'Missing even one eccentric fisherman staggering down to the harbor pub with wild tales of a winged green lizard can trigger local ballads and inquisitive journalists. Counting every head inside a containment ring matters as much as the Memory Charm itself.',
            },
          ],
          pitfall: {
            mistake: 'Thinking Obliviators simply erase memories blank without replacing them with an ordinary explanation.',
            correction: 'Clean erasure leaves suspicious memory gaps; skilled Obliviators implant mundane cover stories and check every last bystander.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Hand Out Breach Files',
              command: '/me slaps three mock "URGENT BREACH" parchment slips onto the desk—one seaside sighting, one misfired broom, and one photograph.',
            },
            {
              label: 'Clock Response Time',
              command: '/me watches his silver pocket-watch as student Obliviator teams race to plug every witness and camera leak.',
            },
          ],
          activityTitle: 'Rapid Obliviator Drill',
          setup: 'For three minutes, deploy as an emergency Obliviator response unit containing a daylight dragon sighting above a Muggle seaside pier.',
          steps: [
            'List every physical trace your team must locate immediately besides eyewitnesses (photographs, scorched piers, dropped scales, and nearby pub chatter).',
            'Craft one dull, totally believable 1890 Victorian Muggle cover story that explains loud roaring and soot without raising suspicion.',
            'Explain how overlooking a single stray bystander at the far end of a harbor pier could undo an entire afternoon’s cleanup.',
          ],
          stretchChallenge: 'Discuss the ethical dilemma faced by Obliviators who alter innocent Muggles’ memories without consent to protect both communities.',
        },
        closing: {
          meCommands: [
            {
              label: 'Collect Breach Files',
              command: '/me gathers the urgent breach slips back into a Ministry dispatch pouch and wipes the Devon chalk coast clean.',
            },
          ],
          reviewQA: [
            {
              question: 'Why must Ministry Obliviators verify every exit lane around a public magical incident before departing?',
              answer: 'Even one missed eyewitness spinning tavern tales or carrying sketches can draw journalists and threaten the Statute.',
            },
            {
              question: 'Why must Obliviators invent believable Muggle cover stories instead of merely blanking out memories?',
              answer: 'Blank memory gaps prompt Muggles to investigate further, whereas boring, plausible explanations settle minds immediately.',
            },
          ],
          homework: 'Draft a four-step Ministry Breach Containment Report covering bystander shielding, humane Obliviation, Victorian cover stories, and straggler headcounts.',
          takeaway: 'Swift witness protection, gentle Memory Charms, and dull Victorian cover stories remain the daily shield keeping the 1692 Statute unbroken.',
        },
      },
      {
        id: 'hi-57-8',
        title: 'Rappaport’s Law (1790) & Transatlantic Secrecy',
        canon: 'Comparative Secrecy History · MACUSA & Emily Rappaport',
        opening: {
          meCommands: [
            {
              label: 'Pin Atlantic Statute Comparison',
              command: '/me hangs two charters side by side on the board: Britain’s 1692 Statute alongside MACUSA’s 1790 Rappaport Decree',
            },
            {
              label: 'Point to Scourer Ledger',
              command: '/me taps an aged parchment map of eighteenth-century colonial North America marked with old Scourer patrol lines',
            },
          ],
          hook: 'Here in 1890 Britain, wizards walk past Muggles down Charing Cross Road every afternoon, exchange sovereigns at Gringotts, and even teach Muggle Studies right under Hogwarts roofs. Yet cross the Atlantic in 1890, and a young North American witch dares not even befriend or marry a No-Maj neighbor under strict federal law! Tonight we examine 1790: the year one careless love affair triggered MACUSA President Emily Rappaport’s iron wall of total segregation.',
          context: 'N.E.W.T. students compare British 1692 Statute pragmatism with America’s much harsher Rappaport’s Law (which remains actively enforced across the United States in 1890!).',
          warmupPrompt: {
            question: 'What reckless 1790 betrayal pushed MACUSA President Emily Rappaport to outlaw friendship or marriage between wizards and Muggles?',
            answer: 'Dorcus Twelvetrees, naive daughter of MACUSA’s Keeper of Treasure, revealed wandlore and MACUSA’s hidden headquarters to a vengeful No-Maj Scourer descendant, Bartholomew Barebone.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Divide Transatlantic Policy Columns',
              command: '/me divides the slate vertically: "BRITISH 1692 COEXISTENCE" on the left versus "AMERICAN 1790 RAPPAPORT LAW" on the right',
            },
          ],
          points: [
            {
              heading: 'Legacy of Scourers & Colonial Peril',
              detail: 'North American wizarding communities endured relentless pursuit by rogue wizard mercenaries known as "Scourers," leaving bitter No-Maj suspicion rooted deep along the Atlantic coast. Secrecy across young America carried far hairier vulnerability than quiet British valleys.',
            },
            {
              heading: 'Dorcus Twelvetrees & Bartholomew Barebone',
              detail: 'In 1790, besotted young Dorcus Twelvetrees foolishly handed detailed maps of Ilvermorny, MACUSA offices, and her own wand to charming Bartholomew Barebone—unaware Barebone descended from fanatical Scourers. Barebone printed pamphlets exposing magic and fired at wizarding leaders before Obliviators barely contained the panic.',
            },
            {
              heading: 'Total Segregation Under Rappaport’s Law',
              detail: 'Responding swiftly to avert witch-hunts, President Emily Rappaport enacted sweeping total segregation: American witches and wizards were strictly forbidden to marry, live alongside, or even form casual friendships with No-Maj citizens. Violations carried severe imprisonment.',
            },
            {
              heading: 'Two Divergent Paths Still Alive in 1890',
              detail: 'A full century later in 1890, British Hogwarts welcomes Muggle-borns openly while teaching peaceful Muggle blending—whereas American counterparts under Rappaport’s Law still enforce stark separation until peaceful reforms eventually arrive decades ahead.',
            },
          ],
          pitfall: {
            mistake: 'Assuming Rappaport’s Law applies worldwide or telling American visitors in 1890 that Muggle friendship is casually tolerated back home.',
            correction: 'Respect jurisdiction sharply: Britain’s 1692 Statute guards Secrecy without banning marriage, whereas MACUSA’s 1790 Rappaport Law still bans fraternization across America in 1890.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Set 1790 Case Brief Cards',
              command: '/me places comparison briefs detailing British half-blood life versus 1890 New York Ilvermorny graduate rules on the seminar table',
            },
            {
              label: 'Challenge Diplomatic Empathy',
              command: '/me paces the senior benches prompting candidates to argue why Rappaport felt forced in 1790—and why isolation strains society by 1890',
            },
          ],
          activityTitle: '1790 Statute vs. 1890 Diplomatic Reality',
          setup: 'Spend three minutes comparing how a British Hogwarts student and an American Ilvermorny visitor in 1890 experience Muggle relations very differently under their respective laws.',
          steps: [
            'Contrast two core legal boundaries: what happens when a British witch marries a Muggle versus an American witch under Rappaport’s Law.',
            'Explain in two concise sentences how Dorcus Twelvetrees’s single personal lapse terrified MACUSA leaders into harsh national policy.',
            'Assess one genuine danger of excessive isolation (rising mutual ignorance) alongside one survival benefit during volatile eras.',
          ],
          stretchChallenge: 'Draft a respectful two-sentence advisory note for British Hogwarts alumni visiting New York in 1890 so they avoid accidentally breaking MACUSA segregation rules.',
        },
        closing: {
          meCommands: [
            {
              label: 'Fold Transatlantic Comparison Scroll',
              command: '/me folds the dual Statute parchment cleanly away beside the North American colonial charter',
            },
          ],
          reviewQA: [
            {
              question: 'Who leaked MACUSA secrets in 1790, triggering President Emily Rappaport’s segregation decree?',
              answer: 'Dorcus Twelvetrees, who shared classified magical locations and her wand with Bartholomew Barebone.',
            },
            {
              question: 'How does Britain’s 1692 Statute differ crucially from Rappaport’s 1790 Law?',
              answer: 'Britain requires concealing magic while allowing intermarriage and Muggle Studies, whereas Rappaport’s Law strictly prohibited No-Maj marriage or even friendship.',
            },
          ],
          homework: 'Write a comparative constitutional note analyzing whether Rappaport’s total ban cured Secrecy fragility or merely concealed new tension between communities.',
          takeaway: 'Every law bears the scar of the crisis that forged it—comparing 1692 Britain and 1790 America illuminates the delicate price of peaceful coexistence.',
        },
      },
      {
        id: 'hi-57-9',
        title: 'Evolution of the Wizengamot',
        canon: 'Wizarding Judiciary · High Court & Parliament',
        opening: {
          meCommands: [
            {
              label: 'Drape Plum Velvet',
              command: '/me drapes a strip of deep plum-colored velvet embroidered with a neat silver "W" across the corner of the oak lectern.',
            },
            {
              label: 'Chalk Two Powers',
              command: '/me writes "JUDICIAL (High Court) + LEGISLATIVE (Lawmaker)" beneath the word "WIZENGAMOT" on the board.',
            },
          ],
          hook: 'Picture roughly fifty witches and wizards sweeping into a subterranean dungeon chamber in deep plum robes, each bearing an ornate silver "W" over the breast. Older than the 1707 Ministry of Magic itself, the Wizengamot acts as both Britain’s highest criminal court and its supreme lawmaking assembly. Yet as wizarding history has proved time and again, when political fear captures both courtroom and assembly, justice vanishes in an instant.',
          context: 'N.E.W.T. students entering civic or Ministry tracks must understand the fragile balance between the Chief Warlock’s gavel, the Minister’s executive seat, and the Daily Prophet’s influence.',
          warmupPrompt: {
            question: 'What color robes—and what embroidered symbol—identify members of the Wizengamot?',
            answer: 'Plum-colored robes embroidered with an intricate silver "W" on the left side of the chest.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Separate Three Roles',
              command: '/me sketches three distinct boxes labeled "Chief Warlock (Court)," "Minister (Executive)," and "Daily Prophet (Press)."',
            },
            {
              label: 'Mark Historical Panic',
              command: '/me draws sharp red warning brackets uniting all three boxes to illustrate what happens when independence collapses.',
            },
          ],
          points: [
            {
              heading: 'Older Than the Ministry',
              detail: 'Tracing its roots back to the medieval Wizards’ Council and Saxon-era assemblies, the Wizengamot predates the 1707 Ministry of Magic by centuries. Comprising around fifty senior witches and wizards seated in plum-colored robes, it survived the 1707 restructuring as Britain’s premier council of elders. That dual heritage gives it unmatched ceremonial weight.',
            },
            {
              heading: 'Courtroom and Legislature Combined',
              detail: 'Unlike modern Muggle systems that separate judges from elected parliaments, the Wizengamot serves simultaneously as High Court and lawmaker. On one afternoon its members debate wizarding statutes and award Orders of Merlin; on the next, they try major crimes—from Dark Arts offenses to Azkaban sentencing—in cavernous Courtroom Ten. Presided over by the Chief Warlock, its vote carries immediate power.',
            },
            {
              heading: 'Role of the Chief Warlock',
              detail: 'Traditionally, an impartial elder wizard serves as Chief Warlock, guiding procedure and safeguarding fair evidence during trials. Because the Wizengamot can sentence witches and wizards to Dementor-guarded Azkaban—or strip minors of their wands—judicial independence is essential. When the Chief Warlock checks executive ambition, citizens retain fair defense.',
            },
            {
              heading: 'Collapse Under Political Fear',
              detail: 'Whenever fearful Ministers in centuries past tried packing hearings with partisan allies, dismissing sworn defense testimony, or bypassing witness verification during panics, judicial fairness crumbled overnight. History proves courts survive only when independent from panicked executives and rumor.',
            },
          ],
          pitfall: {
            mistake: 'Confusing the Chief Warlock’s judicial role on the Wizengamot with the Minister for Magic’s executive office.',
            correction: 'The Chief Warlock presides over the Wizengamot’s proceedings and court trials, whereas the Minister leads executive departments; blurring them destroys fair trials.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Arrange Mock Bench',
              command: '/me angles four student desks toward the front of the room like the rising stone benches of Courtroom Ten.',
            },
            {
              label: 'Test Constitutional Checks',
              command: '/me paces before the mock bench, asking sharp questions whenever students let the Minister shout down defense evidence.',
            },
          ],
          activityTitle: 'Courtroom Ten Reform Hearing',
          setup: 'For three minutes, hold a constitutional reform hearing inside Courtroom Ten after a period of political interference.',
          steps: [
            'Explain in clear terms why it is dangerous when a single Minister controls the Wizengamot’s bench, the DMLE’s prosecutors, and the Daily Prophet’s ink.',
            'Contrast two duties of the Wizengamot—passing laws versus judging Azkaban trials—and identify one risk of merging both in one chamber.',
            'Propose two concrete legal safeguards (such as an independent Chief Warlock appointment or banned sudden rule-changes before trials) to restore trust.',
          ],
          stretchChallenge: 'Evaluate why emergency decrees allowing officers to imprison suspects without full Wizengamot trials threaten wizarding justice across every era.',
        },
        closing: {
          meCommands: [
            {
              label: 'Fold Plum Velvet',
              command: '/me folds the plum velvet strip with its silver "W" carefully and lays it atop the lectern ledger.',
            },
          ],
          reviewQA: [
            {
              question: 'What two distinct functions does the roughly fifty-member Wizengamot perform in wizarding Britain?',
              answer: 'It serves both as Britain’s highest criminal court and as its lawmaking assembly.',
            },
            {
              question: 'Why did Wizengamot fairness collapse during wartime political panics across past centuries?',
              answer: 'Because fearful Ministers sidelined the independent Chief Warlock, manipulated procedures, and aligned press coverage against defendants.',
            },
          ],
          homework: 'Write a concise legal reform note proposing three structural checks to guarantee independent trials inside the Wizengamot.',
          takeaway: 'Predating the 1707 Ministry, the plum-robed Wizengamot wields both judicial and legislative power—making an independent Chief Warlock and fair procedure vital against political abuse.',
        },
      },
      {
        id: 'hi-57-10',
        title: 'International Magical Cooperation & Treaties',
        canon: 'Department of International Magical Cooperation · Standards',
        opening: {
          meCommands: [
            {
              label: 'Set Pewter Cauldron',
              command: '/me sets a miniature pewter cauldron squarely beside a ribboned international treaty seal on the front desk.',
            },
            {
              label: 'Tap Thin Bottom',
              command: '/me taps the underside of the miniature cauldron twice with his knuckles to produce a dull metallic clink.',
            },
          ],
          hook: 'When young clerks sit down to draft a two-hundred-page report on standardized cauldron-bottom thickness, most students stifle a yawn and mock it as dry Ministry tedium. Yet ask a Healer or an Obliviator what happens when unregulated, paper-thin foreign cauldrons melt mid-brew across a crowded apartment block—and suddenly dull treaties look like lifesavers. Tonight, in our final N.E.W.T. seminar, we see how everyday international standards hold global magic together.',
          context: 'Completing the N.E.W.T. curriculum brings every thread together: statutes, creature borders, sporting summits, and the quiet bureaucratic treaties that keep our hidden world standing.',
          warmupPrompt: {
            question: 'Which Ministry department handles international trade standards, Triwizard treaties, and foreign diplomatic coordination?',
            answer: 'The Department of International Magical Cooperation.',
          },
        },
        core: {
          meCommands: [
            {
              label: 'Chalk Four Pillars',
              command: '/me writes "Cauldron & Broom Safety · Triwizard/World Cup · Beast Borders · Extradition" in four crisp lines.',
            },
            {
              label: 'Circle Interdependence',
              command: '/me draws one large unbroken ring connecting all four lines around the words "Global Secrecy."',
            },
          ],
          points: [
            {
              heading: 'Why Cauldron Thickness Matters',
              detail: 'Supervised by the Department of International Magical Cooperation—through methodical cross-border trade registries—dry technical standards prevent routine household tragedies. Unscrupulous overseas exporters sometimes shave pewter bottoms dangerously thin to undercut prices, causing cauldrons to burst during volatile boils. Uniform international gauges protect every family kitchen and Hogwarts dungeon alike.',
            },
            {
              heading: 'Diplomacy of Mega-Events',
              detail: 'The same department negotiates multi-nation agreements behind massive cross-border spectacles such as the Quidditch World Cup and the Triwizard Tournament. Every visiting delegation needs Portkey customs clearances, dragon transport permits, and multilingual liaison officers. When international cooperation falters, dangerous creatures or unauthorized Dark artifacts slip straight through border gaps.',
            },
            {
              heading: 'Extradition and Beast Migrations',
              detail: 'Wild magic respects no borders: migrating dragon flocks, smuggled Acromantula eggs, and fleeing Dark wizards cross oceans faster than local Aurors can react. Through treaties with the ICW and foreign Ministries, Britain coordinates pursuit warrants, extradition orders, and protected creature sanctuaries. Security inside Britain relies directly on honest allies abroad.',
            },
            {
              heading: 'One Breach Endangers All',
              detail: 'Above every trade gauge sits one overarching truth since 1692: in an age of fast steamships, Atlantic telegraph cables, and penny newspapers, a single nation’s failure exposes wizards everywhere. Quiet international treaties keep every hearth and workshop intact.',
            },
          ],
          pitfall: {
            mistake: 'Mocking technical regulations like cauldron-bottom thickness as pointless bureaucratic busywork.',
            correction: 'Tiny safety and trade regulations prevent poisoned brews, flying accidents, and sudden public explosions that could shatter the Statute of Secrecy worldwide.',
          },
        },
        practice: {
          meCommands: [
            {
              label: 'Open Treaty Desk',
              command: '/me lays out three red-tape inspection cards—a flimsy cauldron, an unregistered Portkey, and a stray dragon permit—for final N.E.W.T. review.',
            },
            {
              label: 'Probe Systemic Links',
              command: '/me walks calmly around the desks, asking upper-years to trace how a tiny trade loophole escalates into an ICW crisis.',
            },
          ],
          activityTitle: 'The N.E.W.T. Treaty Briefing',
          setup: 'For three minutes, brief an incoming Junior Minister on why technical treaties matter just as much as famous wartime duels.',
          steps: [
            'Defend an unglamorous cauldron-bottom thickness treaty by tracing how thin melting pewter creates both St Mungo’s emergencies and Muggle fire-brigade breaches.',
            'Link one cross-border issue—such as dragon transport for a Tournament or fleeing Dark wizards—to cooperation between Britain’s Department and the ICW.',
            'Deliver a crisp two-sentence closing statement tying the 1692 Statute of Secrecy to modern international standards.',
          ],
          stretchChallenge: 'Reflect across all three History year bands: how do Hogwarts’s 990 AD founding, the 1692 Statute, and modern international treaties form one continuous shield?',
        },
        closing: {
          meCommands: [
            {
              label: 'Seal Final Treaty',
              command: '/me stamps the red wax seal squarely onto the international treaty parchment and places the miniature cauldron beside it.',
            },
          ],
          reviewQA: [
            {
              question: 'Why do dull international cauldron-bottom thickness standards actually matter for public safety?',
              answer: 'Preventing dangerously thin imported cauldrons stops toxic mid-brew bursts, injuries, and messy Muggle-world accidents.',
            },
            {
              question: 'Why does modern secrecy mean a major magical breach in one country threatens wizards globally?',
              answer: 'Because global Muggle communication carries sightings worldwide instantly, making every nation’s enforcement vital to all.',
            },
          ],
          homework: 'Write a final diplomacy summary connecting three historical eras—the 1692 Statute, Grogan Stump’s 1811 reforms, and modern international treaties.',
          takeaway: 'From standardized cauldron bottoms to ICW extradition pacts, the Department of International Magical Cooperation turns quiet everyday treaties into the shield of global wizarding secrecy.',
        },
      },
    ],
  },
};
