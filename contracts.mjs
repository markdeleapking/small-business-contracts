// Short contracts for small businesses, as plain text. No dependencies: runs in Node 18 or later and in the browser.
// The live version with a form is https://cloudverg.com/tools/contract-maker/
export const CT_KINDS = [['service', 'Service agreement'], ['design', 'Freelance design contract'], ['photo', 'Photography contract'], ['cleaning', 'Cleaning service contract'], ['consulting', 'Consulting agreement'], ['assistant', 'Virtual assistant contract'], ['social', 'Social media management contract'], ['event', 'DJ and event music contract'], ['repair', 'Home repair contract'], ['confidential', 'Confidentiality agreement']];
/** A first list of work for each trade. People change it; it is there so the page never starts empty. */
export const CT_WORK = {
  design: 'A logo in color and in black and white\nTwo first ideas to choose from\nA one-page guide with colors and fonts\nFinal files for print and web',
  photo: 'Photos at one place, for up to three hours\nAt least 40 edited photos in full size\nA private online album to view and download them',
  cleaning: 'Vacuum and mop all floors\nClean the kitchen and wipe the counters\nClean the bathrooms and restock paper\nEmpty all bins',
  consulting: 'Talk to the people who do the work, up to six interviews\nRead the reports and numbers you share\nA written report with what to do first\nOne meeting to go through it',
  assistant: 'Answer email and keep the inbox in order\nPlan meetings and send the invitations\nBook travel within the limits you set\nA short note every Friday with what is done and what is open',
  social: 'A plan of posts for each month\nThree posts a week on two networks\nAnswer comments and messages on working days\nA one-page report at the end of each month',
  event: 'Music for up to five hours\nSpeakers, mixer and one wireless microphone\nSetting up before the guests arrive and packing up after\nA talk before the day about songs to play and songs to leave out',
  repair: 'Take out the old kitchen counter\nFit the new counter and the sink\nConnect the water and check it for leaks\nTake the old parts away',
};
/** The terms that belong to one trade only. Trades that go on every month have no planned end. */
const CT_OPEN_END = ['assistant', 'social'];
const CT_TERMS = {
  consulting: (us, client) => [
    ['Advice and decisions', `${us} gives honest advice based on the facts they are shown. ${client} decides what to do with it. No result is promised that depends on others.`],
    ['What the client gives', `${client} gives ${us} the documents and the people the work needs. If they come late, the end date moves by the same number of days.`],
    ['Who owns the report', `Reports and plans made for this work belong to ${client} once they are paid in full. ${us} keeps their general methods and know-how.`],
    ['Confidential', 'Each side keeps what it learns about the other private, during the work and after it.'],
  ],
  assistant: (us, client) => [
    ['Access and passwords', `${client} gives ${us} their own sign-in wherever that is possible. Passwords are never sent by email or chat. All access ends on the day this agreement ends.`],
    ['Spending', `${us} spends money for ${client} only after a yes in writing, and sends the receipt the same week.`],
    ['Confidential', `${us} keeps everything they see in the work private, during the work and after it.`],
    ['Time off', 'Either side tells the other at least a week before planned time off. Work that cannot wait is agreed on before it starts.'],
  ],
  social: (us, client) => [
    ['Saying yes to posts', `${client} sees each post before it goes out and answers within two working days. A post without a yes is not published.`],
    ['Accounts', `The accounts, the followers and the pages belong to ${client}. ${us} gets access as a manager and gives it back when this agreement ends.`],
    ['Ads', `Money for ads is not part of the price. ${client} pays the networks directly.`],
    ['Pictures and texts', `${client} may use the finished posts once they are paid. ${us} uses only pictures and music they are allowed to use.`],
  ],
  event: (us, client) => [
    ['If it runs longer', `Extra time is possible if ${us} is free. The price for each extra hour is agreed on before the hour starts.`],
    ['The place', `${client} makes sure there is a dry spot, safe power and a way to bring the equipment in at least two hours before the start.`],
    ['If something breaks', `Whoever breaks equipment pays for the repair. ${us} brings what is needed to go on if one part fails.`],
  ],
  repair: (us, client) => [
    ['Materials', `The price covers the materials in the list above. Anything else is bought only after ${client} says yes in writing, and the receipt comes with the invoice.`],
    ['Surprises behind the wall', `If ${us} finds a problem nobody could see before, they stop, show it to ${client} and give a price for it. The work goes on after a yes in writing.`],
    ['Permits', `${us} says before the start if the work needs a permit, and both agree who asks for it.`],
    ['Putting it right', `${us} leaves the place clean. If their own work has a fault, they repair it for free when ${client} tells them within 30 days.`],
  ],
};
export const ctStartLabel = (kind) => (kind === 'photo' ? 'Day of the photos' : kind === 'cleaning' ? 'First visit' : kind === 'event' ? 'Day of the event' : 'Work starts');
export const CT_EMPTY = { deposit: '[the booking payment]', visits: '[the day and time of each visit]', us: '[Your name or company]', client: '[Name of the client]', work: '[What you do for the client]', price: '[The price]', start: '[the start date]', end: '[the end date]', purpose: '[what you will work on together]' };
const CT_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ctOne = (v, max) => String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, max);
const ctInt = (v, lo, hi, def) => { const n = parseInt(v, 10); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : def; };
const ctCount = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/** 2027-01-31 as January 31, 2027. Anything else stays as it is. */
export function ctDate(v) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || '');
  if (!m) return ctOne(v, 60);
  const month = CT_MONTHS[Number(m[2]) - 1];
  return month ? `${month} ${Number(m[3])}, ${m[1]}` : '';
}

