export interface PageData {
  title: string;
  metaDescription: string;
  h1Count: number;
  h1Tags: string[];
  imagesWithoutAlt: number;
  totalImages: number;
  internalLinks: number;
  canonicalTag: string | null;
  hasViewport: boolean;
  hasOgTitle: boolean;
  hasOgImage: boolean;
  isHttps: boolean;
}

export interface SeoCheck {
  name: string;
  passed: boolean;
  message: string;
  severity: 'high' | 'medium' | 'low';
}

export interface PageSpeedData {
  performanceScore: number;
  seoScore: number;
  lcp: string;
  cls: string;
}

export interface AuditResponse {
  url: string;
  pageData: PageData;
  checks: SeoCheck[];
  pageSpeed: PageSpeedData;
  aiReport: string;
}