# Small business contracts

Five one-page contracts in plain English, and the small generator that writes them.

| Contract | Read it | Fill it in online |
|---|---|---|
| Freelance design | [freelance-design.md](examples/freelance-design.md) | [form](https://cloudverg.com/tools/contract-maker/freelance-design/) |
| Photography | [photography.md](examples/photography.md) | [form](https://cloudverg.com/tools/contract-maker/photography/) |
| Cleaning service | [cleaning-service.md](examples/cleaning-service.md) | [form](https://cloudverg.com/tools/contract-maker/cleaning-service/) |
| Service agreement | [service.md](examples/service.md) | [form](https://cloudverg.com/tools/contract-maker/) |
| Confidentiality agreement | [confidentiality.md](examples/confidentiality.md) | [form](https://cloudverg.com/tools/contract-maker/) |

The form is free, needs no account and keeps what you type in your browser.

## Write one from the command line

Node 18 or later. Nothing to install.

```bash
node cli.mjs photo --us "Lena Moreau Photo" --client "The Okafor family" \
  --price '$650 for the session' --start 2027-02-14 --deposit '$150'
```

It prints Markdown with lines to sign on. A blank you leave open stays visible in brackets, and the tool tells you how many are left.

| Option | Used in | Default |
|---|---|---|
| `--us`, `--client` | all | open blank |
| `--work "one;two;three"` | all but confidential | a list for the trade, open blank for service |
| `--price`, `--pay` (days to pay) | all but confidential | open blank, 14 |
| `--start`, `--end` | service, design | open blank |
| `--start` (first visit or day of the photos) | cleaning, photo | open blank |
| `--rounds` | design | 2 |
| `--deposit`, `--deliver` (days) | photo | open blank, 21 |
| `--visits`, `--cancel` (hours) | cleaning | open blank, 24 |
| `--notice` (days) | all but confidential | 14 |
| `--purpose`, `--years` | confidential | open blank, 2 |

## Use it in your own page

```js
import { ctBuild, ctPlain } from './contracts.mjs';

const contract = ctBuild({ kind: 'design', us: 'Brightstudio', client: 'Noor Bakery', price: '$1,200' });
console.log(ctPlain(contract), contract.left);
```

`contract.blocks` holds headings, paragraphs and list items, so you can render it any way you like. It is the same code that runs behind the [contract maker on CloudVerg](https://cloudverg.com/tools/contract-maker/).

## How the text is written

- Short sentences that both sides can read in two minutes.
- The points people argue about later come first: how many rounds of changes, who keeps the booking payment, who has the keys.
- Every number has a sensible default, and every open point stays visible.

Ideas for another trade are welcome as an issue. `npm test` checks that every example is complete.

MIT license. Made by [Mark DeLeap King](https://markdeleapking.com) at [CloudVerg](https://cloudverg.com).
