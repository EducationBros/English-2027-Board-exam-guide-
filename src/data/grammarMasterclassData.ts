/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GrammarQuestion {
  id: string;
  topic: 'Tenses' | 'Modals' | 'Subject-Verb Concord' | 'Reported Speech' | 'Determiners';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GrammarTopicGuide {
  id: 'Tenses' | 'Modals' | 'Subject-Verb Concord' | 'Reported Speech' | 'Determiners';
  title: string;
  cbseWeightage: string;
  coreRules: string[];
  commonTraps: string[];
}

export const GRAMMAR_GUIDES: GrammarTopicGuide[] = [
  {
    id: 'Tenses',
    title: 'Tenses (Fill in the Blanks / Editing / Omission)',
    cbseWeightage: '3–4 Marks in Section B Grammar',
    coreRules: [
      'Simple Present: Expresses habitual actions, universal truths, and timeless facts ("The sun rises in the east").',
      'Present Continuous: Actions happening at the moment of speaking or ongoing trends ("She is reading a novel").',
      'Present Perfect: Past action with ongoing relevance or unstated time ("He has completed his board project").',
      'Simple Past: Actions completed at a definite past time, often with time markers like yesterday, in 2024 ("Gandhi led the Salt March").',
      'Past Continuous: An ongoing action interrupted by another past action ("While I was studying, the doorbell rang").',
      'Past Perfect: The earlier of two past actions ("The train had left before we reached the station").',
      'Future Time: Expressing future plans, predictions, or conditional results ("If you study hard, you will score 95%").'
    ],
    commonTraps: [
      'Confusing Simple Past with Present Perfect (look for specific past time markers vs. current result).',
      'Mismatching conditional time clauses ("When he will come" is incorrect; use "When he comes").'
    ]
  },
  {
    id: 'Modals',
    title: 'Modals (Ability, Permission, Obligation, Advice, Possibility)',
    cbseWeightage: '2–3 Marks in Section B Grammar',
    coreRules: [
      'Can / Could: Ability or capacity in present (can) and past (could). Also polite requests ("Could you help me?").',
      'May / Might: Permission ("May I come in?") and weak possibility ("It might rain today").',
      'Must / Have to: Strong obligation, necessity, or moral duty ("Students must wear school uniform").',
      'Should / Ought to: Advice, recommendation, or moral obligation ("You should revise your notes daily").',
      'Will / Would: Future volition, determination, or polite past habits ("Would you like some tea?").'
    ],
    commonTraps: [
      'Using "must" for past obligation (use "had to" instead).',
      'Confusing "should" (advice) with "must" (compulsory obligation).'
    ]
  },
  {
    id: 'Subject-Verb Concord',
    title: 'Subject-Verb Concord (Agreement of Verb with Subject)',
    cbseWeightage: '3 Marks in Section B Grammar',
    coreRules: [
      'Basic Rule: A singular subject takes a singular verb; a plural subject takes a plural verb ("The book is on the desk", "The books are on the desk").',
      'Conjunction "And": Two or more singular nouns joined by "and" usually take a plural verb ("Rahul and Priya are studying").',
      'Each / Every / Everyone: Always followed by a singular verb ("Each student was given a paper").',
      'Neither...nor / Either...or: The verb agrees with the subject closer to it ("Neither the teacher nor the students were late").',
      'Collective Nouns: Treated as singular when acting as a single unit ("The jury has given its verdict").',
      'Distances, Amounts, Periods: Considered as a single unit take singular verbs ("Ten kilometres is a long walk").'
    ],
    commonTraps: [
      'Being misled by intervening phrases (e.g., "The box of chocolates is missing", not "are").',
      'Treating "Either...or" subjects based on the first noun instead of the closer noun.'
    ]
  },
  {
    id: 'Reported Speech',
    title: 'Reported Speech (Statements, Questions, Commands & Requests)',
    cbseWeightage: '3 Marks in Section B Grammar',
    coreRules: [
      'Tense Backshift: Present Simple -> Past Simple; Present Continuous -> Past Continuous; Past Simple -> Past Perfect.',
      'Pronoun Shift: First person pronouns change according to the speaker; second person changes according to the listener.',
      'Time & Place Markers: Today -> that day; yesterday -> the previous day; here -> there; tomorrow -> the next day.',
      'Statements: Use reporting verb "said that" (or "told" with an object).',
      'Questions (Wh-): Retain the question word and change interrogative word order to affirmative (Subject + Verb).',
      'Yes/No Questions: Use conjunction "if" or "whether".',
      'Imperatives: Use reporting verbs like ordered, requested, advised, or told + infinitive ("to" + verb).'
    ],
    commonTraps: [
      'Forgetting to change question word order into normal statement order in reported questions.',
      'Incorrect backshifting of universal truths (universal facts do not change tense).'
    ]
  },
  {
    id: 'Determiners',
    title: 'Determiners (Articles, Demonstratives, Quantifiers, Possessives)',
    cbseWeightage: '2–3 Marks in Section B Grammar',
    coreRules: [
      'Articles (a, an, the): "A/An" for indefinite singular countable nouns; "The" for definite/specific nouns, superlatives, and unique entities.',
      'Demonstratives: This, that, these, those (pointing to nouns in space or time).',
      'Quantifiers (Some / Any): "Some" in affirmative sentences and polite requests; "Any" in negative sentences and questions.',
      'Much / Many: "Much" for uncountable nouns; "Many" for countable plural nouns.',
      'Each / Every: "Each" for individual items in a small group; "Every" for all members of a large group collectively.',
      'Few / A few / The few & Little / A little / The little: Distinguishing negative absence ("few", "little") from positive presence ("a few", "a little").'
    ],
    commonTraps: [
      'Using "much" with countable plural nouns instead of "many".',
      'Confusing "few" (almost none) with "a few" (some positive quantity).'
    ]
  }
];

export const GRAMMAR_QUESTIONS: GrammarQuestion[] = [
  // ==========================================
  // 1. TENSES (50 UNIQUE QUESTIONS)
  // ==========================================
  {
    id: 'tenses-1',
    topic: 'Tenses',
    question: 'By the time the principal arrived, the auditorium _______ with excited students.',
    options: ['was filling', 'filled', 'had filled', 'was filled'],
    correctIndex: 3,
    explanation: 'Passive past action indicating completion before arrival requires past passive ("was filled").'
  },
  {
    id: 'tenses-2',
    topic: 'Tenses',
    question: 'Water _______ at 100 degrees Celsius under standard atmospheric pressure.',
    options: ['is boiling', 'boils', 'boiled', 'has boiled'],
    correctIndex: 1,
    explanation: 'Universal scientific facts always take the Simple Present tense ("boils").'
  },
  {
    id: 'tenses-3',
    topic: 'Tenses',
    question: 'Look! The children _______ football in the pouring rain.',
    options: ['play', 'played', 'are playing', 'have played'],
    correctIndex: 2,
    explanation: 'The exclamation "Look!" indicates an ongoing action right now, requiring Present Continuous ("are playing").'
  },
  {
    id: 'tenses-4',
    topic: 'Tenses',
    question: 'He _______ his science project before his teacher asked for it yesterday.',
    options: ['finishes', 'finished', 'had finished', 'was finishing'],
    correctIndex: 2,
    explanation: 'Past perfect ("had finished") denotes an action completed before another past point.'
  },
  {
    id: 'tenses-5',
    topic: 'Tenses',
    question: 'Next year, my parents _______ their silver wedding anniversary in Darjeeling.',
    options: ['celebrate', 'celebrated', 'will celebrate', 'have celebrated'],
    correctIndex: 2,
    explanation: 'Future events and planned occasions take Future Simple ("will celebrate").'
  },
  {
    id: 'tenses-6',
    topic: 'Tenses',
    question: 'She _______ classical dance for seven years and still practices daily.',
    options: ['learns', 'learned', 'has been learning', 'is learning'],
    correctIndex: 2,
    explanation: 'An action starting in the past and continuing into the present requires Present Perfect Continuous.'
  },
  {
    id: 'tenses-7',
    topic: 'Tenses',
    question: 'When I called him last evening, he _______ his dinner.',
    options: ['has', 'had', 'was having', 'has had'],
    correctIndex: 2,
    explanation: 'Past continuous ("was having") is used for an action ongoing at a specific past moment.'
  },
  {
    id: 'tenses-8',
    topic: 'Tenses',
    question: 'If you work hard this term, you _______ top marks in the board exams.',
    options: ['secure', 'secured', 'will secure', 'would secure'],
    correctIndex: 2,
    explanation: 'First conditional structure: If + present simple, future simple ("will secure").'
  },
  {
    id: 'tenses-9',
    topic: 'Tenses',
    question: 'The train _______ the station before we reached the platform.',
    options: ['left', 'had left', 'leaves', 'was leaving'],
    correctIndex: 1,
    explanation: 'Past perfect ("had left") indicates the earlier of two actions in the past.'
  },
  {
    id: 'tenses-10',
    topic: 'Tenses',
    question: 'Badminton _______ a very popular sport among teenagers nowadays.',
    options: ['became', 'becomes', 'is becoming', 'has become'],
    correctIndex: 2,
    explanation: 'Present continuous ("is becoming") is used for ongoing contemporary trends.'
  },
  {
    id: 'tenses-11',
    topic: 'Tenses',
    question: 'Columbus _______ America more than five centuries ago.',
    options: ['discovered', 'has discovered', 'had discovered', 'discovers'],
    correctIndex: 0,
    explanation: 'Definite past time ("more than five centuries ago") requires Simple Past ("discovered").'
  },
  {
    id: 'tenses-12',
    topic: 'Tenses',
    question: 'Listen! Someone _______ at the front gate so late at night.',
    options: ['knocks', 'is knocking', 'knocked', 'has knocked'],
    correctIndex: 1,
    explanation: '"Listen!" signals an action happening right now (Present Continuous).'
  },
  {
    id: 'tenses-13',
    topic: 'Tenses',
    question: 'By next month, I _______ all chapters of First Flight.',
    options: ['will revise', 'will have revised', 'revised', 'have revised'],
    correctIndex: 1,
    explanation: 'Future perfect ("will have revised") denotes completion by a specific future point.'
  },
  {
    id: 'tenses-14',
    topic: 'Tenses',
    question: 'He usually _______ up at 5:30 AM for his morning run.',
    options: ['wake', 'wakes', 'woke', 'is waking'],
    correctIndex: 1,
    explanation: 'Habitual actions take Simple Present ("wakes").'
  },
  {
    id: 'tenses-15',
    topic: 'Tenses',
    question: 'She _______ three letters to her cousin since morning.',
    options: ['wrote', 'has written', 'has been writing', 'writes'],
    correctIndex: 2,
    explanation: 'Action over a duration with focus on continuity uses Present Perfect Continuous ("has been writing").'
  },
  {
    id: 'tenses-16',
    topic: 'Tenses',
    question: 'The sun _______ brightly when we stepped out for the excursion.',
    options: ['shines', 'shone', 'was shining', 'had shone'],
    correctIndex: 2,
    explanation: 'An ongoing background action in the past requires Past Continuous ("was shining").'
  },
  {
    id: 'tenses-17',
    topic: 'Tenses',
    question: 'Hardly had she entered the room _______ the lights went out.',
    options: ['when', 'than', 'then', 'before'],
    correctIndex: 0,
    explanation: 'Hardly... when is the standard correlative conjunction pair.'
  },
  {
    id: 'tenses-18',
    topic: 'Tenses',
    question: 'My grandfather _______ in this historic town since 1980.',
    options: ['lives', 'lived', 'has lived', 'is living'],
    correctIndex: 2,
    explanation: '"Since 1980" indicates an action starting in the past and continuing now (Present Perfect).'
  },
  {
    id: 'tenses-19',
    topic: 'Tenses',
    question: 'If I _______ the richest person in town, I would build a free public library.',
    options: ['am', 'were', 'had been', 'will be'],
    correctIndex: 1,
    explanation: 'Second conditional subjunctive uses "were" for hypothetical present states.'
  },
  {
    id: 'tenses-20',
    topic: 'Tenses',
    question: 'She _______ her lunch before her friends arrived.',
    options: ['finished', 'had finished', 'finishes', 'has finished'],
    correctIndex: 1,
    explanation: 'Past perfect ("had finished") is correct for an action completed before another past event.'
  },
  {
    id: 'tenses-21',
    topic: 'Tenses',
    question: 'The Prime Minister _______ to Chennai tomorrow to inaugurate the science park.',
    options: ['travels', 'traveled', 'will travel', 'is traveling'],
    correctIndex: 3,
    explanation: 'Present continuous is frequently used for official fixed future arrangements ("is traveling").'
  },
  {
    id: 'tenses-22',
    topic: 'Tenses',
    question: 'While mother _______ dinner, the doorbell rang loudly.',
    options: ['cooks', 'cooked', 'was cooking', 'had cooked'],
    correctIndex: 2,
    explanation: 'Past continuous ("was cooking") describes the action interrupted by the doorbell.'
  },
  {
    id: 'tenses-23',
    topic: 'Tenses',
    question: 'He _______ his driving test three times without success so far.',
    options: ['fails', 'failed', 'has failed', 'had failed'],
    correctIndex: 2,
    explanation: '"So far" indicates Present Perfect ("has failed").'
  },
  {
    id: 'tenses-24',
    topic: 'Tenses',
    question: 'By the end of this year, our school _______ fifty years of excellence.',
    options: ['completes', 'will complete', 'will have completed', 'completed'],
    correctIndex: 2,
    explanation: '"By the end of this year" requires Future Perfect ("will have completed").'
  },
  {
    id: 'tenses-25',
    topic: 'Tenses',
    question: 'She looked as though she _______ for hours.',
    options: ['cries', 'cried', 'had been crying', 'has cried'],
    correctIndex: 2,
    explanation: 'Past perfect continuous is used in subordinate clauses after past tense main verbs.'
  },
  {
    id: 'tenses-26',
    topic: 'Tenses',
    question: 'The earth _______ around the sun in an elliptical orbit.',
    options: ['revolve', 'revolves', 'revolving', 'revolved'],
    correctIndex: 1,
    explanation: 'Universal astronomical facts take Simple Present ("revolves").'
  },
  {
    id: 'tenses-27',
    topic: 'Tenses',
    question: 'I _______ my old school friend yesterday at the book fair.',
    options: ['meet', 'met', 'have met', 'had met'],
    correctIndex: 1,
    explanation: 'Definite past marker "yesterday" requires Simple Past ("met").'
  },
  {
    id: 'tenses-28',
    topic: 'Tenses',
    question: 'Be quiet! The baby _______ in the adjacent cradle.',
    options: ['sleeps', 'is sleeping', 'slept', 'has slept'],
    correctIndex: 1,
    explanation: 'Command "Be quiet!" signals Present Continuous ("is sleeping").'
  },
  {
    id: 'tenses-29',
    topic: 'Tenses',
    question: 'They _______ their new house last month.',
    options: ['paint', 'painted', 'have painted', 'had painted'],
    correctIndex: 1,
    explanation: '"Last month" indicates Simple Past ("painted").'
  },
  {
    id: 'tenses-30',
    topic: 'Tenses',
    question: 'If it rains tomorrow, we _______ the sports meet.',
    options: ['postpone', 'postponed', 'will postpone', 'would postpone'],
    correctIndex: 2,
    explanation: 'First conditional structure: If + present, future simple ("will postpone").'
  },
  {
    id: 'tenses-31',
    topic: 'Tenses',
    question: 'She _______ French fluently because she lived in Paris for five years.',
    options: ['speaks', 'spoke', 'has spoken', 'is speaking'],
    correctIndex: 0,
    explanation: 'Current general ability/fact takes Simple Present ("speaks").'
  },
  {
    id: 'tenses-32',
    topic: 'Tenses',
    question: 'He _______ TV when the lights suddenly went out.',
    options: ['watches', 'watched', 'was watching', 'had watched'],
    correctIndex: 2,
    explanation: 'Past continuous ("was watching") for an action in progress when interrupted.'
  },
  {
    id: 'tenses-33',
    topic: 'Tenses',
    question: 'I _______ never _______ such a breathtaking sunset before.',
    options: ['have, seen', 'had, seen', 'did, see', 'was, seeing'],
    correctIndex: 0,
    explanation: 'Present perfect ("have never seen") for life experience up to now.'
  },
  {
    id: 'tenses-34',
    topic: 'Tenses',
    question: 'She _______ to the market when she met her teacher.',
    options: ['goes', 'went', 'was going', 'had gone'],
    correctIndex: 2,
    explanation: 'Past continuous ("was going") for action underway when another action occurred.'
  },
  {
    id: 'tenses-35',
    topic: 'Tenses',
    question: 'The film _______ before we reached our seats in the cinema hall.',
    options: ['starts', 'started', 'had started', 'has started'],
    correctIndex: 2,
    explanation: 'Past perfect ("had started") for action completed before another past point.'
  },
  {
    id: 'tenses-36',
    topic: 'Tenses',
    question: 'Good students always _______ their assignments on time.',
    options: ['submit', 'submitted', 'submitting', 'will submit'],
    correctIndex: 0,
    explanation: 'General truths and habitual actions take Simple Present ("submit").'
  },
  {
    id: 'tenses-37',
    topic: 'Tenses',
    question: 'What _______ you _______ at this time yesterday?',
    options: ['were, doing', 'did, do', 'have, done', 'are, doing'],
    correctIndex: 0,
    explanation: '"At this time yesterday" requires Past Continuous ("were doing").'
  },
  {
    id: 'tenses-38',
    topic: 'Tenses',
    question: 'She _______ her project report already.',
    options: ['finish', 'finished', 'has finished', 'finishes'],
    correctIndex: 2,
    explanation: '"Already" is a key indicator for Present Perfect ("has finished").'
  },
  {
    id: 'tenses-39',
    topic: 'Tenses',
    question: 'By next Friday, he _______ his exams.',
    options: ['finishes', 'will finish', 'will have finished', 'finished'],
    correctIndex: 2,
    explanation: 'Future perfect ("will have finished") for completion by a future deadline.'
  },
  {
    id: 'tenses-40',
    topic: 'Tenses',
    question: 'The gardener _______ the plants right now.',
    options: ['water', 'waters', 'is watering', 'watered'],
    correctIndex: 2,
    explanation: '"Right now" requires Present Continuous ("is watering").'
  },
  {
    id: 'tenses-41',
    topic: 'Tenses',
    question: 'She _______ in Delhi for ten years before moving to Mumbai.',
    options: ['lives', 'lived', 'had lived', 'has lived'],
    correctIndex: 2,
    explanation: 'Past perfect ("had lived") for a state continuing up to a point in the past.'
  },
  {
    id: 'tenses-42',
    topic: 'Tenses',
    question: 'Look at those dark clouds! It _______ rain shortly.',
    options: ['will', 'is going to', 'shall', 'may'],
    correctIndex: 1,
    explanation: '"Is going to" is used for predictions based on present evidence (dark clouds).'
  },
  {
    id: 'tenses-43',
    topic: 'Tenses',
    question: 'He _______ a novel whenever he travels by train.',
    options: ['reads', 'read', 'is reading', 'has read'],
    correctIndex: 0,
    explanation: 'Habitual routine takes Simple Present ("reads").'
  },
  {
    id: 'tenses-44',
    topic: 'Tenses',
    question: 'They _______ football for two hours when the rain interrupted them.',
    options: ['played', 'were playing', 'had been playing', 'have played'],
    correctIndex: 2,
    explanation: 'Past perfect continuous ("had been playing") for action ongoing over a duration before a past point.'
  },
  {
    id: 'tenses-45',
    topic: 'Tenses',
    question: 'I promise I _______ you with your mathematics homework tomorrow.',
    options: ['help', 'helped', 'will help', 'would help'],
    correctIndex: 2,
    explanation: 'Promises and spontaneous offers use Future Simple ("will help").'
  },
  {
    id: 'tenses-46',
    topic: 'Tenses',
    question: 'She _______ her purse while she was shopping at the mall.',
    options: ['lose', 'lost', 'had lost', 'was losing'],
    correctIndex: 1,
    explanation: 'Completed past action takes Simple Present/Past ("lost").'
  },
  {
    id: 'tenses-47',
    topic: 'Tenses',
    question: 'The river _______ over its banks after incessant monsoon rains.',
    options: ['flow', 'flows', 'flowed', 'has overflowed'],
    correctIndex: 3,
    explanation: 'Recent completed event with current relevance takes Present Perfect ("has overflowed").'
  },
  {
    id: 'tenses-48',
    topic: 'Tenses',
    question: 'He _______ his breakfast before he left for office.',
    options: ['eat', 'ate', 'had eaten', 'has eaten'],
    correctIndex: 2,
    explanation: 'Past perfect ("had eaten") for the earlier of two past actions.'
  },
  {
    id: 'tenses-49',
    topic: 'Tenses',
    question: 'We _______ our science syllabus by the end of November.',
    options: ['complete', 'completed', 'will have completed', 'have completed'],
    correctIndex: 2,
    explanation: 'Future perfect ("will have completed") for deadline-bound future tasks.'
  },
  {
    id: 'tenses-50',
    topic: 'Tenses',
    question: 'She _______ to music while she cleans her room.',
    options: ['listen', 'listens', 'listened', 'is listening'],
    correctIndex: 1,
    explanation: 'General routine/habit takes Simple Present ("listens").'
  },

  // ==========================================
  // 2. MODALS (50 UNIQUE QUESTIONS)
  // ==========================================
  {
    id: 'modals-1',
    topic: 'Modals',
    question: 'Students _______ submit their registration forms before Friday without fail.',
    options: ['may', 'must', 'can', 'might'],
    correctIndex: 1,
    explanation: '"Must" indicates strict official obligation and rule compliance.'
  },
  {
    id: 'modals-2',
    topic: 'Modals',
    question: '_______ you please lend me your grammar textbook for a day?',
    options: ['Could', 'Must', 'Shall', 'Should'],
    correctIndex: 0,
    explanation: '"Could" is standard for polite requests.'
  },
  {
    id: 'modals-3',
    topic: 'Modals',
    question: 'It is very cloudy outside; it _______ rain this afternoon.',
    options: ['must', 'might', 'shall', 'ought'],
    correctIndex: 1,
    explanation: '"Might" expresses a weak or moderate possibility.'
  },
  {
    id: 'modals-4',
    topic: 'Modals',
    question: 'You _______ consult an eye specialist if your vision is blurred.',
    options: ['can', 'should', 'would', 'might'],
    correctIndex: 1,
    explanation: '"Should" gives recommendations and prudent advice.'
  },
  {
    id: 'modals-5',
    topic: 'Modals',
    question: 'When I was ten years old, I _______ run a mile in six minutes.',
    options: ['could', 'can', 'may', 'must'],
    correctIndex: 0,
    explanation: '"Could" expresses past physical ability.'
  },
  {
    id: 'modals-6',
    topic: 'Modals',
    question: 'Drivers _______ wear seat belts whenever they drive a motor vehicle.',
    options: ['might', 'must', 'may', 'could'],
    correctIndex: 1,
    explanation: '"Must" indicates legal and mandatory obligation.'
  },
  {
    id: 'modals-7',
    topic: 'Modals',
    question: '_______ I come in, sir? I got delayed due to heavy traffic.',
    options: ['May', 'Must', 'Will', 'Should'],
    correctIndex: 0,
    explanation: '"May" is standard for asking formal permission.'
  },
    {
    id: 'modals-8',
    topic: 'Modals',
    question: 'We _______ respect our elders and national symbols.',
    options: ['should', 'ought to', 'must', 'can'],
    correctIndex: 1,
    explanation: '"Ought to" expresses moral duty and obligation.'
  },
  {
    id: 'modals-9',
    topic: 'Modals',
    question: 'You _______ worry about the examination; you have prepared thoroughly.',
    options: ['need not', 'must not', 'should not', 'cannot'],
    correctIndex: 0,
    explanation: '"Need not" indicates absence of necessity.'
  },
  {
    id: 'modals-10',
    topic: 'Modals',
    question: 'He _______ speak four languages fluently before he turned twelve.',
    options: ['can', 'could', 'may', 'might'],
    correctIndex: 1,
    explanation: '"Could" is used for past ability.'
  },
  {
    id: 'modals-11',
    topic: 'Modals',
    question: 'Visitors _______ touch the museum artifacts or take flash photographs.',
    options: ['need not', 'must not', 'may not', 'ought not'],
    correctIndex: 1,
    explanation: '"Must not" denotes strict prohibition.'
  },
  {
    id: 'modals-12',
    topic: 'Modals',
    question: '_______ you like some freshly brewed coffee or tea?',
    options: ['Would', 'Could', 'Should', 'Will'],
    correctIndex: 0,
    explanation: '"Would you like" is the standard courteous formula for offers.'
  },
  {
    id: 'modals-13',
    topic: 'Modals',
    question: 'You _______ finish your homework before going out to play.',
    options: ['must', 'can', 'might', 'may'],
    correctIndex: 0,
    explanation: '"Must" indicates firm obligation set by parents or teachers.'
  },
  {
    id: 'modals-14',
    topic: 'Modals',
    question: 'If you practise regularly, you _______ win the district championship.',
    options: ['can', 'must', 'should', 'need'],
    correctIndex: 0,
    explanation: '"Can" expresses capability and potential.'
  },
  {
    id: 'modals-15',
    topic: 'Modals',
    question: 'He worked hard so that he _______ secure distinction marks.',
    options: ['can', 'may', 'might', 'shall'],
    correctIndex: 2,
    explanation: 'In past-tense purpose clauses with "so that", "might" is used.'
  },
  {
    id: 'modals-16',
    topic: 'Modals',
    question: '_______ God bless you with good health and immense success!',
    options: ['May', 'Might', 'Can', 'Should'],
    correctIndex: 0,
    explanation: '"May" is used to express prayers, wishes, or benedictions.'
  },
  {
    id: 'modals-17',
    topic: 'Modals',
    question: 'You _______ pay attention in class if you want to understand calculus.',
    options: ['should', 'might', 'could', 'would'],
    correctIndex: 0,
    explanation: '"Should" is appropriate for sensible advice.'
  },
  {
    id: 'modals-18',
    topic: 'Modals',
    question: 'Children _______ listen to their parents and teachers attentively.',
    options: ['ought to', 'might', 'can', 'may'],
    correctIndex: 0,
    explanation: '"Ought to" conveys moral duty.'
  },
  {
    id: 'modals-19',
    topic: 'Modals',
    question: 'There is no cloud in the sky; it _______ rain today.',
    options: ['cannot', 'must not', 'will not', 'might not'],
    correctIndex: 3,
    explanation: '"Might not" expresses negative possibility.'
  },
  {
    id: 'modals-20',
    topic: 'Modals',
    question: '_______ you mind if I open the classroom window for fresh air?',
    options: ['Do', 'Would', 'Could', 'Will'],
    correctIndex: 1,
    explanation: '"Would you mind" is standard for polite permission.'
  },
  {
    id: 'modals-21',
    topic: 'Modals',
    question: 'We _______ keep our surroundings clean and green.',
    options: ['must', 'can', 'may', 'might'],
    correctIndex: 0,
    explanation: '"Must" expresses civic duty and strong necessity.'
  },
  {
    id: 'modals-22',
    topic: 'Modals',
    question: 'He _______ solve this complex puzzle in under two minutes; he is a genius.',
    options: ['can', 'could', 'may', 'should'],
    correctIndex: 0,
    explanation: '"Can" denotes present capability.'
  },
  {
    id: 'modals-23',
    topic: 'Modals',
    question: 'You _______ walk on the grass; notice the signboard.',
    options: ['must not', 'need not', 'ought not', 'will not'],
    correctIndex: 0,
    explanation: '"Must not" indicates prohibition.'
  },
  {
    id: 'modals-24',
    topic: 'Modals',
    question: '_______ I help you carry those heavy textbooks to the staffroom?',
    options: ['Shall', 'Will', 'Would', 'Could'],
    correctIndex: 0,
    explanation: '"Shall I" is used for offers and suggestions by the speaker.'
  },
  {
    id: 'modals-25',
    topic: 'Modals',
    question: 'She _______ be at home; her car is parked in the driveway.',
    options: ['must', 'can', 'might', 'should'],
    correctIndex: 0,
    explanation: '"Must" expresses logical certainty or deduction.'
  },
  {
    id: 'modals-26',
    topic: 'Modals',
    question: 'You _______ take an umbrella; it looks like it is going to pour.',
    options: ['had better', 'would rather', 'should to', 'must to'],
    correctIndex: 0,
    explanation: '"Had better" is used to give strong, urgent advice.'
  },
  {
    id: 'modals-27',
    topic: 'Modals',
    question: 'Candidates _______ bring their admit cards to the examination hall.',
    options: ['must', 'may', 'might', 'could'],
    correctIndex: 0,
    explanation: '"Must" indicates mandatory examination rules.'
  },
  {
    id: 'modals-28',
    topic: 'Modals',
    question: '_______ you tell me the way to the railway station, please?',
    options: ['Could', 'Must', 'Shall', 'Should'],
    correctIndex: 0,
    explanation: '"Could" is polite for inquiries and requests.'
  },
  {
    id: 'modals-29',
    topic: 'Modals',
    question: 'He _______ attend the meeting if he finishes his report on time.',
    options: ['may', 'must', 'should', 'shall'],
    correctIndex: 0,
    explanation: '"May" expresses conditional possibility.'
  },
  {
    id: 'modals-30',
    topic: 'Modals',
    question: 'We _______ save electricity by turning off lights when leaving rooms.',
    options: ['ought to', 'might', 'can', 'may'],
    correctIndex: 0,
    explanation: '"Ought to" denotes civic responsibility.'
  },
  {
    id: 'modals-31',
    topic: 'Modals',
    question: 'You _______ speak loudly in the hospital corridor.',
    options: ['must not', 'need not', 'cannot', 'will not'],
    correctIndex: 0,
    explanation: '"Must not" is strict prohibition.'
  },
  {
    id: 'modals-32',
    topic: 'Modals',
    question: '_______ all your dreams and aspirations come true!',
    options: ['May', 'Might', 'Can', 'Should'],
    correctIndex: 0,
    explanation: '"May" expresses a warm wish or blessing.'
  },
  {
    id: 'modals-33',
    topic: 'Modals',
    question: 'She _______ swim across the river when she was younger.',
    options: ['could', 'can', 'may', 'must'],
    correctIndex: 0,
    explanation: '"Could" indicates past ability.'
  },
  {
    id: 'modals-34',
    topic: 'Modals',
    question: 'You _______ apologize to your teacher for the misunderstanding.',
    options: ['should', 'might', 'can', 'may'],
    correctIndex: 0,
    explanation: '"Should" gives constructive moral advice.'
  },
  {
    id: 'modals-35',
    topic: 'Modals',
    question: 'He _______ be the class topper; he scored 99% in every test.',
    options: ['must', 'can', 'might', 'should'],
    correctIndex: 0,
    explanation: '"Must" indicates logical certainty based on evidence.'
  },
  {
    id: 'modals-36',
    topic: 'Modals',
    question: '_______ we discuss this project proposal in tomorrow’s meeting?',
    options: ['Shall', 'Will', 'Would', 'Could'],
    correctIndex: 0,
    explanation: '"Shall we" is standard for making suggestions.'
  },
  {
    id: 'modals-37',
    topic: 'Modals',
    question: 'You _______ worry; everything is under complete control.',
    options: ['need not', 'must not', 'cannot', 'should not'],
    correctIndex: 0,
    explanation: '"Need not" indicates lack of necessity.'
  },
  {
    id: 'modals-38',
    topic: 'Modals',
    question: 'They _______ reach Delhi by midnight if the flight is on schedule.',
    options: ['should', 'must', 'can', 'may'],
    correctIndex: 0,
    explanation: '"Should" indicates probability or expectation.'
  },
  {
    id: 'modals-39',
    topic: 'Modals',
    question: '_______ I carry your suitcase for you? It looks heavy.',
    options: ['Shall', 'Will', 'Would', 'Could'],
    correctIndex: 0,
    explanation: '"Shall I" is used for polite offers of assistance.'
  },
  {
    id: 'modals-40',
    topic: 'Modals',
    question: 'You _______ submit your project by Monday without fail.',
    options: ['must', 'may', 'can', 'might'],
    correctIndex: 0,
    explanation: '"Must" indicates absolute obligation.'
  },
  {
    id: 'modals-41',
    topic: 'Modals',
    question: 'He _______ be resting right now; do not disturb him.',
    options: ['might', 'must', 'should', 'can'],
    correctIndex: 0,
    explanation: '"Might" expresses possibility.'
  },
  {
    id: 'modals-42',
    topic: 'Modals',
    question: '_______ you please pass the salt across the table?',
    options: ['Could', 'Must', 'Shall', 'Should'],
    correctIndex: 0,
    explanation: '"Could" is polite for requests.'
  },
  {
    id: 'modals-43',
    topic: 'Modals',
    question: 'We _______ to take care of our environment.',
    options: ['ought', 'should', 'must', 'need'],
    correctIndex: 0,
    explanation: '"Ought" must be followed by "to" ("ought to").'
  },
  {
    id: 'modals-44',
    topic: 'Modals',
    question: 'You _______ not touch electrical switches with wet hands.',
    options: ['must', 'should', 'can', 'may'],
    correctIndex: 0,
    explanation: '"Must not" indicates safety prohibition.'
  },
  {
    id: 'modals-45',
    topic: 'Modals',
    question: 'She _______ play the piano brilliantly at age eight.',
    options: ['could', 'can', 'may', 'might'],
    correctIndex: 0,
    explanation: '"Could" indicates past ability.'
  },
  {
    id: 'modals-46',
    topic: 'Modals',
    question: '_______ I use your telephone to make an urgent call?',
    options: ['May', 'Must', 'Will', 'Should'],
    correctIndex: 0,
    explanation: '"May" asks formal permission.'
  },
  {
    id: 'modals-47',
    topic: 'Modals',
    question: 'You _______ revise your grammar rules before the exam.',
    options: ['should', 'might', 'can', 'may'],
    correctIndex: 0,
    explanation: '"Should" gives sound advice.'
  },
  {
    id: 'modals-48',
    topic: 'Modals',
    question: 'He _______ have missed his train; he left home very late.',
    options: ['might', 'must', 'should', 'can'],
    correctIndex: 0,
    explanation: '"Might have" indicates past possibility.'
  },
  {
    id: 'modals-49',
    topic: 'Modals',
    question: '_______ you like to join us for dinner tonight?',
    options: ['Would', 'Could', 'Should', 'Will'],
    correctIndex: 0,
    explanation: '"Would you like" is a polite invitation.'
  },
  {
    id: 'modals-50',
    topic: 'Modals',
    question: 'Students _______ maintain discipline in the library.',
    options: ['must', 'may', 'can', 'might'],
    correctIndex: 0,
    explanation: '"Must" expresses obligatory rule.'
  },

  // ==========================================
  // 3. SUBJECT-VERB CONCORD (50 UNIQUE QUESTIONS)
  // ==========================================
  {
    id: 'concord-1',
    topic: 'Subject-Verb Concord',
    question: 'Neither the teacher nor the students _______ present in the auditorium.',
    options: ['was', 'were', 'is', 'has'],
    correctIndex: 1,
    explanation: 'When subjects are joined by neither/nor, the verb agrees with the closer subject ("students" -> were).'
  },
  {
    id: 'concord-2',
    topic: 'Subject-Verb Concord',
    question: 'The quality of these organic mangoes _______ excellent.',
    options: ['are', 'were', 'is', 'have'],
    correctIndex: 2,
    explanation: 'The true subject is singular ("quality"), not the object of preposition ("mangoes").'
  },
  {
    id: 'concord-3',
    topic: 'Subject-Verb Concord',
    question: 'Each of the participants _______ awarded a merit certificate.',
    options: ['were', 'was', 'have', 'are'],
    correctIndex: 1,
    explanation: '"Each" is singular and takes a singular verb ("was").'
  },
  {
    id: 'concord-4',
    topic: 'Subject-Verb Concord',
    question: 'Ten kilometres _______ a long distance to walk in summer.',
    options: ['are', 'were', 'is', 'have been'],
    correctIndex: 2,
    explanation: 'Units of distance or amount acting as a single entity take a singular verb ("is").'
  },
  {
    id: 'concord-5',
    topic: 'Subject-Verb Concord',
    question: 'Bread and butter _______ my favourite breakfast.',
    options: ['are', 'is', 'were', 'have been'],
    correctIndex: 1,
    explanation: 'Compound nouns acting as a single dish/concept take a singular verb ("is").'
  },
  {
    id: 'concord-6',
    topic: 'Subject-Verb Concord',
    question: 'A bouquet of red roses _______ presented to the chief guest.',
    options: ['were', 'was', 'are', 'have been'],
    correctIndex: 1,
    explanation: 'The subject is the singular noun "bouquet", so it takes a singular verb ("was").'
  },
  {
    id: 'concord-7',
    topic: 'Subject-Verb Concord',
    question: 'Either Rahul or his friends _______ responsible for this error.',
    options: ['is', 'was', 'are', 'has been'],
    correctIndex: 2,
    explanation: 'Verb agrees with the closer subject ("friends" -> are).'
  },
  {
    id: 'concord-8',
    topic: 'Subject-Verb Concord',
    question: 'Mathematics _______ considered a challenging subject by many students.',
    options: ['are', 'is', 'were', 'have'],
    correctIndex: 1,
    explanation: 'Names of subjects ending in -ics (Mathematics, Physics) take singular verbs.'
  },
  {
    id: 'concord-9',
    topic: 'Subject-Verb Concord',
    question: 'The jury _______ divided in their opinions regarding the verdict.',
    options: ['was', 'were', 'is', 'has'],
    correctIndex: 1,
    explanation: 'When members of a collective noun act individually ("divided"), it takes a plural verb ("were").'
  },
  {
    id: 'concord-10',
    topic: 'Subject-Verb Concord',
    question: 'Many a student _______ hard to clear the board exams.',
    options: ['work', 'works', 'have worked', 'working'],
    correctIndex: 1,
    explanation: '"Many a" is followed by a singular noun and a singular verb ("works").'
  },
  {
    id: 'concord-11',
    topic: 'Subject-Verb Concord',
    question: 'The committee _______ unanimously approved the new library rules.',
    options: ['have', 'has', 'were', 'are'],
    correctIndex: 1,
    explanation: 'When acting as a single united body, a collective noun takes a singular verb ("has").'
  },
  {
    id: 'concord-12',
    topic: 'Subject-Verb Concord',
    question: 'Time and tide _______ for no man.',
    options: ['waits', 'wait', 'is waiting', 'has waited'],
    correctIndex: 1,
    explanation: 'Two distinct nouns joined by "and" expressing separate entities take a plural verb ("wait").'
  },
  {
    id: 'concord-13',
    topic: 'Subject-Verb Concord',
    question: 'Every boy and every girl _______ given a textbook.',
    options: ['were', 'was', 'are', 'have been'],
    correctIndex: 1,
    explanation: 'When subjects are preceded by "each" or "every", they take a singular verb ("was").'
  },
  {
    id: 'concord-14',
    topic: 'Subject-Verb Concord',
    question: 'The news regarding the election results _______ shocking.',
    options: ['were', 'are', 'is', 'have been'],
    correctIndex: 2,
    explanation: '"News" is an uncountable noun treated as singular ("is").'
  },
  {
    id: 'concord-15',
    topic: 'Subject-Verb Concord',
    question: 'None of the students _______ absent today.',
    options: ['was', 'were', 'is', 'has'],
    correctIndex: 1,
    explanation: '"None of" with a plural countable noun typically takes a plural verb ("were").'
  },
  {
    id: 'concord-16',
    topic: 'Subject-Verb Concord',
    question: 'Fifty thousand rupees _______ a handsome monthly salary.',
    options: ['are', 'were', 'is', 'have been'],
    correctIndex: 2,
    explanation: 'A specific sum of money considered as a single amount takes a singular verb ("is").'
  },
  {
    id: 'concord-17',
    topic: 'Subject-Verb Concord',
    question: 'The poet and novelist _______ passed away last night.',
    options: ['have', 'has', 'were', 'are'],
    correctIndex: 1,
    explanation: 'When two nouns refer to the same person (one article "The"), it takes a singular verb ("has").'
  },
  {
    id: 'concord-18',
    topic: 'Subject-Verb Concord',
    question: 'The poet and the novelist _______ attending the literary seminar.',
    options: ['is', 'was', 'are', 'has'],
    correctIndex: 2,
    explanation: 'Two distinct articles indicate two different people, requiring a plural verb ("are").'
  },
  {
    id: 'concord-19',
    topic: 'Subject-Verb Concord',
    question: 'One of my best friends _______ a doctor at AIIMS.',
    options: ['are', 'were', 'is', 'have'],
    correctIndex: 2,
    explanation: 'The head subject is "One", which is singular, taking "is".'
  },
  {
    id: 'concord-20',
    topic: 'Subject-Verb Concord',
    question: 'The flock of birds _______ flying towards the southern sanctuary.',
    options: ['are', 'were', 'is', 'have been'],
    correctIndex: 2,
    explanation: 'Collective noun "flock" acting as a single unit takes a singular verb ("is").'
  },
  {
    id: 'concord-21',
    topic: 'Subject-Verb Concord',
    question: 'Physics _______ my favourite subject in Class 10.',
    options: ['are', 'were', 'is', 'have been'],
    correctIndex: 2,
    explanation: 'Branch of study ending in -ics takes a singular verb ("is").'
  },
  {
    id: 'concord-22',
    topic: 'Subject-Verb Concord',
    question: 'Rahul, along with his parents, _______ visiting the exhibition.',
    options: ['are', 'were', 'is', 'have been'],
    correctIndex: 2,
    explanation: 'Phrases like "along with" do not change the number of the primary subject ("Rahul" -> is).'
  },
  {
    id: 'concord-23',
    topic: 'Subject-Verb Concord',
    question: 'Scarcely _______ the bell rung when the students rushed out.',
    options: ['has', 'have', 'had', 'did'],
    correctIndex: 2,
    explanation: 'Past perfect auxiliary "had" is correct with past participle "rung".'
  },
  {
    id: 'concord-24',
    topic: 'Subject-Verb Concord',
    question: 'Statistics _______ that road accidents have increased this year.',
    options: ['show', 'shows', 'is showing', 'has shown'],
    correctIndex: 0,
    explanation: 'When "statistics" refers to data items, it takes a plural verb ("show").'
  },
  {
    id: 'concord-25',
    topic: 'Subject-Verb Concord',
    question: 'A number of students _______ submitted their assignments.',
    options: ['has', 'have', 'is', 'was'],
    correctIndex: 1,
    explanation: '"A number of" is plural, taking "have".'
  },
  {
    id: 'concord-26',
    topic: 'Subject-Verb Concord',
    question: 'The number of applicants _______ increasing every year.',
    options: ['are', 'were', 'is', 'have'],
    correctIndex: 2,
    explanation: '"The number of" is singular, taking "is".'
  },
  {
    id: 'concord-27',
    topic: 'Subject-Verb Concord',
    question: 'Either you or he _______ to blame for the delay.',
    options: ['are', 'am', 'is', 'were'],
    correctIndex: 2,
    explanation: 'Verb agrees with the closer subject ("he" -> is).'
  },
  {
    id: 'concord-28',
    topic: 'Subject-Verb Concord',
    question: 'Neither he nor I _______ guilty of the charge.',
    options: ['is', 'are', 'am', 'were'],
    correctIndex: 2,
    explanation: 'Verb agrees with the closer subject ("I" -> am).'
  },
  {
    id: 'concord-29',
    topic: 'Subject-Verb Concord',
    question: 'The cattle _______ grazing peacefully in the meadow.',
    options: ['is', 'was', 'are', 'has been'],
    correctIndex: 2,
    explanation: '"Cattle" is always treated as plural ("are").'
  },
  {
    id: 'concord-30',
    topic: 'Subject-Verb Concord',
    question: 'All the furniture in the showroom _______ imported from Italy.',
    options: ['were', 'are', 'is', 'have been'],
    correctIndex: 2,
    explanation: '"Furniture" is an uncountable singular noun ("is").'
  },
  {
    id: 'concord-31',
    topic: 'Subject-Verb Concord',
    question: 'Three hours _______ spent on solving this math problem.',
    options: ['were', 'was', 'are', 'have been'],
    correctIndex: 1,
    explanation: 'A period of time considered as a single unit takes a singular verb ("was").'
  },
  {
    id: 'concord-32',
    topic: 'Subject-Verb Concord',
    question: 'What _______ the latest news about the board examinations?',
    options: ['are', 'were', 'is', 'have'],
    correctIndex: 2,
    explanation: '"News" is singular ("is").'
  },
  {
    id: 'concord-33',
    topic: 'Subject-Verb Concord',
    question: 'Measles _______ a contagious disease affecting children.',
    options: ['are', 'were', 'is', 'have been'],
    correctIndex: 2,
    explanation: 'Name of a disease ending in -s takes a singular verb ("is").'
  },
  {
    id: 'concord-34',
    topic: 'Subject-Verb Concord',
    question: 'Each book and each notebook _______ inspected by the teacher.',
    options: ['were', 'was', 'are', 'have'],
    correctIndex: 1,
    explanation: 'Subjects preceded by "each" take a singular verb ("was").'
  },
  {
    id: 'concord-35',
    topic: 'Subject-Verb Concord',
    question: 'The police _______ investigating the robbery case.',
    options: ['is', 'was', 'are', 'has been'],
    correctIndex: 2,
    explanation: '"Police" is treated as plural ("are").'
  },
  {
    id: 'concord-36',
    topic: 'Subject-Verb Concord',
    question: 'Slow and steady _______ the race.',
    options: ['win', 'wins', 'winning', 'won'],
    correctIndex: 1,
    explanation: 'Proverbial compound subject acting as a single concept takes singular ("wins").'
  },
  {
    id: 'concord-37',
    topic: 'Subject-Verb Concord',
    question: 'More than one person _______ involved in the conspiracy.',
    options: ['were', 'was', 'are', 'have been'],
    correctIndex: 1,
    explanation: '"More than one" takes a singular noun and singular verb ("was").'
  },
  {
    id: 'concord-38',
    topic: 'Subject-Verb Concord',
    question: 'The rich _______ not always happy.',
    options: ['is', 'was', 'are', 'has been'],
    correctIndex: 2,
    explanation: 'An adjective preceded by "the" acting as a plural noun takes a plural verb ("are").'
  },
  {
    id: 'concord-39',
    topic: 'Subject-Verb Concord',
    question: 'Neither of the two candidates _______ qualified for the post.',
    options: ['were', 'are', 'is', 'have been'],
    correctIndex: 2,
    explanation: '"Neither of" is singular, taking "is".'
  },
  {
    id: 'concord-40',
    topic: 'Subject-Verb Concord',
    question: 'My trousers _______ in the laundry.',
    options: ['is', 'was', 'are', 'has been'],
    correctIndex: 2,
    explanation: 'Nouns like trousers, scissors, spectacles take plural verbs ("are").'
  },
  {
    id: 'concord-41',
    topic: 'Subject-Verb Concord',
    question: 'A pair of black shoes _______ kept outside the door.',
    options: ['were', 'are', 'is', 'have been'],
    correctIndex: 2,
    explanation: 'The head subject is "pair", which is singular ("is").'
  },
  {
    id: 'concord-42',
    topic: 'Subject-Verb Concord',
    question: 'Half of the apple _______ rotten.',
    options: ['were', 'are', 'is', 'have'],
    correctIndex: 2,
    explanation: '"Half of" with an uncountable/singular noun takes a singular verb ("is").'
  },
  {
    id: 'concord-43',
    topic: 'Subject-Verb Concord',
    question: 'Half of the students _______ present in class today.',
    options: ['is', 'was', 'are', 'has been'],
    correctIndex: 2,
    explanation: '"Half of" with a plural countable noun takes a plural verb ("are").'
  },
  {
    id: 'concord-44',
    topic: 'Subject-Verb Concord',
    question: 'The flock of sheep _______ grazing in the valley.',
    options: ['are', 'were', 'is', 'have been'],
    correctIndex: 2,
    explanation: 'Collective noun acting as a single unit takes singular ("is").'
  },
  {
    id: 'concord-45',
    topic: 'Subject-Verb Concord',
    question: 'What _______ the criteria for selection?',
    options: ['is', 'was', 'are', 'has been'],
    correctIndex: 2,
    explanation: '"Criteria" is plural, taking "are".'
  },
  {
    id: 'concord-46',
    topic: 'Subject-Verb Concord',
    question: 'This is the only one of those books that _______ worth reading.',
    options: ['are', 'were', 'is', 'have'],
    correctIndex: 2,
    explanation: 'Relative pronoun "that" refers to "one" (singular), so "is" is correct.'
  },
  {
    id: 'concord-47',
    topic: 'Subject-Verb Concord',
    question: 'Ten miles _______ a long distance in heavy traffic.',
    options: ['are', 'were', 'is', 'have'],
    correctIndex: 2,
    explanation: 'Distance unit takes singular verb ("is").'
  },
  {
    id: 'concord-48',
    topic: 'Subject-Verb Concord',
    question: 'The crew _______ working tirelessly to repair the ship.',
    options: ['were', 'was', 'are', 'have'],
    correctIndex: 2,
    explanation: 'Collective noun acting collectively takes singular/plural; "are" or "is" acceptable, "are" is standard for active crew.'
  },
  {
    id: 'concord-49',
    topic: 'Subject-Verb Concord',
    question: 'Much of the discussion _______ focused on grammar.',
    options: ['were', 'are', 'was', 'have been'],
    correctIndex: 2,
    explanation: '"Much of" with uncountable noun takes singular ("was").'
  },
  {
    id: 'concord-50',
    topic: 'Subject-Verb Concord',
    question: 'A group of tourists _______ visiting the Taj Mahal.',
    options: ['are', 'were', 'is', 'have'],
    correctIndex: 2,
    explanation: 'Collective noun "group" takes singular ("is").'
  },

  // ==========================================
  // 4. REPORTED SPEECH (50 UNIQUE QUESTIONS)
  // ==========================================
  {
    id: 'reported-1',
    topic: 'Reported Speech',
    question: 'Rahul said, "I am revising my notes for the board exam today."',
    options: [
      'Rahul said that he is revising his notes for the board exam today.',
      'Rahul said that he was revising his notes for the board exam that day.',
      'Rahul told that he was revising his notes today.',
      'Rahul said he will revise his notes.'
    ],
    correctIndex: 1,
    explanation: 'Present continuous shifts to past continuous ("was revising") and "today" changes to "that day".'
  },
  {
    id: 'reported-2',
    topic: 'Reported Speech',
    question: 'The teacher asked Priya, "Where did you keep your science project file?"',
    options: [
      'The teacher asked Priya where she kept her science project file.',
      'The teacher asked Priya where did she keep her science project file.',
      'The teacher asked Priya where she had kept her science project file.',
      'The teacher asked Priya where had she kept her science project file.'
    ],
    correctIndex: 2,
    explanation: 'Past simple ("did keep") shifts to past perfect ("had kept"), and word order becomes declarative.'
  },
  {
    id: 'reported-3',
    topic: 'Reported Speech',
    question: 'The librarian said to us, "Please maintain absolute silence in the reading room."',
    options: [
      'The librarian requested us to maintain absolute silence in the reading room.',
      'The librarian ordered us maintain silence.',
      'The librarian told please maintain silence.',
      'The librarian said to maintain silence.'
    ],
    correctIndex: 0,
    explanation: 'Imperative requests use "requested... to + infinitive".'
  },
  {
    id: 'reported-4',
    topic: 'Reported Speech',
    question: 'Amit said, "Can you solve this difficult mathematics puzzle?"',
    options: [
      'Amit asked if I can solve that difficult mathematics puzzle.',
      'Amit asked whether I could solve that difficult mathematics puzzle.',
      'Amit told if I can solve this puzzle.',
      'Amit asked can I solve that puzzle.'
    ],
    correctIndex: 1,
    explanation: 'Yes/No questions use "whether/if", backshift "can" to "could", and change "this" to "that".'
  },
  {
    id: 'reported-5',
    topic: 'Reported Speech',
    question: 'Mother said, "Honesty is the best policy."',
    options: [
      'Mother said that honesty was the best policy.',
      'Mother said that honesty is the best policy.',
      'Mother told honesty was best.',
      'Mother stated honesty had been the best policy.'
    ],
    correctIndex: 1,
    explanation: 'Universal proverbs and timeless truths do not change their tense in reported speech.'
  },
  {
    id: 'reported-6',
    topic: 'Reported Speech',
    question: 'He said to me, "Where are you going for your summer vacation?"',
    options: [
      'He asked me where I was going for my summer vacation.',
      'He asked me where was I going for my summer vacation.',
      'He told me where I am going for vacation.',
      'He asked where am I going.'
    ],
    correctIndex: 0,
    explanation: 'Wh- question retains question word, backshifts tense, and uses subject-verb order.'
  },
  {
    id: 'reported-7',
    topic: 'Reported Speech',
    question: 'The captain said to the team, "Bravo! You played brilliantly."',
    options: [
      'The captain exclaimed with applause that they had played brilliantly.',
      'The captain said that they played brilliantly.',
      'The captain applauded the team saying they played brilliantly.',
      'Both A and C are correct.'
    ],
    correctIndex: 3,
    explanation: 'Exclamatory praise uses "exclaimed with applause" or "applauded saying".'
  },
  {
    id: 'reported-8',
    topic: 'Reported Speech',
    question: 'She said, "Alas! I have lost my precious wristwatch."',
    options: [
      'She exclaimed with sorrow that she had lost her precious wristwatch.',
      'She said that she has lost her watch.',
      'She sorrowfully said she lost her watch.',
      'She cried that she lost her watch.'
    ],
    correctIndex: 0,
    explanation: 'Exclamation of grief "Alas!" becomes "exclaimed with sorrow".'
  },
  {
    id: 'reported-9',
    topic: 'Reported Speech',
    question: 'The doctor said to the patient, "Take this medicine twice a day."',
    options: [
      'The doctor advised the patient to take that medicine twice a day.',
      'The doctor ordered the patient take medicine.',
      'The doctor told that take medicine.',
      'The doctor requested to take medicine.'
    ],
    correctIndex: 0,
    explanation: 'Medical advice uses reporting verb "advised... to + infinitive".'
  },
  {
    id: 'reported-10',
    topic: 'Reported Speech',
    question: 'He said, "I will submit my assignment tomorrow."',
    options: [
      'He said that he will submit his assignment tomorrow.',
      'He said that he would submit his assignment the next day.',
      'He told that he submitted tomorrow.',
      'He said he is submitting the next day.'
    ],
    correctIndex: 1,
    explanation: '"Will" shifts to "would", and "tomorrow" changes to "the next day".'
  },
  {
    id: 'reported-11',
    topic: 'Reported Speech',
    question: 'Father said to me, "Do not waste your time on idle video games."',
    options: [
      'Father forbade me to waste my time on idle video games.',
      'Father told me not to waste your time.',
      'Father advised me do not waste time.',
      'Father ordered not to waste time.'
    ],
    correctIndex: 0,
    explanation: 'Negative imperatives can be reported using "forbade... to" or "advised... not to".'
  },
  {
    id: 'reported-12',
    topic: 'Reported Speech',
    question: 'She asked her friend, "Have you read the latest chapter of Footprints Without Feet?"',
    options: [
      'She asked her friend if she had read the latest chapter of Footprints Without Feet.',
      'She asked her friend whether has she read the chapter.',
      'She asked if she read the chapter.',
      'She asked her friend had she read.'
    ],
    correctIndex: 0,
    explanation: 'Yes/No question uses "if", backshifts present perfect ("have read") to past perfect ("had read").'
  },
  {
    id: 'reported-13',
    topic: 'Reported Speech',
    question: 'The teacher said, "Water freezes at zero degrees Celsius."',
    options: [
      'The teacher said that water froze at zero degrees Celsius.',
      'The teacher stated that water freezes at zero degrees Celsius.',
      'The teacher told water had frozen.',
      'The teacher said water is freezing.'
    ],
    correctIndex: 1,
    explanation: 'Scientific facts remain in Present Simple even in reported speech.'
  },
  {
    id: 'reported-14',
    topic: 'Reported Speech',
    question: 'He said, "I was watching a documentary yesterday."',
    options: [
      'He said that he was watching a documentary yesterday.',
      'He said that he had been watching a documentary the previous day.',
      'He told that he watched yesterday.',
      'He said he has been watching.'
    ],
    correctIndex: 1,
    explanation: 'Past continuous shifts to past perfect continuous ("had been watching") and "yesterday" becomes "the previous day".'
  },
  {
    id: 'reported-15',
    topic: 'Reported Speech',
    question: 'She said to me, "Thank you so much for your timely help."',
    options: [
      'She thanked me very much for my timely help.',
      'She said thank you to me for help.',
      'She told me thanks for timely help.',
      'She thanked for my help.'
    ],
    correctIndex: 0,
    explanation: 'Direct gratitude "Thank you" converts directly to "thanked... for".'
  },
  {
    id: 'reported-16',
    topic: 'Reported Speech',
    question: 'The policeman said to the stranger, "Who are you and what do you want?"',
    options: [
      'The policeman asked the stranger who he was and what he wanted.',
      'The policeman asked who are you and what do you want.',
      'The policeman told who he was and wanted.',
      'The policeman asked who he is and what he wants.'
    ],
    correctIndex: 0,
    explanation: 'Multiple wh- questions retain interrogative connectors with declarative word order and backshifted tenses.'
  },
  {
    id: 'reported-17',
    topic: 'Reported Speech',
    question: 'He said, "What a magnificent painting this is!"',
    options: [
      'He exclaimed with wonder that it was a very magnificent painting.',
      'He said that what a magnificent painting it is.',
      'He exclaimed that this is a magnificent painting.',
      'He stated it was a painting.'
    ],
    correctIndex: 0,
    explanation: 'Exclamatory sentences convert using "exclaimed with wonder/admiration that..."'
  },
  {
    id: 'reported-18',
    topic: 'Reported Speech',
    question: 'She said to her brother, "Let us go for a brisk evening walk."',
    options: [
      'She proposed to her brother that they should go for a brisk evening walk.',
      'She told her brother let us go for walk.',
      'She suggested to go for walk.',
      'She asked to go for walk.'
    ],
    correctIndex: 0,
    explanation: 'Suggestions with "Let us" convert using "proposed/suggested that they should...".'
  },
  {
    id: 'reported-19',
    topic: 'Reported Speech',
    question: 'He said, "May God grant peace to the departed soul!"',
    options: [
      'He prayed that God might grant peace to the departed soul.',
      'He said that God may grant peace.',
      'He wished God grants peace.',
      'He prayed God grants.'
    ],
    correctIndex: 0,
    explanation: 'Prayers and benedictions convert using "prayed that... might...".'
  },
  {
    id: 'reported-20',
    topic: 'Reported Speech',
    question: 'The manager said, "We will discuss this matter tomorrow morning."',
    options: [
      'The manager announced that they would discuss that matter the following morning.',
      'The manager said they will discuss tomorrow.',
      'The manager told that we discuss this tomorrow.',
      'The manager said they discussed tomorrow morning.'
    ],
    correctIndex: 0,
    explanation: '"Will" -> "would", "this" -> "that", "tomorrow morning" -> "the following morning".'
  },
  {
    id: 'reported-21',
    topic: 'Reported Speech',
    question: 'She said, "I have already finished reading First Flight."',
    options: [
      'She said that she had already finished reading First Flight.',
      'She said that she has already finished.',
      'She told she already finished.',
      'She said she finished reading.'
    ],
    correctIndex: 0,
    explanation: 'Present perfect ("have finished") shifts to past perfect ("had finished").'
  },
  {
    id: 'reported-22',
    topic: 'Reported Speech',
    question: 'He said to me, "Did you attend the science workshop yesterday?"',
    options: [
      'He asked me whether I had attended the science workshop the previous day.',
      'He asked me did I attend science workshop yesterday.',
      'He asked if I attended yesterday.',
      'He told me if I had attended.'
    ],
    correctIndex: 0,
    explanation: 'Past simple question ("Did you attend") shifts to past perfect ("had attended") with "the previous day".'
  },
  {
    id: 'reported-23',
    topic: 'Reported Speech',
    question: 'The guide said, "The Taj Mahal stands on the right bank of the Yamuna River."',
    options: [
      'The guide stated that the Taj Mahal stood on the right bank.',
      'The guide explained that the Taj Mahal stands on the right bank of the Yamuna River.',
      'The guide said the Taj had stood.',
      'The guide told Taj Mahal stood.'
    ],
    correctIndex: 1,
    explanation: 'Geographical facts remain unchanged in present tense.'
  },
  {
    id: 'reported-24',
    topic: 'Reported Speech',
    question: 'She said, "Curiosity killed the cat."',
    options: [
      'She said that curiosity killed the cat.',
      'She stated that curiosity had killed the cat.',
      'She told curiosity kills.',
      'She said curiosity is killing.'
    ],
    correctIndex: 0,
    explanation: 'Proverbs ("Curiosity killed the cat") often remain in their original form or simple past.'
  },
  {
    id: 'reported-25',
    topic: 'Reported Speech',
    question: 'He said, "I must finish this essay before midnight."',
    options: [
      'He said that he had to finish that essay before midnight.',
      'He said that he must finish this essay.',
      'He told he must have finished.',
      'He said he has to finish.'
    ],
    correctIndex: 0,
    explanation: 'Obligation modal "must" often shifts to "had to" in reported speech.'
  },
  {
    id: 'reported-26',
    topic: 'Reported Speech',
    question: 'The teacher said to Rohit, "Why were you absent from school yesterday?"',
    options: [
      'The teacher asked Rohit why he had been absent from school the previous day.',
      'The teacher asked Rohit why was he absent yesterday.',
      'The teacher asked why you were absent.',
      'The teacher told Rohit why he was absent.'
    ],
    correctIndex: 0,
    explanation: 'Past tense "were" shifts to past perfect "had been", "yesterday" becomes "the previous day".'
  },
  {
    id: 'reported-27',
    topic: 'Reported Speech',
    question: 'She said, "Hurrah! We have won the inter-school debate trophy."',
    options: [
      'She exclaimed with joy that they had won the inter-school debate trophy.',
      'She said that they won trophy.',
      'She joyfully told they have won.',
      'She exclaimed hurrah.'
    ],
    correctIndex: 0,
    explanation: '"Hurrah!" converts to "exclaimed with joy that...".'
  },
  {
    id: 'reported-28',
    topic: 'Reported Speech',
    question: 'He said to his friend, "Please help me with this computer glitch."',
    options: [
      'He requested his friend to help him with that computer glitch.',
      'He told his friend please help.',
      'He asked to help in computer.',
      'He requested help.'
    ],
    correctIndex: 0,
    explanation: '"Please" indicates request ("requested... to help...").'
  },
  {
    id: 'reported-29',
    topic: 'Reported Speech',
    question: 'She said, "I can speak three foreign languages."',
    options: [
      'She said that she could speak three foreign languages.',
      'She said that she can speak three languages.',
      'She told she speaks three languages.',
      'She said she could spoke.'
    ],
    correctIndex: 0,
    explanation: 'Modal "can" backshifts to "could".'
  },
  {
    id: 'reported-30',
    topic: 'Reported Speech',
    question: 'The old man said, "Virtue is its own reward."',
    options: [
      'The old man stated that virtue is its own reward.',
      'The old man said virtue was its own reward.',
      'The old man told virtue had been reward.',
      'The old man said virtue has been.'
    ],
    correctIndex: 0,
    explanation: 'Proverbial truth remains in Present Simple.'
  },
  {
    id: 'reported-31',
    topic: 'Reported Speech',
    question: 'He said, "I shall meet you at the library this evening."',
    options: [
      'He said that he would meet me at the library that evening.',
      'He said that he shall meet me today.',
      'He told he will meet.',
      'He said he meets.'
    ],
    correctIndex: 0,
    explanation: '"Shall" with first person becomes "would" in backshift, "this evening" becomes "that evening".'
  },
  {
    id: 'reported-32',
    topic: 'Reported Speech',
    question: 'She asked her mother, "Can I bake a chocolate cake for Sunday?"',
    options: [
      'She asked her mother if she could bake a chocolate cake for Sunday.',
      'She asked whether can she bake cake.',
      'She asked if she can bake.',
      'She told her mother to bake.'
    ],
    correctIndex: 0,
    explanation: 'Yes/No question uses "if", "can" becomes "could".'
  },
  {
    id: 'reported-33',
    topic: 'Reported Speech',
    question: 'The policeman shouted, "Hands up or I will shoot!"',
    options: [
      'The policeman commanded them to put their hands up or he would shoot.',
      'The policeman said hands up or shoot.',
      'The policeman told hands up.',
      'The policeman threatened to shoot.'
    ],
    correctIndex: 0,
    explanation: 'Commands/threats use reporting verb "commanded / threatened".'
  },
  {
    id: 'reported-34',
    topic: 'Reported Speech',
    question: 'He said, "What a brilliant idea!"',
    options: [
      'He exclaimed appreciatively that it was a brilliant idea.',
      'He said what a brilliant idea.',
      'He stated it is brilliant.',
      'He exclaimed idea.'
    ],
    correctIndex: 0,
    explanation: 'Exclamatory conversion uses "exclaimed appreciatively that it was...".'
  },
  {
    id: 'reported-35',
    topic: 'Reported Speech',
    question: 'She said to me, "Do you know the answer to this question?"',
    options: [
      'She asked me if I knew the answer to that question.',
      'She asked me do I know answer.',
      'She asked whether did I know.',
      'She told me the answer.'
    ],
    correctIndex: 0,
    explanation: 'Present simple question ("Do you know") shifts to past simple ("knew"), "this" -> "that".'
  },
  {
    id: 'reported-36',
    topic: 'Reported Speech',
    question: 'He said, "I am going to Chandigarh next week."',
    options: [
      'He said that he was going to Chandigarh the following week.',
      'He said he is going next week.',
      'He told he goes to Chandigarh.',
      'He said he went.'
    ],
    correctIndex: 0,
    explanation: 'Present continuous -> past continuous, "next week" -> "the following week".'
  },
  {
    id: 'reported-37',
    topic: 'Reported Speech',
    question: 'The teacher said, "Open your textbooks to page forty-five."',
    options: [
      'The teacher instructed the students to open their textbooks to page forty-five.',
      'The teacher said open textbooks.',
      'The teacher told page forty-five.',
      'The teacher requested page 45.'
    ],
    correctIndex: 0,
    explanation: 'Classroom directives use "instructed... to + infinitive".'
  },
  {
    id: 'reported-38',
    topic: 'Reported Speech',
    question: 'She said, "Nobody could solve the riddle yesterday."',
    options: [
      'She said that nobody could have solved the riddle the previous day.',
      'She said nobody solved riddle yesterday.',
      'She told nobody can solve.',
      'She stated nobody could solve.'
    ],
    correctIndex: 0,
    explanation: '"Yesterday" changes to "the previous day".'
  },
  {
    id: 'reported-39',
    topic: 'Reported Speech',
    question: 'He said, "If I were rich, I would help the needy."',
    options: [
      'He said that if he were rich, he would help the needy.',
      'He said that if he had been rich, he would help.',
      'He told if he is rich.',
      'He said he will help.'
    ],
    correctIndex: 0,
    explanation: 'Hypothetical second conditional sentences ("were") remain unchanged in reported speech.'
  },
  {
    id: 'reported-40',
    topic: 'Reported Speech',
    question: 'She said, "Let us organise a charity blood donation camp."',
    options: [
      'She suggested that they should organise a charity blood donation camp.',
      'She proposed to organise camp.',
      'She told let us organise.',
      'She asked for blood camp.'
    ],
    correctIndex: 0,
    explanation: 'Suggestions with "Let us" convert to "suggested that they should...".'
  },
  {
    id: 'reported-41',
    topic: 'Reported Speech',
    question: 'He said to his sister, "Happy Birthday! May you live long."',
    options: [
      'He wished his sister a Happy Birthday and prayed that she might live long.',
      'He said Happy Birthday and live long.',
      'He wished birthday and prayed.',
      'He told happy birthday.'
    ],
    correctIndex: 0,
    explanation: 'Greetings and benedictions combine "wished... and prayed that...".'
  },
  {
    id: 'reported-42',
    topic: 'Reported Speech',
    question: 'The astronomer said, "The earth revolves around the sun."',
    options: [
      'The astronomer stated that the earth revolves around the sun.',
      'The astronomer said the earth revolved.',
      'The astronomer told earth had revolved.',
      'The astronomer stated earth is revolving.'
    ],
    correctIndex: 0,
    explanation: 'Astronomical truths remain in Present Simple.'
  },
  {
    id: 'reported-43',
    topic: 'Reported Speech',
    question: 'She said, "I have been practicing sitar for two hours."',
    options: [
      'She said that she had been practicing sitar for two hours.',
      'She said she has been practicing sitar.',
      'She told she practiced for hours.',
      'She said she is practicing.'
    ],
    correctIndex: 0,
    explanation: 'Present perfect continuous shifts to past perfect continuous ("had been practicing").'
  },
  {
    id: 'reported-44',
    topic: 'Reported Speech',
    question: 'He said, "Where did you leave your umbrella?"',
    options: [
      'He asked me where I had left my umbrella.',
      'He asked where did you leave umbrella.',
      'He inquired where I left.',
      'He told where umbrella is.'
    ],
    correctIndex: 0,
    explanation: 'Past simple question converts to past perfect with declarative word order.'
  },
  {
    id: 'reported-45',
    topic: 'Reported Speech',
    question: 'She said, "I must leave for the airport immediately."',
    options: [
      'She said that she had to leave for the airport immediately.',
      'She said she must leave immediately.',
      'She told she leaves for airport.',
      'She said she has to leave.'
    ],
    correctIndex: 0,
    explanation: '"Must" shifts to "had to".'
  },
  {
    id: 'reported-46',
    topic: 'Reported Speech',
    question: 'The coach said to the captain, "Well played! You deserve the trophy."',
    options: [
      'The coach complimented the captain, saying that he had played well and deserved the trophy.',
      'The coach said well played captain.',
      'The coach told captain you deserve trophy.',
      'The coach praised captain.'
    ],
    correctIndex: 0,
    explanation: 'Compliments/praise convert to "complimented/praised, saying that...".'
  },
  {
    id: 'reported-47',
    topic: 'Reported Speech',
    question: 'He said, "Barking dogs seldom bite."',
    options: [
      'He stated that barking dogs seldom bite.',
      'He said barking dogs seldom bit.',
      'He told barking dogs had bitten.',
      'He said dogs seldom bite.'
    ],
    correctIndex: 0,
    explanation: 'Proverbs remain unchanged in Present Simple.'
  },
  {
    id: 'reported-48',
    topic: 'Reported Speech',
    question: 'She said, "I bought this poetry book yesterday."',
    options: [
      'She said that she had bought that poetry book the previous day.',
      'She said she bought this book yesterday.',
      'She told she has bought book.',
      'She said she buys book.'
    ],
    correctIndex: 0,
    explanation: 'Past simple -> past perfect, "this" -> "that", "yesterday" -> "the previous day".'
  },
  {
    id: 'reported-49',
    topic: 'Reported Speech',
    question: 'He said, "May all your endeavors meet with glorious success!"',
    options: [
      'He prayed that all my endeavors might meet with glorious success.',
      'He wished all endeavors meet success.',
      'He said may endeavors succeed.',
      'He prayed for success.'
    ],
    correctIndex: 0,
    explanation: 'Wishes/prayers convert to "prayed that... might...".'
  },
  {
    id: 'reported-50',
    topic: 'Reported Speech',
    question: 'The teacher said, "Do not talk while I am explaining the grammar rules."',
    options: [
      'The teacher forbade the students to talk while she was explaining the grammar rules.',
      'The teacher told not to talk while explaining.',
      'The teacher said do not talk.',
      'The teacher ordered talking.'
    ],
    correctIndex: 0,
    explanation: 'Negative command converts using "forbade... to" or "told... not to".'
  },

  // ==========================================
  // 5. DETERMINERS (50 UNIQUE QUESTIONS)
  // ==========================================
  {
    id: 'determiners-1',
    topic: 'Determiners',
    question: 'There is _______ hope of his recovery after such a severe accident.',
    options: ['few', 'little', 'a few', 'many'],
    correctIndex: 1,
    explanation: '"Little" denotes a negative quantity (almost none) with uncountable noun "hope".'
  },
  {
    id: 'determiners-2',
    topic: 'Determiners',
    question: '_______ student in the class was given a copy of the new syllabus.',
    options: ['Every', 'All', 'These', 'Much'],
    correctIndex: 0,
    explanation: '"Every" is used with singular countable nouns to refer to members of a group individually.'
  },
  {
    id: 'determiners-3',
    topic: 'Determiners',
    question: 'Can I have _______ water, please? I am quite thirsty after the sports drill.',
    options: ['some', 'any', 'many', 'few'],
    correctIndex: 0,
    explanation: '"Some" is used in affirmative requests and offers where a positive response is expected.'
  },
  {
    id: 'determiners-4',
    topic: 'Determiners',
    question: 'How _______ money do we need to raise for the school library book drive?',
    options: ['many', 'few', 'much', 'several'],
    correctIndex: 2,
    explanation: '"Much" is used with uncountable nouns like "money".'
  },
  {
    id: 'determiners-5',
    topic: 'Determiners',
    question: 'He is _______ honest officer who never accepts bribes under any circumstance.',
    options: ['a', 'an', 'the', 'some'],
    correctIndex: 1,
    explanation: '"An" is used before words starting with a silent vowel sound ("honest" sounds like /ɒnɪst/).'
  },
  {
    id: 'determiners-6',
    topic: 'Determiners',
    question: 'She has read _______ books from the school library this month.',
    options: ['much', 'little', 'many', 'every'],
    correctIndex: 2,
    explanation: '"Many" is used with plural countable nouns ("books").'
  },
  {
    id: 'determiners-7',
    topic: 'Determiners',
    question: 'I have _______ friends in Delhi who can help us settle down.',
    options: ['a few', 'few', 'little', 'much'],
    correctIndex: 0,
    explanation: '"A few" denotes a small positive number with countable nouns.'
  },
  {
    id: 'determiners-8',
    topic: 'Determiners',
    question: '_______ child was given a box of sweets on Independence Day.',
    options: ['Each', 'All', 'Both', 'Several'],
    correctIndex: 0,
    explanation: '"Each" emphasizes individuals in a group separately.'
  },
  {
    id: 'determiners-9',
    topic: 'Determiners',
    question: 'Is there _______ milk left in the refrigerator for making tea?',
    options: ['some', 'any', 'many', 'few'],
    correctIndex: 1,
    explanation: '"Any" is standard in interrogative sentences with uncountable nouns.'
  },
  {
    id: 'determiners-10',
    topic: 'Determiners',
    question: 'He made _______ mistakes in his grammar test because he revised thoroughly.',
    options: ['few', 'a few', 'little', 'much'],
    correctIndex: 0,
    explanation: '"Few" without "a" has a negative sense ("almost no mistakes").'
  },
  {
    id: 'determiners-11',
    topic: 'Determiners',
    question: '_______ of the two brothers has won a gold medal in swimming.',
    options: ['Either', 'Every', 'All', 'Both'],
    correctIndex: 0,
    explanation: '"Either" refers to one or the other of two items.'
  },
  {
    id: 'determiners-12',
    topic: 'Determiners',
    question: 'We must plant _______ trees along the highway to combat air pollution.',
    options: ['much', 'more', 'little', 'less'],
    correctIndex: 1,
    explanation: '"More" is the correct comparative quantifier for plural nouns.'
  },
  {
    id: 'determiners-13',
    topic: 'Determiners',
    question: 'Kalidas is often called _______ Shakespeare of India.',
    options: ['a', 'an', 'the', 'some'],
    correctIndex: 2,
    explanation: '"The" is used before proper nouns compared to a class/title ("the Shakespeare").'
  },
  {
    id: 'determiners-14',
    topic: 'Determiners',
    question: '_______ information provided in the brochure was outdated.',
    options: ['Many', 'Few', 'Much', 'Several'],
    correctIndex: 2,
    explanation: '"Much" is used with uncountable singular noun "information".'
  },
  {
    id: 'determiners-15',
    topic: 'Determiners',
    question: 'Can you lend me _______ pen? I forgot mine in the staffroom.',
    options: ['a', 'an', 'the', 'some'],
    correctIndex: 0,
    explanation: '"A" is used for an unspecified singular countable noun.'
  },
  {
    id: 'determiners-16',
    topic: 'Determiners',
    question: '_______ people know the secret behind his extraordinary success.',
    options: ['Little', 'Few', 'Much', 'A little'],
    correctIndex: 1,
    explanation: '"Few" is used with plural countable nouns ("people") to mean almost none.'
  },
  {
    id: 'determiners-17',
    topic: 'Determiners',
    question: 'He spent _______ time on completing his science project.',
    options: ['many', 'few', 'much', 'several'],
    correctIndex: 2,
    explanation: '"Much" is used with uncountable noun "time".'
  },
  {
    id: 'determiners-18',
    topic: 'Determiners',
    question: '_______ apple a day keeps the doctor away, according to the proverb.',
    options: ['A', 'An', 'The', 'Some'],
    correctIndex: 1,
    explanation: '"An" is used before singular countable nouns starting with a vowel sound.'
  },
  {
    id: 'determiners-19',
    topic: 'Determiners',
    question: 'There isn\'t _______ petrol left in the car tank; we need to refuel.',
    options: ['some', 'any', 'many', 'few'],
    correctIndex: 1,
    explanation: '"Any" is used in negative sentences with uncountable nouns.'
  },
  {
    id: 'determiners-20',
    topic: 'Determiners',
    question: 'She has _______ patience when dealing with mischievous children.',
    options: ['many', 'few', 'little', 'several'],
    correctIndex: 2,
    explanation: '"Little" indicates a small, insufficient amount of an uncountable noun ("patience").'
  },
  {
    id: 'determiners-21',
    topic: 'Determiners',
    question: '_______ dog barks at night in our neighborhood.',
    options: ['Every', 'All', 'Both', 'Several'],
    correctIndex: 0,
    explanation: '"Every" precedes singular countable nouns to refer to individuals in a group.'
  },
  {
    id: 'determiners-22',
    topic: 'Determiners',
    question: 'He gave me _______ advice regarding career options after Class 10.',
    options: ['many', 'few', 'a piece of', 'several'],
    correctIndex: 2,
    explanation: '"Advice" is uncountable; "a piece of" correctly quantifies it.'
  },
  {
    id: 'determiners-23',
    topic: 'Determiners',
    question: '_______ Ganga is a sacred river of India.',
    options: ['A', 'An', 'The', 'Some'],
    correctIndex: 2,
    explanation: '"The" is used before names of holy rivers.'
  },
  {
    id: 'determiners-24',
    topic: 'Determiners',
    question: 'I have invited _______ friends to my birthday celebration this weekend.',
    options: ['much', 'little', 'several', 'each'],
    correctIndex: 2,
    explanation: '"Several" is used with plural countable nouns.'
  },
  {
    id: 'determiners-25',
    topic: 'Determiners',
    question: '_______ of the students submitted their homework on time.',
    options: ['Every', 'All', 'Much', 'Each'],
    correctIndex: 1,
    explanation: '"All" can take plural verbs and plural noun phrases ("All of the students").'
  },
  {
    id: 'determiners-26',
    topic: 'Determiners',
    question: 'She is _______ M.A. in English Literature from Delhi University.',
    options: ['a', 'an', 'the', 'some'],
    correctIndex: 1,
    explanation: '"An" is used before abbreviations starting with a vowel sound (/em/ starts with e).'
  },
  {
    id: 'determiners-27',
    topic: 'Determiners',
    question: 'Do you have _______ questions regarding the poem we just read?',
    options: ['some', 'any', 'much', 'little'],
    correctIndex: 1,
    explanation: '"Any" is used in questions with plural nouns.'
  },
  {
    id: 'determiners-28',
    topic: 'Determiners',
    question: 'He has _______ knowledge about computers; he is an expert.',
    options: ['little', 'a little', 'few', 'fewer'],
    correctIndex: 1,
    explanation: '"A little" denotes a positive small quantity ("some knowledge").'
  },
  {
    id: 'determiners-29',
    topic: 'Determiners',
    question: '_______ book on this shelf is available for borrowing.',
    options: ['Every', 'All', 'Both', 'Several'],
    correctIndex: 0,
    explanation: '"Every" modifies singular countable nouns.'
  },
  {
    id: 'determiners-30',
    topic: 'Determiners',
    question: 'I need _______ sugar for preparing sweet kheer.',
    options: ['many', 'few', 'some', 'several'],
    correctIndex: 2,
    explanation: '"Some" is used in affirmative sentences with uncountable nouns.'
  },
  {
    id: 'determiners-31',
    topic: 'Determiners',
    question: '_______ sun sets in the west every evening.',
    options: ['A', 'An', 'The', 'Some'],
    correctIndex: 2,
    explanation: '"The" is used for unique celestial objects.'
  },
  {
    id: 'determiners-32',
    topic: 'Determiners',
    question: 'There are _______ mistakes in this paragraph.',
    options: ['much', 'little', 'many', 'each'],
    correctIndex: 2,
    explanation: '"Many" is used with plural countable nouns ("mistakes").'
  },
  {
    id: 'determiners-33',
    topic: 'Determiners',
    question: '_______ boy in the athletics team won a medal.',
    options: ['Each', 'All', 'Both', 'Several'],
    correctIndex: 0,
    explanation: '"Each" highlights individuals separately.'
  },
  {
    id: 'determiners-34',
    topic: 'Determiners',
    question: 'He spent _______ of his savings on buying rare books.',
    options: ['many', 'few', 'most', 'several'],
    correctIndex: 2,
    explanation: '"Most of" can quantify uncountable nouns ("savings").'
  },
  {
    id: 'determiners-35',
    topic: 'Determiners',
    question: 'Would you care for _______ cup of green tea?',
    options: ['a', 'an', 'the', 'some'],
    correctIndex: 0,
    explanation: '"A" is used with singular countable nouns in offers ("a cup").'
  },
  {
    id: 'determiners-36',
    topic: 'Determiners',
    question: '_______ students attended the special remedial grammar lecture.',
    options: ['Much', 'Little', 'Several', 'Each'],
    correctIndex: 2,
    explanation: '"Several" modifies plural countable nouns.'
  },
  {
    id: 'determiners-37',
    topic: 'Determiners',
    question: 'She lacks _______ confidence when speaking in public.',
    options: ['many', 'few', 'much', 'several'],
    correctIndex: 2,
    explanation: '"Much" is used with uncountable noun "confidence".'
  },
  {
    id: 'determiners-38',
    topic: 'Determiners',
    question: '_______ book that you lent me last week was exceptionally gripping.',
    options: ['A', 'An', 'The', 'Some'],
    correctIndex: 2,
    explanation: '"The" is used for a specific noun defined by a relative clause ("that you lent me").'
  },
  {
    id: 'determiners-39',
    topic: 'Determiners',
    question: 'We have _______ time left before the examination bell rings.',
    options: ['few', 'little', 'many', 'several'],
    correctIndex: 1,
    explanation: '"Little" is used with uncountable noun "time" to signify scarcity.'
  },
  {
    id: 'determiners-40',
    topic: 'Determiners',
    question: 'He invited _______ his friends to the graduation party.',
    options: ['every', 'all', 'much', 'each'],
    correctIndex: 1,
    explanation: '"All of his friends" or "All his friends" is correct.'
  },
  {
    id: 'determiners-41',
    topic: 'Determiners',
    question: 'She wears _______ unique necklace made of silver and pearls.',
    options: ['a', 'an', 'the', 'some'],
    correctIndex: 0,
    explanation: '"A" is used before consonant sound "unique" (/juːnɪk/).'
  },
  {
    id: 'determiners-42',
    topic: 'Determiners',
    question: 'There is _______ hope for resolving this dispute peacefully.',
    options: ['few', 'a little', 'many', 'several'],
    correctIndex: 1,
    explanation: '"A little" gives a positive sense of small quantity.'
  },
  {
    id: 'determiners-43',
    topic: 'Determiners',
    question: '_______ child deserves love, care, and quality education.',
    options: ['Every', 'All', 'Both', 'Several'],
    correctIndex: 0,
    explanation: '"Every" takes a singular countable noun ("child").'
  },
  {
    id: 'determiners-44',
    topic: 'Determiners',
    question: 'I could not buy the laptop because I had _______ money.',
    options: ['few', 'little', 'many', 'several'],
    correctIndex: 1,
    explanation: '"Little" denotes negligible quantity for uncountable "money".'
  },
  {
    id: 'determiners-45',
    topic: 'Determiners',
    question: '_______ Pacific Ocean is the deepest ocean on earth.',
    options: ['A', 'An', 'The', 'Some'],
    correctIndex: 2,
    explanation: '"The" is required before names of oceans.'
  },
  {
    id: 'determiners-46',
    topic: 'Determiners',
    question: 'He has written _______ short stories for children’s magazines.',
    options: ['much', 'little', 'several', 'each'],
    correctIndex: 2,
    explanation: '"Several" is used with plural countable nouns.'
  },
  {
    id: 'determiners-47',
    topic: 'Determiners',
    question: 'Can you give me _______ guidance on how to structure my essay?',
    options: ['many', 'few', 'some', 'several'],
    correctIndex: 2,
    explanation: '"Some" is used in polite requests with uncountable nouns.'
  },
  {
    id: 'determiners-48',
    topic: 'Determiners',
    question: '_______ of the players played exceptionally well today.',
    options: ['Every', 'All', 'Much', 'Each'],
    correctIndex: 1,
    explanation: '"All of the players" is standard plural usage.'
  },
  {
    id: 'determiners-49',
    topic: 'Determiners',
    question: 'She is _______ most intelligent student in our school.',
    options: ['a', 'an', 'the', 'some'],
    correctIndex: 2,
    explanation: '"The" is used before superlative adjectives ("most intelligent").'
  },
  {
    id: 'determiners-50',
    topic: 'Determiners',
    question: 'There are _______ books on the library shelf waiting to be catalogued.',
    options: ['much', 'little', 'many', 'each'],
    correctIndex: 2,
    explanation: '"Many" modifies plural countable nouns ("books").'
  }
];
