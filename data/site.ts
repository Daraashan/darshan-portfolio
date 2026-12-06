// Everything you'd want to edit on the site lives here.

export const experience = [
  { role: 'Growth', company: 'Pazy', dates: 'Sep 2025 – now' },
  { role: 'Founding SDR', company: 'DevDynamics', dates: 'Jul 2024 – Sep 2025' },
  { role: 'Sales & Marketing Intern', company: 'Exotel', dates: 'Feb 2024 – Jul 2024' },
]

// "Automations" page: chores I used to do by hand, and what runs them now.
// First draft from what I know of your work. Edit the wording so it sounds like you.
export const automations = [
  {
    title: 'Calling back every new lead',
    before: 'Meta leads landed in a sheet and waited for someone to get free and dial. Half of them had gone cold by then.',
    after: 'Leads land in Marg, our in-house CRM, and an AI voice agent calls back within minutes, qualifies, and books the demo on an AE\'s calendar.',
    builtWith: ['Marg', 'Bolna', 'HubSpot'],
    href: '/work/lead-to-demo',
  },
  {
    title: 'Answering "where are we at?"',
    before: 'Every time someone asked how the month was going, I opened each AE\'s tab in the demo tracker and counted demos, no-shows and deals by hand.',
    after: 'A Claude skill reads the tracker and replies in seconds: demos, deals, pace against target, and how we compare to the same day last month.',
    builtWith: ['Claude skill', 'Demo tracker'],
  },
  {
    title: 'Making ad creatives',
    before: 'Every new Meta ad meant writing a brief, waiting on a designer, then a round or two of fixes.',
    after: 'A one-line brief becomes an on-brand 1080×1080 creative in Pazy\'s design system, ready to test the same day.',
    builtWith: ['Claude skill', 'Meta Ads'],
  },
]

// Growth reading list. These are well-known picks to start from: swap in what actually shaped you.
export const reading = [
  { title: 'Predictable Revenue', author: 'Aaron Ross', type: 'Book', why: 'The outbound machine, written down. Basically my first job.' },
  { title: 'Obviously Awesome', author: 'April Dunford', type: 'Book', why: 'Positioning first, messaging second. Fixes most "bad copy".' },
  { title: 'The Mom Test', author: 'Rob Fitzpatrick', type: 'Book', why: 'How to ask questions people can\'t lie to you about.' },
  { title: 'Lenny\'s Newsletter', author: 'Lenny Rachitsky', type: 'Newsletter', why: 'Real growth numbers from real companies, every week.' },
  { title: '30 Minutes to President\'s Club', author: 'Armand Farrokh & Nick Cegelski', type: 'Podcast', why: 'Tactical sales, no fluff. Steal one idea per episode.' },
]

export const photos = ['/photos/1.jpeg', '/photos/2.jpeg', '/photos/3.jpeg', '/photos/4.jpeg', '/photos/5.jpeg']

export const recs = [
  { type: 'Film', title: 'Good Will Hunting', meta: 'Gus Van Sant · 1997', quotes: [
    "It's not your fault.",
    "You're not perfect, sport. And let me save you the suspense: this girl you met, she isn't perfect either.",
    'Some people can\'t believe in themselves until someone else believes in them first.',
    'Do you like apples? Well I got her number. How do you like them apples?',
  ] },
  { type: 'Song', title: "I Forgot More Than You'll Ever Know", meta: 'Bob Dylan', quotes: [
    "I forgot more than you'll ever know about her.",
    "You think you know her but you don't know a thing.",
    "The memories I've lost outweigh all you've found.",
  ] },
  { type: 'Book', title: 'Steve Jobs', meta: 'Walter Isaacson', quotes: [
    'Stay hungry, stay foolish.',
    'Creativity is just connecting things.',
    'People who are crazy enough to think they can change the world are the ones who do.',
    'Real artists ship.',
    'The journey is the reward.',
  ] },
]

// /now page. Bump `updated` whenever you edit it.
export const now = {
  updated: '2026-12-06',
  items: [
    { label: 'Working on', title: 'Growth at Pazy', note: 'Keeping the lead-to-demo machine fed and fast.' },
    { label: 'Building on the side', title: 'This site, and more Claude skills', note: 'Tokens are for spending.' },
  ],
}
