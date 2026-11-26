import type { EliasBook, EliasLetter, EliasSocialLink } from './components/ui/elias-author-hero'

export const BOOKS: EliasBook[] = [
  {
    label: '01 / A field guide to a quieter life',
    title: 'A More Intentional Life',
    coverLines: ['A more', 'inten-', 'tional', 'life'],
    topics: ['Ideas', 'Behavior', 'Life'],
    art: 'sunrise',
    colors: { cover: '#f8dccb', type: '#171412', spine: '#ff9f80' },
    chapter: 'Chapter one',
    chapterTitle: 'The quiet hours',
    text: 'The quiet hours are where we decide who we become. Not in the meetings we fill, but in the unclaimed minutes between them, when no one is asking anything of us at all.',
  },
  {
    label: '02 / Notes on attention and making',
    title: 'Deep Work, Light Life',
    coverLines: ['Deep', 'work,', 'light', 'life'],
    topics: ['Work', 'Focus', 'Craft'],
    art: 'lamp',
    colors: { cover: '#d3e3d2', type: '#171412', spine: '#8fb59a' },
    chapter: 'Chapter one',
    chapterTitle: 'Busy is not useful',
    text: 'Most of what fills a working day is motion, not progress. The work that matters rarely shouts; it waits for a quiet hour and a single, unbroken thought.',
  },
  {
    label: '03 / The practice of paying attention',
    title: 'Notes on Being Here',
    coverLines: ['Notes', 'on being', 'here'],
    topics: ['Attention', 'Presence', 'Habit'],
    art: 'path',
    colors: { cover: '#e2daf0', type: '#171412', spine: '#b4a6d8' },
    chapter: 'Chapter one',
    chapterTitle: 'The long walk home',
    text: 'Attention is the rarest form of generosity. To give it, we have to put something down first: the phone, the plan, the small need to be somewhere else.',
  },
  {
    label: '04 / A small study of ordinary time',
    title: 'Small Days, Long Life',
    coverLines: ['Small', 'days,', 'long', 'life'],
    topics: ['Time', 'Habit', 'Meaning'],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#171412', spine: '#a3c8de' },
    chapter: 'Chapter one',
    chapterTitle: 'One honest page',
    text: 'A life is made of ordinary days. Change what one of them holds, one honest page, one slow meal, one call returned, and the years begin to follow.',
  },
]

export const LETTER: EliasLetter = {
  eyebrow: 'A letter to tomorrow',
  greeting: 'Dear tomorrow,',
  stamp: 'Seal & send',
  postmark: 'Tomorrow',
  seal: 'E',
  sealing: 'Sealed for tomorrow',
  counter: 'Letter',
  messages: [
    'I will put my phone in the drawer and finish one thing I care about.',
    'I will take the long walk home and listen more than I speak.',
    'I will write one honest page before I open my inbox.',
    'I will say no to one meeting and yes to one quiet hour.',
  ],
}

export const SOCIAL_LINKS: EliasSocialLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Twitter', href: 'https://twitter.com/' },
  { label: 'Instagram', href: 'https://www.instagram.com/' },
]

export interface Essay {
  title: string
  date: string
  readTime: string
  category: string
  text: string
}

export const ESSAYS: Essay[] = [
  {
    title: 'The Architecture of an Unhurried Morning',
    date: '12.04.24',
    readTime: '6 min read',
    category: 'On attention',
    text: 'A morning does not need to be optimized. It needs a little room. Before the day starts asking for your attention, there is a brief chance to decide where that attention belongs. A glass of water. The window open. A page written without an audience. These are not productivity tricks. They are small ways of being present for the life already happening around you.',
  },
  {
    title: 'Why Deep Work Feels Awkward at First',
    date: '28.03.24',
    readTime: '8 min read',
    category: 'On modern work',
    text: 'Quiet can feel unproductive when we have learned to measure a day by its interruptions. The first hour without a tab to switch to is often uncomfortable. That discomfort is not a sign that the work is wrong. It is the mind remembering a different rhythm. Stay with one question long enough and the edges begin to soften. What remains is the rare pleasure of making something with your whole attention.',
  },
  {
    title: 'Notes from a Year Without Notifications',
    date: '07.02.24',
    readTime: '5 min read',
    category: 'Field notes',
    text: 'I thought I would miss the alerts. What I missed, at first, was the little reassurance of being needed. Then the phone became quieter, and so did the spaces between thoughts. I read longer chapters. I finished conversations. I learned that most things can wait until I am ready to meet them, and that readiness is a kind of care.',
  },
  {
    title: 'Small Rituals That Hold a Week Together',
    date: '19.01.24',
    readTime: '7 min read',
    category: 'On ordinary days',
    text: 'A ritual does not have to be sacred to make a day feel held. It can be the same cup at the same window, a walk after lunch, or a call made before the week gets away from you. Repetition gives our attention somewhere to land. In that small return, the days stop feeling like a row of separate tasks and begin to feel like a life.',
  },
]
