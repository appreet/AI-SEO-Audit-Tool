import OpenAI from 'openai';
import { SeoCheck, PageSpeedData } from './types';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateAiReport(checks: SeoCheck[], pageSpeed: PageSpeedData, url: string): Promise<string> {
  const failedChecks = checks.filter(c => !c.passed);

  const prompt = `You are an SEO expert. A website audit for ${url} found these issues:

${failedChecks.map(c => `- ${c.name}: ${c.message} (severity: ${c.severity})`).join('\n')}

Performance score: ${pageSpeed.performanceScore}/100
SEO score: ${pageSpeed.seoScore}/100

Write a concise, prioritized improvement plan (3-5 actionable recommendations) in plain English for a business owner who isn't technical.`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.7,
  });

  return response.choices[0].message.content || '';
}