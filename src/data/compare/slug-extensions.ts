import type { CompareFaq, CompareSection } from '../../types/compare';
import { appBySlug } from '../apps';
import { COMPARE_HEROES } from './heroes';

export type SlugExtension = {
  angle: string;
  sections: CompareSection[];
  faqs: CompareFaq[];
};

export function getSlugExtension(slug: string): SlugExtension {
  const [a, b] = slug.split('-vs-');
  const appA = appBySlug(a);
  const appB = appBySlug(b);
  if (!appA || !appB) {
    throw new Error('No comparison brief for ' + slug);
  }
  const pair = appA.name + ' vs ' + appB.name;
  const hero = COMPARE_HEROES[slug] || COMPARE_HEROES[b + '-vs-' + a] || {
    lead: pair + ': workflow fit and channel ownership.',
    sub: appA.name + ': ' + appA.shopifyFit + ' ' + appB.name + ': ' + appB.shopifyFit,
  };
  const angle = hero.lead + ' ' + hero.sub;
  const sections: CompareSection[] = [
    {
      title: hero.lead,
      paragraphs: [
        hero.sub,
        'Map your current workflows, flow owners, and biggest gaps before comparing features side by side so you evaluate both tools against the same real store scenario.',
      ],
    },
    {
      title: pair + ': what to test side by side',
      paragraphs: [
        'Run the exact same customer scenario through both tools: entry trigger, audience exclusion, purchase exit, and operator editing steps. Keeping the inputs identical makes tradeoffs obvious.',
        'For ' + hero.lead + ', pay close attention to which steps work natively out of the box versus requiring a third-party connector or manual workaround.',
        'Confirm you can inspect exactly why a customer entered or exited a flow—clear debugging logs save hours during peak launches.',
      ],
    },
    ...[appA, appB].map((app): CompareSection => ({
      title: app.name + ': strengths and watchouts',
      paragraphs: [
        `${app.name} (${app.category}) is best for ${app.bestFor.toLowerCase()}. ${app.shopifyFit}`,
        `Key strengths: ${app.strengths.join('; ')}. Watchouts: ${app.limits.join('; ')}.`,
        'Have the person who will run campaigns day to day build one test flow and edit an exclusion to confirm the workflow fits your team.',
      ],
    })),
    {
      title: 'Consent and purchase-exit boundaries',
      paragraphs: [
        'Test email-only and SMS-only profiles separately. Preserve capture source and disclosure wording—an email opt-in never counts as SMS permission.',
        'Trigger a purchase and an opt-out while a message is waiting in the queue to confirm pending recovery sends cancel cleanly across both channels.',
        'Verify SMS destination coverage and number registration requirements for every country you ship to before committing.',
      ],
    },
    {
      title: 'Comparing total monthly cost',
      paragraphs: [
        'Model your normal month and your peak season using the same active contact count, email volume, and SMS segment count across both platforms, including carrier fees and any add-on integrations.',
        'Check how inactive contacts, duplicate profiles, and unused SMS credits affect billing as your list grows.',
        'Judge ROI on net contribution after product cost, discounts, refunds, and messaging fees—not dashboard-attributed revenue alone.',
      ],
    },
    {
      title: 'Migration and rollout order',
      paragraphs: [
        'Before switching, export active forms, suppression lists, and opt-out history. Keep one active sender per journey during cutover so shoppers never receive duplicate cart or welcome messages.',
        'Decide ' + pair + ' around your primary bottleneck: ' + hero.sub,
        'If your current stack already handles your core triggers cleanly, fixing list hygiene or flow exclusions may beat a full platform migration.',
      ],
    },
  ];
  const faqs: CompareFaq[] = [
    {
      question: 'How should I decide between ' + pair + '?',
      answer: hero.lead + ' ' + hero.sub,
    },
    {
      question: 'What should I verify before choosing between ' + pair + '?',
      answer: 'Test the same Shopify trigger, purchase exit, and opt-out sync in both tools, verify destination SMS coverage, and compare quotes at both normal and peak send volumes.',
    },
    {
      question: 'Do I need a second email or SMS app with ' + pair + '?',
      answer: 'Only split email and SMS across two apps if a specialist solves a real gap—such as high-volume conversational SMS—and you have clean purchase-exit and opt-out sync between them.',
    },
  ];
  return { angle, sections, faqs };
}
