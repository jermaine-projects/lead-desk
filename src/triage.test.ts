import { describe, expect, it } from 'vitest';
import { triage } from './triage';
import { SAMPLES } from './samples';
describe('triage', () => {
  it('treats danger as a same-day repair and leads with safety', () => { const t = triage('Al Ruiz', 'I need a quote but I smell gas near the furnace'); expect(t.kind).toBe('Repair'); expect(t.urgency).toBe('Today'); expect(t.draft).toContain('911'); });
  it('sorts quotes as no rush', () => { const t = triage('B', 'How much to install a new unit?'); expect([t.kind, t.urgency]).toEqual(['Quote', 'No rush']); });
  it('puts complaints ahead of quotes', () => expect(triage('C', 'I want a refund, the price was wrong').kind).toBe('Complaint'));
  it('drafts nothing for spam', () => { const t = triage('D', 'Buy backlinks today'); expect(t.kind).toBe('Spam'); expect(t.draft).toBe(''); });
  it('asks only for what is missing', () => { expect(triage('E', 'Heater stopped, 14 Oak St, tomorrow morning works').missing).toEqual([]); expect(triage('E', 'Heater stopped').missing).toHaveLength(2); });
  it('matches whole words only', () => expect(triage('F', 'The gasket looks worn').urgency).toBe('This week'));
  it('handles a blank name', () => expect(triage(' ', 'hello').draft).toContain('Hi there'));
  it('sample ids are unique', () => expect(new Set(SAMPLES.map(s => s.id)).size).toBe(SAMPLES.length));
});
