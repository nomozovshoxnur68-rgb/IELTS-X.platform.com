/*
 * IELTSX — Full Tests catalog (assets/js/full-tests-data.js)
 *
 * This is the ONE place that describes the Full Listening / Reading / Writing /
 * Speaking pages: which packs exist, which section ("Recent Exams", "Practice" …)
 * they sit in, and which tests are inside each pack.
 *
 * ADD A PACK   -> add an object to  packs.<skill>  and put its slug in a group.
 * ADD A TEST   -> add an object to  tests  of that pack:
 *                    { source: 'Original Exams | Test 4', tags: ['Gap Filling'], href: '/full-tests/reading/test-5', premium: true }
 *                 The title ("Test 1", "Test 2" …) is numbered automatically.
 * WHO CAN OPEN IT -> `premium: true` = locked (any paid plan), `premium: false` = free. Add `minPlan: 'max'` (or 'ultra') to require that plan.
 *                 The admin panel (Access) overrides all of this per pack and per test, no code needed.
 * NO CODE?     -> tests added in the Admin panel (Reading / Listening / Writing) show up here by themselves:
 *                 type the pack name in the admin form ("Pack 5", "Volume 9" …). A pack name that does not
 *                 exist yet gets its own card under "Practice".
 *
 * Pack pages live at  /full-tests/<skill>/<slug>   e.g. /full/reading/pack-5
 */
