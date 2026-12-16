// Every dashboard picture and video on the site, in one place.
//
// A screenshot is two files in public/shots: <name>-light.png and
// <name>-dark.png, shown to match the reader's light or dark setting. A video
// is public/media/<name>.webm, narrated, with a still from it as
// <name>-poster.png and captions of its narration as <name>.vtt.
//
// `live: true` files are published and match the release in src/site.ts. The
// others render only when MEDIA_READY (src/site.ts) is true. Before flipping
// it, check each width and height against the file, and each alt text against
// what the picture shows.
import { MEDIA_READY } from '../site';

export type Shot = { name: string; w: number; h: number; alt: string; live: boolean };
export type Video = { name: string; w: number; h: number; label: string };

export const shots = {
  invoice: {
    name: 'invoice', w: 1952, h: 1356, live: true,
    alt: 'The lines of the demo invoice in the Hardcount dashboard: input, output and cache_read tokens for claude-sonnet-4.5, and input and output tokens for claude-haiku-4.5, each priced per 1M tokens, marked “Paid from prepaid credit” and showing the dates it covers. Each line also reads “canceled mid-period”, because the demo ends the customer’s plan to make the invoice at once. The subtotal is $5.73, $5.73 of credit is applied, and the amount due is $0.00.',
  },
  margin: {
    name: 'margin', w: 1286, h: 780, live: true,
    alt: 'The Margin card for a customer sent the demo’s usage, for the last invoiced period: $5.73 usage billed, $2.76 provider cost and 51.9% margin, with claude-sonnet-4.5 at 67.1% and claude-haiku-4.5 at 20.0%.',
  },
  pricing: {
    name: 'pricing', w: 1952, h: 962, live: true,
    alt: 'The usage prices of the AI API plan in the Hardcount dashboard: one row per Claude model and one column per token type (input, output, cache_read, cache_write_5m, cache_write_1h), each a price per 1M tokens, such as $3.00 input and $15.00 output for claude-sonnet-4.5.',
  },
  credit: {
    name: 'credit', w: 2080, h: 697, live: true,
    alt: 'A demo customer’s credit in the Hardcount dashboard: a $44.27 balance, from a $50.00 top-up on invoice HC-000001, less $5.73 applied to invoice HC-000002 for the dates it covers, with buttons to sell, grant and deduct credit.',
  },
} satisfies Record<string, Shot>;

export const videos = {
  walkthrough: { name: 'demo-walkthrough', w: 1280, h: 720, label: 'A narrated walkthrough, with captions: the quick start demo runs in a terminal, then the dashboard shows what it made.' },
} satisfies Record<string, Video>;

export const showShot = (s: Shot) => s.live || MEDIA_READY;
// The walkthrough video shows an earlier dashboard, so it stays hidden until
// it is recorded again.
export const showVideos = false;
