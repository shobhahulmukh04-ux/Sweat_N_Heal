import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LOADOUT_PRESETS,
  OLYMPIC_BAR_KG,
  computeBarbellTotalKg,
  computeMembershipDailyValue,
} from './forge';

test('every Iron Forge preset platesPerSide matches its declared totalKg', () => {
  assert.equal(OLYMPIC_BAR_KG, 20);
  for (const preset of LOADOUT_PRESETS) {
    assert.equal(
      computeBarbellTotalKg(preset.platesPerSide),
      preset.totalKg,
      `Preset ${preset.id} totalKg mismatch`
    );
  }
});

test('computeMembershipDailyValue calculates exact daily costs and savings vs monthly ₹3,500', () => {
  const result = computeMembershipDailyValue(3500, [
    { id: 'monthly', name: 'Monthly', price: 3500, months: 1 },
    { id: 'quarterly', name: 'Quarterly', price: 9000, months: 3 },
    { id: 'half-yearly', name: 'Half-Yearly', price: 15000, months: 6 },
    { id: 'annual', name: 'Annual', price: 24000, months: 12 },
  ]);

  assert.equal(result[0].costPerDay, 117);
  assert.equal(result[0].savingsVsMonthly, 0);

  assert.equal(result[1].costPerDay, 100);
  assert.equal(result[1].savingsVsMonthly, 1500);
  assert.equal(result[1].savingsPercent, 14);

  assert.equal(result[2].costPerDay, 83);
  assert.equal(result[2].savingsVsMonthly, 6000);
  assert.equal(result[2].savingsPercent, 29);

  assert.equal(result[3].costPerDay, 67);
  assert.equal(result[3].savingsVsMonthly, 18000);
  assert.equal(result[3].savingsPercent, 43);
});
