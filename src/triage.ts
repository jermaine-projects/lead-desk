export type Kind = 'Repair' | 'Quote' | 'Booking change' | 'Complaint' | 'Spam';
export type Urgency = 'Today' | 'This week' | 'No rush';
export interface Triage { kind: Kind; urgency: Urgency; why: string; missing: string[]; draft: string; source: 'saved' | 'rules' }
export interface Lead { id: string; name: string; contact: string; received: string; text: string; triage: Triage }

const has = (t: string, ...w: string[]) => w.find(x => new RegExp(`\\b${x}\\b`, 'i').test(t));

/** Free, local stand-in for the model. Used only for messages typed into the demo. */
export function triage(name: string, text: string): Triage {
  const first = name.trim().split(/\s+/)[0] || 'there';
  const spam = has(text, 'seo', 'backlinks', 'crypto', 'guest post', 'rank your');
  const bad = has(text, 'refund', 'unhappy', 'worse', 'complaint', 'still broken', 'came back');
  const move = has(text, 'reschedule', 'cancel', 'move my', 'change my');
  const quote = has(text, 'quote', 'estimate', 'price', 'cost', 'how much', 'install', 'replace');
  const danger = has(text, 'gas', 'smoke', 'burning', 'sparks', 'carbon monoxide');
  const hot = has(text, 'no heat', 'no cooling', 'no air', 'not cooling', 'not working', 'stopped', 'leak', 'leaking', 'baby', 'elderly', 'today', 'asap', 'emergency');
  const kind: Kind = spam ? 'Spam' : bad ? 'Complaint' : move ? 'Booking change' : quote && !danger && !hot ? 'Quote' : 'Repair';
  const urgency: Urgency = spam ? 'No rush' : danger || hot || bad ? 'Today' : quote ? 'No rush' : 'This week';
  const missing: string[] = [];
  if (!spam) {
    if (!/\d{2,5}\s+\w+.*\b(st|street|ave|avenue|rd|road|dr|drive|ln|lane|blvd|way|ct)\b/i.test(text)) missing.push('Service address');
    if (!has(text, 'morning', 'afternoon', 'evening', 'today', 'tomorrow', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday')) missing.push('Best time to visit');
  }
  const word = danger ?? bad ?? hot ?? move ?? quote ?? spam;
  const ask = missing.length ? ` Could you send us your ${missing.map(m => m.toLowerCase()).join(' and ')}?` : '';
  const lead = danger ? 'If you smell gas or see smoke, please leave the building and call 911 or your gas company first.'
    : { Repair: 'Sorry the system is giving you trouble. We can send a technician to take a look.', Quote: 'Happy to put a quote together for you.', 'Booking change': 'No problem, we can change that visit.', Complaint: "I'm sorry the last visit didn't fix this. The owner will look at it personally.", Spam: '' }[kind];
  return { kind, urgency, missing, source: 'rules', why: word ? `The message mentions "${word.toLowerCase()}".` : 'No strong signal, so it is treated as a normal service request.',
    draft: spam ? '' : `Hi ${first}, thanks for reaching out to Canyon Air. ${lead}${ask}\n\nCanyon Air front desk` };
}
