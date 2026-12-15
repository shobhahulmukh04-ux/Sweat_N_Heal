import test from 'node:test';
import assert from 'node:assert/strict';
import { DAY_PASS_INFO, PRICING_PLANS, SITE_CONFIG, TRANSFORMATIONS } from './config/site.ts';
import { LOCATIONS } from './config/location-data.ts';
import { BLOG_ARTICLES } from './config/blog-data.ts';

test('Verified Sweat N Heal brand facts and pricing match specification verbatim', () => {
  assert.equal(SITE_CONFIG.brandName, 'Sweat N Heal');
  assert.equal(SITE_CONFIG.legalName, 'Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio');
  assert.equal(SITE_CONFIG.domain, 'https://www.sweatnheal.in');
  assert.equal(SITE_CONFIG.email, 'dr.siddhesh@sweatnheal.in');

  const prices = Object.fromEntries(PRICING_PLANS.map((p) => [p.id, p.price]));
  assert.deepEqual(prices, {
    monthly: 3500,
    quarterly: 9000,
    'half-yearly': 15000,
    annual: 24000,
  });
  assert.equal(DAY_PASS_INFO.priceFormatted, 'Complimentary');
  assert.equal(DAY_PASS_INFO.provider, 'Direct Studio Desk');
});

test('Both Dahisar East studio wing pages and 3 journal guides exist with unique slugs and zero lorem ipsum', () => {
  assert.deepEqual(
    LOCATIONS.map((l) => l.slug),
    ['dahisar-east-strength-studio', 'dahisar-east-physio-rehab']
  );

  assert.deepEqual(
    BLOG_ARTICLES.map((b) => b.slug),
    [
      'physiotherapy-fitness-studio-dahisar-east-guide',
      'cardio-vs-weights-fat-loss',
      'first-day-at-gym-beginner',
    ]
  );

  for (const story of TRANSFORMATIONS) {
    assert.equal(story.illustrativeDemo, true);
  }

  const combinedCopy = JSON.stringify({ SITE_CONFIG, LOCATIONS, BLOG_ARTICLES }).toLowerCase();
  assert.equal(combinedCopy.includes('lorem ipsum'), false);
  assert.equal(combinedCopy.includes('guaranteed weight loss'), false);
});
