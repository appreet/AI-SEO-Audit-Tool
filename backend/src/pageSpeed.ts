import axios from 'axios';
import { PageSpeedData } from './types';

export async function getPageSpeed(url: string): Promise<PageSpeedData> {
  const apiKey = process.env.GOOGLE_PAGESPEED_API_KEY;
  const apiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&key=${apiKey}&strategy=mobile&category=performance&category=seo`;

  const { data } = await axios.get(apiUrl);

  const categories = data.lighthouseResult?.categories;
  const audits = data.lighthouseResult?.audits;

  return {
    performanceScore: categories?.performance?.score ? Math.round(categories.performance.score * 100) : 0,
    seoScore: categories?.seo?.score ? Math.round(categories.seo.score * 100) : 0,
    lcp: audits?.['largest-contentful-paint']?.displayValue || 'N/A',
    cls: audits?.['cumulative-layout-shift']?.displayValue || 'N/A',
  };
}