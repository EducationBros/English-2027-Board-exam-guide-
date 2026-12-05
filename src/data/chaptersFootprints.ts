import { ChapterNote } from '../types/english';

export const FOOTPRINTS_CHAPTERS: ChapterNote[] = [
  {
    id: 'fwf-20-triumph-of-surgery',
    order: 20,
    title: 'A Triumph of Surgery',
    author: 'James Herriot',
    book: 'Footprints Without Feet',
    category: 'Supplementary Reader',
    bookKey: 'footprints',
    settingLocation: 'Yorkshire Veterinary Surgery, UK',
    summary60s:
      'Tricki, a pampered small dog belonging to wealthy Mrs. Pumphrey, becomes "hugely fat, like a bloated sausage" because she overfeeds him malt, cod-liver oil, Horlicks, cream cakes, and chocolates without exercise. Alarmed when Tricki refuses food and vomits, Mrs. Pumphrey agrees to let veterinary surgeon Dr. James Herriot hospitalize him for a fortnight. Without giving a single medicine, Dr. Herriot prescribes strict fasting on water for two days, then lets Tricki compete for food and run energetically with the pack of surgery dogs. Tricki transforms into a "lithe, hard-muscled animal", while Dr. Herriot’s staff hilariously enjoy the fresh eggs, wine, and brandy Mrs. Pumphrey keeps sending to "build up" Tricki’s strength. Overjoyed at his recovery, Mrs. Pumphrey declares it "A triumph of surgery!"',
    highYieldNotes: [
      {
        heading: 'Diagnosis of Overindulgence',
        points: [
          'Tricki’s appearance: bloodshot, rheumy eyes; tongue lolled from jaws; listless and breathless.',
          'Root cause: Mrs. Pumphrey mistook greed for malnutrition; cut out his regular walks when gardener Hodgkin got lumbago.',
          'Herriot’s clever plan: Told her Tricki needed 15 days under observation at the surgery—knowing she’d weep, yet parting was the only cure.'
        ]
      },
      {
        heading: 'Natural Cure & Comic Temptation',
        points: [
          'Days 1–2: No food, plenty of water; household dogs sniffed him and found him uninteresting.',
          'Day 3+: Tricki whimpered, trotted out, got bowled over by Joe the greyhound, and began jostling eagerly at feeding bowls—turning into an energetic pack member.',
          'Comic subplot: Mrs. Pumphrey sent 2 dozen fresh eggs daily, then wine, then brandy to enrich Tricki’s blood. Herriot and partners feasted happily, making "days of deep content" and tempting him to keep Tricki permanently—until his conscience made him call her.'
        ]
      }
    ],
    vaultTitle: 'Characters, Humor & Irony (Board Focus)',
    vaultItems: [
      {
        name: 'Dr. James Herriot',
        roleOrType: 'Wise, Tactful Vet',
        boardInsight: 'Uses common sense (diet + exercise) instead of unnecessary drugs; handles Mrs. Pumphrey gently despite humorous temptation.'
      },
      {
        name: 'Mrs. Pumphrey',
        roleOrType: 'Affluent, Over-Indulgent Owner',
        boardInsight: 'Deeply loving yet foolishly equates rich snacks and luxuries (day beds, coats) with love and health.'
      },
      {
        name: 'Tricki',
        roleOrType: 'Pampered Pug-Like Dog',
        boardInsight: 'Only fault was greed; once put in a natural routine, his vitality returns completely.'
      },
      {
        name: 'Title Irony',
        roleOrType: '"A Triumph of Surgery"',
        boardInsight: 'No surgery or medicine ever occurred—natural discipline and exercise cured Tricki!'
      }
    ],
    examCallout: {
      label: 'Classic Board Irony',
      quoteOrTheme:
        '"Oh, Mr Herriot, this is a triumph of surgery!" — Mrs. Pumphrey credits medical surgery, oblivious that fasting, play, and zero cream cakes cured her dog.'
    },
    recap30s: [
      'Overfed Tricki looks like a bloated sausage -> Herriot hospitalizes him for 2 weeks.',
      'Cure = 2 days water only + pack exercise (zero medicine!).',
      'Staff feast on Mrs. Pumphrey’s eggs, wine & brandy -> Fit Tricki leaps into her lap -> "A triumph of surgery!"'
    ],
    mcqs: [
      {
        id: 'fwf20-q1',
        type: 'Plot / Detail',
        prompt: 'What medical treatment did Dr. Herriot actually give Tricki during his stay at the surgery?',
        options: [
          'A complex stomach operation followed by daily injections',
          'No medicine at all—only plenty of water for two days, balanced meals, and vigorous exercise',
          'A strict diet of malt, cod-liver oil, and Horlicks',
          'Daily doses of brandy and fresh eggs to build his blood'
        ],
        correctIndex: 1,
        explanation: 'Herriot realized Tricki needed fasting and natural play with other dogs, not drugs.'
      },
      {
        id: 'fwf20-q2',
        type: 'Character / Message',
        prompt: 'Why was Dr. Herriot briefly tempted to keep Tricki as a "permanent guest"?',
        options: [
          'Tricki became the best guard dog at the clinic.',
          'Mrs. Pumphrey kept sending lavish treats like fresh eggs, wine, and brandy that the clinic staff enjoyed.',
          'He feared Mrs. Pumphrey would refuse to pay his veterinary bill.',
          'Tricki cried whenever Mrs. Pumphrey’s car arrived.'
        ],
        correctIndex: 1,
        explanation: 'The ceremonial breakfasts with eggs, lunch with wine, and evening brandy made him humorously tempted.'
      },
      {
        id: 'fwf20-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'Mrs. Pumphrey’s exclamation "This is a triumph of surgery!" is deeply ironic.',
        reason: 'Dr. Herriot never performed any surgical operation; Tricki recovered purely through controlled diet and exercise.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Crediting "surgery" for a non-medical lifestyle cure creates warm situational irony.'
      },
      {
        id: 'fwf20-q4',
        type: 'Extract / Device',
        extract: '"He had become hugely fat, like a bloated sausage with a leg at each corner."',
        prompt: 'Which literary device and impression does this sentence create?',
        options: [
          'Oxymoron showing Tricki’s fierce aggression',
          'Humorous simile emphasizing Tricki’s unnatural obesity',
          'Allusion to a famous British breed',
          'Personification of the veterinary clinic'
        ],
        correctIndex: 1,
        explanation: 'Comparing the overfed dog to a "bloated sausage" using "like" is a vivid comic simile.'
      },
      {
        id: 'fwf20-q5',
        type: 'Inference / Value',
        prompt: 'What lesson does "A Triumph of Surgery" teach parents and pet owners alike?',
        options: [
          'Only expensive foreign medicines cure fatigue.',
          'Excessive pampering and overindulgence harm those we love; discipline and moderation are vital.',
          'Dogs should never interact with other animals in groups.',
          'Gardeners should always walk pets instead of owners.'
        ],
        correctIndex: 1,
        explanation: 'Misguided love without restraint turns affection into harm.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Chapter 20, A Triumph of Surgery by James Herriot. Wealthy Mrs. Pumphrey overfeeds her dog Tricki with cream cakes, malt, and Horlicks until he resembles a bloated sausage and falls ill. Veterinary surgeon Dr. Herriot hospitalizes Tricki for a fortnight—giving zero medicines, only fasting on water followed by lively play with surgery dogs. While Tricki turns muscular and healthy, the clinic staff enjoy the eggs, wine, and brandy Mrs. Pumphrey keeps sending. On seeing Tricki fit again, she cries out, "This is a triumph of surgery!"'
      },
      {
        section: 'Key Board Takeaways',
        text: 'Focus on the irony of the title—no surgery took place—and Dr. Herriot’s practical wisdom versus Mrs. Pumphrey’s blind overindulgence. Remember the simile "like a bloated sausage with a leg at each corner".'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Bloated Tricki overfed by Mrs. Pumphrey. Herriot prescribes water fasting and pack exercise, no drugs. Staff feast on eggs, wine, brandy. Fit Tricki returns; title irony.'
      }
    ]
  },
  {
    id: 'fwf-21-the-thiefs-story',
    order: 21,
    title: 'The Thief’s Story',
    author: 'Ruskin Bond',
    book: 'Footprints Without Feet',
    category: 'Supplementary Reader',
    bookKey: 'footprints',
    settingLocation: 'Small-Town North India (Jumna Sweet Shop & Railway Station)',
    summary60s:
      'Fifteen-year-old experienced thief Hari Singh meets 25-year-old easygoing writer Anil at a wrestling match and charms him into letting Hari work for him—even though Anil has no money to pay wages, offering only food and lessons to read, write, and add numbers. Hari skims about a rupee a day from grocery shopping, which Anil seems to overlook. When Anil sells a book to a publisher and tucks 600 rupees in fifties under his mattress, Hari steals the bundle at night and bolts to the railway station for the 10:30 Lucknow Express. Yet Hari hesitates to board: he realizes robbing a careless man lacks thrill, and losing Anil’s trust means losing the education that could make him a truly respected, big man. Returning in the rain, Hari slips the damp notes back under the mattress. Next morning, Anil hands him a still-wet 50-rupee note saying, "Today we’ll start writing sentences"—silently forgiving and redeeming him.',
    highYieldNotes: [
      {
        heading: 'The Unlikely Bond & Anil’s Generosity',
        points: [
          'Hari changed his name every month to evade police and former employers; flattered Anil ("You look a bit of a wrestler yourself").',
          'Anil (25, tall, lean, made money "by fits and starts" writing for magazines) taught Hari to cook (threw first awful meal to stray dogs!) and promised to teach him whole sentences.',
          'Hari realized education had no limit—writing full sentences could earn him far more than petty theft.'
        ]
      },
      {
        heading: 'The Theft & Inner Transformation',
        points: [
          '600 rupees in fifties tucked under mattress; Hari stole them silently when moonlight fell across Anil’s peaceful, unlined sleeping face.',
          'At Lucknow Express platform: Hari could easily jump into a moving carriage, yet "something" held him back—no friends (friends were more trouble than help), and deep guilt over robbing the only person who trusted him completely.',
          'Sitting in cold November rain on the clock-tower bench, he realized Anil’s sorrow wouldn’t be for the money, but for the "loss of trust".'
        ]
      },
      {
        heading: 'Silent Forgiveness',
        points: [
          'Returned and slid damp notes back under mattress; woke late to find Anil making tea.',
          'Anil gave Hari a damp 50-rupee note ("Now you’ll be paid regularly") and announced they’d start writing sentences—neither eyes nor lips betrayed anger.'
        ]
      }
    ],
    vaultTitle: 'Characters, Psychology & Values (Board Focus)',
    vaultItems: [
      {
        name: 'Hari Singh',
        roleOrType: '15-Year-Old Thief',
        boardInsight: 'Shrewd observer of human faces (greedy show fear, rich show anger, poor show acceptance), yet his conscience awakens through love and literacy.'
      },
      {
        name: 'Anil',
        roleOrType: '25-Year-Old Trusting Writer',
        boardInsight: 'Forgiving, non-judgmental, patient; reforms a criminal without police, lectures, or humiliation.'
      },
      {
        name: 'The Damp 50-Rupee Note',
        roleOrType: 'Symbol of Redemption',
        boardInsight: 'Proves Anil knew about the midnight theft in the rain, yet chose silent grace to save Hari’s dignity.'
      },
      {
        name: 'Value of Education',
        roleOrType: 'Turning Point',
        boardInsight: 'Desire to become "a really big man, a clever and respected man" outweighs 600 stolen rupees.'
      }
    ],
    examCallout: {
      label: 'Classic Board Psychological Line',
      quoteOrTheme:
        '"Anil’s face when he discovered the theft would show only a touch of sadness. Not for the loss of money, but for the loss of trust." — Trust reforms faster than punishment.'
    },
    recap30s: [
      '15-yr thief Hari flatters 25-yr writer Anil at wrestling match -> stays for food & writing lessons.',
      'Steals 600 rupees from under mattress -> misses 10:30 Lucknow Express -> realizes value of trust & education in cold rain.',
      'Returns damp notes -> Anil gives wet 50-rupee note and starts teaching sentences without scolding.'
    ],
    mcqs: [
      {
        id: 'fwf21-q1',
        type: 'Plot / Detail',
        prompt: 'How did Hari Singh convince Anil to keep him in his house despite Anil saying he could not pay him?',
        options: [
          'He offered to pay Anil rent out of his stolen savings.',
          'He lied that he could cook, agreeing to stay simply in exchange for food.',
          'He threatened to report Anil to the magazine publisher.',
          'He promised to write Anil’s articles for him.'
        ],
        correctIndex: 1,
        explanation: 'Anil asked if Hari could cook; Hari lied "I can cook", and stayed for meals and lessons.'
      },
      {
        id: 'fwf21-q2',
        type: 'Character / Message',
        prompt: 'Why did Hari Singh say it was harder to rob a careless man like Anil than a greedy man?',
        options: [
          'Careless people hide their money in secret bank vaults.',
          'A greedy man can afford to be robbed, whereas a trusting, careless man doesn’t even notice he’s been robbed—taking all the pleasure out of the theft.',
          'Anil kept a fierce dog beside his mattress.',
          'Hari knew Anil had less than 50 rupees.'
        ],
        correctIndex: 1,
        explanation: 'Hari felt stealing from an unsuspecting, unguarded friend stripped theft of its clever thrill and felt shameful.'
      },
      {
        id: 'fwf21-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'Anil knew the next morning that Hari Singh had taken the money out into the rain and returned it.',
        reason: 'The fifty-rupee note Anil handed Hari was still damp from the night’s rain.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'The wet note was undeniable evidence, making Anil’s silent forgiveness deeply moving.'
      },
      {
        id: 'fwf21-q4',
        type: 'Extract / Device',
        extract: '"I knew that once I could write like an educated man there would be no limit to what I could achieve."',
        prompt: 'What does this thought reveal about Hari’s turning point on the station platform?',
        options: [
          'He wanted to learn writing only to forge bigger cheques.',
          'He realized long-term dignity and education mattered far more than temporary stolen cash.',
          'He planned to sell magazines to Lucknow passengers.',
          'He regretted throwing away the first meal he cooked.'
        ],
        correctIndex: 1,
        explanation: 'Anil’s literacy promise awakened Hari’s genuine ambition to live as an educated, respected man.'
      },
      {
        id: 'fwf21-q5',
        type: 'Inference / Value',
        prompt: 'What is the central moral of Ruskin Bond’s "The Thief’s Story"?',
        options: [
          'Never leave cash under a sleeping mattress.',
          'Kindness, trust, and education have the power to transform even a hardened young thief.',
          'Writers should avoid hiring teenage assistants.',
          'Missing a train always leads to good fortune.'
        ],
        correctIndex: 1,
        explanation: 'Unconditional trust succeeded where strict policing would have failed.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Chapter 21, The Thief’s Story by Ruskin Bond. Fifteen-year-old thief Hari Singh befriends trusting writer Anil, who feeds him and begins teaching him to read and write. When Anil brings home 600 rupees, Hari steals it at night and runs to catch the Lucknow Express—only to realize he cannot bear losing Anil’s trust or his chance at an education. Returning in the rain, Hari slips the wet notes back under the mattress. Next morning, Anil silently hands him a still-damp fifty-rupee note and begins teaching him whole sentences.'
      },
      {
        section: 'Key Board Takeaways',
        text: 'Remember Hari’s observations on human reactions to theft: greedy men show fear, rich men show anger, poor men show acceptance—while Anil would show sadness only for the loss of trust. The damp note proves Anil’s silent forgiveness.'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Hari Singh, 15, robs trusting writer Anil of 600 rupees. Hesitates at Lucknow Express for trust and literacy. Returns wet notes; Anil forgives silently with damp 50-rupee note.'
      }
    ]
  },
  {
    id: 'fwf-22-midnight-visitor',
    order: 22,
    title: 'The Midnight Visitor',
    author: 'Robert Arthur',
    book: 'Footprints Without Feet',
    category: 'Supplementary Reader',
    bookKey: 'footprints',
    settingLocation: 'Sixth-Floor French Hotel Room, Paris',
    summary60s:
      'Young romantic writer Fowler is disappointed meeting secret agent Ausable: instead of a glamorous spy like James Bond, Ausable is fat, sloppy, lives in a gloomy top-floor French hotel room, and speaks French and German passably with an American Boston accent. Yet Ausable proves his brilliance minutes later when they enter his room and find rival spy Max holding an automatic pistol, demanding an important missile report arriving at 12:30 a.m. Without panicking, Ausable invents two convincing lies: first, a nonexistent balcony below his window ("second time in a month someone got in!"); second, that a sudden knock at the door is the Paris police whom he asked to check on him for safety. Panicked, Max swings a leg out the window onto the imaginary "balcony", drops to his doom screaming as the door opens—revealing only waiter Henry with wine and two glasses!',
    highYieldNotes: [
      {
        heading: 'Expectation vs. Reality in Espionage',
        points: [
          'Fowler expected gunshots, dark beauties slipping messages into wine, and mysterious shadowy spies.',
          'Ausable looked prosaic ("fat", "wheezing", Boston accent from 20 years ago in Paris), yet possessed razor-sharp presence of mind.'
        ]
      },
      {
        heading: 'Ausable’s Two Masterstroke Fabrications',
        points: [
          'Lie 1 (The Balcony): Casually complained to Max that management hadn’t blocked the balcony belonging to the next apartment—making it seem like a safe escape route.',
          'Lie 2 (The Police): When Henry knocked, Ausable claimed he ordered extra police protection for the missile report—trapping Max with seconds to decide.',
          'Max jumped backwards screaming ("once, shrilly"), leaving Ausable calmly pouring drinks for stunned Fowler.'
        ]
      }
    ],
    vaultTitle: 'Characters & Wit Strategy (Board Focus)',
    vaultItems: [
      {
        name: 'Ausable',
        roleOrType: 'Unconventional Master Spy',
        boardInsight: 'Proves intelligence, composure, and quick storytelling defeat weapons effortlessly.'
      },
      {
        name: 'Max',
        roleOrType: 'Slender, Fox-Like Rival',
        boardInsight: 'Overconfident with a pistol yet gullible; failed to verify the room’s exterior before breaking in (used a passkey).'
      },
      {
        name: 'Fowler',
        roleOrType: 'Young Writer Observer',
        boardInsight: 'Moves from disillusionment to awe—gaining his first authentic "thrill" of espionage.'
      },
      {
        name: 'Henry (The Waiter)',
        roleOrType: 'Unwitting Catalyst',
        boardInsight: 'Pre-ordered wine knock accidentally seals Max’s panic at the exact right second.'
      }
    ],
    examCallout: {
      label: 'Core Board Contrast',
      quoteOrTheme:
        'Brains triumph over brawn: Ausable never touches a weapon, yet eliminates an armed rival using psychology, timing, and a fictional balcony.'
    },
    recap30s: [
      'Fowler meets fat, Boston-accented spy Ausable -> finds pistol-wielding Max inside 6th-floor room.',
      'Ausable invents balcony under window + claims knock is police checking on missile report.',
      'Max leaps onto nonexistent balcony -> Waiter Henry enters with wine!'
    ],
    mcqs: [
      {
        id: 'fwf22-q1',
        type: 'Plot / Detail',
        prompt: 'How had Max actually entered Ausable’s sixth-floor hotel room?',
        options: [
          'By climbing across the adjoining apartment’s balcony',
          'Using a passkey while Ausable and Fowler were downstairs',
          'Through the hotel’s main fire escape ladder',
          'Disguised as Henry the room waiter'
        ],
        correctIndex: 1,
        explanation: 'Max himself admitted he used a passkey ("No, I had a passkey"), proving he didn’t know there was no balcony!'
      },
      {
        id: 'fwf22-q2',
        type: 'Character / Message',
        prompt: 'Why did Fowler feel "let down" when he first met Ausable?',
        options: [
          'Ausable refused to share the secret missile report with him.',
          'Ausable was fat, ordinary-looking, and lacked the glamorous mystery Fowler imagined in spies.',
          'Ausable could not speak any English.',
          'The hotel room was too expensive and luxurious.'
        ],
        correctIndex: 1,
        explanation: 'Ausable’s sloppy appearance and dull surroundings clashed with Fowler’s romantic spy stereotypes.'
      },
      {
        id: 'fwf22-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'Ausable remained calm and spoke conversationally when he saw Max pointing a pistol.',
        reason: 'He wanted to rattle Max psychologically and plant the believable illusion of a balcony outside the window.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Feigning ordinary irritation about a "balcony" lowered Max’s guard and set the trap.'
      },
      {
        id: 'fwf22-q4',
        type: 'Extract / Device',
        extract: '"Waiter, you mean?" Fowler stammered. "No," Ausable answered, "he won’t return."',
        prompt: 'Why was Fowler horrified when Henry the waiter walked in instead of the police?',
        options: [
          'Fowler realized Max had fallen six floors to his death believing in an imaginary balcony.',
          'Henry brought the wrong vintage of wine.',
          'Fowler thought Henry was secretly working for Max.',
          'The police arrived moments later to arrest Ausable.'
        ],
        correctIndex: 0,
        explanation: 'The waiter’s arrival exposed Ausable’s sheer genius—and Max’s fatal plunge.'
      },
      {
        id: 'fwf22-q5',
        type: 'Inference / Value',
        prompt: 'Which quality proved most decisive in Ausable’s victory over Max?',
        options: [
          'Physical strength and martial arts training',
          'Presence of mind and quick, plausible improvisation under pressure',
          'Heavy backup from the Paris police department',
          'Max’s poor eyesight in dim lighting'
        ],
        correctIndex: 1,
        explanation: 'Ausable turned his pre-ordered drink delivery into a lethal bluff through razor-sharp wit.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Chapter 22, The Midnight Visitor by Robert Arthur. Disappointed young writer Fowler expects a glamorous spy, but finds secret agent Ausable fat, Boston-accented, and staying in a dreary sixth-floor Paris hotel room. Inside, rival spy Max ambushes them at gunpoint for a missile report. Keeping total calm, Ausable invents a nonexistent balcony beneath the window and claims a sudden knock is the police. Panicked, Max leaps out the window into thin air—right as waiter Henry walks in with wine.'
      },
      {
        section: 'Key Board Takeaways',
        text: 'Highlight the contrast between outward stereotypes and genuine intelligence. Remember Max entered with a passkey, which let Ausable trick him with the fictional balcony and pre-ordered waiter knock.'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Fat spy Ausable vs armed rival Max. Fictional balcony plus fake police knock equals Max’s fatal leap. Henry the waiter brings wine.'
      }
    ]
  },
  {
    id: 'fwf-23-question-of-trust',
    order: 23,
    title: 'A Question of Trust',
    author: 'Victor Canning',
    book: 'Footprints Without Feet',
    category: 'Supplementary Reader',
    bookKey: 'footprints',
    settingLocation: 'Shotover Grange, English Countryside',
    summary60s:
      'Fifty-year-old bachelor Horace Danby is respected as an honest lock-maker, yet steals once a year strictly to buy rare, expensive books through an agent. Having studied Shotover Grange for two weeks—knowing its wiring, paths, dog Sherry’s name, and that the family is in London while servants went to the movies—Horace slips inside wearing gloves to crack a safe holding £15,000 worth of jewels. Suddenly, hay fever makes him sneeze, and a young, confident woman in red walks in pretending to be the lady of the house! She persuades terrified Horace to break open the safe WITHOUT gloves to "help" her recover her jewels for a party, promising not to call the police. Two days later, police arrest Horace for the Shotover Grange robbery—because his bare fingerprints cover the safe, while the real mistress turns out to be a sharp-tongued 60-year-old woman! Horace ends up assistant prison librarian, furious whenever anyone mentions "honour among thieves".',
    highYieldNotes: [
      {
        heading: 'Horace’s "Respectable" Code & Careful Prep',
        points: [
          'Age 50, unmarried, suffered hay fever in summer; ran a thriving lock business with two helpers.',
          'Robbed one safe every year for 12 months of funds to buy rare books; believed he wasn’t a real criminal because he didn’t hurt anyone.',
          'Spent two weeks mapping Shotover Grange from a magazine article showing the drawing-room layout and safe hidden behind a poor painting.'
        ]
      },
      {
        heading: 'Outwitted by the Woman in Red',
        points: [
          'Hay fever triggered by a large bowl of flowers on the table forced Horace to sneeze.',
          'Young pretty lady in red calmed dog Sherry, spoke with cool authority, and played on Horace’s fear of prison.',
          'Claimed she forgot the safe numbers and needed her jewels tonight; asked Horace to crack it—making him take off his gloves to light her cigarette with his lighter, leaving bare prints everywhere!'
        ]
      },
      {
        heading: 'Irony of "Honour Among Thieves"',
        points: [
          'Real mistress of Shotover Grange was sixty, grey-haired, and called Horace’s story "nonsense".',
          'Two thieves targeted the exact same safe, yet the cleverer thief framed Horace neatly and walked away with £15,000 of jewels.'
        ]
      }
    ],
    vaultTitle: 'Characters & Irony Analysis (Board Focus)',
    vaultItems: [
      {
        name: 'Horace Danby',
        roleOrType: 'Gentleman Thief · Outsmarted',
        boardInsight: 'Meticulous planner undone by hay fever, gullibility, and taking off his gloves for a polite gesture.'
      },
      {
        name: 'Lady in Red',
        roleOrType: 'Master Thief in Disguise',
        boardInsight: 'Composed, observant, theatrical; uses psychological manipulation instead of brute force to steal £15,000.'
      },
      {
        name: 'Dog Sherry',
        roleOrType: 'Detail Clue',
        boardInsight: 'Horace knew "calling dogs by their right names" calms them—yet the lady in red used the exact same trick!'
      },
      {
        name: 'Title Meaning',
        roleOrType: '"A Question of Trust"',
        boardInsight: 'Horace trusted a fellow thief posing as a homeowner, shattering the proverb "honour among thieves".'
      }
    ],
    examCallout: {
      label: 'Classic Board Irony',
      quoteOrTheme:
        '"Horace gets very angry when anyone talks about honour among thieves." — A thief who trusted a stranger’s word learned too late that thieves don’t honour each other.'
    },
    recap30s: [
      'Horace Danby (50, lock-maker, hay fever) robs once a year for rare books.',
      'Cracks Shotover Grange (£15k jewels) -> sneezes at flowers -> pretty lady in red poses as homeowner.',
      'Horace removes gloves to light her cigarette & opens safe -> Arrested via fingerprints; real wife is 60!'
    ],
    mcqs: [
      {
        id: 'fwf23-q1',
        type: 'Plot / Detail',
        prompt: 'Why did Horace Danby commit one safe robbery every year?',
        options: [
          'To pay off gambling debts in London',
          'To secretly buy rare and expensive books through an agent',
          'To support his two business helpers at the lock shop',
          'To test whether his own locks were burglar-proof'
        ],
        correctIndex: 1,
        explanation: 'His passion for rare, expensive books led him to fund a full year’s purchases from one annual heist.'
      },
      {
        id: 'fwf23-q2',
        type: 'Character / Message',
        prompt: 'What subtle mistake caused Horace’s fingerprints to be left all over the Shotover Grange safe?',
        options: [
          'He forgot to bring gloves in his toolkit.',
          'He pulled off his gloves to politely offer his cigarette lighter to the lady in red and opened the safe bare-handed.',
          'Sherry tore his gloves off when he entered the hall.',
          'He wiped the safe painting with a damp handkerchief.'
        ],
        correctIndex: 1,
        explanation: 'Removing his gloves to light her cigarette—and failing to put them back on—sealed his arrest.'
      },
      {
        id: 'fwf23-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'Horace Danby believed the young woman in red was genuinely the mistress of Shotover Grange.',
        reason: 'She spoke with quiet authority, calmed the dog Sherry effortlessly, and acted completely at home.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Her confident poise and familiarity with the dog convinced Horace completely.'
      },
      {
        id: 'fwf23-q4',
        type: 'Extract / Device',
        extract: '"He gets very angry when anyone talks about ‘honour among thieves’."',
        prompt: 'Why does that phrase irritate Horace while serving as assistant prison librarian?',
        options: [
          'He believes thieves are actually far more honest than prison guards.',
          'Because a fellow thief deceived him into breaking the safe for her and took the blame-free loot.',
          'He dislikes reading books about crime in the prison library.',
          'Because the police broke their promise to release him early.'
        ],
        correctIndex: 1,
        explanation: 'Being framed by another burglar proved firsthand that "honour among thieves" is a myth.'
      },
      {
        id: 'fwf23-q5',
        type: 'Inference / Value',
        prompt: 'How does the story expose the flaw in Horace Danby’s self-image as a "good, honest citizen"?',
        options: [
          'It proves stealing remains a crime regardless of noble hobbies like book collecting.',
          'It shows lock-makers earn too little to live comfortably.',
          'It suggests hay fever makes a person unfit for any profession.',
          'It proves rare books should not be sold through agents.'
        ],
        correctIndex: 0,
        explanation: 'Even polite, non-violent theft for refined tastes is still crime—and exposes him to greater deception.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Chapter 23, A Question of Trust by Victor Canning. Respectable lock-maker Horace Danby steals once a year purely to buy rare books. While robbing Shotover Grange, hay fever makes him sneeze, alerting a cool young lady in red who claims to be the homeowner. Manipulating his fear of prison, she gets him to remove his gloves, light her cigarette, and crack the safe for her jewels. Days later, police arrest Horace from his bare fingerprints—discovering the real mistress is sixty, and the lady in red was a rival thief.'
      },
      {
        section: 'Key Board Takeaways',
        text: 'Note three crucial details: the magazine article showing the safe behind a painting, the hay fever triggered by table flowers, and the bitter irony behind Horace hating the phrase "honour among thieves".'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Horace steals for rare books. Hay fever sneeze at Shotover Grange. Lady in red tricks him into cracking safe bare-handed. Real wife is 60; Horace lands in prison library.'
      }
    ]
  },
  {
    id: 'fwf-24-footprints-without-feet',
    order: 24,
    title: 'Footprints Without Feet',
    author: 'H.G. Wells',
    book: 'Footprints Without Feet',
    category: 'Supplementary Reader',
    bookKey: 'footprints',
    settingLocation: 'London & Iping Village Inn, England',
    summary60s:
      'Brilliant yet lawless scientist Griffin discovers a rare drug cocktail that turns the human body as transparent as a sheet of glass while remaining solid. Instead of benefiting humanity, vindictive Griffin sets fire to his landlord’s London house after an eviction quarrel and flees naked into bitter January cold—leaving two boys gaping at "fresh muddy footprints" appearing out of nowhere on London steps! To stay warm and clothed, Griffin sneaks into a big London store after closing, wears clothes, feasts on cold meat and sweets, oversleeps, and strips naked again to escape assistants. Next, he robs a theatrical company in Drury Lane (bandages, dark glasses, false nose, whiskers, big hat) and catches a train to quiet Iping village, booking two rooms at Mrs. Hall’s inn. When his stolen cash runs out, invisible Griffin robs the clergyman’s desk, baffles Mrs. Hall with "bewitched" floating furniture, and escapes constable Jaffers in panic by throwing off his bandages and knocking him unconscious.',
    highYieldNotes: [
      {
        heading: 'From Discovery to Lawlessness',
        points: [
          'Two London boys follow fresh muddy footprints descending steps with no body attached—until marks grow fainter and vanish.',
          'Griffin’s flaw: "brilliant scientist, but a lawless person"—burned landlord’s house out of revenge before fleeing invisible and clothesless in mid-winter.'
        ]
      },
      {
        heading: 'London Store & Drury Lane Escapades',
        points: [
          'Big London store: put on warm overcoat, shoes, hat; ate cold meat, coffee, sweets, wine; slept on quilts; woke late and had to strip off clothes to escape staff.',
          'Drury Lane theatrical shop: hit shopkeeper from behind, stole his cash and bandages, dark glasses, false nose, bushy side-whiskers, and wide-brimmed hat.'
        ]
      },
      {
        heading: 'Chaos at Iping Village Inn',
        points: [
          'Mrs. Hall tolerated his eccentric manners and bandaged face because he paid in advance.',
          'Cash exhausted: invisible Griffin crept into the clergyman’s study ("Chink!" of money heard, desk opened—yet room completely empty!).',
          'Mrs. Hall’s bedroom: hat leaped off bedpost into her face, bedroom chair charged and pushed her and her husband out ("spirits!").',
          'Constable Jaffers arrived to arrest the "headless man"—Griffin stripped bandages/clothes, struck struggling spectators, and escaped into thin air.'
        ]
      }
    ],
    vaultTitle: 'Characters, Episodes & Moral (Board Focus)',
    vaultItems: [
      {
        name: 'Griffin',
        roleOrType: 'Brilliant yet Lawless Scientist',
        boardInsight: 'Arrogant, quick-tempered, misuses groundbreaking science for arson, theft, and assault.'
      },
      {
        name: 'Mrs. Hall',
        roleOrType: 'Practical Innkeeper',
        boardInsight: 'Initially charmed by advance payment, terrified when inanimate furniture seems possessed by spirits.'
      },
      {
        name: 'Mr. Jaffers',
        roleOrType: 'Dutiful Village Constable',
        boardInsight: 'Determined to perform his duty ("with or without a head!"), knocked unconscious fighting an invisible opponent.'
      },
      {
        name: 'Science Without Ethics',
        roleOrType: 'Central Board Theme',
        boardInsight: 'Knowledge divorced from morality becomes a curse rather than a boon to society.'
      }
    ],
    examCallout: {
      label: 'Classic Board Question',
      quoteOrTheme:
        '"Griffin was rather a lawless person." — Give 3 instances: (1) Burning landlord’s house, (2) Attacking Drury Lane shopkeeper & robbing him, (3) Stealing from Iping clergyman & assaulting Constable Jaffers.'
    },
    recap30s: [
      'Muddy footprints in London -> Griffin burns landlord’s house after invisibility drug.',
      'Overnight clothes & feast in London store -> Drury Lane disguise (bandages, dark glasses, false nose).',
      'Iping inn -> robs clergyman -> haunted chair scares Mrs. Hall -> knocks out Constable Jaffers & vanishes.'
    ],
    mcqs: [
      {
        id: 'fwf24-q1',
        type: 'Plot / Detail',
        prompt: 'Why did Griffin have to slip out of his newly worn warm clothes inside the big London store?',
        options: [
          'The winter overcoat was too small for his shoulders.',
          'He overslept and assistants arrived in the morning, forcing him to become invisible again to escape.',
          'He disliked the bright colours of the store’s hat.',
          'The store caught fire overnight.'
        ],
        correctIndex: 1,
        explanation: 'Clothes made his outline visible; to vanish from chasing assistants, he had to strip completely.'
      },
      {
        id: 'fwf24-q2',
        type: 'Character / Message',
        prompt: 'Why did Mrs. Hall initially forgive Griffin’s rude behaviour and strange bandaged appearance?',
        options: [
          'She recognized him as a famous London university professor.',
          'He had paid her generously in advance and Iping rarely got winter guests.',
          'The clergyman asked her to shelter him free of charge.',
          'She believed he was recovering from a railway accident.'
        ],
        correctIndex: 1,
        explanation: 'Being paid in advance satisfied her practical desire for winter income.'
      },
      {
        id: 'fwf24-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'Mrs. Hall was convinced her mother’s bedroom chair was haunted by witchcraft and spirits.',
        reason: 'Invisible Griffin threw her hat at her face and pushed the Halls out of the room using the bedroom chair.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Unable to see Griffin, she blamed supernatural spirits entering her late mother’s furniture.'
      },
      {
        id: 'fwf24-q4',
        type: 'Extract / Device',
        extract: '"If a magistrate’s warrant ordered a person’s arrest, then that person had to be arrested, with or without his head."',
        prompt: 'Which character trait of Constable Jaffers does this line highlight?',
        options: [
          'Cowardice in the face of crime',
          'Fearless commitment to duty regardless of bizarre circumstances',
          'Superstitious belief in village ghosts',
          'Greed for reward money'
        ],
        correctIndex: 1,
        explanation: 'Even confronted by a "headless man", Jaffers refused to abandon his legal duty.'
      },
      {
        id: 'fwf24-q5',
        type: 'Inference / Value',
        prompt: 'What broader warning does H.G. Wells convey through Griffin’s downfall?',
        options: [
          'Scientific breakthroughs without moral responsibility turn destructive.',
          'Villagers should never rent rooms in winter.',
          'Theatrical companies should stop selling false noses.',
          'Walking barefoot in January snow is unsafe.'
        ],
        correctIndex: 0,
        explanation: 'Griffin had genius but lacked empathy and lawfulness, turning a miracle discovery into chaos.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Chapter 24, Footprints Without Feet by H.G. Wells. Lawless scientist Griffin invents an invisibility drug, sets fire to his landlord’s house in revenge, and wanders London freezing and naked—leaving mysterious muddy footprints. After sneaking warm food and clothes from a London store and stealing bandages, dark glasses, and cash from Drury Lane, he settles in Iping village. When his cash runs out, invisible Griffin robs the clergyman, terrifies Mrs. Hall with flying furniture, and escapes Constable Jaffers by stripping away his disguise.'
      },
      {
        section: 'Key Board Takeaways',
        text: 'Memorize the chain of events: London muddy steps, London department store, Drury Lane theatre shop, Iping inn, clergyman burglary, and Jaffers’s duty-bound arrest attempt. Connect everything to the theme of science misused without ethics.'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Invisibility drug misused. London muddy footprints. Store clothes lost; Drury Lane disguise stolen. Iping inn chaos, flying chair, Jaffers knocked out.'
      }
    ]
  },
  {
    id: 'fwf-25-making-of-a-scientist',
    order: 25,
    title: 'The Making of a Scientist',
    author: 'Robert W. Peterson',
    book: 'Footprints Without Feet',
    category: 'Supplementary Reader',
    bookKey: 'footprints',
    settingLocation: 'Reading, Pennsylvania & Harvard University',
    summary60s:
      'At age 22, Richard H. Ebright stunned the scientific world when his college room-mate James R. Wong and he published a groundbreaking theory on how cells work in the *Proceedings of the National Academy of Science*. Growing up north of Reading, Pennsylvania with no playmates after losing his father in third grade, Ebright was fueled by his devoted mother—who bought him telescopes, microscopes, cameras, and *The Travels of Monarch X*. Starting with collecting all 25 species of butterflies around Reading by second grade, he evolved from merely displaying pinned slides (which lost at his 7th-grade county science fair) to designing real experiments: testing viral disease in monarch caterpillars, proving viceroy butterflies copy monarchs for bird-protection, discovering a gold-spot hormone that enables cell DNA blueprint theory, and balancing science with debate, canoeing, and photography.',
    highYieldNotes: [
      {
        heading: 'Mother’s Role & *The Travels of Monarch X*',
        points: [
          'Father died when Richard was in Grade 3 ("Richie was my whole life after his father died").',
          'Mother took him on trips, gave learning tasks every night, and gifted *The Travels of Monarch X*—inviting readers to tag monarchs migrating to Central America for Dr. Frederick A. Urquhart (Univ. of Toronto).',
          'Realizing chasing monarchs one by one caught too few, Ebright raised thousands in his basement from egg to adult and tagged them.'
        ]
      },
      {
        heading: 'County Fair Turning Point & Major Discoveries',
        points: [
          'Grade 7 County Fair loss: Entered frog tissue slides and won nothing—learned science is about **real experiments**, not neat displays.',
          'Grade 8: Tried finding cause of viral disease killing monarch caterpillars (suspected beetles; raised caterpillars alongside beetles—didn’t prove cause, yet won!).',
          'High School Year 1: Tested hypothesis that **viceroy butterflies copy monarchs** because birds find monarchs unpleasant (proved starlings eat normal bird food less than viceroys unless raised without monarchs—won 1st in zoology, 3rd overall).',
          'High School Year 2: Investigated the **12 tiny gold spots** on a monarch pupa—not ornamental, they produced a hormone essential for full butterfly development! Led to Senior Year discovery of how a cell reads its DNA blueprint at Harvard.'
        ]
      },
      {
        heading: 'Three Ingredients of a Scientist (Ebright’s Recipe)',
        points: [
          '1. First-rate mind; 2. Curiosity; 3. The will to win for the right reasons (not prizes alone, but doing the best job possible).',
          'Social Studies teacher Richard A. Weiherer admired Ebright’s all-round excellence: champion debater, public speaker, good canoeist, expert photographer.'
        ]
      }
    ],
    vaultTitle: 'Milestones & Traits (Board Focus)',
    vaultItems: [
      {
        name: 'Richard Ebright',
        roleOrType: 'Driven Polymath Scientist',
        boardInsight: 'Curious since childhood, resilient after Grade 7 failure, competitive for excellence rather than mere trophies.'
      },
      {
        name: 'Ebright’s Mother',
        roleOrType: 'Primary Mentor & Companion',
        boardInsight: 'Supplied tools, encouragement, and the pivotal book *The Travels of Monarch X* without forcing him.'
      },
      {
        name: 'Dr. Urquhart & Mr. Weiherer',
        roleOrType: 'Academic Catalysts',
        boardInsight: 'Urquhart guided butterfly research; Weiherer nurtured his debating and extra-curricular focus.'
      },
      {
        name: '12 Gold Spots Discovery',
        roleOrType: 'Breakthrough Experiment',
        boardInsight: 'Proved gold spots emit a hormone—unlocking later DNA blueprint reading insights.'
      }
    ],
    examCallout: {
      label: 'Three Keys to Making a Scientist (3M Must-Know)',
      quoteOrTheme:
        '"Start with a first-rate mind, add curiosity, and mix in the will to win for the right reasons." — Plus Grade 7 failure taught him real science demands experimentation.'
    },
    recap30s: [
      '25 butterfly species by Grade 2 -> Mother gifts *The Travels of Monarch X* (Dr. Urquhart tagging).',
      'Grade 7 fair loss (frog slides) teaches real experiments -> Viceroy mimics Monarch -> 12 gold spots hormone -> DNA blueprint theory.',
      'Champion debater/canoeist; 3 traits: first-rate mind, curiosity, will to win for right reasons.'
    ],
    mcqs: [
      {
        id: 'fwf25-q1',
        type: 'Plot / Detail',
        prompt: 'What crucial lesson did Richard Ebright learn after losing at his seventh-grade county science fair?',
        options: [
          'That he should give up biology and focus only on debating',
          'That winning science requires conducting real experiments rather than simply making neat displays',
          'That frog tissues are banned in county competitions',
          'That he needed to raise twice as many butterflies in his basement'
        ],
        correctIndex: 1,
        explanation: 'Seeing winners who ran genuine experiments spurred Ebright’s competitive spirit toward true inquiry.'
      },
      {
        id: 'fwf25-q2',
        type: 'Character / Message',
        prompt: 'Which book opened the world of science to young Richard Ebright?',
        options: [
          'Proceedings of the National Academy of Science',
          'The Travels of Monarch X',
          'A Brief History of Butterflies',
          'The DNA Blueprint Mystery'
        ],
        correctIndex: 1,
        explanation: 'Gifted by his mother, this book connected Ebright to Dr. Urquhart’s monarch migration study.'
      },
      {
        id: 'fwf25-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'Ebright proved that the twelve tiny gold spots on a monarch pupa were not merely ornamental.',
        reason: 'He and a friend built a device showing the spots produced a hormone necessary for the butterfly’s full development.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'That hormonal discovery earned him International Science Fair honours and Walter Reed lab access.'
      },
      {
        id: 'fwf25-q4',
        type: 'Extract / Device',
        extract: '"Richard was competitive, Mr Weiherer continued, but not in a bad sense."',
        prompt: 'What did Mr. Weiherer mean by saying Ebright was competitive "in a good sense"?',
        options: [
          'He cheated gently during classroom debates.',
          'He wasn’t interested in winning just to beat others or collect prizes; he wanted to do the very best job he could.',
          'He competed only in canoeing and photography.',
          'He avoided entering science fairs after high school.'
        ],
        correctIndex: 1,
        explanation: 'Intrinsic pursuit of excellence defined Ebright’s "will to win for the right reasons".'
      },
      {
        id: 'fwf25-q5',
        type: 'Inference / Value',
        prompt: 'Why did Ebright raise thousands of monarch butterflies in his basement instead of chasing them with a net?',
        options: [
          'He wanted to sell butterflies to Harvard University.',
          'Catching butterflies one by one during the brief six-week season yielded far too few specimens for tagging.',
          'His mother forbade him from walking outside Reading.',
          'He wanted to keep viceroys away from starlings.'
        ],
        correctIndex: 1,
        explanation: 'Breeding females’ eggs in his basement scaled up his tagging efficiency dramatically.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Chapter 25, The Making of a Scientist by Robert W. Peterson. Fuelled by his mother’s support and the book The Travels of Monarch X, young Richard Ebright moved from collecting twenty-five butterfly species to tagging monarchs for Dr. Urquhart. Losing at a seventh-grade science fair with plain frog slides taught him that real science demands experiments. He went on to test viceroy mimicry, discover a vital hormone in a pupa’s twelve gold spots, and co-author a landmark DNA cell theory at twenty-two—while excelling in debate, canoeing, and photography.'
      },
      {
        section: 'Key Board Takeaways',
        text: 'Memorize Ebright’s three pillars of scientific success: a first-rate mind, curiosity, and the will to win for the right reasons. Highlight his mother’s encouragement, Mr. Weiherer’s praise, and the Grade 7 turning point.'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Monarch X book sparks tagging. Grade 7 loss teaches real experiments. Viceroy mimicry, 12 gold spots hormone, Harvard DNA blueprint. Mind plus curiosity plus right will to win.'
      }
    ]
  },
  {
    id: 'fwf-26-the-necklace',
    order: 26,
    title: 'The Necklace',
    author: 'Guy de Maupassant',
    book: 'Footprints Without Feet',
    category: 'Supplementary Reader',
    bookKey: 'footprints',
    settingLocation: 'Paris (Ministry Ball & Rue des Martyrs)',
    summary60s:
      'Pretty, charming Matilda Loisel feels cheated by fate, trapped in a modest marriage to a humble Ministry of Education clerk while dreaming of luxury, tapestries, and jewels. When her loving husband brings an invitation to a grand Ministry ball, she sulks over having no gown, prompting him to sacrifice 400 francs saved for a hunting gun so she can buy a dress. Still dissatisfied without jewellery, she borrows a dazzling diamond necklace from her wealthy friend Mme Forestier. Matilda shines as the belle of the ball—until returning home at 4 a.m., she discovers the necklace is gone! Too proud to confess, the Loisels spend 36,000 francs (exhausting his 18,000-franc inheritance and borrowing the rest at ruinous interest) to buy an identical replacement. Ten years of backbreaking labour, shabby garret living, and aged youth pass before Matilda meets Mme Forestier in the Champs-Élysées—only to learn the crushing final twist: the original necklace was false paste, worth at most 500 francs!',
    highYieldNotes: [
      {
        heading: 'Vanity & Sacrifices Before the Ball',
        points: [
          'Matilda’s discontent: hated shabby walls, worn chairs, plain "good potpie", and envied rich Mme Forestier.',
          'M. Loisel’s selflessness: gave up 400 francs saved to buy a gun for lark-shooting in Nanterre; waited half-asleep with modest wraps while Matilda danced till 4 a.m.'
        ]
      },
      {
        heading: 'The Loss & Ten Years of Debt',
        points: [
          'Found loss in Rue des Martyrs; searched cab routes and police stations; waited a week without luck.',
          'Palais-Royal jeweller priced a matching diamond chaplet at 40,000 francs, reduced to 36,000 francs.',
          '10 years of agony: dismissed maid, moved to cheap garret, scrubbed greasy pots, bargained furiously for sous; Matilda grew coarse and old while M. Loisel copied manuscripts every night.'
        ]
      },
      {
        heading: 'Devastating Twist Ending',
        points: [
          'Debt paid off after 10 years; Matilda proudly tells Mme Forestier the truth on a Sunday walk.',
          'Mme Forestier’s shock: "Oh! my poor Matilda! Mine were false. They were not worth over five hundred francs!"'
        ]
      }
    ],
    vaultTitle: 'Characters, Themes & Twist (Board Focus)',
    vaultItems: [
      {
        name: 'Matilda Loisel',
        roleOrType: 'Vain yet Resilient',
        boardInsight: 'False pride and material dissatisfaction ruin her youth—yet when crisis hits, she shoulders ten years of toil honestly.'
      },
      {
        name: 'M. Loisel',
        roleOrType: 'Devoted, Content Husband',
        boardInsight: 'Sacrifices his 400-franc savings, his 18,000-franc paternal inheritance, and nights of extra work without blaming Matilda.'
      },
      {
        name: 'Mme Forestier',
        roleOrType: 'Generous Foil',
        boardInsight: 'Lends the necklace freely without suspicion—had Matilda been honest about losing it, a decade of ruin would have been spared.'
      },
      {
        name: 'Situational Irony',
        roleOrType: '500 vs. 36,000 Francs',
        boardInsight: 'Ten years of real youth and fortune traded to replace fake paste diamonds.'
      }
    ],
    examCallout: {
      label: 'Key Moral & Board Exam Question',
      quoteOrTheme:
        '"How would it have been if she had not lost the necklace? Who knows? How singular is life, and how full of changes!" — Vanity breeds ruin; honesty and contentment protect peace.'
    },
    recap30s: [
      'Matilda craves luxury -> husband sacrifices 400F for dress -> borrows diamond necklace from Mme Forestier.',
      'Shines at Ministry ball -> loses necklace -> buys 36,000F replacement (18,000F inheritance + loans).',
      '10 years of harsh poverty -> confesses to Forestier -> Original was fake (500F)!'
    ],
    mcqs: [
      {
        id: 'fwf26-q1',
        type: 'Plot / Detail',
        prompt: 'What had M. Loisel originally saved his four hundred francs for?',
        options: [
          'To renovate their shabby apartment on Rue des Martyrs',
          'To buy a gun to join hunting parties next summer on the plain of Nanterre',
          'To purchase a genuine diamond necklace for Matilda’s birthday',
          'To pay off old debts from his father’s estate'
        ],
        correctIndex: 1,
        explanation: 'He gladly gave up his long-saved 400 francs for a hunting gun so Matilda could buy a ball gown.'
      },
      {
        id: 'fwf26-q2',
        type: 'Character / Message',
        prompt: 'Why did Matilda choose to replace the lost necklace secretly instead of telling Mme Forestier immediately?',
        options: [
          'She knew Mme Forestier would report her to the police.',
          'False pride and fear of humiliation stopped her from admitting carelessness to her wealthy friend.',
          'M. Loisel forbade her from speaking to Mme Forestier.',
          'She planned to keep the genuine necklace for herself.'
        ],
        correctIndex: 1,
        explanation: 'Pride kept the Loisels silent, trapping them in ten years of unnecessary ruin.'
      },
      {
        id: 'fwf26-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'Mme Forestier did not recognize Matilda when they met ten years later in the Champs-Élysées.',
        reason: 'Ten years of gruelling poverty, housework, and hardship had aged Matilda into a coarse, rough-handed woman.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Hard labour completely erased the delicate charm Matilda once prized.'
      },
      {
        id: 'fwf26-q4',
        type: 'Extract / Device',
        extract: '"Oh! my poor Matilda! Mine were false. They were not worth over five hundred francs!"',
        prompt: 'Which literary element gives this closing revelation its lasting power?',
        options: [
          'Comic exaggeration',
          'Tragic situational irony',
          'Foreshadowing of wealth',
          'Poetic alliteration'
        ],
        correctIndex: 1,
        explanation: 'Sacrificing 36,000 francs and a decade of life for a 500-franc imitation is brutal situational irony.'
      },
      {
        id: 'fwf26-q5',
        type: 'Inference / Value',
        prompt: 'What could have saved the Loisels from ten years of misery according to the story’s lessons?',
        options: [
          'Borrowing money from a different Palais-Royal shop',
          'Contentment within their means and honest communication when the necklace went missing',
          'Refusing to leave the Ministry ball before midnight',
          'Hiring a private detective instead of checking cab stations'
        ],
        correctIndex: 1,
        explanation: 'Contentment would have avoided borrowing vanity; honesty would have revealed the jewel was paste.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Chapter 26, The Necklace by Guy de Maupassant. Dissatisfied Matilda Loisel longs for wealth far beyond her humble clerk husband’s income. Invited to a Ministry ball, she buys a gown with his 400-franc savings and borrows a diamond necklace from rich Mme Forestier. After a dazzling night, she loses the necklace. Too proud to confess, the Loisels borrow heavily to buy a 36,000-franc replacement and spend ten exhausting years in poverty paying off the debt—only to learn at the end that the original necklace was fake, worth barely 500 francs.'
      },
      {
        section: 'Key Board Takeaways',
        text: 'Remember key numbers: 400 francs for the dress, 36,000 francs for the replacement (using 18,000 inheritance), 10 years of toil, and 500 francs for the original paste necklace. Contrast Matilda’s vanity with M. Loisel’s quiet devotion.'
      },
      {
        section: '30-Second Rapid Recap',
        text: '400F dress, borrowed Forestier necklace, Ministry ball triumph. Necklace lost, 36,000F replacement bought. Ten years poverty repaid, then truth: original was fake 500F!'
      }
    ]
  },
  {
    id: 'fwf-27-bholi',
    order: 27,
    title: 'Bholi',
    author: 'K.A. Abbas',
    book: 'Footprints Without Feet',
    category: 'Supplementary Reader',
    bookKey: 'footprints',
    settingLocation: 'Rural Indian Village (Ramlal’s Home & Primary School)',
    summary60s:
      'Sulekha, nicknamed "Bholi" (simpleton), suffered brain damage falling off a cot at 10 months and pockmarks across her face from smallpox at age two, leaving her timid and stammering. Neglected by prosperous Numberdar Ramlal and her family, she is sent to a newly opened village primary school purely to set an example for villagers—because her parents think no man will marry an ugly, dumb girl anyway. At school, clean clothes, picture walls, and a warm, patient teacher gently dissolve Bholi’s fear and stammer, inspiring hope and confidence. Years later, her parents arrange her marriage to Bishamber Nath—a rich, limping, middle-aged grocer with grown-up children. At the wedding garland ceremony, Bishamber spots Bholi’s pockmarks and greedily demands 5,000 rupees dowry, humiliating Ramlal who places his turban at Bishamber’s feet. Suddenly, Bholi speaks out clear and fearless—flinging the garland into the fire, rejecting the "mean, greedy and contemptible coward", and promising to care for her aging parents and teach in her own village school.',
    highYieldNotes: [
      {
        heading: 'Childhood Neglect & School Awakening',
        points: [
          'Fourth daughter of Ramlal (seven children: 3 sons, 4 daughters—Radha, Mangla, Champa, Sulekha).',
          'Mother opposed educating daughters; Ramlal obeyed the Tehsildar only as a village revenue official.',
          'First day fears (remembered family cow Lakshmi being sold!) faded when she got a clean dress, oil in hair, and met her kind teacher who gave her a colourful picture book.'
        ]
      },
      {
        heading: 'Bishamber’s Dowry Greed & Bholi’s Rebellion',
        points: [
          'Parents accepted Bishamber (45–50 yrs old, limped, own house & bank balance) because he didn’t demand dowry initially—and "didn’t know about her pockmarks and lack of sense".',
          'At the mandap, a woman slipped Bholi’s silken veil; Bishamber demanded ₹5,000 or else he would leave.',
          'Ramlal begged and gave ₹5,000 notes; Bholi’s voice rang out without a single stammer: "Pitaji! Take back your money. I am not going to marry this man."'
        ]
      },
      {
        heading: 'Sulekha’s Triumph',
        points: [
          'Rejected a greedy coward who humiliated her father; countered an old aunt calling her "shameless" by saying she refused to trade dignity for survival.',
          'Teacher watched silently like an artist admiring the completion of her masterpiece.'
        ]
      }
    ],
    vaultTitle: 'Characters, Symbols & Values (Board Focus)',
    vaultItems: [
      {
        name: 'Bholi / Sulekha',
        roleOrType: 'Timid Girl -> Empowered Educator',
        boardInsight: 'Transitions from neglected, stammering "dumb cow" to articulate, dignified woman standing against dowry.'
      },
      {
        name: 'The Village Teacher',
        roleOrType: 'Transformative Mentor',
        boardInsight: 'Soft, encouraging voice heals years of ridicule; stays modestly in the wedding background admiring her "masterpiece".'
      },
      {
        name: 'Bishamber Nath',
        roleOrType: 'Greedy Patriarchal Antagonist',
        boardInsight: 'Exploits parental anxiety over pockmarks to extort ₹5,000 dowry publicly.'
      },
      {
        name: 'Ramlal’s Turban',
        roleOrType: 'Symbol of Honour',
        boardInsight: 'Placing his turban at Bishamber’s feet shows helpless parental desperation—which Bholi courageously redeems.'
      }
    ],
    examCallout: {
      label: 'Unforgettable Closing Metaphor',
      quoteOrTheme:
        '"In her smiling eyes was the light of a deep satisfaction that an artist feels when contemplating the completion of her masterpiece." — Education turns passive victims into fearless citizens.'
    },
    recap30s: [
      'Sulekha ("Bholi"): cot fall + smallpox pockmarks + stammer -> sent to school as Tehsildar’s example.',
      'Kind teacher removes fear -> grows confident. Arranged to rich, limping grocer Bishamber.',
      'Bishamber sees pockmarks, demands ₹5,000 dowry -> Bholi speaks fluently, rejects him, vows to teach & serve parents.'
    ],
    mcqs: [
      {
        id: 'fwf27-q1',
        type: 'Plot / Detail',
        prompt: 'Why did Ramlal send Bholi to the newly opened village primary school despite his wife’s objection?',
        options: [
          'He wanted Bholi to become a village revenue official.',
          'As a government official, he could not disobey the Tehsildar, and his wife felt ugly Bholi had little chance of marriage anyway.',
          'Bholi begged her father daily for books and clean clothes.',
          'Her three elder sisters had already graduated from that school.'
        ],
        correctIndex: 1,
        explanation: 'Convenience and obedience to the Tehsildar—not genuine care—sent Bholi to school.'
      },
      {
        id: 'fwf27-q2',
        type: 'Character / Message',
        prompt: 'What made Bholi refuse to marry Bishamber Nath right at the wedding altar?',
        options: [
          'She discovered he lived in another village far from her school.',
          'She could not tolerate his shameless greed in demanding ₹5,000 dowry and humiliating her helpless father.',
          'Her elder sisters advised her to wait for a younger suitor.',
          'She disliked the red silken bridal veil.'
        ],
        correctIndex: 1,
        explanation: 'Seeing her father place his turban at a greedy coward’s feet awakened Bholi’s self-respect.'
      },
      {
        id: 'fwf27-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'Bholi did not stammer even once when she rejected Bishamber Nath in front of the wedding guests.',
        reason: 'Years of education and her teacher’s gentle encouragement had filled her with confidence and self-worth.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Fear had caused her stammer; education erased fear and freed her true voice as Sulekha.'
      },
      {
        id: 'fwf27-q4',
        type: 'Extract / Device',
        extract: '"...that an artist feels when contemplating the completion of her masterpiece."',
        prompt: 'Who is the "artist" and what is the "masterpiece" in this closing line?',
        options: [
          'Ramlal admiring the grand wedding feast',
          'Bholi’s schoolteacher admiring Bholi’s courageous, dignified transformation',
          'Bishamber counting the ₹5,000 bundle of notes',
          'Bholi’s mother sewing a new dress for Champa'
        ],
        correctIndex: 1,
        explanation: 'The teacher nurtured timid Bholi into an independent young woman capable of fighting social evil.'
      },
      {
        id: 'fwf27-q5',
        type: 'Inference / Value',
        prompt: 'How did Bholi’s childhood memory of Lakshmi the cow affect her first day of school?',
        options: [
          'She hoped to see Lakshmi grazing in the school courtyard.',
          'Being dressed cleanly and taken away made her fear she was being sold out of the house just like old Lakshmi.',
          'She wanted to paint a picture of Lakshmi on the classroom wall.',
          'She refused to drink milk offered by the teacher.'
        ],
        correctIndex: 1,
        explanation: 'Because she had never received new clothes before, sudden attention terrified her like Lakshmi’s sale.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Chapter 27, Bholi by K.A. Abbas. Sulekha, mocked as Bholi for childhood brain injury, smallpox pockmarks, and a stammer, is sent to a village school only because her father must obey the Tehsildar. There, a compassionate teacher gives her dignity, voice, and education. Years later, when her limping, middle-aged groom Bishamber Nath spots her pockmarks and extorts 5,000 rupees dowry from her weeping father, Bholi refuses him without a single stammer—choosing to serve her parents and teach at her village school.'
      },
      {
        section: 'Key Board Takeaways',
        text: 'Trace Bholi’s transformation into Sulekha: from fearing she’d be sold like Lakshmi the cow, to overcoming her stammer through her teacher’s patience, to rejecting dowry extortion while her teacher watches her "masterpiece".'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Pockmarked stammering Bholi sent to school -> kind teacher builds confidence -> Bishamber demands 5,000 dowry -> fluent Sulekha rejects greed and chooses teaching.'
      }
    ]
  },
  {
    id: 'fwf-28-book-that-saved-earth',
    order: 28,
    title: 'The Book That Saved the Earth',
    author: 'Claire Boiko',
    book: 'Footprints Without Feet',
    category: 'Supplementary Reader',
    bookKey: 'footprints',
    settingLocation: '25th-Century Museum & Mars Space Control (2040)',
    summary60s:
      'Set in a 25th-century Museum of Ancient History, a Historian shows via "historiscope" how a humble 20th-century nursery rhyme book, *Mother Goose*, saved Earth from a Martian invasion in 2040! Arrogant Martian ruler Great and Mighty Think-Tank sends Probe One (Captain Omega, Lieutenant Iota, Sergeant Oop) to Earth, landing inside the Centerville Public Library. Ignorant of books, Think-Tank first mistakes them for "sandwiches" (forcing Oop to chew a page!), then "ear communication sandwiches", and finally orders the crew to take intelligence vitamins and "decipher" *Mother Goose* pictures. Misreading "Mistress Mary" (growing silver cockle shells & explosives!), "Hey Diddle Diddle" (cows jumping over the moon—Earth launching domesticated animals into space!), and "Humpty Dumpty" (whose round face resembles Think-Tank’s own balloon head—falling in a "great fall"!), terrified Think-Tank cancels the invasion and flees 100 million miles away to Alpha Centauri. Centuries later, Noodle succeeds him and Earthlings teach Martians how to read!',
    highYieldNotes: [
      {
        heading: 'Framing Device & Character Contrast',
        points: [
          '25th Century Historian uses a Historiscope to replay 2040 Mars Space Control.',
          'Think-Tank: Egg-headed megalomaniac demanding endless flattery ("Mirror, mirror", long titles); steals clever ideas from Apprentice Noodle while taking credit.',
          'Apprentice Noodle: Polite, genuinely intelligent, humbly feeds Think-Tank accurate hints ("Wait... perhaps communication sandwiches? Or eye communication?").'
        ]
      },
      {
        heading: 'Three Comic Misinterpretations of *Mother Goose*',
        points: [
          'Books first misread as "sandwiches" (Oop eats a dry corner); then "ear sandwiches"; then eye-deciphered after taking vitamins.',
          '1. "Mistress Mary, quite contrary": Think-Tank panics that Earthlings grow rare metals (silver) and high explosives (cockle shells) in gardens!',
          '2. "Hey Diddle Diddle" (cow jumped over moon, little dog laughed): Interpreted as interplanetary warfare by trained animals and pets!',
          '3. "Humpty Dumpty had a great fall": Think-Tank mistakes Humpty’s egg-shaped drawing for himself—believing Earthlings plan to capture Mars Central Control and topple him!'
        ]
      },
      {
        heading: 'Resolution & Peace',
        points: [
          'Think-Tank orders immediate evacuation to Alpha Centauri ("hundred million miles away").',
          'Smart, wise Noodle replaces him; Earth and Mars become friends, and a model library opens in Marsopolis—though Martians still refuse to read *Mother Goose*!'
        ]
      }
    ],
    vaultTitle: 'Characters, Satire & Comic Clues (Board Focus)',
    vaultItems: [
      {
        name: 'Think-Tank',
        roleOrType: 'Arrogant Martian Commander',
        boardInsight: 'Pomposity masks ignorance ("half-baked knowledge is dangerous"); panics at nursery rhymes.'
      },
      {
        name: 'Apprentice Noodle',
        roleOrType: 'Modest Thinker',
        boardInsight: 'Tactfully corrects his vain boss without bruising his ego; becomes the wise future leader of Mars.'
      },
      {
        name: 'Mother Goose',
        roleOrType: 'Childhood Rhyme Book',
        boardInsight: 'An innocent children’s book saves Earth without a single shot fired—proving books’ unexpected power.'
      },
      {
        name: 'Captain Omega, Iota, Oop',
        roleOrType: 'Probe One Crew',
        boardInsight: 'Blindly obey absurd orders (even biting library pages!) out of fear of Think-Tank.'
      }
    ],
    examCallout: {
      label: 'Key Moral & Exam Theme',
      quoteOrTheme:
        '"Half-baked knowledge is dangerous" — Think-Tank’s pompous overconfidence turned harmless nursery rhymes into terrifying weapons, showing why true wisdom (like Noodle’s) stays humble.'
    },
    recap30s: [
      '25th-century Historian replays 2040 invasion -> Think-Tank sends Omega, Iota, Oop to Centerville Library.',
      'Books mistaken for sandwiches -> ear communication -> Mother Goose decoded via vitamins.',
      'Mistress Mary (explosives), Hey Diddle Diddle (space cows), Humpty Dumpty (looks like Think-Tank!) -> flees to Alpha Centauri; Noodle brings peace.'
    ],
    mcqs: [
      {
        id: 'fwf28-q1',
        type: 'Plot / Detail',
        prompt: 'What did Think-Tank first guess the books inside the Centerville Public Library were?',
        options: [
          'Ancient Martian weapons left behind by explorers',
          'Sandwiches eaten as a staple diet by Earthlings',
          'Musical instruments played by cows and dogs',
          'Maps of Alpha Centauri'
        ],
        correctIndex: 1,
        explanation: 'Looking at two covers and pages in between, Think-Tank declared books were "sandwiches" and ordered Oop to bite one.'
      },
      {
        id: 'fwf28-q2',
        type: 'Character / Message',
        prompt: 'How did Apprentice Noodle repeatedly guide Think-Tank toward better answers without offending him?',
        options: [
          'He corrected Think-Tank loudly in front of Probe One.',
          'He gently offered humble suggestions framed as "cloudy thoughts" or insignificant ideas.',
          'He called the Historian from the 25th century for help.',
          'He secretly swapped the library books with real sandwiches.'
        ],
        correctIndex: 1,
        explanation: 'Noodle’s tact ("Excuse me, Great and Mighty Think-Tank, a cloudy piece of information...") let Think-Tank save face.'
      },
      {
        id: 'fwf28-q3',
        type: 'Assertion & Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R):',
        assertion: 'The rhyme "Humpty Dumpty" made Think-Tank cancel the Mars invasion of Earth immediately.',
        reason: 'Think-Tank thought the drawing of egg-headed Humpty Dumpty was a portrait of himself destined for a "great fall".',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is NOT the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.'
        ],
        correctIndex: 0,
        explanation: 'Mistaking Humpty’s portrait for his own huge balloon head sent Think-Tank fleeing to Alpha Centauri.'
      },
      {
        id: 'fwf28-q4',
        type: 'Extract / Device',
        extract: '"They have taught their domesticated animals musical culture and space techniques!"',
        prompt: 'Which nursery rhyme triggered this panicked claim by Think-Tank?',
        options: [
          'Humpty Dumpty sat on a wall',
          'Mistress Mary, quite contrary',
          'Hey Diddle Diddle (the cat and the fiddle, cow jumped over the moon)',
          'Twinkle, Twinkle, Little Star'
        ],
        correctIndex: 2,
        explanation: 'A cat playing the fiddle, a dog laughing, and a cow jumping over the moon convinced him Earthlings weaponized pets.'
      },
      {
        id: 'fwf28-q5',
        type: 'Inference / Value',
        prompt: 'Why does the Historian say "Martians are still a little shy of one book—Mother Goose"?',
        options: [
          'Because the book is written in an unreadable ancient Martian dialect.',
          'Humorously reminding listeners how a simple nursery rhyme book once terrified their entire empire.',
          'Because Mother Goose is too heavy to ship to Marsopolis.',
          'Because Noodle banned all Earth books after 2040.'
        ],
        correctIndex: 1,
        explanation: 'Even after centuries of peaceful friendship, the memory of *Mother Goose* remains a playful cosmic legend.'
      }
    ],
    audioSegments: [
      {
        section: '60-Second Summary',
        text: 'Chapter 28, The Book That Saved the Earth by Claire Boiko. A 25th-century Historian shows how a simple nursery rhyme book, Mother Goose, halted a Martian invasion in 2040. Vain ruler Think-Tank mistakes books inside a public library for sandwiches before ordering his crew to decipher Mother Goose pictures. Misreading Mistress Mary as explosive farming, Hey Diddle Diddle as space-warfare cows, and Humpty Dumpty as a threat against his own egg-shaped head, Think-Tank flees to Alpha Centauri—leaving wise Noodle to make Mars and Earth friends.'
      },
      {
        section: 'Key Board Takeaways',
        text: 'Highlight the contrast between arrogant Think-Tank and tactful, wise Noodle. Know all three misinterpreted rhymes—Mistress Mary, Hey Diddle Diddle, and Humpty Dumpty—plus the message that half-baked knowledge is dangerous.'
      },
      {
        section: '30-Second Rapid Recap',
        text: 'Historian replays 2040. Think-Tank mistakes books for sandwiches. Mother Goose scares him: Mistress Mary, space cows, Humpty Dumpty. Flees to Alpha Centauri; Noodle brings books to Mars.'
      }
    ]
  }
];
