// What can go wrong in billing, and what Hardcount does: the one source.
// The Reliability page shows each case in full, with the rare case still
// left; Home shows the title and the one-line short answer.
import { doc } from '../site';

export const failures = [
  {
    id: 'charged-twice',
    title: 'A customer was charged twice for one invoice.',
    short: 'Each charge attempt carries a fixed ID (an idempotency key), so if it is sent again, Stripe treats it as the same charge, not a new one.',
    body: 'Hardcount charges a card for a top-up, or for an invoice you make by hand. Each charge attempt carries a fixed ID (an idempotency key), so if Hardcount resends that attempt, Stripe treats it as the same charge. Only one charge runs for an invoice at a time.',
    left: 'On an invoice you made, a charge can stay without a clear answer while you record a payment the customer made another way. If the card charge then succeeds, the customer has paid twice. Hardcount flags the second payment for you to refund.',
    link: { label: 'How card payments are handled', href: doc('payments.md') },
  },
  {
    id: 'paid-but-failed',
    title: 'Stripe took the money, but our system says the payment failed.',
    short: 'When Stripe’s answer is unclear, the payment is marked “unknown”, not “failed”, and nothing more is charged until Hardcount has checked with Stripe.',
    body: 'When Stripe’s answer is unclear, Hardcount marks the payment “unknown”, not “failed”, and charges nothing more until it has checked with Stripe.',
    left: 'Hardcount asks Stripe on its next billing run, usually within about an hour, and the payment reads “unknown” until then. If Stripe cannot show the payment, for example because your Stripe key was revoked, it stays “unknown” and nothing charges the invoice until you fix the connection.',
    link: { label: 'How card payments are handled', href: doc('payments.md') },
  },
  {
    id: 'billed-twice',
    title: 'The billing job ran twice and sent two invoices.',
    short: 'A billing period can be closed only once; the database refuses a second invoice.',
    body: 'Each billing period can be closed only once, so a second run finds it closed and stops. The database also refuses a duplicate invoice for the same period.',
    left: null,
    link: { label: 'The design record', href: '/docs/internals/decisions/115-one-closer-for-the-billing-period/' },
  },
];
