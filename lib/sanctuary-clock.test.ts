import test from 'node:test';
import assert from 'node:assert/strict';
import { getMumbaiSanctuaryClock } from './sanctuary-clock';

test('getMumbaiSanctuaryClock reports open during Monday morning Dahisar East strength hours', () => {
  // 2026-04-06 is Monday; 02:30 UTC = 08:00 IST
  const state = getMumbaiSanctuaryClock(new Date('2026-04-06T02:30:00.000Z'));
  assert.equal(state.dayName, 'Mon');
  assert.equal(state.formattedTime, '08:00 IST');
  assert.equal(state.isOpen, true);
  assert.equal(state.recommendedShiftId, 'dawn');
  assert.match(state.statusLabel, /Until 23:00/);
});

test('getMumbaiSanctuaryClock reports Sunday closing at 13:00 IST', () => {
  // 2026-04-05 is Sunday; 08:30 UTC = 14:00 IST (closed)
  const closed = getMumbaiSanctuaryClock(new Date('2026-04-05T08:30:00.000Z'));
  assert.equal(closed.dayName, 'Sun');
  assert.equal(closed.formattedTime, '14:00 IST');
  assert.equal(closed.isOpen, false);
  assert.equal(closed.recommendedShiftId, 'midday');

  // 2026-04-05 03:30 UTC = 09:00 IST (open until 13:00)
  const open = getMumbaiSanctuaryClock(new Date('2026-04-05T03:30:00.000Z'));
  assert.equal(open.isOpen, true);
  assert.match(open.statusLabel, /Until 13:00/);
});

test('getMumbaiSanctuaryClock recommends evening track during 19:00 IST', () => {
  // 2026-04-07 Tuesday; 13:30 UTC = 19:00 IST
  const state = getMumbaiSanctuaryClock(new Date('2026-04-07T13:30:00.000Z'));
  assert.equal(state.formattedTime, '19:00 IST');
  assert.equal(state.isOpen, true);
  assert.equal(state.recommendedShiftId, 'sunset');
});
