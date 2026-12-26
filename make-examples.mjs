// Writes the files in examples/ from the same text the tool uses.
import { writeFileSync } from 'node:fs';
import { CT_WORK, ctBuild } from './contracts.mjs';
import { toMarkdown } from './cli.mjs';

export const EXAMPLES = {
  'freelance-design': { kind: 'design', us: 'Brightstudio', client: 'Noor Bakery', work: CT_WORK.design, price: '$1,200, half now and half on delivery', start: '2027-01-11', end: '2027-02-05', rounds: 2 },
  photography: { kind: 'photo', us: 'Lena Moreau Photo', client: 'The Okafor family', work: CT_WORK.photo, price: '$650 for the session', start: '2027-02-14', deposit: '$150', deliver: 14 },
  'cleaning-service': { kind: 'cleaning', us: 'Clear Day Cleaning', client: 'Harbor Dental', work: CT_WORK.cleaning, price: '$180 for each visit', start: '2027-01-05', visits: 'every Tuesday from 6 to 9 in the evening', cancel: 24 },
  consulting: { kind: 'consulting', us: 'Amara Lindqvist', client: 'Harbor Dental', work: CT_WORK.consulting, price: '$4,800, half now and half with the report', start: '2027-01-18', end: '2027-02-12' },
  'virtual-assistant': { kind: 'assistant', us: 'Priya Nolan', client: 'Northgate IT', work: CT_WORK.assistant, price: '$900 a month for 20 hours', start: '2027-01-04' },
  'social-media': { kind: 'social', us: 'Tidewater Social', client: 'Noor Bakery', work: CT_WORK.social, price: '$1,100 a month', start: '2027-02-01' },
  'dj-event': { kind: 'event', us: 'DJ Marlow', client: 'The Okafor family', work: CT_WORK.event, price: '$950 for the evening', start: '2027-06-12', deposit: '$250' },
  'home-repair': { kind: 'repair', us: 'Fielding Repairs', client: 'Joan Whitaker', work: CT_WORK.repair, price: '$1,850, $700 at the start and the rest at the end', start: '2027-01-11', end: '2027-01-13' },
  service: { kind: 'service', us: 'Northgate IT', client: 'Harbor Dental', work: 'Set up ten laptops\nMove email to the new domain\nTrain the front desk', price: '$2,400 for the project', start: '2027-01-11', end: '2027-01-29' },
  confidentiality: { kind: 'confidential', us: 'Northgate IT', client: 'Harbor Dental', purpose: 'a new booking system', years: 2 },
};
export const exampleText = (name) => toMarkdown(ctBuild(EXAMPLES[name]));
if (process.argv[1]?.endsWith('make-examples.mjs')) for (const n of Object.keys(EXAMPLES)) writeFileSync(new URL(`./examples/${n}.md`, import.meta.url), exampleText(n));
