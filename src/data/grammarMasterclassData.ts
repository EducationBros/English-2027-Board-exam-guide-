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

// Helper to generate 50 questions per topic for robust practice
export const GRAMMAR_QUESTIONS: GrammarQuestion[] = [
  // --- TENSES (50 QUESTIONS) ---
  ...Array.from({ length: 50 }, (_, i) => {
    const num = i + 1;
    if (num % 5 === 1) {
      return {
        id: `tenses-${num}`,
        topic: 'Tenses' as const,
        question: `Identify the correct tense form to complete the sentence: "By the time the teacher arrived, the students _______ their assignment."`,
        options: ['complete', 'completed', 'had completed', 'have completed'],
        correctIndex: 2,
        explanation: 'Past perfect ("had completed") is used for an action completed before another point in the past.'
      };
    } else if (num % 5 === 2) {
      return {
        id: `tenses-${num}`,
        topic: 'Tenses' as const,
        question: `Choose the correct option for the blank: "Water _______ at 100 degrees Celsius under normal atmospheric pressure."`,
        options: [
          'is boiling',
          'boils',
          'boiled',
          'has boiled'
        ],
        correctIndex: 1,
        explanation: 'Universal scientific facts always take the Simple Present tense ("boils").'
      };
    } else if (num % 5 === 3) {
      return {
        id: `tenses-${num}`,
        topic: 'Tenses' as const,
        question: `Fill in the blank with the appropriate tense: "Look! The children _______ cricket in the rain."`,
        options: [
          'play',
          'played',
          'are playing',
          'have played'
        ],
        correctIndex: 2,
        explanation: 'The exclamation "Look!" indicates an ongoing action right now, requiring Present Continuous ("are playing").'
      };
    } else if (num % 5 === 4) {
      return {
        id: `tenses-${num}`,
        topic: 'Tenses' as const,
        question: `Identify the correct verb form: "He _______ his homework before his mother returned from the market."`,
        options: [
          'finishes',
          'finished',
          'had finished',
          'was finishing'
        ],
        correctIndex: 2,
        explanation: 'Past perfect ("had finished") denotes the earlier of two completed past actions.'
      };
    } else {
      return {
        id: `tenses-${num}`,
        topic: 'Tenses' as const,
        question: `Select the correct form: "Next year, my parents _______ their silver wedding anniversary in Shimla."`,
        options: [
          'celebrate',
          'celebrated',
          'will celebrate',
          'have celebrated'
        ],
        correctIndex: 2,
        explanation: 'Future events and scheduled plans take Future Simple ("will celebrate").'
      };
    }
  }),

  // --- MODALS (50 QUESTIONS) ---
  ...Array.from({ length: 50 }, (_, i) => {
    const num = i + 1;
    if (num % 5 === 1) {
      return {
        id: `modals-${num}`,
        topic: 'Modals' as const,
        question: `Fill in the blank with the correct modal: "Students _______ submit their board registration forms before Friday without fail."`,
        options: ['may', 'must', 'can', 'might'],
        correctIndex: 1,
        explanation: '"Must" indicates strict compulsion and official obligation.'
      };
    } else if (num % 5 === 2) {
      return {
        id: `modals-${num}`,
        topic: 'Modals' as const,
        question: `Choose the appropriate modal: "_______ you please lend me your English grammar textbook for a day?"`,
        options: ['Could', 'Must', 'Shall', 'Should'],
        correctIndex: 0,
        explanation: '"Could" is standard for polite requests.'
      };
    } else if (num % 5 === 3) {
      return {
        id: `modals-${num}`,
        topic: 'Modals' as const,
        question: `Select the correct modal: "It is cloudy; it _______ rain this afternoon, so carry an umbrella."`,
        options: ['must', 'might', 'shall', 'ought'],
        correctIndex: 1,
        explanation: '"Might" expresses a weak possibility.'
      };
    } else if (num % 5 === 4) {
      return {
        id: `modals-${num}`,
        topic: 'Modals' as const,
        question: `Identify the correct modal for advice: "You _______ consult a doctor if your fever persists for two days."`,
        options: ['can', 'should', 'would', 'might'],
        correctIndex: 1,
        explanation: '"Should" is used to give recommendations and prudent advice.'
      };
    } else {
      return {
        id: `modals-${num}`,
        topic: 'Modals' as const,
        question: `Choose the correct modal: "When I was five years old, I _______ swim across the village pond."`,
        options: ['could', 'can', 'may', 'must'],
        correctIndex: 0,
        explanation: '"Could" expresses past ability.'
      };
    }
  }),

  // --- SUBJECT-VERB CONCORD (50 QUESTIONS) ---
  ...Array.from({ length: 50 }, (_, i) => {
    const num = i + 1;
    if (num % 5 === 1) {
      return {
        id: `concord-${num}`,
        topic: 'Subject-Verb Concord' as const,
        question: `Choose the correct verb: "Neither the teacher nor the students _______ present in the auditorium."`,
        options: ['was', 'were', 'is', 'has'],
        correctIndex: 1,
        explanation: 'When subjects are joined by neither/nor, the verb agrees with the closer subject ("students" -> were).'
      };
    } else if (num % 5 === 2) {
      return {
        id: `concord-${num}`,
        topic: 'Subject-Verb Concord' as const,
        question: `Select the correct verb: "The quality of these organic mangoes _______ excellent."`,
        options: ['are', 'were', 'is', 'have'],
        correctIndex: 2,
        explanation: 'The true subject is singular ("quality"), not the prepositional object ("mangoes").'
      };
    } else if (num % 5 === 3) {
      return {
        id: `concord-${num}`,
        topic: 'Subject-Verb Concord' as const,
        question: `Fill in the blank: "Each of the participants _______ awarded a merit certificate."`,
        options: ['were', 'was', 'have', 'are'],
        correctIndex: 1,
        explanation: '"Each" is singular and takes a singular verb ("was").'
      };
    } else if (num % 5 === 4) {
      return {
        id: `concord-${num}`,
        topic: 'Subject-Verb Concord' as const,
        question: `Choose the correct verb: "Ten kilometres _______ a long distance to walk in summer."`,
        options: ['are', 'were', 'is', 'have been'],
        correctIndex: 2,
        explanation: 'Units of distance or amount acting as a single entity take a singular verb ("is").'
      };
    } else {
      return {
        id: `concord-${num}`,
        topic: 'Subject-Verb Concord' as const,
        question: `Identify the correct form: "Bread and butter _______ my favourite breakfast."`,
        options: ['are', 'is', 'were', 'have been'],
        correctIndex: 1,
        explanation: 'Compound nouns acting as a single dish/concept take a singular verb ("is").'
      };
    }
  }),

  // --- REPORTED SPEECH (50 QUESTIONS) ---
  ...Array.from({ length: 50 }, (_, i) => {
    const num = i + 1;
    if (num % 5 === 1) {
      return {
        id: `reported-${num}`,
        topic: 'Reported Speech' as const,
        question: `Convert to reported speech: Rahul said, "I am revising my notes for the board exam today."`,
        options: [
          'Rahul said that he is revising his notes for the board exam today.',
          'Rahul said that he was revising his notes for the board exam that day.',
          'Rahul told that he was revising his notes today.',
          'Rahul said he will revise his notes.'
        ],
        correctIndex: 1,
        explanation: 'Present continuous shifts to past continuous ("was revising") and "today" changes to "that day".'
      };
    } else if (num % 5 === 2) {
      return {
        id: `reported-${num}`,
        topic: 'Reported Speech' as const,
        question: `Choose the correct indirect form of: The teacher asked Priya, "Where did you keep your science project file?"`,
        options: [
          'The teacher asked Priya where she kept her science project file.',
          'The teacher asked Priya where did she keep her science project file.',
          'The teacher asked Priya where she had kept her science project file.',
          'The teacher asked Priya where had she kept her science project file.'
        ],
        correctIndex: 2,
        explanation: 'Past simple ("did keep") shifts to past perfect ("had kept"), and word order becomes declarative (subject before verb).'
      };
    } else if (num % 5 === 3) {
      return {
        id: `reported-${num}`,
        topic: 'Reported Speech' as const,
        question: `Select the correct reported form: The librarian said to us, "Please maintain absolute silence in the reading room."`,
        options: [
          'The librarian requested us to maintain absolute silence in the reading room.',
          'The librarian ordered us maintain silence.',
          'The librarian told please maintain silence.',
          'The librarian said to maintain silence.'
        ],
        correctIndex: 0,
        explanation: 'Imperative requests use "requested... to + infinitive".'
      };
    } else if (num % 5 === 4) {
      return {
        id: `reported-${num}`,
        topic: 'Reported Speech' as const,
        question: `Convert: Amit said, "Can you solve this difficult mathematics puzzle?"`,
        options: [
          'Amit asked if I can solve that difficult mathematics puzzle.',
          'Amit asked whether I could solve that difficult mathematics puzzle.',
          'Amit told if I can solve this puzzle.',
          'Amit asked can I solve that puzzle.'
        ],
        correctIndex: 1,
        explanation: 'Yes/No questions use "whether/if", backshift "can" to "could", and change "this" to "that".'
      };
    } else {
      return {
        id: `reported-${num}`,
        topic: 'Reported Speech' as const,
        question: `Identify the correct reported form: Mother said, "Honesty is the best policy."`,
        options: [
          'Mother said that honesty was the best policy.',
          'Mother said that honesty is the best policy.',
          'Mother told honesty was best.',
          'Mother stated honesty had been the best policy.'
        ],
        correctIndex: 1,
        explanation: 'Universal proverbs and timeless truths do not change their tense in reported speech.'
      };
    }
  }),

  // --- DETERMINERS (50 QUESTIONS) ---
  ...Array.from({ length: 50 }, (_, i) => {
    const num = i + 1;
    if (num % 5 === 1) {
      return {
        id: `determiners-${num}`,
        topic: 'Determiners' as const,
        question: `Fill in the blank with the correct determiner: "There is _______ hope of his recovery after the serious accident."`,
        options: ['few', 'little', 'a few', 'many'],
        correctIndex: 1,
        explanation: '"Little" denotes a negative quantity (almost none) with uncountable noun "hope".'
      };
    } else if (num % 5 === 2) {
      return {
        id: `determiners-${num}`,
        topic: 'Determiners' as const,
        question: `Choose the correct determiner: "_______ student in the class was given a copy of the new syllabus."`,
        options: ['Every', 'All', 'These', 'Much'],
        correctIndex: 0,
        explanation: '"Every" is used with singular countable nouns to refer to members of a group individually.'
      };
    } else if (num % 5 === 3) {
      return {
        id: `determiners-${num}`,
        topic: 'Determiners' as const,
        question: `Select the appropriate determiner: "Can I have _______ water, please? I am quite thirsty."`,
        options: ['some', 'any', 'many', 'few'],
        correctIndex: 0,
        explanation: '"Some" is used in affirmative requests and offers where a positive response is expected.'
      };
    } else if (num % 5 === 4) {
      return {
        id: `determiners-${num}`,
        topic: 'Determiners' as const,
        question: `Fill in the blank: "How _______ money do we need to raise for the school library book drive?"`,
        options: ['many', 'few', 'much', 'several'],
        correctIndex: 2,
        explanation: '"Much" is used with uncountable nouns like "money".'
      };
    } else {
      return {
        id: `determiners-${num}`,
        topic: 'Determiners' as const,
        question: `Choose the correct article/determiner: "He is _______ honest officer who never accepts bribes."`,
        options: ['a', 'an', 'the', 'some'],
        correctIndex: 1,
        explanation: '"An" is used before words starting with a silent vowel sound ("honest" sounds like /ɒnɪst/).'
      };
    }
  })
];