(function () {
    'use strict';

    var SKILLS = {
        listening: {
            title: 'Listening Full Tests', crumb: 'Listening Full Tests', word: 'Listening', color: 'amber',
            subtitle: 'Complete IELTS Listening tests with 4 sections and 40 questions',
            icon: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>'
        },
        reading: {
            title: 'Reading Full Tests', crumb: 'Reading Full Tests', word: 'Reading', color: 'emerald',
            subtitle: 'Complete IELTS Reading tests with 3 passages and 40 questions',
            icon: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>'
        },
        writing: {
            title: 'Writing Full Tests', crumb: 'Writing Full Tests', word: 'Writing', color: 'blue', sourcePrefix: 'Source: ',
            subtitle: 'Complete IELTS Writing tests with Task 1 and Task 2',
            icon: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>'
        },
        speaking: {
            title: 'Speaking Full Tests', crumb: 'Speaking Full Tests', word: 'Speaking', color: 'rose',
            subtitle: 'Complete IELTS Speaking tests with Parts 1, 2 and 3',
            icon: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>'
        }
    };

    var DESC = 'Practice tests to improve your skills';

    /* sections of each listing page, in order. "packs" are slugs from the lists below */
    var GROUPS = {
        reading: [
            { title: 'Recent Exams', packs: ['pack-4', 'pack-5', 'pack-6', 'volume-7', 'volume-8', 'volume-9', 'volume-10'] },
            { title: 'Practice', packs: ['pack-1', 'pack-2', 'pack-3', 'pack-7', 'pack-8', 'pack-9', 'pack-10', 'pack-11', 'pack-12', 'pack-13', 'pack-14'] }
        ],
        listening: [
            { title: 'Recent Exams', packs: ['pack-5', 'pack-6', 'volume-7', 'volume-9'] },
            { title: 'Practice', packs: ['pack-1', 'pack-2', 'pack-3', 'pack-4'] }
        ],
        writing: [
            { title: 'Recent Exams', packs: ['writing-december-2026', 'writing-november-2026', 'writing-october-2026', 'writing-september-2026', 'writing-august-2026', 'writing-july-2026'] },
            { title: 'Full Writing', packs: ['writing-pack-1'] },
            { title: 'Focus Writing', packs: ['09_02-16_02'] }
        ],
        speaking: [
            { title: 'Recent Exams', packs: ['speaking-december-2026', 'speaking-november-2026', 'speaking-october-2026', 'speaking-june-august-2026', 'speaking-may-2026', 'speaking-january-april-2026'] },
            { title: 'Speaking Topics', packs: ['jan-august', 'sep-dec'] }
        ]
    };

    var PACKS = {
        reading: [
            { slug: 'pack-4', title: 'Pack 4', tier: 'Tier 3', plan: 'MAX', premium: true, tests: [] },
            { slug: 'pack-5', title: 'Pack 5', tier: 'Tier 3', plan: 'MAX', premium: true, tests: [
                { source: 'Full Reading Test 11', tags: ['Matching Headings', 'True False Not Given', 'Summary Completion'], href: '/full-tests/reading/test-3', premium: true },
                { source: 'Full Reading Test 14', tags: ['Multiple Choice', 'Matching Information', 'Sentence Completion'], href: '/full-tests/reading/test-4', premium: true }
                /* The admin panel shows this pack as "Pack 3" and hides the built-in pack-3. Pack 3 Full Tests 1–5 are tests of the
                   admin panel (reading-src/full.js), listed here after these two. */
            ] },
            { slug: 'pack-6', title: 'Pack 6', tier: 'Tier 3', plan: 'MAX', premium: true, tests: [
                /* Pack 6 Full Tests 1–7 ("10 Real Exam Reading Tests", Tests 1–7): full-tests/reading/test-p6-N.html */
                { source: 'Pack 6 | Full Test 1', tags: ['Notes Completion', 'Matching Headings', 'Diagram Completion'], href: '/full-tests/reading/test-p6-1', premium: true },
                { source: 'Pack 6 | Full Test 2', tags: ['True False Not Given', 'Matching Information', 'Sentence Endings'], href: '/full-tests/reading/test-p6-2', premium: true },
                { source: 'Pack 6 | Full Test 3', tags: ['Matching Headings', 'Multiple Choice', 'Yes No Not Given'], href: '/full-tests/reading/test-p6-3', premium: true },
                { source: 'Pack 6 | Full Test 4', tags: ['Table Completion', 'Matching Headings', 'Short Answer'], href: '/full-tests/reading/test-p6-4', premium: true },
                { source: 'Pack 6 | Full Test 5', tags: ['Notes Completion', 'Matching Information', 'Matching Features'], href: '/full-tests/reading/test-p6-5', premium: true },
                { source: 'Pack 6 | Full Test 6', tags: ['True False Not Given', 'Matching Headings', 'Summary Completion'], href: '/full-tests/reading/test-p6-6', premium: true },
                { source: 'Pack 6 | Full Test 7', tags: ['Notes Completion', 'Matching Information', 'Sentence Endings'], href: '/full-tests/reading/test-p6-7', premium: true }
            ] },
            { slug: 'volume-7', title: 'Volume 7', tier: 'Tier 1', plan: 'MAX', minPlan: 'max', premium: true, tests: [ /* Volume 7 Full Tests 1–10 (Max plan only) are tests of the admin panel: reading-src/full.js */ ] },
            { slug: 'volume-8', title: 'Volume 8', tier: 'Tier 2', plan: 'MAX', premium: true, tests: [
                /* Volume 8 Full Tests 1–6 are tests of the admin panel (reading-src/full.js); this page stands after them */
                { source: 'Full Reading Test 8', tags: ['True False Not Given', 'Matching Headings', 'Sentence Completion'], href: '/full-tests/reading/test-1', premium: true, last: true }
            ] },
            { slug: 'volume-9', title: 'Volume 9', tier: 'Tier 2', plan: 'MAX', premium: true, tests: [
                /* Volume 9 Full Tests 1–7 are tests of the admin panel (reading-src/full.js); this page stands after them */
                { source: 'Full Reading Test 9', tags: ['Matching Information', 'Multiple Choice', 'Summary Completion'], href: '/full-tests/reading/test-2', premium: true, last: true }
            ] },
            { slug: 'volume-10', title: 'Volume 10', tier: 'Tier 3', plan: 'ULTRA', minPlan: 'ultra', premium: true, tests: [ /* Volume 10 Full Tests 1–9 (Ultra plan only) are tests of the admin panel: reading-src/full.js */ ] },
            /* Pack 7–14: Full tests made of Part practice passages (reading-src/linked.js), tests of the admin panel */
            { slug: 'pack-7', title: 'Pack 7', tier: 'Tier 1', plan: 'STANDARD', minPlan: 'standard', premium: true, tests: [] },
            { slug: 'pack-8', title: 'Pack 8', tier: 'Tier 2', plan: 'MAX', minPlan: 'max', premium: true, tests: [] },
            { slug: 'pack-9', title: 'Pack 9', tier: 'Tier 2', plan: 'MAX', minPlan: 'max', premium: true, tests: [] },
            { slug: 'pack-10', title: 'Pack 10', tier: 'Tier 2', plan: 'MAX', minPlan: 'max', premium: true, tests: [] },
            { slug: 'pack-11', title: 'Pack 11', tier: 'Tier 3', plan: 'ULTRA', minPlan: 'ultra', premium: true, tests: [] },
            { slug: 'pack-12', title: 'Pack 12', tier: 'Tier 3', plan: 'ULTRA', minPlan: 'ultra', premium: true, tests: [] },
            { slug: 'pack-13', title: 'Pack 13', tier: 'Tier 3', plan: 'ULTRA', minPlan: 'ultra', premium: true, tests: [] },
            { slug: 'pack-14', title: 'Pack 14', tier: 'Tier 3', plan: 'ULTRA', minPlan: 'ultra', premium: true, tests: [] },
            { slug: 'pack-1', title: 'Pack 1', tier: 'Tier 1', plan: 'MAX', premium: true, tests: [
                { source: 'Full Reading Test 9', tags: ['Matching Information', 'Multiple Choice', 'Summary Completion'], href: '/full-tests/reading/test-5', premium: true },
                { source: 'Full Reading Test 11', tags: ['Matching Headings', 'True False Not Given', 'Summary Completion'], href: '/full-tests/reading/test-6', premium: true }
            ] },
            { slug: 'pack-2', title: 'Pack 2', tier: 'Tier 1', plan: 'MAX', premium: true, tests: [] },
            { slug: 'pack-3', title: 'Pack 3', tier: 'Tier 1', plan: 'MAX', premium: true, tests: [] }
        ],
        listening: [
            { slug: 'pack-5', title: 'Pack 5', tier: 'Tier 3', premium: true, tests: [] },
            { slug: 'pack-6', title: 'Pack 6', tier: 'Tier 3', premium: true, tests: [] },
            { slug: 'volume-7', title: 'Volume 7', tier: 'Tier 2', premium: true, tests: [ /* Volume 7 Listening Full Tests 1–8 are tests of the admin panel: listening-src/full.js */ ] },
            { slug: 'volume-9', title: 'Volume 9', tier: 'Tier 2', premium: true, tests: [ /* Volume 9 Listening Full Tests 1–8 are tests of the admin panel: listening-src/full.js */ ] },
            { slug: 'pack-1', title: 'Pack 1', tier: 'Tier 1', premium: true, tests: [] },
            { slug: 'pack-2', title: 'Pack 2', tier: 'Tier 1', premium: true, tests: [] },
            { slug: 'pack-3', title: 'Pack 3', tier: 'Tier 1', premium: true, tests: [] },
            { slug: 'pack-4', title: 'Pack 4', tier: 'Tier 1', premium: true, tests: [] }
        ],
        writing: [
            /* the tests of these packs are real tests in the admin panel (built in: writing-src) */
            { slug: 'writing-december-2026', title: 'Writing December 2026', tier: 'Tier 1', plan: 'STANDARD', premium: true, description: 'Writing tasks reported from real exams, 29 November – 22 December 2026', tests: [] },
            { slug: 'writing-november-2026', title: 'Writing November 2026', tier: 'Tier 1', plan: 'STANDARD', premium: true, description: 'Writing tasks reported from real exams, 30 October – 28 November 2026', tests: [] },
            { slug: 'writing-october-2026', title: 'Writing October 2026', tier: 'Tier 1', plan: 'STANDARD', premium: true, description: 'Writing tasks reported from real exams, 1 – 31 October 2026', tests: [] },
            { slug: 'writing-september-2026', title: 'Writing September 2026', tier: 'Tier 1', plan: 'STANDARD', premium: true, description: 'Writing tasks reported from real exams, 4 – 30 September 2026', tests: [] },
            { slug: 'writing-august-2026', title: 'Writing August 2026', tier: 'Tier 1', plan: 'STANDARD', premium: true, description: 'Writing tasks reported from real exams, 1 – 30 August 2026', tests: [] },
            { slug: 'writing-july-2026', title: 'Writing July 2026', tier: 'Tier 1', plan: 'STANDARD', premium: true, description: 'Writing tasks reported from real exams, 2 – 30 July 2026', tests: [] },
            { slug: 'writing-pack-1', title: 'Writing Pack 1', tier: 'Tier 1', plan: 'STANDARD', premium: true, tests: [] },
            { slug: '09_02-16_02', title: '09_02-16_02', tier: 'Tier 1', plan: 'MAX', premium: true, tests: [
                { number: 9, source: 'Focus Writing 09.02 - 16.02', tags: ['Agree Disagree', 'Line Graph'], href: '/practice/writing', premium: true },
                { number: 8, source: 'Focus Writing 09.02 - 16.02', tags: ['Agree Disagree', 'Bar Chart'], href: '/practice/writing', premium: true },
                { number: 7, source: 'Focus Writing 09.02 - 16.02', tags: ['Two Part', 'Table'], href: '/practice/writing', premium: true },
                { number: 6, source: 'Focus Writing 09.02 - 16.02', tags: ['Discussion', 'Bar Chart'], href: '/practice/writing', premium: true },
                { number: 5, source: 'Focus Writing 09.02 - 16.02', tags: ['Agree Disagree', 'Pie Chart'], href: '/practice/writing', premium: true },
                { number: 4, source: 'Focus Writing 09.02 - 16.02', tags: ['Agree Disagree', 'Map'], href: '/practice/writing', premium: true }
            ] }
        ],
        speaking: [
            /* the tests of these packs are real tests in the admin panel (built in: speaking-src/reports.js and topics.js) */
            { slug: 'speaking-december-2026', title: 'Speaking December 2026', tier: 'Tier 2', plan: 'MAX', premium: true, description: 'Speaking questions reported from real exams, December 2026', tests: [] },
            { slug: 'speaking-november-2026', title: 'Speaking November 2026', tier: 'Tier 2', plan: 'MAX', premium: true, description: 'Speaking questions reported from real exams, November 2026', tests: [] },
            { slug: 'speaking-october-2026', title: 'Speaking October 2026', tier: 'Tier 2', plan: 'MAX', premium: true, description: 'Speaking questions reported from real exams, October 2026', tests: [] },
            { slug: 'speaking-june-august-2026', title: 'Speaking June–August 2026', tier: 'Tier 2', plan: 'MAX', premium: true, description: 'Speaking questions reported from real exams, June–August 2026', tests: [] },
            { slug: 'speaking-may-2026', title: 'Speaking May 2026', tier: 'Tier 2', plan: 'MAX', premium: true, description: 'Speaking questions reported from real exams, May 2026', tests: [] },
            { slug: 'speaking-january-april-2026', title: 'Speaking January–April 2026', tier: 'Tier 2', plan: 'MAX', premium: true, description: 'Speaking questions reported from real exams, January–April 2026', tests: [] },
            { slug: 'jan-august', title: 'Jan-August', tier: 'Tier 3', plan: 'MAX', premium: true, tests: [] },
            { slug: 'sep-dec', title: 'Sep-Dec', tier: 'Tier 2', plan: 'MAX', premium: true, tests: [] }
        ]
    };

    window.IELTSX_FULL_TESTS = { skills: SKILLS, groups: GROUPS, packs: PACKS, description: DESC };
})();


