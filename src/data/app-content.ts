import type { ShopifyApp } from './apps';
import { APPS } from './apps';

export type AppReviewContent = {
  rank: number;
  badge: string;
  heroLead: string;
  heroSub: string;
  paragraphs: string[];
  campaignFit: string[];
  faqs: { question: string; answer: string }[];
};

export function getAppReviewContent(app: ShopifyApp): AppReviewContent {
  const rank = Math.max(1, APPS.findIndex((a) => a.slug === app.slug) + 1);
  const pricingNote = app.pricing
    ? `${app.pricing}${app.priceDetail ? ` — ${app.priceDetail}` : ''}.`
    : 'Pricing depends on subscriber count, monthly send volume, and destination countries; request a quote using your normal and peak months.';
  return {
    rank,
    badge: app.category,
    heroLead: `${app.name}: ${app.bestFor}.`,
    heroSub: app.shopifyFit,
    paragraphs: [
      `${app.name} sits in the ${app.category.toLowerCase()} category and is built for ${app.bestFor.toLowerCase()}.`,
      `Core strengths: ${app.strengths.join('; ')}.`,
      app.shopifyFit,
      `Tradeoffs to weigh: ${app.limits.join('; ')}.`,
      `Pricing: ${pricingNote}`,
    ],
    campaignFit: [
      `Best fit: ${app.bestFor}`,
      `Channels: ${app.channels.filter((c) => c !== 'marketing').join(', ') || 'Legacy / migration reference'}`,
      `Shopify fit: ${app.shopifyFit}`,
      `Watchouts: ${app.limits.join('; ')}`,
    ],
    faqs: [
      { question: `Who is ${app.name} best for on Shopify?`, answer: `${app.bestFor}. ${app.shopifyFit}` },
      { question: `What are the main limitations of ${app.name}?`, answer: app.limits.join('; ') },
      { question: `How does ${app.name} pricing work?`, answer: pricingNote },
    ],
  };
}

export function getAppRank(slug: string): number {
  const idx = APPS.findIndex((a) => a.slug === slug);
  return idx >= 0 ? idx + 1 : 0;
}
