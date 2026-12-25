import type { Lead } from './triage';
// Invented customers and an invented company. The sorting and replies were written by an AI model (Claude) ahead of time and saved here.
export const SAMPLES: Lead[] = [
  { id: 's1', name: 'Dana Whitlock', contact: 'dana@example.com', received: '8:04 AM', text: "AC quit last night and it's already 84 in the house. My mom is staying with us and she's 81. Unit is running but the air is warm. 2210 Alder Ct. Can anyone come today?",
    triage: { kind: 'Repair', urgency: 'Today', source: 'saved', why: 'No cooling, with an 81-year-old in a hot house. The unit still runs, so it may be a refrigerant or compressor fault.', missing: ['Phone number for the technician'],
      draft: "Hi Dana, thanks for letting us know, and I'm sorry you're dealing with this with your mom there. We're checking today's schedule for the earliest technician and will confirm a time with you shortly.\n\nPlease switch the system off at the thermostat for now, since running it warm can strain the compressor. What's the best phone number for the technician to reach you?\n\nCanyon Air front desk" } },
  { id: 's2', name: 'Marcus Bell', contact: 'marcus@example.com', received: '8:31 AM', text: 'Looking for a ballpark on replacing a 3 ton unit, house is about 1,600 sq ft, built 1994. Not in a hurry, comparing a few companies.',
    triage: { kind: 'Quote', urgency: 'No rush', source: 'saved', why: 'Shopping around for a replacement. Gave the size and age, so a site visit is the natural next step.', missing: ['Service address', 'Photo of the current unit label'],
      draft: "Hi Marcus, thanks for the details. The right price depends on the ductwork and electrical as much as the unit, so I'd rather not guess and be wrong.\n\nCould you send your address and a photo of the label on the outdoor unit? With those we can set up a visit and give you a written quote to compare.\n\nCanyon Air front desk" } },
  { id: 's3', name: 'Priya Raman', contact: 'priya@example.com', received: '9:12 AM', text: "Your tech was here Tuesday for the leak and it's dripping again in the same spot. I paid for this already. Pretty frustrated.",
    triage: { kind: 'Complaint', urgency: 'Today', source: 'saved', why: 'Repeat of a paid repair from Tuesday. The owner should see this before anyone replies about cost.', missing: ['Photo of the drip'],
      draft: "Hi Priya, I'm sorry. You paid for that to be fixed and it should have stayed fixed. I've passed this to the owner, who will review Tuesday's visit and call you today.\n\nIf you can, put a towel or pan under the drip and send us a photo of the spot so we arrive with the right parts.\n\nCanyon Air front desk" } },
  { id: 's4', name: 'Owen Castillo', contact: 'owen@example.com', received: '9:40 AM', text: 'Hey I have the tune up Thursday at 10, can we push it to Friday afternoon instead?',
    triage: { kind: 'Booking change', urgency: 'This week', source: 'saved', why: 'Wants to move an existing visit from Thursday 10 AM to Friday afternoon.', missing: [],
      draft: "Hi Owen, no problem. I'm checking Friday afternoon for your tune-up and will confirm a time. Your Thursday 10 AM slot stays yours until then.\n\nCanyon Air front desk" } },
  { id: 's5', name: 'RankFast Growth', contact: 'hello@example.com', received: '10:02 AM', text: 'We can get your business to #1 on Google with 500 quality backlinks. Reply YES for pricing.',
    triage: { kind: 'Spam', urgency: 'No rush', source: 'saved', why: 'Bulk sales pitch, not a customer. No reply drafted.', missing: [], draft: '' } },
];
