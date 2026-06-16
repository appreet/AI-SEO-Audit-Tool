import { PageData, SeoCheck } from './types';

export function runSeoChecks(pageData: PageData): SeoCheck[] {
  const checks: SeoCheck[] = [];

  checks.push({
    name: 'Title Tag',
    passed: pageData.title.length > 0 && pageData.title.length <= 60,
    message: pageData.title.length === 0
      ? 'Missing title tag'
      : pageData.title.length > 60
      ? `Title too long (${pageData.title.length} chars)`
      : 'Title length is good',
    severity: 'high',
  });

  checks.push({
    name: 'Meta Description',
    passed: pageData.metaDescription.length >= 50 && pageData.metaDescription.length <= 160,
    message: pageData.metaDescription
      ? `Length: ${pageData.metaDescription.length} chars`
      : 'Missing meta description',
    severity: 'high',
  });

  checks.push({
    name: 'H1 Tag',
    passed: pageData.h1Count === 1,
    message: pageData.h1Count === 0
      ? 'No H1 found'
      : pageData.h1Count > 1
      ? `Multiple H1 tags found (${pageData.h1Count})`
      : 'Single H1 tag - good',
    severity: 'medium',
  });

  checks.push({
    name: 'Image Alt Text',
    passed: pageData.imagesWithoutAlt === 0,
    message: `${pageData.imagesWithoutAlt}/${pageData.totalImages} images missing alt text`,
    severity: 'low',
  });
  checks.push({
    name: 'HTTPS',
    passed: pageData.isHttps,
    message: pageData.isHttps ? 'Site uses HTTPS' : 'Site is not using HTTPS - this hurts SEO and trust',
    severity: 'high',
  });

  checks.push({
    name: 'Mobile Viewport',
    passed: pageData.hasViewport,
    message: pageData.hasViewport ? 'Viewport meta tag present' : 'Missing viewport meta tag - page may not be mobile-friendly',
    severity: 'high',
  });

  checks.push({
    name: 'Open Graph Title',
    passed: pageData.hasOgTitle,
    message: pageData.hasOgTitle ? 'og:title present' : 'Missing og:title - social shares will look poor',
    severity: 'low',
  });

  checks.push({
    name: 'Open Graph Image',
    passed: pageData.hasOgImage,
    message: pageData.hasOgImage ? 'og:image present' : 'Missing og:image - no preview image on social shares',
    severity: 'low',
  });

  return checks;
}