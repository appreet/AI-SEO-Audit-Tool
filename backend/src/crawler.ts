import axios from 'axios';
import * as cheerio from 'cheerio';

export async function fetchPage(url: string) {
  const { data: html } = await axios.get(url);
  const $ = cheerio.load(html);

  return {
    title: $('title').text(),
    metaDescription: $('meta[name="description"]').attr('content') || '',
    h1Count: $('h1').length,
    h1Tags: $('h1').map((_, el) => $(el).text()).get(),
    imagesWithoutAlt: $('img:not([alt])').length,
    totalImages: $('img').length,
    internalLinks: $('a[href^="/"]').length,
    canonicalTag: $('link[rel="canonical"]').attr('href') || null,
    hasViewport: $('meta[name="viewport"]').length > 0,
    hasOgTitle: $('meta[property="og:title"]').length > 0,
    hasOgImage: $('meta[property="og:image"]').length > 0,
    isHttps: url.startsWith('https://'),
  };
}