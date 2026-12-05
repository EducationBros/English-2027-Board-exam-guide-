export interface MockObjectiveSubQ {
  id: string;
  label: string;
  marks: 1 | 2;
  kind: 'mcq' | 'short';
  prompt: string;
  options?: string[];
  correctIndex?: number;
  modelAnswer: string;
}

export interface MockGrammarItem {
  id: string;
  num: number;
  topic: string;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  acceptedText?: string;
  explanation: string;
}

export interface MockWritingPrompt {
  id: string;
  choiceLabel: string;
  title: string;
  marks: 5;
  wordLimit: string;
  prompt: string;
  hasChartData?: boolean;
  hasMapCue?: boolean;
  rubricPoints: string[];
  sampleAnswer: string;
}

export interface MockSubjectiveQuestion {
  id: string;
  num: string;
  marks: 2 | 3 | 5 | 6;
  wordLimit: string;
  chapterRef: string;
  prompt: string;
  rubricPoints: string[];
  modelAnswer: string;
}

export const MOCK_EXAM_2027 = {
  title: 'CBSE Class 10 English Language & Literature (Code 184) · 2027 Model Board Paper',
  totalMarks: 80,
  durationMinutes: 180,

  sectionA: {
    q1: {
      id: 'q1-discursive',
      title: 'Q1. Discursive Passage (10 Marks)',
      wordCountInfo: '420 words',
      passage: [
        'In an era defined by rapid digital notifications, deep uninterrupted reading has quietly become an endangered cognitive skill. Cognitive neuroscientists distinguish between "skimming"—our fast, F-shaped scanning across glowing screens—and "deep reading", the slower contemplative immersion required to follow complex metaphors, evaluate conflicting viewpoints, and inhabit unfamiliar perspectives. When readers hurry through short paragraphs looking only for keywords, the prefrontal networks responsible for empathy and critical inference receive far less exercise.',
        'Yet digital technology is neither purely villain nor guaranteed saviour. Well-designed audio companions, paired with crisp printed text or structured one-page summaries, can actually rebuild concentration when used intentionally. Listening to expressive narration while tracking key phrases engages both auditory memory and visual focus, creating dual-coding pathways that help learners recall plot sequences, character motives, and poetic rhythm far longer than passive scrolling.',
        'The challenge for modern students, therefore, lies not in abandoning modern study tools, but in cultivating deliberate reading discipline. Setting aside twenty distraction-free minutes daily to wrestle with an unabridged essay, annotate literary ironies in the margin, and paraphrase arguments in one’s own words strengthens analytical stamina. Ultimately, an examination rewards not the speed at which eyes cross a page, but the depth with which a mind questions what it reads.'
      ],
      questions: [
        {
          id: 'q1-1',
          label: 'i',
          marks: 1,
          kind: 'mcq',
          prompt: 'What is the primary distinction cognitive neuroscientists draw in Paragraph 1?',
          options: [
            'Between printed textbooks and handwritten notebooks',
            'Between rapid F-shaped screen skimming and slower contemplative deep reading',
            'Between poetry memorization and grammar drills',
            'Between silent reading and loud classroom recitation'
          ],
          correctIndex: 1,
          modelAnswer: 'Between rapid F-shaped screen skimming and slower contemplative deep reading.'
        },
        {
          id: 'q1-2',
          label: 'ii',
          marks: 2,
          kind: 'short',
          prompt: 'How does rushing through text solely for keywords weaken a student’s analytical ability? (30–40 words)',
          modelAnswer: 'Rushing in an F-shaped scan deprives the brain’s prefrontal networks of practice in empathy, metaphor interpretation, and critical inference, eroding sustained analytical stamina.'
        },
        {
          id: 'q1-3',
          label: 'iii',
          marks: 1,
          kind: 'mcq',
          prompt: 'How do audio companions paired with structured text help learners recall topics better?',
          options: [
            'They eliminate the need to understand metaphors.',
            'They activate dual-coding pathways combining auditory memory and visual focus.',
            'They double the speed of F-shaped skimming.',
            'They replace all written examinations with oral tests.'
          ],
          correctIndex: 1,
          modelAnswer: 'They activate dual-coding pathways combining auditory memory and visual focus.'
        },
        {
          id: 'q1-4',
          label: 'iv',
          marks: 2,
          kind: 'short',
          prompt: 'State two practical habits recommended in Paragraph 3 to rebuild deliberate reading discipline. (30–40 words)',
          modelAnswer: 'Students should dedicate twenty distraction-free minutes daily to unabridged essays, annotate literary ironies in margins, and paraphrase complex arguments in their own words.'
        },
        {
          id: 'q1-5',
          label: 'v',
          marks: 1,
          kind: 'mcq',
          prompt: 'Which word in Paragraph 1 means "thoughtful and reflective"?',
          options: ['Endangered', 'Contemplative', 'Prefrontal', 'Unfamiliar'],
          correctIndex: 1,
          modelAnswer: 'Contemplative.'
        },
        {
          id: 'q1-6',
          label: 'vi',
          marks: 1,
          kind: 'mcq',
          prompt: 'What tone does the author adopt toward digital study technology in Paragraph 2?',
          options: [
            'Hostile and dismissive',
            'Balanced and pragmatic',
            'Blindly enthusiastic',
            'Sarcastic and humorous'
          ],
          correctIndex: 1,
          modelAnswer: 'Balanced and pragmatic ("neither purely villain nor guaranteed saviour").'
        },
        {
          id: 'q1-7',
          label: 'vii',
          marks: 2,
          kind: 'short',
          prompt: 'Explain in your own words: "An examination rewards not the speed at which eyes cross a page, but the depth with which a mind questions what it reads."',
          modelAnswer: 'Board exams test genuine comprehension, inference, and critical synthesis rather than superficial speed-reading.'
        }
      ] as MockObjectiveSubQ[]
    },
    q2: {
      id: 'q2-case-factual',
      title: 'Q2. Case-Based Factual Passage (10 Marks)',
      wordCountInfo: '230 words + Data Chart',
      passage: [
        'A 2025–26 National Secondary Literacy Survey tracked 1,200 Class 10 students across four study modes over 12 weeks prior to pre-board examinations. Students using purely passive rereading improved average literature scores by only 6 percentage points, struggling most on 5-mark competency extracts and 6-mark extrapolation answers.',
        'In contrast, learners combining concise One-Page Master Notes with active MCQ recall jumped by 18 points, while students adding audio-transcript listening during revision improved retention of poetic devices and character quotes to 84%. The highest gains (+24 points) occurred among students who completed at least two timed 3-hour mock drills with self-rubric grading.'
      ],
      surveyData: [
        { method: 'Passive Rereading', gain: 6, retention: 52 },
        { method: 'One-Page Notes + MCQs', gain: 18, retention: 76 },
        { method: 'Notes + Audio Transcript', gain: 21, retention: 84 },
        { method: 'Full System + Timed Mock', gain: 24, retention: 91 }
      ],
      questions: [
        {
          id: 'q2-1',
          label: 'i',
          marks: 1,
          kind: 'mcq',
          prompt: 'Which study group showed the lowest score gain (+6 points) in the 12-week survey?',
          options: [
            'One-Page Notes + MCQs',
            'Passive Rereading',
            'Notes + Audio Transcript',
            'Full System + Timed Mock'
          ],
          correctIndex: 1,
          modelAnswer: 'Passive Rereading (+6 percentage points).'
        },
        {
          id: 'q2-2',
          label: 'ii',
          marks: 2,
          kind: 'short',
          prompt: 'Compare the retention percentage of "Passive Rereading" with "Notes + Audio Transcript" using data from the chart.',
          modelAnswer: 'Notes + Audio Transcript achieved 84% retention compared to only 52% for Passive Rereading—a 32-percentage-point advantage.'
        },
        {
          id: 'q2-3',
          label: 'iii',
          marks: 1,
          kind: 'mcq',
          prompt: 'Which competency areas caused passive rereaders the greatest difficulty?',
          options: [
            '1-mark spelling exercises',
            '5-mark competency extracts and 6-mark extrapolation questions',
            'Handwriting neatness',
            'Attendance tracking'
          ],
          correctIndex: 1,
          modelAnswer: '5-mark competency extracts and 6-mark extrapolation answers.'
        },
        {
          id: 'q2-4',
          label: 'iv',
          marks: 2,
          kind: 'short',
          prompt: 'What differentiated the top-performing cohort (+24 points, 91% retention) from the audio-assisted group?',
          modelAnswer: 'Completing at least two timed 3-hour mock drills paired with self-rubric grading pushed score gain from +21 to +24 points and retention to 91%.'
        },
        {
          id: 'q2-5',
          label: 'v',
          marks: 2,
          kind: 'short',
          prompt: 'Based on the survey, state why pairing one-page visual notes with active MCQs triples score gains over passive rereading.',
          modelAnswer: 'Active MCQ recall tests retrieval under exam cues and prevents the illusion of familiarity created by passive rereading, boosting gains from 6 to 18 points.'
        },
        {
          id: 'q2-6',
          label: 'vi',
          marks: 2,
          kind: 'short',
          prompt: 'Recommend a two-step pre-board revision plan for a student scoring 52% retention today, citing survey figures.',
          modelAnswer: 'First shift to One-Page Notes with audio-transcript recall (84% retention); then complete two timed 3-hour mock drills with rubric checks to target 91% retention.'
        }
      ] as MockObjectiveSubQ[]
    }
  },

  sectionB: {
    grammar: [
      {
        id: 'g-1',
        num: 1,
        topic: 'Tenses',
        prompt: 'By the time the postmaster opened the second letter, Lencho _____ already left the post office.',
        options: ['has', 'had', 'was', 'would'],
        correctIndex: 1,
        explanation: 'Past perfect ("had") expresses an action completed prior to another past action ("opened").'
      },
      {
        id: 'g-2',
        num: 2,
        topic: 'Subject-Verb Concord',
        prompt: 'Neither the pilot nor the radar operators _____ able to explain the mysterious black plane.',
        options: ['was', 'were', 'is', 'has been'],
        correctIndex: 1,
        explanation: 'With "neither...nor", the verb agrees with the nearer plural noun ("operators" -> "were").'
      },
      {
        id: 'g-3',
        num: 3,
        topic: 'Modals',
        prompt: 'You _____ preserve the heritage trees of Coorg if future generations are to enjoy its biodiversity.',
        options: ['might', 'must', 'could have', 'used to'],
        correctIndex: 1,
        explanation: '"Must" expresses strong moral/ecological necessity.'
      },
      {
        id: 'g-4',
        num: 4,
        topic: 'Determiners',
        prompt: 'There was scarcely _____ mustard seed household untouched by sorrow in Benares.',
        options: ['some', 'any', 'many', 'few'],
        correctIndex: 1,
        explanation: 'Negative/semi-negative adverbs like "scarcely" take "any" with singular countable nouns.'
      },
      {
        id: 'g-5',
        num: 5,
        topic: 'Reported Speech (Question)',
        prompt: 'Report the conductor’s question: The conductor asked Valli, "Why don’t you sit down comfortably?"',
        options: [
          'The conductor asked Valli why she didn’t sit down comfortably.',
          'The conductor asked Valli why didn’t she sit down comfortably.',
          'The conductor told Valli why she hadn’t sat down comfortably.',
          'The conductor asked Valli if she sits down comfortably.'
        ],
        correctIndex: 0,
        explanation: 'Reported wh-questions shift to assertive word order ("she didn’t sit") with past tense.'
      },
      {
        id: 'g-6',
        num: 6,
        topic: 'Editing (Error & Correction)',
        prompt: 'Identify the error and correction in: "Anne Frank write her diary entries under the name Kitty."',
        options: [
          'Error: write | Correction: wrote',
          'Error: her | Correction: his',
          'Error: under | Correction: above',
          'Error: entries | Correction: entry'
        ],
        correctIndex: 0,
        explanation: 'Historical past narrative requires simple past "wrote".'
      },
      {
        id: 'g-7',
        num: 7,
        topic: 'Reported Speech (Command)',
        prompt: 'Change into reported speech: Mr. Herriot said to Mrs. Pumphrey, "Cut down on his sweet things right away."',
        options: [
          'Mr. Herriot advised Mrs. Pumphrey to cut down on his sweet things right away.',
          'Mr. Herriot asked Mrs. Pumphrey that she cut down on his sweet things.',
          'Mr. Herriot ordered Mrs. Pumphrey cutting down on sweet things.',
          'Mr. Herriot said Mrs. Pumphrey cut down on sweet things.'
        ],
        correctIndex: 0,
        explanation: 'Imperative medical advice uses reporting verb "advised" + infinitive "to cut down".'
      },
      {
        id: 'g-8',
        num: 8,
        topic: 'Modals (Deduction)',
        prompt: 'Looking at the damp 50-rupee note, Hari realized Anil _____ discovered the midnight theft.',
        options: ['must have', 'shall', 'ought', 'need not'],
        correctIndex: 0,
        explanation: '"Must have" expresses strong logical certainty about a past event.'
      },
      {
        id: 'g-9',
        num: 9,
        topic: 'Subject-Verb Concord',
        prompt: 'Ten years of relentless toil _____ aged Matilda Loisel beyond recognition.',
        options: ['have', 'has', 'are', 'were'],
        correctIndex: 1,
        explanation: 'A period of time treated as a single collective span ("Ten years") takes singular verb "has".'
      },
      {
        id: 'g-10',
        num: 10,
        topic: 'Determiners',
        prompt: '_____ of the two proposals by Lomov stayed calm for more than five minutes.',
        options: ['Neither', 'All', 'Every', 'Many'],
        correctIndex: 0,
        explanation: '"Neither" refers correctly to zero of two people/arguments.'
      },
      {
        id: 'g-11',
        num: 11,
        topic: 'Tenses',
        prompt: 'If Ebright had given up after losing his 7th-grade fair, he _____ published his cell theory at 22.',
        options: [
          'would never have',
          'will never have',
          'had never',
          'never has'
        ],
        correctIndex: 0,
        explanation: 'Third conditional ("If + past perfect ... would have + V3") describes an unreal past result.'
      },
      {
        id: 'g-12',
        num: 12,
        topic: 'Reported Speech (Statement)',
        prompt: 'Report Bholi’s words: Bholi said firmly, "I will serve my parents in their old age."',
        options: [
          'Bholi said firmly that she would serve her parents in their old age.',
          'Bholi said firmly that she will serve my parents in their old age.',
          'Bholi told firmly that I would serve her parents.',
          'Bholi asked firmly if she would serve her parents.'
        ],
        correctIndex: 0,
        explanation: '"I" shifts to "she", "will" shifts to "would", and "my" shifts to "her".'
      }
    ] as MockGrammarItem[],

    writingLetterChoices: [
      {
        id: 'q4-a',
        choiceLabel: 'Option A',
        title: 'Formal Letter to Editor (Youth Stress & Reading)',
        marks: 5,
        wordLimit: '100–120 words',
        prompt:
          'You are Kavya/Kabir of 24, Ashok Nagar, Jaipur. Write a letter to the Editor of *The Civic Times* expressing concern over exam anxiety among Class 10 students and suggesting mindfulness routines and literary study clubs.',
        rubricPoints: [
          'Format (1M): Sender address, date, receiver, clear subject, formal salutation & sign-off.',
          'Content (2M): Problem statement, effects of anxiety, actionable school/parent solutions.',
          'Organisation & Accuracy (2M): Cohesive paragraphs, formal register, 100–120 words.'
        ],
        sampleAnswer:
          '24, Ashok Nagar\nJaipur – 302001\n\n5 December 2026\n\nThe Editor\nThe Civic Times\nJaipur\n\nSubject: Rising Board Exam Anxiety Among Class 10 Students\n\nSir/Madam,\n\nThrough your esteemed columns, I wish to highlight the alarming stress levels affecting Class 10 students ahead of board examinations. Constant comparison, irregular sleep, and rote cramming erode confidence and hamper creative expression.\n\nSchools can ease this burden by introducing ten-minute morning breathing exercises, peer literary reading circles, and structured weekly revision calendars rather than surprise tests. Parents too must replace score pressure with steady emotional support. Balanced preparation will foster both mental well-being and academic excellence.\n\nYours sincerely,\nKabir Sharma'
      },
      {
        id: 'q4-b',
        choiceLabel: 'Option B',
        title: 'Formal Letter of Inquiry (Heritage Tour to Coorg & Goa)',
        marks: 5,
        wordLimit: '100–120 words',
        prompt:
          'You are Meera/Manav, Literary Secretary of Tagore Public School, Pune. Write a letter to the Manager, Horizon Heritage Tours, Bengaluru, enquiring about a 5-day educational literary excursion to Goa and Coorg for 40 students.',
        rubricPoints: [
          'Format (1M): Official school letterhead style, date, recipient, subject, courteous closing.',
          'Content (2M): Purpose, group size (40), dates, query on transport, lodging, coffee/bakery heritage walks, and student tariff.',
          'Organisation & Accuracy (2M): Polite business tone, concise 100–120 words.'
        ],
        sampleAnswer:
          'Tagore Public School\nPune – 411004\n\n5 December 2026\n\nThe Manager\nHorizon Heritage Tours\nBengaluru\n\nSubject: Inquiry Regarding 5-Day Literary Excursion to Goa and Coorg\n\nSir/Madam,\n\nOur school’s Literary Club plans a 5-day educational tour to Goa and Coorg in January 2027 for 40 Class 10 students accompanied by four teachers, inspired by our prescribed NCERT travelogues.\n\nKindly share your quotation covering AC coach travel, twin-sharing accommodation, hygienic meals, guided visits to traditional Goan bakeries, Coorg coffee estates, and Bylakuppe settlement, along with safety protocols and student group discounts. An early reply will help us finalize bookings.\n\nYours faithfully,\nMeera Kulkarni\nLiterary Secretary'
      }
    ] as MockWritingPrompt[],

    writingAnalyticalChoices: [
      {
        id: 'q5-a',
        choiceLabel: 'Option A · Map-Based Analytical Paragraph',
        title: 'Literary Geography Map Comparison (Goa, Coorg & Upper Assam)',
        marks: 5,
        wordLimit: '100–120 words',
        hasMapCue: true,
        prompt:
          'Study the NCERT Literary Map cues comparing three regions from *Glimpses of India*: Goa (West Coast Konkan belt · Portuguese baking & festive loaves), Coorg (Western Ghats Karnataka · 30% rainforest, coffee & River Kaveri), and Upper Assam (North-East Brahmaputra Valley · world’s largest tea concentration, May–July second-flush). Write an analytical paragraph (100–120 words) interpreting how India’s geography shapes distinct cultural livelihoods.',
        rubricPoints: [
          'Content (2M): Synthesizes all three mapped regions accurately with geographic & cultural evidence.',
          'Analysis (2M): Compares coastal maritime trade (Goa), misty hill biodiversity (Coorg), and river-valley plantation economy (Assam).',
          'Language & Word Limit (1M): Objective, analytical tone within 100–120 words.'
        ],
        sampleAnswer:
          'The NCERT Literary Map across Goa, Coorg, and Upper Assam demonstrates how India’s diverse geography directly shapes distinct regional livelihoods and traditions. Along the western Konkan coast, Goa’s historic maritime trade preserved Portuguese baking culture, where village "paders" still sustain households with festive bread-bangles and bolinhas. Moving inland to Karnataka’s Western Ghats, Coorg’s high rainfall and 30% evergreen forest cover nourish coffee and spice estates alongside River Kaveri’s wildlife and proud Kodavu heritage. Meanwhile, in the humid Brahmaputra slopes of Upper Assam, endless rolling tea gardens drive a vast plantation economy peaking during the prized May–July second-flush. Together, coast, hills, and valley weave India’s vibrant cultural mosaic.'
      },
      {
        id: 'q5-b',
        choiceLabel: 'Option B · Chart-Based Analytical Paragraph',
        title: 'CBSE Class 10 Section-Wise Weightage & Competency Shift',
        marks: 5,
        wordLimit: '100–120 words',
        hasChartData: true,
        prompt:
          'Analyse the 2027 CBSE English Code 184 Marks Distribution: Literature accounts for 50% (40/80 marks), Reading Skills 25% (20/80 marks), and Writing & Grammar 25% (20/80 marks). Within Literature, Competency Extracts (Q6–Q7) take 10 marks, Short Answers (Q8–Q9) take 18 marks, and Long Extrapolations (Q10–Q11) take 12 marks. Write a concise analytical paragraph (100–120 words) guiding effective exam strategy.',
        rubricPoints: [
          'Content (2M): Accurately cites 40/20/20 split and Literature sub-breakdowns.',
          'Analytical Insight (2M): Draws clear time-allocation and competency-prep conclusions.',
          'Accuracy (1M): Crisp cohesive connectors, 100–120 words.'
        ],
        sampleAnswer:
          'The 2027 CBSE Class 10 English (Code 184) blueprint places decisive weight on Literature, which commands 40 of the 80 theory marks—equal to Reading (20 marks) and Writing & Grammar (20 marks) combined. Within Literature, Short Answers contribute the largest share at 18 marks, followed by Long Extrapolations (12 marks) and Reference-to-Context extracts (10 marks). This pattern signals that rote plot summaries are no longer sufficient; students must master extract inference, poetic devices, and cross-chapter synthesis. Consequently, allocating roughly 90 minutes to Section C while reserving 45 minutes each for Sections A and B ensures balanced speed, word-limit accuracy, and top-band competency scoring.'
      }
    ] as MockWritingPrompt[]
  },

  sectionC: {
    q6ExtractProse: {
      id: 'q6-extract',
      title: 'Q6. Reference to Context — Prose/Drama (5 Marks)',
      chapterRef: 'Nelson Mandela: Long Walk to Freedom',
      extract:
        '"Perhaps it requires such depths of oppression to create such heights of character. My country is rich in the minerals and gems that lie beneath its soil, but I have always known that its greatest wealth is its people, finer and truer than the purest diamonds."',
      questions: [
        {
          id: 'q6-1',
          label: 'i',
          marks: 1,
          kind: 'mcq',
          prompt: 'What paradox does Mandela express in the opening sentence?',
          options: [
            'Natural diamonds only form in deep underground mines.',
            'Extreme political cruelty forged extraordinary moral courage and resilience in freedom fighters.',
            'Rich minerals automatically create peaceful societies.',
            'Oppressors always have stronger character than victims.'
          ],
          correctIndex: 1,
          modelAnswer: 'Extreme oppression forged extraordinary moral courage and resilience in South Africa’s patriots.'
        },
        {
          id: 'q6-2',
          label: 'ii',
          marks: 2,
          kind: 'short',
          prompt: 'Compare South Africa’s mineral wealth with its human wealth in Mandela’s view. (30–40 words)',
          modelAnswer: 'While South Africa holds abundant underground gold and diamonds, Mandela declares its heroic, steadfast citizens far surpass the purest diamonds in true value.'
        },
        {
          id: 'q6-3',
          label: 'iii',
          marks: 1,
          kind: 'mcq',
          prompt: 'Which set of leaders does Mandela recall immediately around this reflection?',
          options: [
            'Gandhi, Nehru, and Bose',
            'Oliver Tambo, Walter Sisulu, Chief Luthuli, and Bram Fischer',
            'Lincoln, Washington, and King',
            'Thabo Mbeki and Mr. de Klerk alone'
          ],
          correctIndex: 1,
          modelAnswer: 'Oliver Tambo, Walter Sisulu, Chief Luthuli, Yusuf Dadoo, Bram Fischer, and Robert Sobukwe.'
        },
        {
          id: 'q6-4',
          label: 'iv',
          marks: 1,
          kind: 'mcq',
          prompt: 'Identify the tone of the speaker in this extract:',
          options: [
            'Bitter and vengeful',
            'Humble, reverent, and deeply proud of his compatriots',
            'Playful and ironic',
            'Detached and indifferent'
          ],
          correctIndex: 1,
          modelAnswer: 'Humble, reverent, and deeply proud of his fellow patriots.'
        }
      ] as MockObjectiveSubQ[]
    },

    q7ExtractPoetry: {
      id: 'q7-extract',
      title: 'Q7. Reference to Context — Poetry (5 Marks)',
      chapterRef: 'A Tiger in the Zoo',
      extract:
        '"He stalks in his vivid stripes / The few steps of his cage, / On pads of velvet quiet, / In his quiet rage."',
      questions: [
        {
          id: 'q7-1',
          label: 'i',
          marks: 1,
          kind: 'mcq',
          prompt: 'What does "the few steps of his cage" emphasize about the tiger’s condition?',
          options: [
            'His natural laziness during afternoon heat',
            'How cruelly cramped his concrete enclosure is compared to vast jungle territories',
            'His excitement to greet zoo visitors',
            'His injured front paw'
          ],
          correctIndex: 1,
          modelAnswer: 'It highlights his severe confinement compared to his natural wild territory.'
        },
        {
          id: 'q7-2',
          label: 'ii',
          marks: 2,
          kind: 'short',
          prompt: 'Identify and explain the two poetic devices in "On pads of velvet quiet, / In his quiet rage."',
          modelAnswer: '"Pads of velvet" is a metaphor comparing silent paws to soft velvet; "quiet rage" is an oxymoron pairing silence with intense suppressed anger.'
        },
        {
          id: 'q7-3',
          label: 'iii',
          marks: 1,
          kind: 'mcq',
          prompt: 'What is the rhyme scheme of this stanza?',
          options: ['AABB', 'ABAB', 'ABCB', 'ABBA'],
          correctIndex: 2,
          modelAnswer: 'ABCB (cage / rage).'
        },
        {
          id: 'q7-4',
          label: 'iv',
          marks: 1,
          kind: 'mcq',
          prompt: 'How does the poet show respect for the caged tiger grammatically?',
          options: [
            'By writing the stanza in future tense',
            'By personifying the tiger as "He" instead of "it"',
            'By naming the tiger Percival',
            'By adding exclamation marks after every line'
          ],
          correctIndex: 1,
          modelAnswer: 'Referring to him as "He" grants human-like dignity and agency.'
        }
      ] as MockObjectiveSubQ[]
    },

    q8FirstFlightShort: [
      {
        id: 'q8-1',
        num: 'Q8.1',
        marks: 3,
        wordLimit: '40–50 words',
        chapterRef: 'A Letter to God',
        prompt: 'Why did the postmaster sign the envelope containing 70 pesos simply as "God"? What quality does this reveal?',
        rubricPoints: ['Preserved Lencho’s unshakeable faith', 'Hid personal ego behind anonymous charity', 'Showed empathy and humility'],
        modelAnswer: 'The postmaster signed the envelope "God" to protect Lencho’s extraordinary childlike faith from shattering and to avoid taking personal credit for the staff’s charity. It reveals genuine humility, quiet empathy, and respect for another human being’s deepest conviction.'
      },
      {
        id: 'q8-2',
        num: 'Q8.2',
        marks: 3,
        wordLimit: '40–50 words',
        chapterRef: 'Two Stories about Flying (His First Flight)',
        prompt: 'How did the mother seagull’s tough-love strategy succeed where scolding and threats had failed?',
        rubricPoints: ['24-hour starvation heightened urgency', 'Stopped mid-air with fish just out of reach', 'Hunger overpowered fear, triggering natural wing-spread'],
        modelAnswer: 'Scolding only deepened the young seagull’s paralysis, so his mother starved him for twenty-four hours before flying close with a piece of fish and halting just out of reach. Maddened by hunger, he dived blindly at the bait and discovered his wings could carry him effortlessly.'
      },
      {
        id: 'q8-3',
        num: 'Q8.3',
        marks: 3,
        wordLimit: '40–50 words',
        chapterRef: 'Madam Rides the Bus',
        prompt: 'What contrast between the outward and return bus journeys marks Valli’s emotional growth?',
        rubricPoints: ['Outward: thrilled laughter at galloping cow & fierce pride', 'Return: devastated silence seeing same cow dead', 'Awakening to fragility of life'],
        modelAnswer: 'On the outward trip, Valli felt triumphant and laughed uncontrollably at a young cow racing the bus. Seeing that exact same cow lying dead in blood on the return journey drained her excitement, silently awakening her young mind to life’s sudden fragility.'
      },
      {
        id: 'q8-4',
        num: 'Q8.4',
        marks: 3,
        wordLimit: '40–50 words',
        chapterRef: 'Dust of Snow & Fire and Ice',
        prompt: 'How does Robert Frost use contrasting natural imagery in "Dust of Snow" to show nature’s restorative power?',
        rubricPoints: ['Crow and hemlock normally symbolize gloom/poison', 'Fine dust of snow shakes off poet’s heavy mood', 'Saves remaining day from regret ("rued")'],
        modelAnswer: 'By choosing a crow and a poisonous hemlock tree—traditional emblems of sorrow—instead of cheerful spring imagery, Frost shows that even bleak aspects of nature can spark joy. The sudden shower of snow lifts his spirits and rescues a day he had rued.'
      },
      {
        id: 'q8-5',
        num: 'Q8.5',
        marks: 3,
        wordLimit: '40–50 words',
        chapterRef: 'Literary Map & Setting · Glimpses of India',
        prompt: 'Map-Linked Literature Question: How do Coorg’s geographical location and biodiversity make it distinct from Upper Assam’s tea country?',
        rubricPoints: ['Coorg: Karnataka Western Ghats, 30% rainforest, coffee & River Kaveri', 'Assam: Brahmaputra valley slopes, vast tea gardens, May–July second-flush', 'Distinct regional heritage (Kodavu vs. estate culture)'],
        modelAnswer: 'Located in Karnataka’s Western Ghats between Mysore and Mangalore, Coorg blends 30% evergreen rainforests, coffee estates, and River Kaveri adventure with Kodavu martial heritage. By contrast, Upper Assam’s humid river-valley plains host uninterrupted tea plantations like Dhekiabari, peaking during the May–July second-flush.'
      }
    ] as MockSubjectiveQuestion[],

    q9FootprintsShort: [
      {
        id: 'q9-1',
        num: 'Q9.1',
        marks: 3,
        wordLimit: '40–50 words',
        chapterRef: 'A Triumph of Surgery',
        prompt: 'Why was Tricki’s cure at Dr. Herriot’s clinic truly a triumph of common sense rather than surgery?',
        rubricPoints: ['Zero medicines or surgery performed', '2 days water fasting + natural exercise with surgery dogs', 'Overfeeding by Mrs. Pumphrey was the sole illness'],
        modelAnswer: 'Tricki suffered solely from Mrs. Pumphrey’s relentless overfeeding and lack of exercise. Dr. Herriot gave no medicines or surgical operation; simply withholding food for two days and letting Tricki run with energetic surgery dogs restored him into a lithe, hard-muscled animal.'
      },
      {
        id: 'q9-2',
        num: 'Q9.2',
        marks: 3,
        wordLimit: '40–50 words',
        chapterRef: 'The Midnight Visitor',
        prompt: 'How did Ausable turn a mundane room-service knock into Max’s downfall without firing a single shot?',
        rubricPoints: ['Planted believable story of apartment balcony earlier', 'Claimed waiter Henry’s knock was the Paris police', 'Panicked Max leaped blindly out the 6th-floor window'],
        modelAnswer: 'Ausable calmly complained about an imaginary balcony beneath his window so Max believed an escape route existed. When waiter Henry knocked with pre-ordered wine, Ausable bluffed that the Paris police had arrived for extra security—driving panicked Max straight out the sixth-floor window.'
      },
      {
        id: 'q9-3',
        num: 'Q9.3',
        marks: 3,
        wordLimit: '40–50 words',
        chapterRef: 'The Making of a Scientist',
        prompt: 'Explain how Richard Ebright’s seventh-grade defeat at the county science fair became his greatest victory.',
        rubricPoints: ['Frog tissue slides won zero prizes', 'Observed winners ran genuine experiments', 'Sparked competitive drive toward monarch & DNA research'],
        modelAnswer: 'Watching his neat frog-tissue slides lose while experimental entries won taught seventh-grade Ebright that true science demands active experimentation, not tidy displays. That humbling realization ignited his competitive spirit, leading directly to his monarch hormone and cell DNA breakthroughs.'
      }
    ] as MockSubjectiveQuestion[],

    q10FirstFlightLong: [
      {
        id: 'q10-a',
        num: 'Q10 (Choice A)',
        marks: 6,
        wordLimit: '100–120 words',
        chapterRef: 'From the Diary of Anne Frank & Amanda!',
        prompt:
          'Both Anne Frank and Amanda feel misunderstood by adults around them, yet respond in sharply different ways—one through witty dialogue and writing, the other through silent daydreams. Compare their coping mechanisms and the lessons they offer parents and teachers.',
        rubricPoints: [
          'Anne uses humour, Kitty diary, and Sanne’s verse to charm strict Mr. Keesing.',
          'Amanda retreats inside bracketed fantasies (mermaid, orphan, Rapunzel) under nagging.',
          'Takeaway: Patience, active listening, and mutual respect nurture young minds.'
        ],
        modelAnswer:
          'Both thirteen-year-old Anne Frank and young Amanda struggle under rigid adult scrutiny, yet handle confinement differently. Feeling lonely among superficial acquaintances, Anne channels her feelings into her diary "Kitty" and uses playful wit—turning Mr. Keesing’s third punishment essay into a clever swan-and-ducklings poem that wins his respect. Amanda, however, feels suffocated by relentless instructions over posture, homework, and acne, retreating silently inside parentheses into fantasies of being a carefree mermaid, a barefoot orphan, or an undisturbed Rapunzel. While Anne’s humour bridges the generational divide because Mr. Keesing listens, Amanda’s silence warns parents that constant nagging stifles childhood joy instead of guiding it.'
      },
      {
        id: 'q10-b',
        num: 'Q10 (Choice B)',
        marks: 6,
        wordLimit: '100–120 words',
        chapterRef: 'The Sermon at Benares & The Ball Poem',
        prompt:
          'Grief over irreplaceable loss unites Kisa Gotami ("The Sermon at Benares") and the young boy ("The Ball Poem"). Contrast how each learns to accept loss and move forward with resilience.',
        rubricPoints: [
          'Boy loses childhood ball into harbour; learns "epistemology of loss" without replacement dime.',
          'Kisa Gotami loses only son; mustard-seed quest & flickering lights prove mortality is universal.',
          'Both discover external wealth cannot undo loss; inner acceptance brings strength.'
        ],
        modelAnswer:
          'Both John Berryman’s young boy and Kisa Gotami endure paralyzing grief after losing what they cherished most. Watching his ball bounce into the harbour teaches the boy that "money is external"—a new ball cannot restore lost childhood memories—initiating him into the "epistemology of loss" and how to stand up resiliently. Kisa Gotami’s devastation over her only son is far deeper, yet the Buddha guides her gently rather than offering false cures. Searching door-to-door for mustard seeds from a death-free home and watching city lights flicker out awaken her to universal mortality. Together, both works show true peace begins when we accept loss instead of clinging helplessly.'
      }
    ] as MockSubjectiveQuestion[],

    q11FootprintsLong: [
      {
        id: 'q11-a',
        num: 'Q11 (Choice A)',
        marks: 6,
        wordLimit: '100–120 words',
        chapterRef: 'The Thief’s Story & Bholi',
        prompt:
          '"Trust and compassionate mentorship can awaken dignity even in the most marginalized lives." Justify this statement by comparing Anil’s treatment of Hari Singh with the village teacher’s influence on Bholi.',
        rubricPoints: [
          'Hari Singh (teen thief) reformed through Anil’s literacy promise and silent forgiveness of damp 50-rupee note.',
          'Bholi (neglected, stammering girl) empowered by teacher’s warmth to overcome fear and reject dowry extortion.',
          'Contrast punishment/ridicule with empathy and education.'
        ],
        modelAnswer:
          'Ruskin Bond and K.A. Abbas both reveal that empathy and education transform lives far more powerfully than punishment or mockery. Fifteen-year-old thief Hari Singh could easily have escaped on the Lucknow Express with Anil’s 600 rupees, yet Anil’s unconditional trust and promise to teach him "whole sentences" awakened Hari’s conscience. Even after noticing the rain-soaked 50-rupee note, Anil chose silent forgiveness over police action, securing Hari’s reformation. Similarly, mocked as a "dumb cow" at home, pockmarked Bholi found confidence only through her schoolteacher’s gentle voice and colourful picture book. Empowered by education, timid Bholi reclaimed her voice as Sulekha and boldly rejected Bishamber’s ₹5,000 dowry demand.'
      },
      {
        id: 'q11-b',
        num: 'Q11 (Choice B)',
        marks: 6,
        wordLimit: '100–120 words',
        chapterRef: 'The Necklace & Footprints Without Feet',
        prompt:
          'Examine how unchecked ego and dishonesty destroy peace in Guy de Maupassant’s "The Necklace" and H.G. Wells’s "Footprints Without Feet".',
        rubricPoints: [
          'Matilda’s vanity & pride stopped her from confessing lost necklace -> 10 years wasted over 500F paste.',
          'Griffin’s arrogance & lawlessness turned invisibility miracle into arson, theft & fugitive chaos.',
          'Integrity and restraint guard both personal peace and scientific progress.'
        ],
        modelAnswer:
          'Both Guy de Maupassant and H.G. Wells illustrate how pride and ethical blindness lead inevitably to ruin. Matilda Loisel’s craving for aristocratic glamour drives her to borrow Mme Forestier’s diamond necklace, yet it is false pride that prevents her from admitting its loss. Consequently, she and her loyal husband endure ten gruelling years paying 36,000 francs for a fake 500-franc imitation. Griffin’s downfall is even darker: gifted with the rare formula for human invisibility, his vindictive arrogance leads him to burn his landlord’s house, rob an Iping clergyman, and assault Constable Jaffers. Together, Matilda and Griffin warn that vanity and lawlessness squander life’s finest gifts.'
      }
    ] as MockSubjectiveQuestion[]
  }
};
