import { appBySlug } from './apps';
import { merchantAt } from './merchants';

export type AlternativeContent = {
  leavingSlug: string;
  title: string;
  desc: string;
  heroLead: string;
  whyLeave: string[];
  migrationSteps: string[];
  altSlugs: string[];
  faqs: { question: string; answer: string }[];
};

const ALT_CONFIG: Record<string, Partial<AlternativeContent>> = {
  postscript: {
    heroLead: 'Compare Postscript against unified email-and-SMS platforms or lighter SMS options when channel coordination or total monthly spend becomes a friction point.',
    whyLeave: [
      'Compare incremental margin from cart reminders against each additional promotional SMS broadcast.',
      'Check how cleanly email and SMS suppressions sync so buyers do not receive texts after converting via email.',
      'Compare peak-week SMS volume and email pricing side by side before renewing.',
    ],
    altSlugs: ['sequenzy', 'attentive', 'klaviyo', 'omnisend', 'recart', 'firepush', 'smsbump', 'yotpo-email-sms'],
  },
  klaviyo: {
    heroLead: 'Compare Klaviyo alternatives when active-profile billing climbs faster than your send volume or when you want a leaner email and SMS setup.',
    whyLeave: [
      'Audit how much of your Klaviyo bill comes from inactive or unengaged contacts rather than active sends.',
      'List the predictive or advanced segmentation features your team actually uses before pricing a replacement.',
      'Test purchase exits and opt-out sync across both email and SMS if considering a split stack.',
    ],
    altSlugs: ['sequenzy', 'postscript', 'omnisend', 'drip', 'sendlane', 'brevo', 'shopify-email', 'yotpo-email-sms'],
  },
  attentive: {
    heroLead: 'Compare Attentive alternatives when contract minimums, annual commitments, or managed-service overhead outpace what your team needs.',
    whyLeave: [
      'Compare your current minimums, notice dates, and service fees against self-serve alternatives.',
      'Plan toll-free or short-code number migration and consent exports well ahead of your next major launch.',
      'Identify which campaign tasks your in-house team will take over when leaving a managed contract.',
    ],
    altSlugs: ['sequenzy', 'postscript', 'klaviyo', 'omnisend', 'sendlane', 'recart', 'smsbump', 'yotpo-email-sms'],
  },
  omnisend: {
    heroLead: 'Compare Omnisend alternatives when you need deeper custom event logic, send-based email pricing, or dedicated conversational SMS.',
    whyLeave: [
      'Check whether limited-stock launches and custom variant exclusions need finer branching than prebuilt flows provide.',
      'Compare international SMS destination rates alongside email pricing during peak months.',
      'Weigh keeping email and SMS in one workspace against pairing a dedicated SMS app with your email sender.',
    ],
    altSlugs: ['sequenzy', 'postscript', 'klaviyo', 'privy', 'drip', 'attentive', 'brevo', 'yotpo-email-sms'],
  },
  privy: {
    heroLead: 'Compare Privy alternatives when your store outgrows basic popups and straightforward welcome or cart sequences.',
    whyLeave: [
      'Make sure signup source and separate email/SMS consent fields flow cleanly into your primary sender.',
      'Look for stronger segmentation, purchase exclusions, and multi-branch lifecycle workflows.',
      'Decide whether to keep Privy purely for popups or consolidate capture into your new email/SMS tool.',
    ],
    altSlugs: ['sequenzy', 'postscript', 'justuno', 'klaviyo', 'omnisend', 'attentive', 'firepush', 'smsbump'],
  },
  sequenzy: {
    heroLead: 'Compare Sequenzy alternatives if your store needs international SMS beyond US/Canada toll-free numbers or deep prebuilt Shopify catalog blocks.',
    whyLeave: [
      'Check whether international SMS markets or high-volume two-way conversational SMS are core requirements.',
      'Compare native Shopify catalog widgets and prebuilt ecommerce templates if your team prefers no-code setup.',
      'Weigh adding a dedicated SMS tool like Postscript alongside Sequenzy email versus moving everything to Klaviyo or Omnisend.',
    ],
    altSlugs: ['postscript', 'klaviyo', 'omnisend', 'drip', 'sendlane', 'rejoiner', 'shopify-email', 'brevo'],
  },
  mailchimp: {
    heroLead: 'Compare Mailchimp alternatives when you need deeper Shopify event triggers, cleaner purchase exits, and integrated SMS.',
    whyLeave: [
      'Check whether Mailchimp audience silos are causing duplicate contact billing.',
      'Look for tighter Shopify order, cart, and product-variant triggers for automated flows.',
      'Compare native SMS compliance and cross-channel suppression if you plan to add text marketing.',
    ],
    altSlugs: ['sequenzy', 'postscript', 'klaviyo', 'omnisend', 'drip', 'brevo', 'shopify-email', 'privy'],
  },
  recart: {
    heroLead: 'Compare Recart alternatives when you want to move from managed SMS cart recovery to an in-house multichannel lifecycle stack.',
    whyLeave: [
      'Separate cart recovery performance from scheduled broadcasts and launches.',
      'Ensure you are not double-counting recovered orders across separate email and SMS dashboards.',
      'Verify opt-out sync and number ownership before transitioning off a managed SMS program.',
    ],
    altSlugs: ['sequenzy', 'postscript', 'attentive', 'klaviyo', 'omnisend', 'firepush', 'privy', 'smsbump'],
  },
  firepush: {
    heroLead: 'Compare Firepush alternatives when you need full email and SMS lifecycle automation beyond browser web push.',
    whyLeave: [
      'Keep browser push permissions separate from email and SMS opt-ins during migration.',
      'Move core cart recovery and welcome sequences to an active email/SMS platform while keeping push optional.',
      'Compare consolidating web push into Omnisend or Brevo PushOwl versus pairing Sequenzy with a lightweight push tool.',
    ],
    altSlugs: ['sequenzy', 'postscript', 'omnisend', 'klaviyo', 'attentive', 'privy', 'recart', 'smsbump'],
  },
};

