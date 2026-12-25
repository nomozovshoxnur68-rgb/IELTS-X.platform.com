'use strict';
/*
 * IELTSX — grammar lessons for the Grammar page: the structures that come up again and again in IELTS Reading and Writing.
 * Our own explanations and examples (the examples are on the subjects of the passages), with a note in Uzbek and exercises.
 * They are added once (server.js, seedBuiltinTests); after that they are ordinary topics of the admin panel.
 *   ex  [question, options or null, answer, why]
 */
const LIST = [
  { key: 'passive', title: 'The Passive Voice', category: 'Verbs', level: 'B1', free: true,
    summary: 'How to say what happens to something when it is not important who does it. The most common structure in Reading passages and Task 1 processes.',
    content: `## When do we use it?
We use the passive when the action or its result matters more than the person who does it, or when we do not know who did it.
> Workers place the cocoons in hot water. → The cocoons **are placed** in hot water.

! O‘zbekcha: majhul nisbat ishni kim qilgani muhim bo‘lmaganda ishlatiladi. Tuzilishi: **be + fe’lning 3-shakli** (V3).

## Form
| Tense | Form | Example |
| Present simple | am / is / are + V3 | The leaves **are dried** in the sun. |
| Present continuous | is / are being + V3 | The bridge **is being repaired**. |
| Past simple | was / were + V3 | Pluto **was discovered** in 1930. |
| Present perfect | has / have been + V3 | Many statues **have been found**. |
| Modal verbs | can / must / may be + V3 | The skin **can be recycled**. |

## By and with
- **by** + the person or thing that does the action: The poem was written **by** a sailor.
- **with** + the tool or material: The hole was filled **with** sand.

## In IELTS
- **Task 1, processes:** describe the steps in the present simple passive: The clay **is mixed** with water, and then it **is shaped** into bricks.
- **Reading:** a statement is often active while the passage is passive. Look at who does the action before you choose True or False.

## Common mistakes
- Not “The city was destroy”, but “The city **was destroyed**”.
- Verbs without an object (happen, occur, appear, disappear, die, rise) have no passive: “The accident **happened** at night”, not “was happened”.`,
    ex: [['The first potatoes _____ in the Andes thousands of years ago.', ['grew by', 'were grown', 'are grown', 'were grow'], 'were grown', 'A past action, and the farmers are not named: was / were + V3.'], ['The results of the study _____ next month.', ['will publish', 'will be published', 'will be publish', 'are publish'], 'will be published', 'Modal and future forms: will + be + V3.'], ['Which sentence is correct?', ['A strange thing was happened.', 'A strange thing happened.', 'A strange thing was happen.'], 'A strange thing happened.', '“Happen” has no object, so it has no passive.'], ['Rewrite in the passive: “They built the tunnel in 1843.” The tunnel _____ in 1843.', null, 'was built', 'Past simple passive: was + V3 (build – built – built).'], ['The glass is cut _____ a diamond tool.', ['by', 'with', 'from'], 'with', '“With” goes before the tool; “by” goes before the person.'], ['A new hospital _____ at the moment.', ['is being built', 'is building', 'has built', 'was built'], 'is being built', 'An action in progress now: is being + V3.']] },
  { key: 'relative', title: 'Relative Clauses: who, which, that, whose, where', category: 'Sentence structure', level: 'B1', free: true,
    summary: 'How to join two sentences and give more information about a noun, and why one comma can change the meaning.',
    content: `## What is a relative clause?
It is a part of a sentence that tells us more about a noun.
> The ants carry leaves. The leaves feed a fungus. → The ants carry leaves **which feed a fungus**.

! O‘zbekcha: “qaysi, … gan, … digan” ma’nosini beradi: “qo‘ziqorinni oziqlantiradigan barglar”.

## Which word?
| Word | Used for | Example |
| who | people | the scientist **who** led the team |
| which | things and animals | the tool **which** protects the nose |
| that | people and things, no comma | the ship **that** sank |
| whose | belonging | a child **whose** mother speaks French |
| where | places | the valley **where** the tools were found |
| when | times | the year **when** the reactor stopped |

## Defining or extra information?
- **No comma:** the clause tells us which one we mean. *The dolphins that use sponges are mostly female.* (only these dolphins)
- **Commas:** the clause gives extra information. *Dolphins, which are mammals, breathe air.* (all dolphins)

! After a comma we never use **that**.

## When can we leave the word out?
We can leave out who, which or that when it is the object: *the fish (that) the dolphin caught*. We cannot leave it out when it is the subject: *the dolphin **that** caught the fish*.

## In IELTS
In Reading, a clause between commas often holds the answer to a completion question. In Writing, one or two clear relative clauses in each paragraph show a good range of grammar.`,
    ex: [['The engineer _____ designed the bridge was only thirty.', ['who', 'which', 'whose', 'where'], 'who', 'The engineer is a person and the subject of “designed”.'], ['Silk, _____ was first made in China, was once used as money.', ['that', 'which', 'who', 'where'], 'which', 'Extra information after a comma: which, never that.'], ['They studied children _____ parents speak two languages.', ['who', 'which', 'whose', 'that'], 'whose', 'The parents of the children: whose.'], ['In which sentence can “that” be left out?', ['The tooth that broke belonged to T. rex.', 'The tooth that they found belonged to T. rex.'], 'The tooth that they found belonged to T. rex.', '“That” is the object there: they found the tooth.'], ['This is the island _____ the ship sank.', ['which', 'where', 'that', 'whose'], 'where', 'The ship sank there: where.'], ['Complete with one word: Leaves are carried to chambers, _____ smaller ants clean them.', null, 'where', 'A place + a full clause: where.']] },
  { key: 'perfect-past', title: 'Present Perfect or Past Simple?', category: 'Tenses', level: 'B1', free: true,
    summary: 'Has changed or changed? How to choose the right tense for research, history and Task 1 graphs.',
    content: `## The main difference
- **Past simple:** the time is finished. *Pluto **was discovered** in 1930.*
- **Present perfect:** the time is not finished, or the time is not said and the result is important now. *Scientists **have discovered** thousands of planets.*

! O‘zbekcha: aniq o‘tgan vaqt aytilsa (yesterday, in 1930, ago), **Past simple**. Vaqt aytilmasa yoki ish hozirga bog‘liq bo‘lsa, **Present perfect**.

## Words that help
| Past simple | Present perfect |
| yesterday, last year | since 2010, for ten years (still true) |
| in 1901, in the 1960s | so far, up to now |
| ten years ago | already, yet, just |
| when I was a child | ever, never |

## Since and for
- **since** + a point in time: since 1950, since the war
- **for** + a length of time: for fifty years, for a long time

! Not “I live here since 2019”, but “I **have lived** here since 2019”.

## In a text about research
Writers often begin with the present perfect and go on with the past simple:
> Several studies **have examined** the effect of sleep on memory. In 2009, a German team **recorded** 60 babies.

## In Task 1
- The graph shows 1990 to 2010: use the past simple: *Sales **rose** sharply.*
- The graph goes up to now: use the present perfect: *Sales **have risen** since 2010.*`,
    ex: [['The mechanism _____ in 1901.', ['has been found', 'was found', 'has found', 'is found'], 'was found', 'A finished time (in 1901) needs the past simple.'], ['The number of visitors _____ since 2015.', ['doubled', 'has doubled', 'doubles', 'was doubled'], 'has doubled', '“Since 2015” connects the past with now.'], ['Nobody _____ the ancient script yet.', ['read', 'has read', 'reads', 'was reading'], 'has read', '“Yet” goes with the present perfect.'], ['Choose the correct word: They have worked on the project _____ six years.', ['since', 'for', 'ago', 'from'], 'for', 'Six years is a length of time.'], ['Complete: The team _____ (publish) its results two years ago.', null, 'published', '“Two years ago” is a finished time.'], ['Which sentence is correct?', ['I have seen him last week.', 'I saw him last week.', 'I have saw him last week.'], 'I saw him last week.', '“Last week” is finished: past simple.']] },
  { key: 'contrast', title: 'Contrast: although, despite, however, whereas', category: 'Linking words', level: 'B2', free: true,
    summary: 'The words that tell you “now comes the opposite”. They often mark the place of an answer in Reading.',
    content: `## Three groups
| Group | Words | What follows |
| Conjunctions | although, though, even though, whereas, while | subject + verb |
| Prepositions | despite, in spite of | noun or verb-ing |
| Adverbs | however, nevertheless, on the other hand | a new sentence, then a comma |

> **Although** the plant is small, it produces many seeds.
> **Despite its size**, the plant produces many seeds.
> The plant is small. **However**, it produces many seeds.

! O‘zbekcha: **although** — “garchi … bo‘lsa ham”; **despite** — “… ga qaramay”; **however** — “biroq”; **whereas** — “… bo‘lsa, … esa”.

## Whereas and while
They compare two different facts; neither is surprising.
> Large dunes move nine metres a year, **whereas** small ones may move eighty.

## Common mistakes
- Not “Despite it was cold”, but “**Although** it was cold” or “**Despite the cold**”.
- Not “despite of”: we say **despite** or **in spite of**.
- Do not use **although** and **but** together: “Although it was late, we stayed”.
- “It was late, however we stayed” joins two sentences with a comma. Write: “It was late. **However**, we stayed.”

## In IELTS Reading
After **but, however, yet** or **although**, the writer usually gives the real opinion or the correct fact. Read that part twice in True / False / Not Given and in multiple choice.`,
    ex: [['_____ the heavy rain, the match was not cancelled.', ['Although', 'Despite', 'However', 'Whereas'], 'Despite', 'A noun follows (the heavy rain), so we need a preposition.'], ['_____ jellyfish have no brain, they survive in every ocean.', ['Despite', 'However', 'Although', 'In spite of'], 'Although', 'A subject and a verb follow.'], ['The south is dry, _____ the north has rain all year.', ['whereas', 'despite', 'however', 'in spite'], 'whereas', 'Two different facts are compared in one sentence.'], ['Which sentence is correct?', ['Despite of the cost, they agreed.', 'In spite of the cost, they agreed.', 'In spite the cost, they agreed.'], 'In spite of the cost, they agreed.', 'despite + noun, or in spite of + noun.'], ['Complete: Despite _____ (be) tired, she finished the work.', null, 'being', 'After despite we use verb-ing.'], ['The idea sounded simple. _____, nobody had tried it before.', ['Although', 'However', 'Despite', 'Whereas'], 'However', 'A new sentence and a comma: however.']] },
  { key: 'articles', title: 'Articles: a, an, the or nothing', category: 'Nouns', level: 'B1',
    summary: 'Clear rules for the smallest words in English, which cost many points in Writing.',
    content: `## Three questions to ask
1. Can I count the noun, and is it singular? Then it needs a word before it: *a dune, the dune, this dune*.
2. Does the reader know which one I mean? Then use **the**.
3. Am I speaking in general? Then use the plural or an uncountable noun with **no article**.

! O‘zbekcha: **a / an** — “bitta, qandaydir” (birinchi marta aytilganda); **the** — “o‘sha, ma’lum”; umumiy gapda ko‘plik va sanalmaydigan otlar **artiklsiz** keladi.

## A or an
We listen to the sound, not the letter: **a** university, **a** European country, but **an** hour, **an** island, **an** MP.

## The
- mentioned before: They found a tooth. **The** tooth was broken.
- only one: **the** Sun, **the** environment, **the** government
- superlatives and order: **the** largest glacier, **the** first settlers
- noun + of: **the** history of silk, **the** number of students
- rivers, seas, deserts, groups of islands: **the** Nile, **the** Sahara, **the** Philippines
- names with a common noun: **the** United Kingdom, **the** United States

## No article
- general statements: *Elephants live in families. Water is precious.*
- most countries, cities, lakes and single mountains: *Uzbekistan, Paris, Lake Titicaca, Everest*
- subjects and languages: *physics, French*

## The number or a number?
- **The number of** tourists **has** risen. (the figure itself: singular verb)
- **A number of** tourists **have** complained. (several: plural verb)`,
    ex: [['It took _____ hour to cross the bay.', ['a', 'an', 'the', '—'], 'an', 'The h in “hour” is silent, so it begins with a vowel sound.'], ['_____ elephants are intelligent animals.', ['The', 'An', 'A', '—'], '—', 'A general statement with a plural noun: no article.'], ['She works at _____ university in Tashkent.', ['a', 'an', '—'], 'a', '“University” begins with the sound /j/.'], ['Sputnik Planitia is _____ largest known glacier in the solar system.', ['a', 'the', '—', 'an'], 'the', 'Superlatives take “the”.'], ['The number of cars _____ increased.', ['have', 'has'], 'has', '“The number of” is singular.'], ['The expedition crossed _____ Sahara.', ['a', 'the', '—'], 'the', 'Names of deserts take “the”.']] },
  { key: 'participle', title: 'Participle Clauses: found in Egypt, using a tool', category: 'Sentence structure', level: 'B2',
    summary: 'Short forms such as “tools found in Egypt” make long sentences in Reading hard to follow. Learn to open them up.',
    content: `## From long to short
A relative clause can be made shorter.
> tools **which were found** in Egypt → tools **found** in Egypt
> animals **which live** in groups → animals **living** in groups

- **V3** (found, made, known) has a passive meaning.
- **V-ing** (living, using, showing) has an active meaning.

! O‘zbekcha: **V3** — “… ilgan / … ingan” (topilgan qurollar), **V-ing** — “… yotgan / … digan” (guruh bo‘lib yashaydigan hayvonlar).

## At the beginning of a sentence
| Form | Meaning | Example |
| V-ing | at the same time, or because | **Using** a sponge, the dolphin protects its nose. |
| Having + V3 | earlier action | **Having finished** the test, they went home. |
| V3 | passive | **Built** in 1843, the tunnel is still in use. |

## One important rule
The subject must be the same in both parts.
> Wrong: Walking on the dune, a deep sound was heard. (the sound was not walking)
> Right: Walking on the dune, **the travellers** heard a deep sound.

## In IELTS Reading
Find the main verb first. In “*Fertilisers washed from farmland cause tiny plants to multiply*” the main verb is **cause**, not washed.

## In Task 1
- Sales rose steadily, **reaching** 50 million in 2020.
- The figure fell by half, **followed** by a slow recovery.`,
    ex: [['The letters _____ on the metal are very small.', ['engraving', 'engraved', 'which engraved', 'engrave'], 'engraved', 'Somebody engraved them: passive, so V3.'], ['Scientists _____ in the desert found old bones.', ['worked', 'working', 'work', 'were working'], 'working', 'Active meaning (who were working): V-ing. The main verb is “found”.'], ['What is the main verb? “The houses built near the river were destroyed.”', ['built', 'were destroyed'], 'were destroyed', '“Built near the river” only describes the houses.'], ['The population grew quickly, _____ two million by 1990.', ['reached', 'reaching', 'reach', 'to be reached'], 'reaching', 'A result that goes with the main action: V-ing.'], ['Make it shorter: “a theory which was developed in Spain” → a theory _____ in Spain', null, 'developed', 'Passive relative clause → V3.'], ['Which sentence is correct?', ['Looking through the telescope, Pluto was only a dot.', 'Looking through the telescope, they saw only a dot.'], 'Looking through the telescope, they saw only a dot.', 'The people were looking, so “they” must be the subject.']] },
  { key: 'conditionals', title: 'Conditionals: if, unless, had it not been', category: 'Sentence structure', level: 'B2',
    summary: 'Real and unreal conditions, with the short forms without “if” that appear in Passage 3.',
    content: `## The four main types
| Type | Form | Meaning |
| Zero | if + present, present | always true |
| First | if + present, will + verb | possible in the future |
| Second | if + past, would + verb | not real now |
| Third | if + had + V3, would have + V3 | not real in the past |

> If sand **is** damp, the dune **stays** silent. (zero)
> If the ice **melts**, sea levels **will rise**. (first)
> If we **had** more records, the answer **would be** clear. (second)
> If the ship **had not sunk**, the machine **would have been lost**. (third)

! O‘zbekcha: 2-tur — hozirgi **noreal** holat (“bo‘lganida edi, …”); 3-tur — o‘tmishda **bo‘lmagan** ish (“bo‘lgan bo‘lsa edi, …”).

! After **if** we do not normally use **will** or **would**: “If it rains”, not “If it will rain”.

## Unless, provided that, as long as
- **unless** = if not: *The crop will fail **unless** it rains.*
- **provided that / as long as** = only if: *Anyone can join **as long as** they are over 18.*

## Without if
In formal texts the verb moves to the front:
- **Had** the ship not sunk … = If the ship had not sunk …
- **Were** the climate warmer … = If the climate were warmer …
- **Should** you need help … = If you need help …

## In IELTS
A third conditional tells you what did **not** happen. “*Had the ship not sunk, the machine would have been lost*” means that the ship sank and the machine was **not** lost.`,
    ex: [['If the bees disappeared, many plants _____ too.', ['will die', 'would die', 'would have died', 'die'], 'would die', 'If + past simple → would + verb (second type).'], ['The project will stop _____ the city finds more money.', ['if', 'unless', 'as long as', 'provided that'], 'unless', 'Unless = if … not.'], ['If they _____ the map, they would not have got lost.', ['took', 'had taken', 'have taken', 'would take'], 'had taken', 'Third type: if + had + V3.'], ['“Had she known, she would have come.” Did she know?', ['Yes', 'No'], 'No', 'The third type speaks about something that did not happen.'], ['Complete with one word: _____ you have any questions, please write to us.', null, 'should|if', '“Should you have …” is the formal form of “If you have …”.'], ['If you heat ice, it _____.', ['melts', 'would melt', 'melted', 'had melted'], 'melts', 'Always true: zero conditional.']] },
  { key: 'comparison', title: 'Comparison: far more, twice as many, the more … the more', category: 'Adjectives and adverbs', level: 'B1',
    summary: 'All the ways to compare numbers and facts that you need for Task 1 and for Reading statements.',
    content: `## Basic forms
| Adjective | Comparative | Superlative |
| large | larger than | the largest |
| heavy | heavier than | the heaviest |
| important | more important than | the most important |
| good / bad | better / worse than | the best / the worst |
| far | further than | the furthest |

## Make the difference big or small
- big: **far, much, considerably, significantly** larger
- small: **slightly, a little, marginally** larger

! We do not say “very larger”. Say **much larger**.

## As … as
- equal: Trains are **as fast as** cars here.
- not equal: Trains are **not as cheap as** buses.
- times: The city is **three times as large as** it was. **Twice as many** people came.

! O‘zbekcha: **twice as many as** — “… dan ikki baravar ko‘p”; **half as much as** — “… ning yarmicha”.

## The more …, the more …
> **The smaller** the dune, **the faster** it moves.

! O‘zbekcha: “Barxan **qanchalik** kichik bo‘lsa, **shunchalik** tez yuradi.”

## That of, those of
We compare the same kind of thing:
> The population of Tashkent is larger than **that of** Samarkand. (not “than Samarkand”)
> European summers are longer than **those of** the Andes.

## Many or much, fewer or less
Things we count: **many, fewer** people. Things we do not count: **much, less** water.`,
    ex: [['Small dunes move _____ faster than large ones.', ['very', 'much', 'many', 'more'], 'much', 'Before a comparative: much, far, slightly, never “very”.'], ['The more you read, _____ your vocabulary becomes.', ['the richer', 'richer', 'the richest', 'more rich'], 'the richer', 'The + comparative …, the + comparative ….'], ['There were _____ visitors in winter than in summer.', ['less', 'fewer', 'fewest', 'least'], 'fewer', 'Visitors can be counted.'], ['The climate of Spain is warmer than _____ of England.', ['those', 'that', 'this', 'the'], 'that', '“That” stands for the singular noun “the climate”.'], ['Sales rose from 20 to 40 million. They were _____ as high as before.', ['two', 'twice', 'double', 'second'], 'twice', 'twice as + adjective + as'], ['Complete with one word: Copper is not _____ expensive as gold.', null, 'as|so', 'not as … as (or: not so … as)']] },
  { key: 'hedging', title: 'Careful Language: may, seem, tend to, be likely to', category: 'Verbs', level: 'B2',
    summary: 'Academic writers rarely say that something is 100% certain. These words decide many Yes / No / Not Given answers.',
    content: `## Why it matters
Compare:
> Birds **use** the stars to find their way. (a fact)
> Birds **may use** the stars to find their way. (a possibility)

If the passage says **may** and the statement says it is a proven fact, the statement does not agree with the passage.

! O‘zbekcha: bu so‘zlar gapni yumshatadi: “bo‘lishi mumkin”, “shekilli”, “odatda”, “ehtimol”. Savolda aniq fakt, matnda esa ehtimol bo‘lsa, ehtiyot bo‘ling.

## From sure to unsure
| Strength | Language |
| almost certain | must, cannot, almost certainly |
| probable | be likely to, probably, should |
| possible | may, might, could, perhaps |
| not probable | be unlikely to |

## Verbs that soften
- **seem / appear to:** The dolphins **appear to learn** from their mothers.
- **tend to:** Older people **tend to sleep** less.
- **suggest / indicate:** The results **suggest that** sleep helps memory. (weaker than **prove** and **show**)

## About the past
- **must have** + V3: almost certain. The animal **must have escaped**.
- **may / might have** + V3: possible. They **may have used** boats.
- **cannot / could not have** + V3: impossible. It **could not have survived** alone.

## In Task 2
“Computers make children lazy” is easy to attack. “Computers **can make some** children less active” is a stronger argument because it is careful.

## Watch the small words
**all, every, always, never, only** in a statement are strong. Check that the passage is equally strong.`,
    ex: [['“The theory may explain the change.” The writer thinks the explanation is …', ['certain', 'possible', 'impossible'], 'possible', '“May” expresses possibility.'], ['The bone healed, so the animal _____ the attack.', ['must have survived', 'must survive', 'can’t have survived', 'should survive'], 'must have survived', 'A logical conclusion about the past: must have + V3.'], ['Which verb is the strongest?', ['suggest', 'prove', 'indicate', 'imply'], 'prove', '“Prove” leaves no doubt.'], ['Children who read a lot tend _____ better at school.', ['do', 'doing', 'to do', 'to doing'], 'to do', 'tend + to + verb'], ['Passage: “Most birds return to the same nest.” Statement: “All birds return to the same nest.” The statement is …', ['TRUE', 'FALSE', 'NOT GIVEN'], 'FALSE', '“Most” means that some do not, so “all” contradicts the passage.'], ['Complete with one word: The price is likely _____ rise next year.', null, 'to', 'be likely + to + verb']] },
  { key: 'nominalisation', title: 'Noun Phrases: from verbs to nouns', category: 'Nouns', level: 'C1',
    summary: 'Why academic texts say “the destruction of forests” instead of “people destroy forests”, and how this helps with paraphrase questions.',
    content: `## What changes?
Academic English often turns an action or a quality into a noun.
> People **destroyed** the forests, and this **reduced** the rainfall.
> **The destruction of** the forests led to **a reduction in** rainfall.

! O‘zbekcha: fe’l yoki sifat otga aylanadi: “yo‘q qildi” → “yo‘q qilinishi”. Matn ixcham va rasmiy bo‘ladi.

## Common pairs
| Verb or adjective | Noun |
| grow | growth |
| discover | discovery |
| fail | failure |
| survive | survival |
| analyse | analysis |
| able | ability |
| important | importance |
| scarce | scarcity |

## Which preposition?
- a rise / fall / increase / reduction **in** something
- a demand / need / reason **for** something
- an effect / influence / impact **on** something
- a lack / shortage / loss **of** something
- a solution / threat / response **to** something

## Reading a long noun phrase
Find the main noun first; the rest only describes it.
> **the slow recovery** of fish populations in the northern seas after the ban
The main noun is **recovery**.

## In IELTS
Summary and heading questions often change a verb into a noun. The passage says “*fewer people died*”; the question says “*a fall in the death rate*”. In Task 2, one or two such phrases in a paragraph are enough. Too many make the text heavy.`,
    ex: [['The noun from “survive” is …', ['survive', 'survival', 'survivation', 'surviving'], 'survival', 'survive – survival (the person: survivor)'], ['There has been a sharp increase _____ prices.', ['of', 'in', 'on', 'to'], 'in', 'an increase in something'], ['Pollution has a serious effect _____ health.', ['in', 'to', 'on', 'for'], 'on', 'an effect on something'], ['Complete with a noun: “They discovered the tomb in 1922.” → the _____ of the tomb in 1922', null, 'discovery', 'discover – discovery'], ['Which heading fits “Rainfall has become less and less”?', ['A growth in rainfall', 'A decline in rainfall', 'The importance of rainfall'], 'A decline in rainfall', '“Become less” = a decline.'], ['Engineers are looking for a solution _____ the problem.', ['of', 'to', 'on', 'in'], 'to', 'a solution to something']] },
  { key: 'reporting', title: 'Reporting Ideas: claim, argue, deny, is said to', category: 'Verbs', level: 'B2',
    summary: 'Who thinks what? The verbs that show whose opinion you are reading, for matching and Yes / No / Not Given questions.',
    content: `## Reporting verbs carry meaning
| Verb | What it tells you |
| state, report, note | neutral |
| argue, claim, maintain | it is this person’s opinion; others may disagree |
| suggest, propose | an idea, not certain |
| admit, concede | the person says it unwillingly |
| deny, reject, dispute | the person says it is not true |
| confirm, demonstrate | new evidence supports it |

! O‘zbekcha: **claim** — “da’vo qiladi” (isbotlanmagan bo‘lishi mumkin), **admit** — “tan oladi”, **deny** — “inkor qiladi”.

## Patterns
- verb + **that**: Ekman **argued that** six emotions are universal.
- verb + **-ing**: He **denied copying** the design.
- verb + person + **to**: They **advised farmers to plant** other crops.
- verb + noun: She **rejected the idea**.

## The tense moves back
> “The eggs **are** hidden.” → He said that the eggs **were** hidden.
> “We **found** a wheel.” → They reported that they **had found** a wheel.

If the fact is still true, the present is possible: *She showed that sleep **helps** memory.*

## Impersonal reports
- **It is believed that** the city was built in 900 BC.
- The city **is believed to have been built** in 900 BC.
- The monks **are said to have hidden** the eggs in their sticks.

These forms report an idea without saying who holds it, or that the writer agrees.

## In IELTS
Before you answer, ask: is this the opinion of the writer or of someone the writer mentions?`,
    ex: [['He _____ breaking the vase, but nobody believed him.', ['refused', 'denied', 'rejected', 'argued'], 'denied', 'deny + verb-ing: he said he had not done it.'], ['The king is believed _____ in battle.', ['to die', 'to have died', 'that he died', 'dying'], 'to have died', 'An event before now: to have + V3.'], ['The doctors advised people _____ more water.', ['drink', 'to drink', 'drinking', 'that drink'], 'to drink', 'advise + person + to + verb'], ['Which verb shows that the speaker did not want to say it?', ['admit', 'state', 'suggest', 'confirm'], 'admit', '“Admit” = agree unwillingly that something is true.'], ['Complete with one word: It is widely _____ (think) that the wall was built by hand.', null, 'thought', 'It is + V3 + that …'], ['They reported that they _____ a new species.', ['find', 'had found', 'have find', 'finds'], 'had found', 'After a past reporting verb, the tense moves back.']] },
  { key: 'agreement', title: 'Subject–Verb Agreement and Quantity Words', category: 'Nouns', level: 'B1',
    summary: 'One of, a number of, the majority, each: choose between is and are without guessing.',
    content: `## Find the real subject
The noun next to the verb is not always the subject.
> The **price** of tickets **has** risen. (price, not tickets)
> **Dolphins** living in the bay **are** protected.

! O‘zbekcha: fe’l oldidagi so‘zga emas, **asosiy egaga** qarang: “chiptalarning **narxi** oshdi”.

## Always singular
- each, every, everyone, nobody, either: **Everyone knows** the story.
- one of + plural noun: **One of** the divers **was** hurt.
- uncountable nouns: The **information is** useful. The **equipment was** old.
- names of subjects and amounts: **Physics is** hard. **Ten years is** a long time.

## Always plural
- both, several, many, few: **Several** of the wheels **are** missing.
- people, police, cattle: The **police are** looking for him.
- the + adjective for a group: **The elderly need** care.

## It depends on the noun
| Phrase | Singular noun | Plural noun |
| most of | Most of the **water is** salty. | Most of the **lakes are** salty. |
| a third of | A third of the **machine is** missing. | A third of the **students are** absent. |
| the majority of | The majority of the **land is** dry. | The majority of **people agree**. |

## Two that look alike
- **The number of** cars **is** growing.
- **A number of** cars **are** parked outside.

## Nouns with no plural form
information, advice, research, equipment, furniture, knowledge, evidence, progress: not “informations” or “researches”. Say **a piece of** advice, **several studies**.`,
    ex: [['One of the oldest bridges _____ still in use.', ['are', 'is', 'were', 'have'], 'is', 'The subject is “one”.'], ['The effects of the disease _____ serious.', ['was', 'were', 'is', 'has'], 'were', 'The subject is “effects”.'], ['A number of studies _____ this result.', ['confirms', 'confirm', 'has confirmed', 'is confirming'], 'confirm', '“A number of” = several: plural verb.'], ['The research _____ carried out in Kenya.', ['were', 'was', 'have', 'are'], 'was', '“Research” is uncountable.'], ['Two thirds of the island _____ covered by forest.', ['are', 'is', 'have', 'were'], 'is', 'A part of one island: singular.'], ['Complete with one word (present tense of “have”): Each of the families _____ its own garden.', null, 'has', '“Each” is always singular.']] }
];
const toTopic = (t) => ({ title: t.title, category: t.category, level: t.level, plan: t.free ? 'free' : 'standard', published: true, summary: t.summary, content: t.content,
  exercises: t.ex.map(([q, options, answer, explain]) => ({ q, options: options || [], answer, explain })) });
module.exports = { LIST, toTopic };
