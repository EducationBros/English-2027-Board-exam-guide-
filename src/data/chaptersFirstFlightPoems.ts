import { ChapterNote } from '../types/english';

export const FIRST_FLIGHT_POEMS: ChapterNote[] = [
  {
    id: 'ff-10-dust-of-snow',
    order: 10,
    title: 'Dust of Snow',
    author: 'Robert Frost',
    book: 'First Flight',
    category: 'Poem',
    bookKey: 'first-flight-poems',
    settingLocation: 'New England Winter Woodland',
    summary60s:
      'On a gloomy winter day filled with regret, the poet walks beneath a poisonous hemlock tree. A crow perched on its branches shakes down fine powdery snow onto the speaker’s shoulder. This tiny, unremarkable natural incident instantly uplifts the poet’s dark mood and saves the remaining hours of a day he had otherwise "rued". Frost proves that even traditionally ominous symbols—a crow and a hemlock tree—can become agents of healing and joy.',
    highYieldNotes: [
      {
        heading: 'Stanza-by-Stanza Breakdown',
        points: [
          'Stanza 1 (ABAB): "The way a crow / Shook down on me / The dust of snow / From a hemlock tree" — sudden motion breaks heavy stagnation.',
          'Stanza 2 (CDCD): "Has given my heart / A change of mood / And saved some part / Of a day I had rued" — emotional shift from despair ("rued" = held in regret) to renewal.'
        ]
      },
      {
        heading: 'Subversion of Traditional Symbols',
        points: [
          'Instead of romantic symbols like a nightingale or oak/pine tree, Frost chooses a crow (associated with gloom/bad omens) and hemlock (a poisonous white-flowered plant).',
          'Message: Nature possesses boundless healing power; no moment is too bleak or trivial to spark positive change.'
        ]
      }
    ],
    vaultTitle: 'Poetic Devices & Symbols (Board Focus)',
    vaultItems: [
      {
        name: 'Rhyme Scheme',
        roleOrType: 'ABAB CDCD',
        boardInsight: 'Crisp four-line quatrains create musical brevity matching a fleeting snowy moment.'
      },
      {
        name: 'Enjambment',
        roleOrType: 'Syntax Flow',
        boardInsight: 'Entire poem flows as one continuous sentence across 8 lines without punctuation until the final period.'
      },
      {
        name: 'Alliteration & Assonance',
        roleOrType: 'Sound Devices',
        boardInsight: 'Alliteration: "Has given my heart", "And saved some part"; Assonance: "Shook down on me" (repeated "o").'
      },
      {
        name: 'Symbolism & Irony',
        roleOrType: 'Crow + Hemlock',
        boardInsight: 'Negativity/sorrow emblems unexpectedly deliver light snow ("dust of snow"), symbolizing pure joy.'
      }
    ],
    examCallout: {
      label: 'Key Exam Insight',
      quoteOrTheme:
        '"Saved some part of a day I had rued" — Small acts of nature can rescue a wasted day from despair; Frost’s realism rejects artificial clichés.'
    },
    recap30s: [
      'Two 4-line stanzas (ABAB CDCD), one unbroken sentence (Enjambment).',
      'Crow + Hemlock (usually gloomy) shake "dust of snow" -> shifts poet’s mood.',
      'Theme: Tiny natural moments heal regret ("rued").'
    ],
    mcqs: [
      {
        id: 'ff10-q1',
        type: 'Plot / Detail',
        prompt: 'What does the poet mean by "a day I had rued"?',
        options: [
          'A day spent celebrating winter festivals',
          'A day he had deeply regretted and considered wasted',
          'A day he planned to travel across New England',
          'A day of heavy blizzard warnings'
        ],
        correctIndex: 1,
        explanation: '"Rued" means held in regret; the speaker’s morning had been ruined by gloom.'
      },
      {
        id: 'ff10-q2',
        type: 'Character / Message',
        prompt: 'Why did Robert Frost specifically mention a crow and a hemlock tree instead of a cuckoo and a maple?',
        options: [
          'He forgot the names of spring birds and trees.',
          'To show that even bleak, ill-omened elements of nature can bring unexpected joy.',
          'Because hemlock trees grow taller than maple trees in winter.',
          'To warn readers against walking in winter forests.'
        ],
        correctIndex: 1,
        explanation: 'Using gloomy emblems underscores that healing and optimism can emerge from dark circumstances.'
      },
      {
        id: 'ff10-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'The poet’s heart experienced a complete change of mood after the snow fell on him.',
        reason: 'He had been waiting impatiently for the crow to sing a cheerful song.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 2,
        explanation: 'The mood change was spontaneous and unexpected, not caused by waiting for birdsong.'
      },
      {
        id: 'ff10-q4',
        type: 'Extract / Device',
        extract: '"Has given my heart / A change of mood / And saved some part / Of a day I had rued."',
        prompt: 'Identify the poetic device in "Has given my heart" and "And saved some part":',
        options: [
          'Oxymoron',
          'Alliteration',
          'Simile',
          'Apostrophe'
        ],
        correctIndex: 1,
        explanation: 'Repetition of initial consonant sounds ("h" in has/heart, "s" in saved/some) is alliteration.'
      },
      {
        id: 'ff10-q5',
        type: 'Inference / Value',
        prompt: 'What universal life lesson does "Dust of Snow" impart?',
        options: [
          'Winter storms are more dangerous than summer droughts.',
          'Even seemingly insignificant events can transform our outlook and rescue our day.',
          'We should avoid poisonous trees during snowfall.',
          'Only solitary walks bring happiness.'
        ],
        correctIndex: 1,
        explanation: 'The poem celebrates how minor everyday moments carry immense restorative power.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Poem 10, Dust of Snow by Robert Frost. On a bleak day filled with regret, a crow perched on a poisonous hemlock tree shakes a fine dust of snow onto the poet. That sudden, tiny touch of nature immediately transforms his heavy mood and saves the rest of the day he had otherwise rued.'
      },
      {
        section: 'Poetic Devices & Key Points',
        text: 'Remember the rhyme scheme A B A B, C D C D, the unbroken enjambment forming one single sentence, and alliteration in "Has given my heart" and "saved some part". Crow and hemlock symbolize sorrow turned into unexpected joy.'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Crow plus hemlock shakes dust of snow. Mood lifts instantly. Day saved from regret. Rhyme A B A B C D C D. Small moments transform life.'
      }
    ]
  },
  {
    id: 'ff-11-fire-and-ice',
    order: 11,
    title: 'Fire and Ice',
    author: 'Robert Frost',
    book: 'First Flight',
    category: 'Poem',
    bookKey: 'first-flight-poems',
    settingLocation: 'Philosophical / Apocalyptic Reflection',
    summary60s:
      'In nine tightly compressed lines, Robert Frost debates how the world will end: in "fire" or in "ice". Symbolically, fire represents fiery human passions—unchecked desire, greed, lust, and fury—while ice embodies cold indifference, hatred, intolerance, and insensitivity. Having experienced "desire", the poet sides initially with those who favour fire. Yet if the world must perish twice, he knows enough of hate to affirm that ice is equally "great" and would "suffice" to bring total destruction.',
    highYieldNotes: [
      {
        heading: 'Dual Symbolism (Fire vs. Ice)',
        points: [
          'Fire = Desire, greed, avarice, lust, conflict, nuclear/emotional heat ("hold with those who favour fire").',
          'Ice = Hatred, coldness, rigidity, indifference, lack of empathy ("for destruction ice is also great / And would suffice").'
        ]
      },
      {
        heading: 'Structure & Understatement',
        points: [
          'Rhyme scheme: ABA ABC BCB — tightly interlocking chain reflecting inevitable doom.',
          'Final word "suffice" (be enough) uses chilling understatement: both extreme passion and icy hate destroy humanity equally well.'
        ]
      }
    ],
    vaultTitle: 'Poetic Devices & Symbols (Board Focus)',
    vaultItems: [
      {
        name: 'Rhyme Scheme',
        roleOrType: 'ABA ABC BCB',
        boardInsight: 'Nine-line compact epigram linking fire/desire and ice/hate through repeating B-rhymes.'
      },
      {
        name: 'Anaphora',
        roleOrType: '"Some say..."',
        boardInsight: 'Repetition of "Some say" at the start of lines 1 and 2 emphasizes conflicting human predictions.'
      },
      {
        name: 'Alliteration & Assonance',
        roleOrType: 'Sound Devices',
        boardInsight: 'Alliteration: "favour fire", "world will"; Assonance: "hold with those who favour" (long "o").'
      },
      {
        name: 'Personification / Antithesis',
        roleOrType: 'Destructive Forces',
        boardInsight: 'Fire and ice are juxtaposed opposites, yet given human emotional agency capable of ending the world.'
      }
    ],
    examCallout: {
      label: 'Board Exam Central Contrast',
      quoteOrTheme:
        'Fire = burning Desire & Greed; Ice = freezing Hatred & Indifference. Human self-destruction needs no cosmic comet—unchecked emotions suffice.'
    },
    recap30s: [
      '9 lines, ABA ABC BCB rhyme scheme.',
      'Fire = Desire/Greed (first choice); Ice = Hate/Indifference (equally fatal if world perishes twice).',
      'Devices: Anaphora ("Some say"), Alliteration ("favour fire"), Understatement ("suffice").'
    ],
    mcqs: [
      {
        id: 'ff11-q1',
        type: 'Plot / Detail',
        prompt: 'What does "fire" symbolize in Robert Frost’s poem "Fire and Ice"?',
        options: [
          'Volcanic eruptions and climate change alone',
          'Uncontrolled human desire, greed, and passionate fury',
          'Warm hospitality toward neighbours',
          'Industrial progress and electricity'
        ],
        correctIndex: 1,
        explanation: 'Frost links fire directly to "what I’ve tasted of desire".'
      },
      {
        id: 'ff11-q2',
        type: 'Character / Message',
        prompt: 'Why does the poet state he holds with those who favour fire?',
        options: [
          'He prefers warm summers over cold winters.',
          'From personal experience of desire, he knows how quickly fiery craving consumes people.',
          'Fire leaves more evidence behind than ice.',
          'Most scientists told him the sun would explode.'
        ],
        correctIndex: 1,
        explanation: 'His direct experience with human desire convinces him of its destructive power.'
      },
      {
        id: 'ff11-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'Frost believes ice is just as capable of destroying the world as fire.',
        reason: 'Cold hatred and indifference erode empathy silently and completely.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Frost explicitly equates "ice" with "hate" and confirms it "would suffice".'
      },
      {
        id: 'ff11-q4',
        type: 'Extract / Device',
        extract: '"Some say the world will end in fire, / Some say in ice."',
        prompt: 'Which poetic device opens both lines of this extract?',
        options: [
          'Anaphora',
          'Simile',
          'Transferred Epithet',
          'Onomatopoeia'
        ],
        correctIndex: 0,
        explanation: 'Repeating "Some say" at the beginning of consecutive clauses is anaphora.'
      },
      {
        id: 'ff11-q5',
        type: 'Inference / Value',
        prompt: 'What is the effect of ending the poem with the understatement "And would suffice"?',
        options: [
          'It turns the apocalypse into a lighthearted comedy.',
          'It delivers a chillingly calm certainty that human hatred alone is enough to end civilization.',
          'It expresses doubt about whether hate actually exists.',
          'It proves fire is much stronger than ice.'
        ],
        correctIndex: 1,
        explanation: 'The restrained word "suffice" heightens the grim warning about emotional extremes.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Poem 11, Fire and Ice by Robert Frost. Weighing two theories of the apocalypse, Frost uses fire to represent destructive human desire and greed, and ice to symbolize cold hatred and indifference. Having tasted desire, he agrees the world could end in fire—yet if it perished twice, he knows enough of hate to affirm that ice would equally suffice.'
      },
      {
        section: 'Poetic Devices & Key Points',
        text: 'Keep the rhyme scheme A B A, A B C, B C B in mind. Spot Anaphora in "Some say", Alliteration in "favour fire" and "world will", and the powerful understatement at the final word "suffice".'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Fire equals desire. Ice equals hate. Both destroy humanity. Nine lines, A B A A B C B C B. Understatement: ice would suffice.'
      }
    ]
  },
  {
    id: 'ff-12-tiger-in-the-zoo',
    order: 12,
    title: 'A Tiger in the Zoo',
    author: 'Leslie Norris',
    book: 'First Flight',
    category: 'Poem',
    bookKey: 'first-flight-poems',
    settingLocation: 'Concrete Cell vs. Jungle Water Hole',
    summary60s:
      'Leslie Norris contrasts the cramped captivity of a Royal Bengal tiger behind bars with its rightful freedom in the wild jungle. Inside a concrete zoo cell, the tiger stalks merely a few steps in "quiet rage" on silent velvet pads, ignoring visitors. In the wild, it should be lurking in tall grass near a water hole stalking plump deer, or snarling around jungle-edge village houses with white fangs and claws. At night, stripped of strength behind bars, it hears only the last patrolling cars and stares longingly at brilliant stars with brilliant eyes.',
    highYieldNotes: [
      {
        heading: 'Zoo vs. Jungle Contrast (5 Stanzas, ABCB)',
        points: [
          'Stanza 1 (Zoo): Vivid stripes, few steps of his cage, pads of velvet quiet, "quiet rage".',
          'Stanza 2 (Wild): Lurking in shadow, sliding through long grass near water hole where plump deer pass.',
          'Stanza 3 (Wild Edge): Snarling around houses at jungle’s edge, baring white fangs and claws, terrorising the village.',
          'Stanza 4 (Zoo): Locked in concrete cell, strength behind bars, stalking length of cage, ignoring visitors.',
          'Stanza 5 (Zoo Night): Hears last voice at night—patrolling cars—and stares with brilliant eyes at brilliant stars.'
        ]
      },
      {
        heading: 'Core Message on Wildlife Captivity',
        points: [
          'Captivity strips an apex predator of dignity, instinct, and freedom—reducing fearsome strength to silent helplessness.',
          'Repetition of "brilliant" (eyes & stars) connects his trapped spirit to infinite freedom beyond bars.'
        ]
      }
    ],
    vaultTitle: 'Poetic Devices & Imagery (Board Focus)',
    vaultItems: [
      {
        name: 'Oxymoron',
        roleOrType: '"Quiet rage"',
        boardInsight: 'Pairs silence with fury—the tiger is furious at confinement yet powerless to roar or attack.'
      },
      {
        name: 'Personification',
        roleOrType: '"He" throughout',
        boardInsight: 'Referring to the tiger as "he" grants dignity, individuality, and emotional depth.'
      },
      {
        name: 'Metaphor & Alliteration',
        roleOrType: '"Pads of velvet quiet"',
        boardInsight: 'Soft velvet compares the tiger’s silent paws; alliteration in "behind bars", "plump deer pass", "concrete cell".'
      },
      {
        name: 'Repetition & Rhyme',
        roleOrType: 'ABCB · "Brilliant"',
        boardInsight: 'Repeating "brilliant" links the tiger’s yearning eyes to the untamed stars overhead.'
      }
    ],
    examCallout: {
      label: 'Top Board RTC Phrase',
      quoteOrTheme:
        '"In his quiet rage" & "His strength behind bars" — Contrast the caged pacing ("few steps") with natural majesty ("sliding through long grass").'
    },
    recap30s: [
      'Stanzas 1, 4, 5 = Zoo concrete cell; Stanzas 2, 3 = Wild jungle & village edge.',
      'Oxymoron: "quiet rage"; Metaphor: "pads of velvet quiet".',
      'Ending: hears patrolling cars, stares with brilliant eyes at brilliant stars.'
    ],
    mcqs: [
      {
        id: 'ff12-q1',
        type: 'Plot / Detail',
        prompt: 'Why does the tiger ignore the visitors at the zoo in Stanza 4?',
        options: [
          'He has already been fed a heavy meal by zookeepers.',
          'He knows his strength is locked behind bars and visitors only disturb his captive pacing.',
          'He cannot see clearly inside the bright concrete cell.',
          'He is waiting for the patrolling cars to arrive.'
        ],
        correctIndex: 1,
        explanation: 'Helpless behind concrete bars, he shows silent disdain for gawking crowds.'
      },
      {
        id: 'ff12-q2',
        type: 'Character / Message',
        prompt: 'What emotion is captured by the tiger staring at the "brilliant stars" at night?',
        options: [
          'Fear of darkness inside the jungle',
          'A deep, silent longing for freedom and his natural sky',
          'Anger at the moon for blocking his view',
          'Excitement for morning visitors'
        ],
        correctIndex: 1,
        explanation: 'The stars represent open, boundless freedom denied to him inside his concrete cell.'
      },
      {
        id: 'ff12-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'The poet calls the tiger’s emotion "quiet rage".',
        reason: 'Although furious over losing his freedom, the tiger is forced into silent pacing because he cannot escape his concrete cell.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Trapped helplessness suppresses his natural roar into quiet, suppressed anger.'
      },
      {
        id: 'ff12-q4',
        type: 'Extract / Device',
        extract: '"On pads of velvet quiet, / In his quiet rage."',
        prompt: 'Identify the two poetic devices present in these lines:',
        options: [
          'Simile and Hyperbole',
          'Metaphor and Oxymoron',
          'Onomatopoeia and Pun',
          'Irony and Refrain'
        ],
        correctIndex: 1,
        explanation: '"Pads of velvet" is a metaphor for soft paws; "quiet rage" is an oxymoron combining opposite ideas.'
      },
      {
        id: 'ff12-q5',
        type: 'Inference / Value',
        prompt: 'What would the tiger be doing near the water hole if he were free?',
        options: [
          'Playing peacefully with village dogs',
          'Lurking in shadows through tall grass to ambush plump deer',
          'Sleeping beneath concrete stones away from moonlight',
          'Staring at patrolling forest jeeps'
        ],
        correctIndex: 1,
        explanation: 'In Stanza 2, the natural tiger hunts in shadow near water holes where plump deer pass.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Poem 12, A Tiger in the Zoo by Leslie Norris. The poem alternates between a tiger trapped in a concrete zoo cage and the majestic life he ought to live in the jungle. Behind bars, he paces a few steps on velvet pads in quiet rage, ignoring visitors and listening to night patrolling cars while staring at brilliant stars. In the wild, he belongs lurking near water holes for plump deer and snarling along village edges.'
      },
      {
        section: 'Poetic Devices & Key Points',
        text: 'Note the ABCB rhyme scheme, the oxymoron "quiet rage", the metaphor "pads of velvet quiet", and the repetition of "brilliant" connecting his eyes to the stars. Always highlight the zoo-versus-jungle contrast in answers.'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Velvet pads, quiet rage, concrete cell. Contrasted with plump deer at water hole and village edge. Night patrolling cars and brilliant stars.'
      }
    ]
  },
  {
    id: 'ff-13-how-to-tell-wild-animals',
    order: 13,
    title: 'How to Tell Wild Animals',
    author: 'Carolyn Wells',
    book: 'First Flight',
    category: 'Poem',
    bookKey: 'first-flight-poems',
    settingLocation: 'Eastern Jungles (Humorous Field Guide)',
    summary60s:
      'Carolyn Wells writes a playful, darkly humorous guide on how to identify dangerous wild beasts—at the cost of getting eaten or hugged to death! Across six ABABCC stanzas, she introduces the tawny Asian Lion (roars as you die), the noble Bengal Tiger (black stripes on yellow ground—notice if he eats you), the peppered Leopard ("lep and lep again" despite roaring with pain), the Bear (hugs you very hard with a "caress"), the Hyena vs. Crocodile (hyenas come with merry smiles while crocodiles weep), and finally the harmless Chameleon (small lizard-like creature with no ears or wings—if nothing is on the tree, that’s the chameleon!).',
    highYieldNotes: [
      {
        heading: 'All 6 Animals & Comic Identification Clues',
        points: [
          '1. Asian Lion: Large, tawny beast in East jungles; roars at you as you’re dying.',
          '2. Bengal Tiger: Noble wild beast, black stripes on yellow ground; simple rule—if he eats you, he’s a Bengal Tiger.',
          '3. Leopard: Hide peppered with spots; leaps on you—roaring with pain does no good because he’ll only "lep and lep again".',
          '4. Bear: In your yard, hugs you very, very hard; gives "just one more caress" if you doubt.',
          '5. Hyena vs. Crocodile: Novice might nonplus ("be puzzled"); Hyenas come with merry smiles, Crocodiles weep tears.',
          '6. Chameleon: True chameleon is small, like a lizard; no ears, no single wing; if there is nothing on the tree, you see the chameleon (camouflage).'
        ]
      }
    ],
    vaultTitle: 'Poetic Devices & Humor (Board Focus)',
    vaultItems: [
      {
        name: 'Poetic Licence',
        roleOrType: '"lep and lep again"',
        boardInsight: 'Deliberate misspelling of "leap" ("lept", "lep") to preserve rhythm and rhyme with "leopard".'
      },
      {
        name: 'Irony & Euphemism',
        roleOrType: '"Just one more caress"',
        boardInsight: 'A bear’s lethal crush is humorously called a tender "caress", creating comic understatement.'
      },
      {
        name: 'Rhyme Scheme',
        roleOrType: 'ABABCC (6 Stanzas)',
        boardInsight: 'Bouncy nursery-rhyme cadence turns terrifying predators into comical absurdities.'
      },
      {
        name: 'Alliteration & Paradox',
        roleOrType: 'Sound & Sense',
        boardInsight: '"roaming round", "novice might nonplus", "he hasn’t any"; paradox of "seeing" a chameleon when "nothing" is visible.'
      }
    ],
    examCallout: {
      label: 'Guaranteed Board Question',
      quoteOrTheme:
        '"Poetic Licence": Why did Wells write "lept" and "lep"? To create comic rhyme with "leopard" and keep rhythmic flow!'
    },
    recap30s: [
      '6 beasts, ABABCC rhyme: Asian Lion (tawny roar), Bengal Tiger (stripes, eats you), Leopard (peppered spots, "lep and lep").',
      'Bear (deadly "caress"), Hyena (merry smiles) vs Crocodile (weeps), Chameleon (nothing on tree = camouflaged).'
    ],
    mcqs: [
      {
        id: 'ff13-q1',
        type: 'Plot / Detail',
        prompt: 'According to the poem, how can a novice distinguish a crocodile from a hyena?',
        options: [
          'Crocodiles have peppered spots while hyenas have black stripes.',
          'Hyenas come with merry smiles, whereas crocodiles weep while devouring prey.',
          'Crocodiles roar loudly in eastern jungles, while hyenas hug like bears.',
          'Hyenas live only in trees with chameleons.'
        ],
        correctIndex: 1,
        explanation: 'Wells contrasts "merry smiles" (hyenas) with crocodile tears ("if they weep they’re Crocodiles").'
      },
      {
        id: 'ff13-q2',
        type: 'Character / Message',
        prompt: 'What does the line "If there is nothing on the tree, ’Tis the chameleon you see" playfully highlight?',
        options: [
          'Chameleons are extinct in eastern forests.',
          'The chameleon’s extraordinary camouflage matches the tree’s colour completely.',
          'Chameleons have huge wings and fly away quickly.',
          'Chameleons live underground rather than on branches.'
        ],
        correctIndex: 1,
        explanation: 'Its colour-changing camouflage makes the branch appear empty even when it is sitting right there.'
      },
      {
        id: 'ff13-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'Carolyn Wells spells "leapt" and "leap" as "lept" and "lep" in the leopard stanza.',
        reason: 'She exercises poetic licence to make the lines rhyme humorously with "leopard".',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Bending standard spelling for rhyme and comic effect is classic poetic licence.'
      },
      {
        id: 'ff13-q4',
        type: 'Extract / Device',
        extract: '"Who hugs you very, very hard, / Be sure it is a Bear. / If you have any doubts, I guess / He’ll give you just one more caress."',
        prompt: 'What tone is created by calling a bear’s crushing grip a "caress"?',
        options: [
          'Tragic grief',
          'Darkly humorous irony',
          'Scientific precision',
          'Religious reverence'
        ],
        correctIndex: 1,
        explanation: 'Calling a fatal squeeze a loving "caress" exemplifies Wells’s playful, ironic humour.'
      },
      {
        id: 'ff13-q5',
        type: 'Inference / Value',
        prompt: 'What does the word "nonplus" mean in "A novice might nonplus"?',
        options: [
          'To attack fiercely',
          'To be confused or puzzled',
          'To smile cheerfully',
          'To run faster than a leopard'
        ],
        correctIndex: 1,
        explanation: 'A beginner ("novice") would be puzzled ("nonplussed") trying to tell beasts of prey apart.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Poem 13, How to Tell Wild Animals by Carolyn Wells. This witty poem poses as a survival guide to six creatures, joking that you identify them right as they attack you. The tawny Asian Lion roars as you die; the striped Bengal Tiger eats you; the spotted Leopard leaps again and again; the Bear crushes you with a lethal caress; Hyenas smile while Crocodiles weep; and if you see nothing on a tree, you’re looking at a camouflaged Chameleon.'
      },
      {
        section: 'Poetic Devices & Key Points',
        text: 'Remember the ABABCC rhyme scheme, poetic licence in "lept" and "lep", irony in calling a bear hug a "caress", and alliteration in "novice might nonplus" and "roaming round".'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Lion roars, Tiger eats, Leopard leps, Bear caresses, Hyena smiles, Crocodile weeps, Chameleon blends into empty trees.'
      }
    ]
  },
  {
    id: 'ff-14-the-ball-poem',
    order: 14,
    title: 'The Ball Poem',
    author: 'John Berryman',
    book: 'First Flight',
    category: 'Poem',
    bookKey: 'first-flight-poems',
    settingLocation: 'Harbour Pier',
    summary60s:
      'A young boy watches helplessly as his beloved ball bounces merrily down the street and splashes into the harbour water. Standing rigid and trembling, he stares down into the dark harbour where all his "young days" have gone. The speaker deliberately chooses NOT to intrude or offer him "a dime, another ball", because money is "external"—it can replace an object, never the memories and emotional attachment attached to it. Through this small crisis, the boy learns the "epistemology of loss": how to endure grief, accept responsibility in a "world of possessions", and stand up again.',
    highYieldNotes: [
      {
        heading: 'The Incident & Poet’s Restraint',
        points: [
          'Ball bounces "merrily" down the street and lands in the harbour water.',
          'Boy suffers "ultimate shaking grief", stands rigid, trembling, staring at the harbour.',
          'Speaker refuses to console him with "A dime, another ball, is worthless"—because he must sense his "first responsibility" in a world of possessions.'
        ]
      },
      {
        heading: 'Philosophy: Epistemology of Loss',
        points: [
          '"Money is external": wealth buys material objects, not lost childhood memories or innocence.',
          '"Epistemology of loss": understanding the nature and meaning of loss—a universal lesson every human must eventually learn to stand back up.'
        ]
      }
    ],
    vaultTitle: 'Poetic Devices & Keywords (Board Focus)',
    vaultItems: [
      {
        name: 'Free Verse',
        roleOrType: 'No Fixed Rhyme Scheme',
        boardInsight: 'Unrhymed conversational rhythm mirrors genuine, unscripted grief and inner reflection.'
      },
      {
        name: 'Anaphora & Repetition',
        roleOrType: '"What, what" / "Merrily" / "Balls"',
        boardInsight: '"What is the boy now... What, what is he to do?" and "Balls, balls will be lost always" emphasize inevitability.'
      },
      {
        name: 'Metaphor & Symbolism',
        roleOrType: 'The Ball = Childhood',
        boardInsight: 'The lost ball symbolizes innocence, carefree youth, and cherished possessions we inevitably lose.'
      },
      {
        name: 'Transferred Epithet & Alliteration',
        roleOrType: '"Desperate eyes" / "Buys a ball back"',
        boardInsight: 'It is the boy who is desperate, transferred to his eyes; alliteration in "buys a ball back".'
      }
    ],
    examCallout: {
      label: 'Must-Know Board Term',
      quoteOrTheme:
        '"The epistemology of loss" (from Greek episteme = knowledge): learning what it means to lose something irreplaceable and still move forward.'
    },
    recap30s: [
      'Free verse. Boy loses ball into harbour; "ultimate shaking grief".',
      'Poet won’t intrude with "a dime, another ball" -> "Money is external".',
      'Boy learns first responsibility & "epistemology of loss" in a world of possessions.'
    ],
    mcqs: [
      {
        id: 'ff14-q1',
        type: 'Plot / Detail',
        prompt: 'Why did the poet decide NOT to intrude on the boy or buy him a replacement ball?',
        options: [
          'He did not have a single dime in his pocket.',
          'He wanted the boy to independently learn his first responsibility and cope with loss.',
          'He was angry that the boy had been careless near the harbour.',
          'Harbour authorities forbade anyone from retrieving balls.'
        ],
        correctIndex: 1,
        explanation: 'A new ball would delay the boy’s vital emotional growth in accepting irreplaceable loss.'
      },
      {
        id: 'ff14-q2',
        type: 'Character / Message',
        prompt: 'What does the poet mean by "Money is external"?',
        options: [
          'Money should only be spent outdoors near harbours.',
          'Money can buy physical replacements, but it cannot heal emotional grief or restore memories.',
          'Coins are made of cheap external metals.',
          'Children should never carry pocket money.'
        ],
        correctIndex: 1,
        explanation: 'Material currency stays outside our emotional bond; it cannot restore "all his young days".'
      },
      {
        id: 'ff14-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'The boy stared down into the harbour for a long time, trembling and rigid.',
        reason: 'The ball carried deep childhood memories that vanished along with it into the water.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'He wasn’t merely grieving rubber and paint, but the "young days" tied to that ball.'
      },
      {
        id: 'ff14-q4',
        type: 'Extract / Device',
        extract: '"I am learning, well behind his desperate eyes, / The epistemology of loss..."',
        prompt: 'Identify the literary device in "desperate eyes":',
        options: [
          'Transferred Epithet',
          'Simile',
          'Oxymoron',
          'Onomatopoeia'
        ],
        correctIndex: 0,
        explanation: 'The adjective "desperate" describes the boy’s state of mind, transferred onto his eyes.'
      },
      {
        id: 'ff14-q5',
        type: 'Inference / Value',
        prompt: 'Which life skill does "knowing what every man must one day know" refer to?',
        options: [
          'How to swim safely near busy harbours',
          'How to save dimes carefully in a world of possessions',
          'How to accept inevitable losses and stand up again resiliently',
          'How to avoid playing with balls near streets'
        ],
        correctIndex: 2,
        explanation: 'Resilience in the face of loss ("how to stand up") is the poem’s universal coming-of-age lesson.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Poem 14, The Ball Poem by John Berryman. Written in free verse, it captures a boy watching his ball bounce merrily into a harbour. Overcome by shaking grief, he stares where his young days went. The poet refuses to offer him a dime for a new ball, recognizing that money is external and cannot replace memories. Instead, the boy learns his first responsibility and the epistemology of loss—how to stand up after losing something dear.'
      },
      {
        section: 'Poetic Devices & Key Points',
        text: 'Focus on Free Verse, Symbolism where the ball represents lost childhood, Transferred Epithet in "desperate eyes", Anaphora in "What, what", and Alliteration in "buys a ball back".'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Ball falls in harbour. Shaking grief. No dime offered; money is external. World of possessions. Epistemology of loss teaches how to stand up.'
      }
    ]
  },
  {
    id: 'ff-15-amanda',
    order: 15,
    title: 'Amanda!',
    author: 'Robin Klein',
    book: 'First Flight',
    category: 'Poem',
    bookKey: 'first-flight-poems',
    settingLocation: 'Domestic Living Room vs. Inner Daydreams',
    summary60s:
      'Robin Klein dramatizes the conflict between constant parental nagging and a pre-teen’s longing for freedom. Outside the parentheses, an irritable mother/elder scolds Amanda endlessly—don’t bite nails, don’t hunch shoulders, sit straight, finish homework, tidy room, clean shoes, don’t eat chocolate because of acne, stop sulking. Inside parentheses `( )`, Amanda escapes into three vivid silent daydreams: drifting peacefully as a mermaid in an emerald sea, roaming dusty streets barefoot as an orphan where "silence is golden, freedom is sweet", and living high in a tranquil tower like Rapunzel—vowing she would never let down her bright hair.',
    highYieldNotes: [
      {
        heading: 'Nagging Commands vs. Parenthetical Escapes',
        points: [
          'Stanza 1 -> Nails, shoulders, slouching | Stanza 2 (Fantasy 1): Mermaid drifting blissfully in languid emerald sea.',
          'Stanza 3 -> Homework, room, shoes | Stanza 4 (Fantasy 2): Orphan roaming street, patterning dust with bare feet ("silence is golden, freedom is sweet").',
          'Stanza 5 -> Chocolate & acne, "Look at me when I’m speaking!" | Stanza 6 (Fantasy 3): Rapunzel in peaceful tower—refuses to let down her bright hair so no intruder breaks her peace.',
          'Stanza 7 -> "Stop that sulking at once, Amanda! Anyone would think that I nagged at you, Amanda!" (deep irony!).'
        ]
      }
    ],
    vaultTitle: 'Poetic Devices & Structure (Board Focus)',
    vaultItems: [
      {
        name: 'Parentheses ( )',
        roleOrType: 'Typographic Contrast',
        boardInsight: 'Stanzas 2, 4, 6 sit in brackets to show Amanda’s silent, unheard mental escape from nagging.'
      },
      {
        name: 'Allusion',
        roleOrType: 'Mermaid & Rapunzel',
        boardInsight: 'Fairy-tale figures contrast magical autonomy against stifling domestic control.'
      },
      {
        name: 'Metaphor',
        roleOrType: '"Silence is golden, freedom is sweet"',
        boardInsight: 'Compares silence to precious gold and freedom to sweetness; "emerald sea" compares green water to emerald.'
      },
      {
        name: 'Anaphora & Epiphora',
        roleOrType: '"Don’t..." / "Amanda!"',
        boardInsight: 'Repetition of "Don’t bite... Don’t hunch..." and ending lines with "Amanda!" mimic relentless scolding.'
      }
    ],
    examCallout: {
      label: 'Closing Situational Irony',
      quoteOrTheme:
        '"Anyone would think that I nagged at you, Amanda!" — The speaker nags Amanda continuously, yet blames Amanda’s "moodiness" for making her look like a nag!'
    },
    recap30s: [
      '7 stanzas alternating scolding (AABA) with bracketed daydreams (CCC / DDD).',
      '3 fantasies: Mermaid (emerald sea), Orphan (dusty street, golden silence), Rapunzel (won’t let down hair).',
      'Final irony: Mother accuses Amanda of sulking and fears looking like a nag.'
    ],
    mcqs: [
      {
        id: 'ff15-q1',
        type: 'Plot / Detail',
        prompt: 'Why does Amanda imagine herself as Rapunzel in Stanza 6—yet insist she will "never let down my bright hair"?',
        options: [
          'She dislikes combing long hair every morning.',
          'She longs for peaceful solitude in the tower and wants no prince or parent intruding.',
          'She is afraid of heights outside the tower window.',
          'Her mother forbade her from reading fairy tales.'
        ],
        correctIndex: 1,
        explanation: 'Unlike the classic fairy tale, Amanda wants uninterrupted peace without anyone climbing up to control her.'
      },
      {
        id: 'ff15-q2',
        type: 'Character / Message',
        prompt: 'Why are Amanda’s thoughts placed inside parentheses (brackets)?',
        options: [
          'Because they were spoken loudly to her teacher.',
          'To show they are silent, internal daydreams kept secret from the nagging speaker.',
          'Because the poet wrote them as optional footnotes.',
          'To indicate Amanda is reading from a storybook.'
        ],
        correctIndex: 1,
        explanation: 'The brackets visually separate Amanda’s quiet inner sanctuary from external scolding.'
      },
      {
        id: 'ff15-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'Amanda wishes she were an orphan roaming the street barefoot.',
        reason: 'She feels so suffocated by constant rules that even orphanhood seems freer and quieter than her home.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Wishing for orphanhood shockingly reveals how stifling micromanagement feels to a child.'
      },
      {
        id: 'ff15-q4',
        type: 'Extract / Device',
        extract: '"The silence is golden, the freedom is sweet."',
        prompt: 'Which poetic device is used in this line?',
        options: [
          'Simile',
          'Metaphor',
          'Oxymoron',
          'Personification'
        ],
        correctIndex: 1,
        explanation: 'Silence is directly equated with gold, and freedom with sweet flavour, without using "like" or "as".'
      },
      {
        id: 'ff15-q5',
        type: 'Inference / Value',
        prompt: 'What irony lies in the parent’s final statement, "Anyone would think that I nagged at you, Amanda!"?',
        options: [
          'The parent had only spoken kindly once during the entire day.',
          'The parent spent the whole poem nagging Amanda yet refuses to recognize their own fault.',
          'Amanda was actually nagging her younger sibling.',
          'Nobody else lived in the house to hear them.'
        ],
        correctIndex: 1,
        explanation: 'The parent cares more about appearances ("what anyone would think") than listening to Amanda’s feelings.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Poem 15, Amanda by Robin Klein. Alternating between outer scolding and bracketed inner thoughts, the poem shows a young girl overwhelmed by endless instructions—sit straight, finish homework, clean shoes, avoid chocolate. Amanda retreats into three daydreams: drifting as a sole mermaid in an emerald sea, walking barefoot as an orphan in golden silence, and living tranquilly as Rapunzel who refuses to let down her hair. Ironically, the speaker ends by scolding her for sulking, worried someone might think she nags!'
      },
      {
        section: 'Poetic Devices & Key Points',
        text: 'Notice the parentheses enclosing Amanda’s voice, Allusions to Mermaid and Rapunzel, Metaphor in "Silence is golden, freedom is sweet", and Anaphora in repeated "Don’t" commands.'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Parent nags posture, homework, chocolate. Amanda escapes into Mermaid, Orphan, and Rapunzel fantasies. Bracketed inner voice versus outer control. Final irony: "Anyone would think I nagged!"'
      }
    ]
  },
  {
    id: 'ff-16-the-trees',
    order: 16,
    title: 'The Trees',
    author: 'Adrienne Rich',
    book: 'First Flight',
    category: 'Poem',
    bookKey: 'first-flight-poems',
    settingLocation: 'Veranda House Moving into Empty Forest',
    summary60s:
      'Adrienne Rich depicts indoor decorative trees breaking free from a cramped house at night to reclaim their rightful home in an empty forest. All night long, roots strain to disengage from veranda floor cracks, leaves press against window glass, and small twigs stiff with exertion shuffle like "newly discharged patients half-dazed" toward clinic doors. Inside, the poet sits writing long letters, barely mentioning this silent departure while the smell of leaves and lichen reaches her like a voice. At dawn, the glass shatters, the trees stumble forward into the night winds, and the full moon breaks like a mirror flashing in the tallest oak’s crown.',
    highYieldNotes: [
      {
        heading: 'Extended Metaphor & Night Struggle',
        points: [
          'Opening paradox: The forest was empty all these days—no bird could sit, no insect hide, no sun bury its feet in shadow—because trees were trapped indoors.',
          'Night escape: Roots work all night to break free from cracks in the veranda floor; cramped boughs shuffle like newly discharged, half-dazed hospital patients.',
          'Speaker’s detachment/complicity: Writes long letters inside doors opening onto veranda; barely mentions the departure; hears whispers in her head that will be "silent tomorrow".',
          'Climax: Glass breaks! Trees stumble forward; winds rush to meet them; the moon breaks like a mirror whose pieces crown the tallest oak.'
        ]
      },
      {
        heading: 'Dual Layer Meaning (Eco + Feminist)',
        points: [
          'Ecological: Nature rebelled against artificial domestic confinement and deforestation, returning to renew the empty forest.',
          'Feminist / Liberation: Trees symbolize women confined inside domestic walls finally breaking out into freedom and self-realization.'
        ]
      }
    ],
    vaultTitle: 'Poetic Devices & Imagery (Board Focus)',
    vaultItems: [
      {
        name: 'Simile',
        roleOrType: 'Patients & Mirror',
        boardInsight: '"like newly discharged patients" (boughs); "still reaches like a voice" (scent); "broken like a mirror" (moon).'
      },
      {
        name: 'Personification',
        roleOrType: 'Trees, Sun, Winds',
        boardInsight: 'Trees work, strain, and stumble; sun "buries its feet"; winds "rush to meet them".'
      },
      {
        name: 'Extended Metaphor',
        roleOrType: 'Freedom Struggle',
        boardInsight: 'Indoor trees struggling through glass represent oppressed beings (nature & women) reclaiming agency.'
      },
      {
        name: 'Free Verse & Enjambment',
        roleOrType: 'Fluid Movement',
        boardInsight: 'Unrhymed flowing lines capture the relentless night-long creep toward liberation.'
      }
    ],
    examCallout: {
      label: 'Most Asked Board Simile',
      quoteOrTheme:
        '"Like newly discharged patients / half-dazed, moving / to the clinic doors" — Boughs were cramped and weakened indoors just like recovering patients eager for open air.'
    },
    recap30s: [
      'Empty forest (no birds/insects/sun shadows) -> Indoor trees work all night to escape.',
      'Roots disengage veranda cracks; boughs shuffle like discharged patients; poet writes long letters.',
      'Glass shatters -> Winds rush to greet trees -> Moon breaks like a mirror in tallest oak’s crown.'
    ],
    mcqs: [
      {
        id: 'ff16-q1',
        type: 'Plot / Detail',
        prompt: 'Why could no bird sit, insect hide, or sun bury its feet in shadow in the forest earlier?',
        options: [
          'A forest fire had burned every branch to ashes.',
          'The trees had been confined indoors inside people’s homes, leaving the forest empty.',
          'Heavy winter snow covered the entire forest floor.',
          'The poet locked the forest gates during summer.'
        ],
        correctIndex: 1,
        explanation: 'Decorative trees were trapped inside houses, leaving the natural forest barren.'
      },
      {
        id: 'ff16-q2',
        type: 'Character / Message',
        prompt: 'Why does the poet compare the moving tree boughs to "newly discharged patients"?',
        options: [
          'The trees were infected by harmful garden pests.',
          'Having been cramped indoors so long, the boughs look dazed, stiff, and desperate to reach fresh outdoor air.',
          'Doctors came to prune the veranda plants at midnight.',
          'The poet was writing letters from a hospital room.'
        ],
        correctIndex: 1,
        explanation: 'Both cramped branches and recovering patients move stiffly yet eagerly toward open freedom.'
      },
      {
        id: 'ff16-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'By the end of the poem, the full moon appears "broken like a mirror".',
        reason: 'The tall crown of the oak tree blocks and fragments the moonlight into shimmering pieces.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Once the oaks stand tall outside again, their canopy breaks the moon’s glow like mirror shards.'
      },
      {
        id: 'ff16-q4',
        type: 'Extract / Device',
        extract: '"no sun bury its feet in shadow"',
        prompt: 'Which poetic device is used in this line?',
        options: [
          'Personification',
          'Oxymoron',
          'Allusion',
          'Onomatopoeia'
        ],
        correctIndex: 0,
        explanation: 'The sun is given human "feet" that can be buried in shadow—personification.'
      },
      {
        id: 'ff16-q5',
        type: 'Inference / Value',
        prompt: 'What symbolic meaning beyond ecology do critics and CBSE examiners associate with "The Trees"?',
        options: [
          'The economic cost of maintaining wooden verandas',
          'Women breaking free from domestic confinement to claim freedom and voice',
          'The danger of leaving glass windows unlocked at night',
          'The importance of writing letters rather than talking'
        ],
        correctIndex: 1,
        explanation: 'Adrienne Rich is famed for feminist poetry; domestic trees escaping into the open symbolize women’s liberation.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Poem 16, The Trees by Adrienne Rich. Decorative trees confined inside a house work silently all night to escape back into the empty forest. Roots strain from veranda cracks, leaves press at glass, and stiff boughs shuffle like newly discharged patients. Meanwhile, the poet writes long letters, sensing the scent of leaves and whispers before glass shatters, winds rush to welcome the trees, and the moon fragments like a broken mirror over the tallest oak.'
      },
      {
        section: 'Poetic Devices & Key Points',
        text: 'Highlight the three major similes: like newly discharged patients, like a voice into the rooms, and broken like a mirror. Note personification in "no sun bury its feet", and the dual ecological and feminist metaphor of liberation.'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Empty forest awaits indoor trees. Roots pull from veranda; boughs move like discharged patients. Glass breaks, winds rush in, moon breaks like mirror over oak.'
      }
    ]
  },
  {
    id: 'ff-17-fog',
    order: 17,
    title: 'Fog',
    author: 'Carl Sandburg',
    book: 'First Flight',
    category: 'Poem',
    bookKey: 'first-flight-poems',
    settingLocation: 'Harbour and City Skyline',
    summary60s:
      'In just six short lines of free verse, Carl Sandburg captures the quiet, mysterious arrival and departure of fog by comparing it to a cat. Just like a feline stepping noiselessly on "little cat feet", the fog creeps silently over the harbour and city, sits hunched calmly on its "haunches" observing everything in silence, and then suddenly moves on without warning.',
    highYieldNotes: [
      {
        heading: '6-Line Miniature Masterpiece',
        points: [
          '"The fog comes / on little cat feet. / It sits looking / over harbour and city / on silent haunches / and then moves on."',
          'Three swift stages matching a cat: (1) Stealthy arrival, (2) Watchful stillness ("on silent haunches"), (3) Unpredictable quiet departure.'
        ]
      }
    ],
    vaultTitle: 'Poetic Devices & Imagery (Board Focus)',
    vaultItems: [
      {
        name: 'Extended Metaphor',
        roleOrType: 'Fog = Cat',
        boardInsight: 'Without using "like" or "as", Sandburg sustains the cat comparison across the entire poem.'
      },
      {
        name: 'Personification',
        roleOrType: '"It sits looking"',
        boardInsight: 'Fog is portrayed as an alert, observing living creature resting on haunches.'
      },
      {
        name: 'Free Verse & Enjambment',
        roleOrType: 'No Rhyme Scheme',
        boardInsight: 'Lines flow smoothly into one another without punctuation breaks until the full stop at line 2 and line 6.'
      },
      {
        name: 'Transferred Epithet',
        roleOrType: '"Silent haunches"',
        boardInsight: 'Silence belongs to the fog/atmosphere, transferred onto the cat-like posture ("haunches").'
      }
    ],
    examCallout: {
      label: 'Three-Way Cat Parallel',
      quoteOrTheme:
        'Stealth ("little cat feet") + Silent Watchfulness ("silent haunches" over harbour & city) + Independent Departure ("moves on") = Nature’s quiet mystery.'
    },
    recap30s: [
      '6 lines, Free Verse, Extended Metaphor (Fog = Cat).',
      'Arrives on little cat feet -> sits on silent haunches over harbour and city -> moves on.'
    ],
    mcqs: [
      {
        id: 'ff17-q1',
        type: 'Plot / Detail',
        prompt: 'What does the fog overlook while sitting silently on its haunches?',
        options: [
          'Mountain valleys and tall pine trees',
          'The harbour and the city',
          'A quiet village schoolroom',
          'Ships sailing across the deep ocean'
        ],
        correctIndex: 1,
        explanation: 'Sandburg explicitly writes "It sits looking / over harbour and city".'
      },
      {
        id: 'ff17-q2',
        type: 'Character / Message',
        prompt: 'Which three traits link the fog to a cat in Carl Sandburg’s poem?',
        options: [
          'Loud growling, fierce hunting, and playful jumping',
          'Noiseless arrival, calm watchful stillness, and sudden quiet departure',
          'Bright colourful fur, sharp claws, and fear of water',
          'Sleeping all winter and chasing mice'
        ],
        correctIndex: 1,
        explanation: 'Both appear stealthily, watch silently, and drift away unpredictably.'
      },
      {
        id: 'ff17-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'Sandburg’s poem "Fog" uses no rhyme scheme at all.',
        reason: 'Free verse mirrors the unhurried, irregular, and unpredictable drift of real mist.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Absence of rigid rhyme reinforces the effortless, quiet drift of fog.'
      },
      {
        id: 'ff17-q4',
        type: 'Extract / Device',
        extract: '"The fog comes / on little cat feet."',
        prompt: 'Which poetic device dominates this opening comparison?',
        options: [
          'Simile',
          'Metaphor',
          'Oxymoron',
          'Irony'
        ],
        correctIndex: 1,
        explanation: 'It directly attributes "little cat feet" to fog without "like" or "as"—a metaphor.'
      },
      {
        id: 'ff17-q5',
        type: 'Inference / Value',
        prompt: 'What does "on silent haunches" suggest about the fog’s pause over the city?',
        options: [
          'It settles temporarily in poised, patient stillness before drifting on.',
          'It causes dangerous traffic accidents on every road.',
          'It refuses to leave until sunlight burns it away.',
          'It makes roaring noises over the harbour water.'
        ],
        correctIndex: 0,
        explanation: 'Sitting on haunches evokes temporary, alert stillness ready to move at any instant.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Poem 17, Fog by Carl Sandburg. In six delicate free-verse lines, the poet compares fog to a quiet cat. It arrives invisibly on little cat feet, perches over the harbour and city on silent haunches, and then moves on without warning.'
      },
      {
        section: 'Poetic Devices & Key Points',
        text: 'Remember four key terms: Extended Metaphor comparing fog to a cat, Free Verse with zero rhyme scheme, Enjambment flowing across lines, and Personification in "It sits looking".'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Six lines, free verse. Little cat feet, silent haunches, harbour and city, moves on. Extended metaphor for quiet nature.'
      }
    ]
  },
  {
    id: 'ff-18-custard-the-dragon',
    order: 18,
    title: 'The Tale of Custard the Dragon',
    author: 'Ogden Nash',
    book: 'First Flight',
    category: 'Poem',
    bookKey: 'first-flight-poems',
    settingLocation: 'Belinda’s Little White House',
    summary60s:
      'Ogden Nash’s humorous ballad introduces Belinda, who lives in a little white house with four pets: Ink (little black kitten), Blink (little grey mouse), Mustard (little yellow dog), and Custard (a "realio, trulio" pet dragon). Despite Custard’s fearsome anatomy—big sharp teeth, spikes on top, scales underneath, fireplace mouth, chimney nose, and daggers on toes—Ink, Blink, Mustard, and Belinda boast endlessly of their own bravery while mocking Custard for crying for a "nice safe cage". Everything reverses when a pistol-wielding pirate climbs through the window: Belinda pales, Mustard flees yelping, Ink trickles downstairs, Blink hides in his mousehole—and "cowardly" Custard snorts like an engine, clashes his iron tail, charges like a robin at a worm, and gobbles the pirate whole! Afterward, the braggarts quickly invent excuses claiming they’d have been twice as brave, while modest Custard still agrees everyone else is braver and begs for his safe cage.',
    highYieldNotes: [
      {
        heading: 'The Household Boasters vs. Custard',
        points: [
          'Belinda = "brave as a barrel full of bears"; Ink & Blink = "chased lions down the stairs"; Mustard = "brave as a tiger in a rage".',
          'Custard = mocked and tickled unmercifully (especially by Ink, Blink, Mustard calling him "Percival", after King Arthur’s knight!).',
          'Pirate entry: Pistol in left hand, pistol in right, cutlass bright in teeth, black beard, one wooden leg.'
        ]
      },
      {
        heading: 'Reversal of Roles & Comic Ending',
        points: [
          'True crisis reveals true courage: boasters vanish ("Meowch!", "Ooh!"); Custard battles heroically and eats the pirate "every bit".',
          'Post-crisis excuse-making: Mustard says he got "flustered"; Ink & Blink claim they’d have been "three times as brave".',
          'Humility: Custard calmly agrees they are braver and keeps asking for a nice safe cage—Ballad ends by repeating Stanzas 1 & 4 in present tense.'
        ]
      }
    ],
    vaultTitle: 'Poetic Devices & Literary Clues (Board Focus)',
    vaultItems: [
      {
        name: 'Ballad & AABB Rhyme',
        roleOrType: 'Mock-Heroic Song',
        boardInsight: 'Tells a dramatic story in bouncy four-line AABB stanzas with playful coined words ("realio, trulio").'
      },
      {
        name: 'Simile & Metaphor',
        roleOrType: 'Rich Comparisons',
        boardInsight: 'Similes: "barrel full of bears", "snorting like an engine", "like a robin at a worm"; Metaphors: "mouth like a fireplace", "chimney for a nose", "daggers on his toes".'
      },
      {
        name: 'Allusion',
        roleOrType: '"Percival"',
        boardInsight: 'Sarcastically naming Custard after Sir Percival (a brave knight of King Arthur’s court) mocks his perceived cowardice.'
      },
      {
        name: 'Onomatopoeia & Oxymoron',
        roleOrType: '"Meowch!" / "Pet Dragon"',
        boardInsight: 'Sound words like "clatter", "clank", "jangling", "weeck", "meowch"; "pet dragon" playfully pairs fierce and tame.'
      }
    ],
    examCallout: {
      label: 'Central Moral & Irony',
      quoteOrTheme:
        'Empty boasts vanish in real danger; true courage is quiet, humble, and shines through action—not loud pride.'
    },
    recap30s: [
      'Belinda + Ink (kitten), Blink (mouse), Mustard (dog), Custard (dragon mocked as "Percival").',
      'Pirate attacks with two pistols & cutlass -> Boasters flee -> Custard snorts like engine & eats pirate.',
      'Afterward boasters brag again; humble Custard still asks for a nice safe cage.'
    ],
    mcqs: [
      {
        id: 'ff18-q1',
        type: 'Plot / Detail',
        prompt: 'Why did Ink, Blink, and Mustard rudely call Custard "Percival"?',
        options: [
          'Percival was the original name of the pirate.',
          'To sarcastically mock Custard’s timidity by naming him after a brave Arthurian knight.',
          'Because Custard loved listening to medieval poems.',
          'Belinda adopted him from a knight named Percival.'
        ],
        correctIndex: 1,
        explanation: 'Sir Percival symbolizes legendary bravery, making the nickname bitingly sarcastic for a cage-seeking dragon.'
      },
      {
        id: 'ff18-q2',
        type: 'Character / Message',
        prompt: 'How did Custard react right after eating the pirate when the other pets started boasting again?',
        options: [
          'He kicked Mustard and Ink out of the little white house.',
          'He calmly agreed that everybody else was braver and still asked for a nice safe cage.',
          'He demanded a gold medal from Belinda.',
          'He boasted that he was ten times braver than a barrel of bears.'
        ],
        correctIndex: 1,
        explanation: 'Custard’s modesty contrasts hilariously with Ink, Blink, and Mustard’s shameless bragging.'
      },
      {
        id: 'ff18-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'Ink, Blink, and Mustard fled immediately when the pirate climbed through the window.',
        reason: 'Their loud boasts of chasing lions and tigers were empty vanity rather than genuine courage.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Real danger exposes boastful vanity instantly.'
      },
      {
        id: 'ff18-q4',
        type: 'Extract / Device',
        extract: '"He went at the pirate like a robin at a worm."',
        prompt: 'Identify the poetic device and effect in this line:',
        options: [
          'Metaphor showing Custard’s laziness',
          'Simile highlighting how swiftly and effortlessly Custard attacked the pirate',
          'Personification of the pirate’s wooden leg',
          'Oxymoron comparing a bird to a dragon'
        ],
        correctIndex: 1,
        explanation: 'Using "like" compares Custard’s eager charge against the pirate to a robin pouncing on a worm.'
      },
      {
        id: 'ff18-q5',
        type: 'Inference / Value',
        prompt: 'Why does Ogden Nash use invented words like "realio, trulio"?',
        options: [
          'To imitate serious Victorian tragedy',
          'To add playful, singsong comic charm suited to a humorous ballad',
          'Because he forgot standard dictionary spellings',
          'To show Custard’s lack of formal schooling'
        ],
        correctIndex: 1,
        explanation: 'Coined words ("realio, trulio", "meowch") enhance the lighthearted mock-heroic ballad tone.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Poem 18, The Tale of Custard the Dragon by Ogden Nash. Belinda lives in a little white house with four pets: Ink the kitten, Blink the mouse, Mustard the dog, and Custard the dragon. While Belinda and her three smaller pets boast endlessly and mock Custard as a coward begging for a safe cage, all of them flee when an armed pirate breaks in. Only Custard charges like a robin at a worm and devours the pirate—yet afterward, the others boast again while humble Custard agrees they are braver.'
      },
      {
        section: 'Poetic Devices & Key Points',
        text: 'Spot the AABB ballad rhyme, poetic licence in "realio, trulio", allusion in "Percival", similes like "snorting like an engine" and "like a robin at a worm", and metaphors like "chimney for a nose" and "daggers on his toes".'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Belinda, Ink, Blink, Mustard boast. Custard wants a safe cage. Pirate arrives: boasters hide, Custard eats pirate. Humble dragon still prefers peace over pride.'
      }
    ]
  },
  {
    id: 'ff-19-for-anne-gregory',
    order: 19,
    title: 'For Anne Gregory',
    author: 'W.B. Yeats',
    book: 'First Flight',
    category: 'Poem',
    bookKey: 'first-flight-poems',
    settingLocation: 'Philosophical Dialogue on Beauty & Love',
    summary60s:
      'In a gentle three-stanza dialogue, a speaker warns young Anne Gregory that no man will ever love her purely "for yourself alone" and not her "yellow hair", which hangs like "great honey-coloured ramparts at your ear". Determined to prove that inner character matters more than physical beauty, Anne replies that she can dye her hair brown, black, or carrot so young men might love her for herself alone. In the final stanza, the speaker cites an "old religious man" who found a sacred text proving that "only God, my dear, / Could love you for yourself alone / And not your yellow hair."',
    highYieldNotes: [
      {
        heading: 'Three-Stanza Argument Progression',
        points: [
          'Stanza 1 (Speaker): Men fall into despair over Anne’s "honey-coloured ramparts" (golden locks framing her ear) and cannot separate outer beauty from inner soul.',
          'Stanza 2 (Anne): Offers to dye her hair brown, black, or carrot—challenging shallow admirers to love her inner self.',
          'Stanza 3 (Speaker’s Wisdom): Quotes "an old religious man" who proved via sacred text that only God—free from human superficiality—loves unconditionally for the soul alone.'
        ]
      }
    ],
    vaultTitle: 'Poetic Devices & Concepts (Board Focus)',
    vaultItems: [
      {
        name: 'Metaphor',
        roleOrType: '"Honey-coloured ramparts"',
        boardInsight: 'Compares Anne’s thick golden hair framing her ear to protective castle ramparts shielding her true self.'
      },
      {
        name: 'Rhyme Scheme',
        roleOrType: 'ABCBDB (3 Stanzas)',
        boardInsight: 'Smooth lyrical cadence fitting a conversational philosophical ballad.'
      },
      {
        name: 'Alliteration & Repetition',
        roleOrType: 'Sound & Emphasis',
        boardInsight: 'Alliteration: "set such", "your yellow"; Repetition: "for yourself alone" and "yellow hair" underscore the core dilemma.'
      },
      {
        name: 'Human vs. Divine Love',
        roleOrType: 'Central Theme',
        boardInsight: 'Human attraction is swayed by physical appearance; only divine love sees purely into the soul.'
      }
    ],
    examCallout: {
      label: 'Key Metaphor Explained (3M Favorite)',
      quoteOrTheme:
        '"Great honey-coloured / Ramparts at your ear" — Just as fortress walls hide what lies inside, Anne’s dazzling golden hair distracts admirers from seeing her true inner spirit.'
    },
    recap30s: [
      'ABCBDB rhyme. Stanza 1: Men love golden hair ("honey-coloured ramparts"), not inner self.',
      'Stanza 2: Anne offers to dye hair brown, black, or carrot.',
      'Stanza 3: Old religious man’s text -> Only God loves for yourself alone.'
    ],
    mcqs: [
      {
        id: 'ff19-q1',
        type: 'Plot / Detail',
        prompt: 'Why does Anne Gregory say she could dye her hair brown, black, or carrot?',
        options: [
          'She dislikes the bright golden colour of her hair.',
          'To test whether young men would then love her for her inner self rather than outer beauty.',
          'An old religious man advised her to change her hairstyle.',
          'To disguise herself from jealous friends.'
        ],
        correctIndex: 1,
        explanation: 'Anne wants genuine love rooted in character rather than superficial attraction to golden locks.'
      },
      {
        id: 'ff19-q2',
        type: 'Character / Message',
        prompt: 'What truth did the "old religious man" discover in his sacred text?',
        options: [
          'Yellow hair brings great fortune in marriage.',
          'Only God can love a human being purely for their inner soul, untainted by physical appearance.',
          'Dyeing hair is forbidden by ancient traditions.',
          'Young men never fall into despair over beauty.'
        ],
        correctIndex: 1,
        explanation: 'Human love inevitably reacts to outward features; unconditional spiritual love belongs to God alone.'
      },
      {
        id: 'ff19-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'The poet calls Anne’s yellow hair "great honey-coloured ramparts at your ear".',
        reason: 'Her captivating locks act like protective fortress walls that stop admirers from seeing beyond her outward beauty.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Like castle ramparts surrounding a city, her golden hair surrounds her face and bars superficial viewers from her soul.'
      },
      {
        id: 'ff19-q4',
        type: 'Extract / Device',
        extract: '"That he had found a text to prove / That only God, my dear, / Could love you for yourself alone"',
        prompt: 'Identify the rhyme scheme of each stanza in "For Anne Gregory":',
        options: [
          'AABBCC',
          'ABABAB',
          'ABCBDB',
          'Free verse without rhyme'
        ],
        correctIndex: 2,
        explanation: 'Lines 2, 4, and 6 rhyme ("despair / ear / hair", "there / hair", "prove / dear / alone / hair" -> ABCBDB).'
      },
      {
        id: 'ff19-q5',
        type: 'Inference / Value',
        prompt: 'What does this poem encourage readers to reflect upon?',
        options: [
          'How to choose the best hair dye colours',
          'The contrast between superficial human attraction and unconditional inner-worth love',
          'Why young women should avoid talking to old religious men',
          'Why ramparts were built around ancient cities'
        ],
        correctIndex: 1,
        explanation: 'Yeats invites reflection on society’s obsession with physical beauty over inner character.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Poem 19, For Anne Gregory by W.B. Yeats. A speaker tells young Anne that men fall into despair over her honey-coloured ramparts of yellow hair rather than loving her for herself alone. Determined to be valued for her character, Anne offers to dye her hair brown, black, or carrot. The speaker gently concludes by quoting an old religious man: only God can love someone purely for themselves alone, beyond outward beauty.'
      },
      {
        section: 'Poetic Devices & Key Points',
        text: 'Remember the ABCBDB rhyme scheme, the rich metaphor "honey-coloured ramparts" comparing golden locks to fortress walls, alliteration in "your yellow", and the central contrast between human superficiality and divine unconditional love.'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Honey-coloured ramparts equals yellow hair. Anne offers brown, black, or carrot dye. Old religious man says only God loves for yourself alone.'
      }
    ]
  }
];
