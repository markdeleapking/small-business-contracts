#!/usr/bin/env node
// node cli.mjs KIND --us "Your name" --client "Client" --price "$900" ... prints the contract as Markdown.
import { pathToFileURL } from 'node:url';
import { CT_KINDS, CT_WORK, ctBuild, ctLeft } from './contracts.mjs';

export function toMarkdown(r) {
  const lines = [`# ${r.title}`];
  let last = '';
  for (const [t, s] of r.blocks) {
    if (!(t === 'li' && last === 'li')) lines.push('');
    lines.push(t === 'h' ? `## ${s}` : t === 'li' ? `- ${s}` : s);
    last = t;
  }
  lines.push('', '| | ' + r.us + ' | ' + r.client + ' |', '|---|---|---|', '| Name | | |', '| Signature | | |', '| Date | | |');
  return lines.join('\n') + '\n';
}

function main(argv) {
  const kind = argv[0];
  if (!CT_KINDS.some(([k]) => k === kind)) {
    console.error('Usage: node cli.mjs KIND --us NAME --client NAME [--work "one;two"] [--price ..] [--start 2027-01-11] ...');
    console.error('Kinds: ' + CT_KINDS.map(([k, t]) => `${k} (${t})`).join(', '));
    return 2;
  }
  const x = { kind, work: CT_WORK[kind] || '' };
  for (let i = 1; i < argv.length; i += 2) {
    if (!argv[i].startsWith('--') || argv[i + 1] === undefined) { console.error(`No value for ${argv[i]}`); return 2; }
    const key = argv[i].slice(2);
    x[key] = key === 'work' ? argv[i + 1].split(';').map((w) => w.trim()).join('\n') : argv[i + 1];
  }
  const r = ctBuild(x);
  process.stdout.write(toMarkdown(r));
  if (r.left) console.error(ctLeft(r.left));
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = main(process.argv.slice(2));
