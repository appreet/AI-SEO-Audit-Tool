// seoChecks.test.ts
import { runSeoChecks } from './seoChecks';

describe('runSeoChecks', () => {
  it('flags missing title', () => {
    const checks = runSeoChecks({ title: '', metaDescription: 'x'.repeat(100), h1Count: 1, imagesWithoutAlt: 0, totalImages: 5 } as any);
    const titleCheck = checks.find(c => c.name === 'Title Tag');
    expect(titleCheck?.passed).toBe(false);
    expect(titleCheck?.message).toBe('Missing title tag');
  });

  it('passes a well-optimized title', () => {
    const checks = runSeoChecks({ title: 'Good Title', metaDescription: 'x'.repeat(100), h1Count: 1, imagesWithoutAlt: 0, totalImages: 5 } as any);
    const titleCheck = checks.find(c => c.name === 'Title Tag');
    expect(titleCheck?.passed).toBe(true);
  });

  it('flags multiple H1 tags', () => {
    const checks = runSeoChecks({ title: 'Title', metaDescription: 'x'.repeat(100), h1Count: 3, imagesWithoutAlt: 0, totalImages: 5 } as any);
    const h1Check = checks.find(c => c.name === 'H1 Tag');
    expect(h1Check?.passed).toBe(false);
  });
});