/** The agreement as blocks: h a heading, p a paragraph, li a point. left counts the blanks still open. */
export function ctBuild(x) {
  const kind = CT_KINDS.some(([k]) => k === x.kind) ? x.kind : 'service';
  const us = ctOne(x.us, 120) || CT_EMPTY.us;
  const client = ctOne(x.client, 120) || CT_EMPTY.client;
  const phrase = (v, max) => ctOne(v, max).replace(/[.\s]+$/, '');
  const b = [['p', `This agreement is between ${us} and ${client}.`]];
  if (kind !== 'confidential') {
    const start = ctDate(x.start) || CT_EMPTY.start;
    const work = String(x.work || '').split('\n').map((l) => ctOne(l, 400)).filter(Boolean).slice(0, 30);
    b.push(['h', 'The work']);
    if (work.length > 1) for (const w of work) b.push(['li', w]);
    else b.push(['p', work[0] || CT_EMPTY.work]);
    b.push(['h', 'Price and payment'], ['p', `${phrase(x.price, 160) || CT_EMPTY.price}, paid within ${ctCount(ctInt(x.pay, 1, 120, 14), 'day', 'days')} of each invoice.`]);
    if (kind === 'photo' || kind === 'event') b.push(['h', 'Booking payment'], ['p', `${client} pays ${phrase(x.deposit, 120) || CT_EMPTY.deposit} to hold the date. It is part of the price. If ${client} cancels, ${us} keeps it. If ${us} cannot come, everything paid is returned.`]);
    if (kind === 'photo') {
      b.push(['h', 'The day and the photos'], ['p', `The photos are taken on ${start}. ${client} gets the finished photos within ${ctCount(ctInt(x.deliver, 1, 180, 21), 'day', 'days')} after that.`]);
      b.push(['h', 'Using the photos'], ['p', `${us} keeps the copyright. ${client} may print, post and share the photos, and may not sell them. ${us} may show them as examples of their work, unless ${client} says no in writing.`]);
    } else if (kind === 'cleaning') {
      b.push(['h', 'Visits'], ['p', `Visits are ${phrase(x.visits, 160) || CT_EMPTY.visits}. The first one is on ${start}, and they go on until one side ends this agreement.`]);
      b.push(['h', 'Moving a visit'], ['p', `Either side can move a visit for free up to ${ctCount(ctInt(x.cancel, 1, 168, 24), 'hour', 'hours')} before it. If ${client} cancels later than that, the visit is paid as planned.`]);
      b.push(['h', 'Supplies and keys'], ['p', `${us} brings the cleaning supplies. Keys and door codes are used only for the visits and are given back when this agreement ends.`]);
      b.push(['h', 'If something breaks'], ['p', `${us} tells ${client} the same day, and both agree how to put it right.`]);
    } else if (kind === 'event') b.push(['h', 'The day'], ['p', `The event is on ${start}.`]);
    else if (CT_OPEN_END.includes(kind)) b.push(['h', 'Dates'], ['p', `Work starts on ${start} and goes on until one side ends this agreement.`]);
    else b.push(['h', 'Dates'], ['p', `Work starts on ${start} and is planned to end on ${ctDate(x.end) || CT_EMPTY.end}.`]);
    for (const [h, t] of CT_TERMS[kind]?.(us, client) || []) b.push(['h', h], ['p', t]);
    if (kind === 'design') {
      b.push(['h', 'Changes'], ['p', `The price includes ${ctCount(ctInt(x.rounds, 0, 20, 2), 'round', 'rounds')} of changes. Another round, or work outside this agreement, gets its own price, agreed in writing before it starts.`]);
      b.push(['h', 'What the client sends'], ['p', `${client} sends the texts and pictures the work needs. If they come late, the end date moves by the same number of days.`]);
      b.push(['h', 'Who owns the design'], ['p', `The finished design belongs to ${client} once it is paid in full. Ideas that were not chosen stay with ${us}, who may show the finished design as an example of their work.`]);
    } else b.push(['h', 'Changes'], ['p', 'Work outside this agreement gets its own price, agreed in writing before it starts.']);
    b.push(['h', 'Ending it'], ['p', `Either side can end this agreement in writing, ${ctCount(ctInt(x.notice, 1, 180, 14), 'day', 'days')} ahead. Work done until that day is paid.`]);
  } else {
    b.push(['h', 'Why'], ['p', `We talk about ${phrase(x.purpose, 300) || CT_EMPTY.purpose}, and share information that is not public.`]);
    b.push(['h', 'What stays confidential'], ['p', 'Everything one side marks as confidential, or that is clearly meant to be. Not what is already public, or what the other side knew before.']);
    b.push(['h', 'What each side promises'], ['li', 'To use the information only for this purpose.'], ['li', 'To show it only to people who need it for this work and who keep it confidential too.'], ['li', 'To give it back or delete it when the other side asks.']);
    b.push(['h', 'How long'], ['p', `This lasts for ${ctCount(ctInt(x.years, 1, 20, 2), 'year', 'years')} from the day it is signed.`]);
  }
  const left = Object.values(CT_EMPTY).filter((m) => b.some(([, t]) => t.includes(m))).length;
  return { kind, title: CT_KINDS.find(([k]) => k === kind)[1], us, client, blocks: b, left };
}

/** The text to copy. VergSign reads "# " as a heading and "- " as a point. */
export function ctPlain(r) {
  return r.blocks.map(([t, s]) => (t === 'h' ? `\n# ${s}\n` : t === 'li' ? `- ${s}` : s)).join('\n').trim();
}

/** A sentence cut at its open blanks, as [text, isBlank] pairs, so both sides can mark them. */
export function ctParts(s) {
  const out = [];
  let rest = s;
  while (rest) {
    let at = -1, hit = '';
    for (const m of Object.values(CT_EMPTY)) {
      const i = rest.indexOf(m);
      if (i >= 0 && (at < 0 || i < at)) { at = i; hit = m; }
    }
    if (at < 0) { out.push([rest, false]); break; }
    if (at) out.push([rest.slice(0, at), false]);
    out.push([hit.slice(1, -1), true]);
    rest = rest.slice(at + hit.length);
  }
  return out;
}

export const ctLeft = (n) => (n ? `${ctCount(n, 'blank', 'blanks')} left to fill in` : 'Ready to copy, print or send');
