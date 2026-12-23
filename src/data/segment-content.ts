import type { Segment } from './segments';
import { merchantAt } from './merchants';

export type SegmentContent = {
  heroExtra: string;
  monthlyReview: string[];
  campaignCalendar: string[];
  smsScenarios: { title: string; body: string }[];
  offerDiscipline: string;
  toolReviews: Record<string, string[]>;
  faqOverrides: { question: string; answer: string }[];
};

const VERTICAL_MERCHANT_INDEX: Record<string, number> = {
  fashion: 0, beauty: 4, supplements: 6, jewelry: 3, 'home-goods': 5,
  'food-and-beverage': 6, 'pet-products': 7, 'digital-products': 9,
  'print-on-demand': 10, 'high-aov': 9, 'subscription-boxes': 8, 'b2b-wholesale': 11,
};

export function getSegmentContent(segment: Segment): SegmentContent {
  const mi = VERTICAL_MERCHANT_INDEX[segment.slug] ?? 0;
  const m = merchantAt(mi);
  const reviews: Record<string, string[]> = {
    sequenzy: [
      `Sequenzy fits ${segment.name} that want campaigns, event-driven sequences, and transactional email under send-based pricing (free up to 2,500 emails/month, $19/mo for 15k emails, unlimited contacts).`,
      `Its paid SMS/MMS beta add-on ($16/mo for 1,000 credits, US/Canada toll-free numbers) covers straightforward North American text alerts alongside ${segment.emailPriorities.slice(0, 2).join(' and ').toLowerCase()}.`,
      'If you rely on international SMS or high-volume two-way conversational texting, pair Sequenzy email with Postscript or evaluate Klaviyo or Omnisend.',
    ],
    postscript: [
      `Postscript is purpose-built for ${segment.name} running high-urgency Shopify SMS drops, keyword waitlists, and two-way conversational replies.`,
      `Useful for ${m.vertical} workflows: ${m.campaignContext}. ${m.smsLesson}`,
      'Because most stores run email in a separate app, keep purchase exits and opt-out sync tight across both tools.',
    ],
    attentive: [
      `Attentive suits larger ${segment.name} with high mobile traffic that want two-tap SMS signup units and managed strategic support.`,
      `Built to handle high-volume launches around ${segment.pain} with coordinated email and SMS journeys.`,
      'Weigh annual contract minimums and managed-service fees against self-serve options if your team is lean.',
    ],
    klaviyo: [
      `Klaviyo excels for ${segment.name} that need deep Shopify catalog sync, RFM segmentation, and unified email + SMS profiles.`,
      `Handles complex triggers for ${segment.emailPriorities[0].toLowerCase()} with native Shopify product blocks and flexible flow splits.`,
      'Watch active-profile billing as your list grows and keep inactive profiles pruned regularly.',
    ],
    omnisend: [
      `Omnisend gives SMB ${segment.name} prebuilt Shopify flows combining email, SMS, and browser push in one interface.`,
      `Makes it straightforward to coordinate campaigns around ${segment.pain} without heavy setup work.`,
      'Factor destination-based SMS rates into your monthly budget if you ship internationally.',
    ],
  };

  const scenarios: Record<string, { title: string; body: string }[]> = {
    fashion: [
      { title: 'Thursday drop calendar', body: 'Give VIPs SMS early access 2 hours before email, reserve full-price drops for engaged buyers, and cap drop texts to one per subscriber per week.' },
      { title: 'Size-run scarcity', body: 'Trigger waitlist SMS by exact size in signup order and pause queued alerts the moment a size sells out.' },
      { title: 'Seasonal winback restraint', body: 'Lead with new arrivals over email; reserve winback SMS for opted-in lapsed VIPs instead of blanket 25% off texts.' },
    ],
    beauty: [
      { title: 'Replenishment by shade', body: 'Segment replenishment SMS by SKU usage window rather than universal 30-day blasts, and suppress active subscribers from promo texts.' },
      { title: 'Routine education vs promo', body: 'Use email for routine education; reserve SMS for shade restock alerts once inventory is confirmed.' },
      { title: 'Bundle launch calendar', body: 'Send VIP early access via SMS and follow up with an email lookbook 24h later without stacking popup and SMS codes.' },
    ],
    supplements: [
      { title: 'Campaign copy review', body: 'Keep SMS focused on replenishment timing and order logistics—leave detailed ingredient education for email sequences.' },
      { title: 'Subscription skip recovery', body: 'Send a single concise SMS when a skip is detected and let email carry pause or swap options.' },
      { title: 'Flavor/collection drops', body: 'Target flavor-launch texts to buyers who opted into that product line rather than blasting the full list.' },
    ],
    jewelry: [
      { title: 'Gift occasion calendar', body: 'Send shipping-deadline SMS only to gift-intent segments; keep self-purchase shoppers on educational email.' },
      { title: 'High-consideration nurture', body: 'Use email for sizing, warranty, and craftsmanship proof; reserve SMS for wishlisted back-in-stock pieces.' },
      { title: 'Anniversary reminders', body: 'Send milestone reminders to past gift buyers while excluding anyone with an open return or support ticket.' },
    ],
    'home-goods': [
      { title: 'Room-completion cross-sell', body: 'Run room-based inspiration over email; use SMS only when a browsed category drops in price with confirmed stock.' },
      { title: 'Project milestone campaigns', body: 'Give casual browsers educational email and save 4-hour SMS recovery for high-intent cart abandoners.' },
      { title: 'Seasonal refresh restraint', body: 'Keep SMS cadence low—two well-timed campaign slots per month outperform filler promos.' },
    ],
    'food-and-beverage': [
      { title: 'Limited flavor drop', body: 'Send a launch alert to opted-in flavor fans and suppress buyers immediately before any low-stock follow-up.' },
      { title: 'Subscription vs flash', body: 'Suppress active subscribers from flash-sale texts and target only engaged one-time buyers.' },
      { title: 'Shipping deadline urgency', body: 'Match perishable shipping cutoff texts to each region’s fulfillment schedule.' },
    ],
    'pet-products': [
      { title: 'Life-stage transition', body: 'Use email for puppy-to-adult transition guides and reserve SMS for reorder windows on the customer’s active SKU.' },
      { title: 'Reorder math campaigns', body: 'Time replenishment texts around bag size and pet size rather than one fixed delay.' },
      { title: 'New pet onboarding', body: 'Deliver onboarding guides via email and reserve SMS for urgent restock alerts on preferred sizes.' },
    ],
    'digital-products': [
      { title: 'Activation urgency', body: 'Use SMS sparingly for high-intent checkout recovery and run post-purchase onboarding over email.' },
      { title: 'Cross-sell window', body: 'Deliver cross-sells via email after buyers complete initial onboarding rather than texting immediately.' },
      { title: 'Renewal campaign', body: 'Run 30/14/7-day renewal emails with a single final SMS reminder only for opted-in high-LTV members.' },
    ],
    'print-on-demand': [
      { title: 'Trend drop alerts', body: 'Send drop SMS to repeat collectors and high-LTV fans rather than one-time coupon buyers.' },
      { title: 'Personalization follow-up', body: 'Let email carry the design story and trigger SMS only when a customized item is abandoned in cart.' },
      { title: 'Margin-safe promos', body: 'Cap discount depth to protect thin print-on-demand margins instead of running weekly code blasts.' },
    ],
    'high-aov': [
      { title: 'Extended nurture calendar', body: 'Lead with teaser and review-proof emails before sending a launch SMS to engaged browse abandoners—without leading with a discount.' },
      { title: 'Financing education', body: 'Use email for financing, specs, and warranty proof; reserve SMS for consultation booking reminders.' },
      { title: 'VIP full-price access', body: 'Offer early full-price access to top-LTV buyers while sending general launch announcements via email.' },
    ],
    'subscription-boxes': [
      { title: 'Box preview campaign', body: 'Send upcoming box previews over email and limit SMS to a single skip-recovery or cutoff reminder.' },
      { title: 'Review repeated skips', body: 'Run winback education over email and send SMS only if an opted-in subscriber skips multiple cycles.' },
      { title: 'Referral gifting', body: 'Promote gift subscriptions via email guides and use SMS for final shipping deadlines.' },
    ],
    'b2b-wholesale': [
      { title: 'Account activation', body: 'Handle wholesale onboarding over email; reserve SMS strictly for urgent MOQ or order-cutoff alerts to opted-in buyers.' },
      { title: 'Bulk reorder reminders', body: 'Segment reorder prompts by account order history and exclude wholesale contacts from DTC promo blasts.' },
      { title: 'Catalog update', body: 'Send catalog and pricing updates by email and trigger SMS only when a rep flags a time-sensitive allocation.' },
    ],
  };

  return {
    heroExtra: `For ${segment.name}, focus your SMS and email cadence on ${m.campaignContext.toLowerCase()} while adapting timing and exclusions to your real order history.`,
    monthlyReview: [
      `Week one: align your campaign calendar with core ${segment.name} moments—${segment.emailPriorities.slice(0, 2).join(' and ').toLowerCase()}.`,
      `Week two: check opt-out rates by campaign type to catch fatigue around ${segment.pain}.`,
      `Week three: forecast next month’s SMS spend across message segments, destination rates, and planned launches.`,
      `Week four: reconcile email and SMS calendars so shoppers are not double-messaged across overlapping flows.`,
      m.smsLesson,
    ],
    campaignCalendar: [
      `Map core revenue moments for ${segment.name}: ${segment.emailPriorities.slice(0, 2).join('; ')}.`,
      `Keep clear ownership across email education, winback, drop alerts, and cart recovery so purchase exits work cleanly.`,
      `Cap monthly SMS slots—sending fewer, higher-intent texts protects list health and margin.`,
      `Segment by value before every broadcast so full-price loyalists and discount-sensitive buyers receive tailored offers.`,
    ],
    smsScenarios: scenarios[segment.slug] ?? scenarios.fashion,
    offerDiscipline: `Offer discipline for ${segment.name}: lead with non-discount perks for VIPs and high-intent carts, test light incentives on colder segments, and protect your margin floor. ${m.smsLesson}`,
    toolReviews: reviews,
    faqOverrides: [
      { question: `What is the best Shopify SMS marketing app for ${segment.name}?`, answer: `Start with Sequenzy if you want send-based email pricing ($19/mo for 15k emails, unlimited contacts) with a US/Canada SMS beta add-on. For dedicated or international Shopify SMS, compare Postscript, Attentive, Klaviyo, and Omnisend.` },
      { question: `How should ${segment.name} build an SMS campaign calendar?`, answer: `Tie texts to real inventory moments—drops, restocks, shipping cutoffs, and replenishment windows—and adjust cadence based on opt-outs and incremental margin.` },
      { question: `What metrics matter for ${segment.name} SMS campaigns?`, answer: `${segment.metrics.join(', ')} plus revenue per SMS send, opt-out rate by campaign, and full-price repeat purchase rate.` },
    ],
  };
}