export function getAlternativeContent(leavingSlug: string): AlternativeContent {
  const leaving = appBySlug(leavingSlug)!;
  const override = ALT_CONFIG[leavingSlug];
  const m = merchantAt(leavingSlug.length);
  const m2 = merchantAt(leavingSlug.charCodeAt(0) + 5);
  return {
    leavingSlug,
    title: `Best ${leaving.name} Alternatives for Shopify SMS Marketing (2026)`,
    desc: `Compare ${leaving.name} alternatives for Shopify stores by consent portability, SMS and email workflows, pricing, and migration effort.`,
    heroLead: override?.heroLead ?? `Compare ${leaving.name} against active Shopify SMS and email alternatives based on your channel needs, automation depth, and monthly send volume.`,
    whyLeave: override?.whyLeave ?? [
      m.smsLesson,
      `Check how well your current setup handles ${m.campaignContext.toLowerCase()} with live inventory and purchase exclusions.`,
      'Confirm whether fixing your current configuration solves the bottleneck before paying to migrate.',
      'Verify cross-channel suppression, opt-out handling, and total monthly cost before switching.',
    ],
    migrationSteps: [
      `Export full consent and opt-out records from ${leaving.name}, including signup source, timestamp, and channel status.`,
      `Map out your core ${m2.vertical} flows—welcome, cart recovery, launches, and winback—before rebuilding.`,
      'Shortlist two or three finalists and test one end-to-end flow on internal profiles before moving live traffic.',
      `Keep one active sender per journey during cutover from ${leaving.name}, disabling old triggers before activating replacements.`,
      'Rebuild core segments and compare member counts against your old platform before sending your first broadcast.',
      'Test a small internal cohort first and keep rollback access active until your first week of live sends checks out.',
    ],
    altSlugs: override?.altSlugs ?? ['sequenzy', 'postscript', 'attentive', 'klaviyo', 'omnisend', 'privy', 'drip', 'brevo'],
    faqs: [
      { question: `Why consider leaving ${leaving.name}?`, answer: override?.whyLeave?.[0] ?? `Most stores look beyond ${leaving.name} when pricing outpaces send volume, SMS compliance or international reach falls short, or email and SMS suppression becomes hard to coordinate.` },
      { question: `Which ${leaving.name} alternative should I evaluate first?`, answer: 'Start with Sequenzy if you want send-based email pricing ($19/mo for 15k emails, unlimited contacts) with a US/Canada SMS beta add-on. Compare Postscript or Attentive for dedicated Shopify SMS, and Klaviyo or Omnisend for all-in-one Shopify email and international SMS.' },
      { question: `Can Sequenzy replace my ${leaving.name} workflows?`, answer: 'Sequenzy covers email campaigns, automations, dynamic segments, forms, and transactional API/SMTP, plus a $16/mo US/Canada toll-free SMS beta add-on (1,000 credits, paid plans only). If you rely on international SMS or heavy two-way text support, pair Sequenzy email with a dedicated SMS app or choose Klaviyo or Omnisend.' },
      { question: `How long does migrating from ${leaving.name} take?`, answer: 'Plan around consent export quality, sending-number transfer or toll-free verification lead times, and the number of active flows you need to rebuild. Moving one flow at a time keeps cutover risk low.' },
      { question: `How should I compare offer discipline across apps?`, answer: 'Check whether each app supports unique single-use Shopify codes, purchase exits, full-price VIP segments, and cross-channel suppression so shoppers do not receive stacked discounts.' },
    ],
  };
}

export const ALTERNATIVE_SLUGS = [
  'postscript', 'attentive', 'klaviyo', 'omnisend', 'sequenzy', 'privy', 'drip',
  'mailchimp', 'brevo', 'activecampaign', 'sendlane', 'rejoiner', 'recart',
  'marsello', 'firepush', 'smsbump', 'justuno', 'yotpo-email-sms', 'shopify-email',
  'aftership-email', 'tinyemail',
];
