import { describe, expect, it } from 'vitest';
import { isSpotPublished } from './spot-publication';

describe('scheduled spot visibility', () => {
  it('keeps Takahashi published through Dec 26 JST', () => {
    expect(isSpotPublished('motsuyaki-takahashi', new Date('2026-12-26T23:59:59.999+09:00'))).toBe(true);
  });
  it('hides Takahashi starting exactly Dec 27 JST', () => {
    expect(isSpotPublished('motsuyaki-takahashi', new Date('2026-12-27T00:00:00+09:00'))).toBe(false);
    expect(isSpotPublished('motsuyaki-takahashi', new Date('2027-01-01T00:00:00+09:00'))).toBe(false);
  });
  it('leaves all other slugs unaffected', () => {
    expect(isSpotPublished('yakitori-to-ramen-ayumu', new Date('2026-12-27T00:00:00+09:00'))).toBe(true);
  });
});
