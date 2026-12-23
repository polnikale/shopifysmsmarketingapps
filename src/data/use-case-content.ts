import type { UseCase } from './use-cases';

export type UseCaseContent = {
  heroLead: string;
  heroSub: string;
  scenarios: { title: string; body: string }[];
  campaignNotes: string[];
  picks: { label: string; tool: string; reason: string }[];
  featuredSlugs: string[];
  toolParagraphs: Record<string, string[]>;
};

const USE_CASE_CONFIG: Record<string, Partial<UseCaseContent>> = {
  'product-launch': {
    heroLead: "Plan VIP access and waitlists before inventory goes live so every launch alert matches available stock.",
    heroSub: 'Match early-access links, variant availability, and purchase suppression across email and SMS before opening a drop.',
    scenarios: [
      { title: "VIP access", body: "Test an eligible VIP profile alongside a non-VIP profile to verify the early-access link honors the announced window." },
      { title: "Waitlist order", body: "Set invitation priority and duplicate handling before sending so waitlist subscribers receive access in signup order." },
      { title: "Stock race", body: "Verify that selling out the last variant pauses queued launch invitations immediately." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Volume-priced campaigns, event-driven sequences, and transactional email ($19/mo for 15k emails, unlimited contacts) with a $16/mo US/Canada SMS beta add-on." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "Strong choice for SMS-first product drops, keyword waitlists, and two-way replies during launches." },
      { label: "High-volume SMS", tool: "Attentive", reason: "Built for large DTC brands running high-traffic mobile signup units and coordinated SMS/email drop windows." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Best when you need granular Shopify catalog filtering and VIP segmentation across both email and SMS." },
      { label: "Capture + simple sends", tool: "Privy", reason: "Handy for smaller stores pairing launch waitlist popups with basic email and SMS alerts." },
    ],
    featuredSlugs: ['sequenzy', 'postscript', 'attentive', 'klaviyo', 'privy'],
  },
  'black-friday': {
    heroLead: "Coordinate your peak-season calendar with clear audience priorities and purchase exclusions before scheduling promotions.",
    heroSub: 'Set clear rules for VIP early access, overlapping cart reminders, and pause controls so BFCM sends do not burn out your list.',
    scenarios: [
      { title: "Calendar overlap", body: "Define which message wins when a shopper qualifies for VIP early access, cart recovery, and general BFCM blasts at the same time." },
      { title: "Offer conflict", body: "Decide how to handle recent full-price buyers before launching a steeper sitewide sale." },
      { title: "Peak incident", body: "Assign one owner who can pause scheduled sends and follow-ups immediately if inventory or checkout codes break." },
    ],
    picks: [
      { label: "Volume-priced email + US/CA SMS", tool: "Sequenzy", reason: "Unlimited contacts with send-based pricing ($19/mo for 15k emails) so seasonal list spikes do not inflate contact-tier bills." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "Purpose-built for high-urgency BFCM text windows, quiet hours, and subscriber reply handling." },
      { label: "High-volume SMS", tool: "Attentive", reason: "Suited to large DTC stores running heavy mobile acquisition and peak-week SMS broadcasts." },
      { label: "Multichannel SMB", tool: "Omnisend", reason: "Coordinates email, SMS, and web push BFCM campaigns from one prebuilt calendar." },
      { label: "Popups + simple promos", tool: "Privy", reason: "Useful for smaller shops running BFCM countdown bars and straightforward email/SMS alerts." },
    ],
    featuredSlugs: ['sequenzy', 'postscript', 'attentive', 'omnisend', 'privy'],
  },
  'abandoned-cart': {
    heroLead: "Recover unfinished carts with accurate inventory checks and immediate purchase exits.",
    heroSub: 'Make sure cart reminders stop the moment checkout completes and never promote an out-of-stock variant.',
    scenarios: [
      { title: "Purchase exit", body: "Complete checkout during the delay window and verify both email and SMS queues cancel immediately." },
      { title: "Variant check", body: "Confirm out-of-stock sizes suppress the reminder or fall back cleanly instead of sending broken links." },
      { title: "Offer economics", body: "Test a no-discount reminder first and reserve incentives for higher-margin carts." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Combines event-driven recovery flows, campaigns, and transactional sending under volume-based pricing with unlimited contacts." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "Strong SMS cart recovery with Shopify checkout links, compliance guardrails, and two-way replies." },
      { label: "High-volume SMS", tool: "Attentive", reason: "Good fit for large DTC brands running high-volume mobile cart recovery alongside email." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Flexible cart-value splits, dynamic product blocks, and unified email + SMS suppression." },
      { label: "Multichannel SMB", tool: "Omnisend", reason: "Prebuilt cart recovery combining email, SMS, and browser push in one flow." },
    ],
    featuredSlugs: ['sequenzy', 'postscript', 'attentive', 'klaviyo', 'omnisend'],
  },
  'vip-segments': {
    heroLead: "Reward repeat full-price buyers with early access and tailored messaging rather than extra promo blasts.",
    heroSub: 'Define VIP qualification cleanly—accounting for refunds and full-price repeat orders—and respect opt-out preferences.',
    scenarios: [
      { title: "Qualification", body: "Exclude refunded orders and pure clearance shoppers when calculating VIP spend or order count." },
      { title: "Access promise", body: "Verify that VIP early-access links work cleanly for qualifying members." },
      { title: "Preference", body: "Confirm that withdrawing SMS or email permission immediately overrides VIP promotional sends." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Dynamic segments, campaigns, and sequences priced by send volume with unlimited contacts." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "Great for VIP early-access drops and two-way concierge replies via text." },
      { label: "High-volume SMS", tool: "Attentive", reason: "Strong VIP mobile drop workflows and segmentation for larger DTC brands." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Granular RFM and LTV segmentation across email and SMS." },
      { label: "POS + online loyalty", tool: "Marsello", reason: "Best if VIP tiers span both Shopify POS retail locations and your online store." },
    ],
    featuredSlugs: ['sequenzy', 'postscript', 'attentive', 'klaviyo', 'marsello'],
  },
  'discount-strategy': {
    heroLead: "Match incentives to order margins instead of training every shopper to wait for a coupon code.",
    heroSub: 'Use non-discount perks like early access or bundles first, and prevent popup, cart, and winback codes from stacking.',
    scenarios: [
      { title: "Offer ladder", body: "Compare no offer, a modest incentive, and a deeper discount against a clear margin floor." },
      { title: "Stacking", body: "Test popup, cart, and winback codes together at checkout to confirm stacking rules hold." },
      { title: "Repeat behavior", body: "Track full-price repeat orders separately from discounted redemptions before widening an offer." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Run segmented offer ladders, A/B tests, and revenue attribution without paying per stored contact." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "Supports unique single-use Shopify discount codes inside SMS flows." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Dynamic Shopify coupon codes with granular discount-sensitivity branching." },
      { label: "Visual email flows", tool: "Drip", reason: "Clean split-testing and behavior-based email offer ladders." },
      { label: "Multichannel SMB", tool: "Omnisend", reason: "Unique Shopify discount blocks built into prebuilt email and SMS automations." },
    ],
    featuredSlugs: ['sequenzy', 'postscript', 'klaviyo', 'drip', 'omnisend'],
  },
  'welcome-series': {
    heroLead: "Match your welcome sequence to what the shopper signed up for, rather than sending one generic coupon to everyone.",
    heroSub: 'Branch by capture source, exclude existing customers from first-order promos, and keep email and SMS permissions separate.',
    scenarios: [
      { title: "Capture promise", body: "Ensure giveaway, product-page, and keyword signups each receive the exact promise shown on their signup form." },
      { title: "Existing buyer", body: "Route returning customers who re-subscribe away from first-order discount offers." },
      { title: "Channel permission", body: "Keep email-only and SMS-only opt-ins cleanly separated across every welcome step." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Includes forms, popups, landing pages, welcome sequences, and $19/mo send-based pricing." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "Built for mobile SMS welcome series triggered by keywords or Shopify popups." },
      { label: "Popups + simple welcome", tool: "Privy", reason: "Fast setup for smaller Shopify stores pairing onsite popups with basic welcome emails and texts." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Deep source-based branching and dynamic product blocks for multi-step welcomes." },
      { label: "Multichannel SMB", tool: "Omnisend", reason: "Prebuilt welcome journeys spanning email, SMS, and signup forms." },
    ],
    featuredSlugs: ['sequenzy', 'postscript', 'privy', 'klaviyo', 'omnisend'],
  },
  'browse-abandonment': {
    heroLead: "Follow up on product interest with helpful proof and fit details without treating a page view like a checkout.",
    heroSub: 'Suppress recent buyers, yield immediately when a shopper adds to cart, and verify variant stock before sending.',
    scenarios: [
      { title: "Identity boundary", body: "Trigger browse follow-ups only for identified, opted-in subscribers." },
      { title: "Intent escalation", body: "Ensure browse reminders cancel automatically the moment a shopper starts a cart or checkout." },
      { title: "Product relevance", body: "Check variant availability so product blocks never highlight sold-out items." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Event-driven browse sequences and dynamic segments under volume-based pricing." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "Supports Shopify browse-abandonment SMS with frequency and quiet-hours controls." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Strong Viewed Product triggers, dynamic product blocks, and cart/purchase exclusions." },
      { label: "Visual email flows", tool: "Drip", reason: "Clean behavior-based email branching for product-view follow-ups." },
      { label: "Multichannel SMB", tool: "Omnisend", reason: "Prebuilt browse-abandonment flows across email and SMS." },
    ],
    featuredSlugs: ['sequenzy', 'postscript', 'klaviyo', 'drip', 'omnisend'],
  },
  'post-purchase': {
    heroLead: "Match post-purchase emails and texts to real delivery status, product use, and whether the order was a gift.",
    heroSub: 'Send care and setup tips after arrival, pause cross-sells during open returns or support tickets, and separate gift buyers.',
    scenarios: [
      { title: "Delivery state", body: "Delay setup guides and review requests when shipments run late rather than relying on order date alone." },
      { title: "Gift branch", body: "Keep gift-buyer follow-ups distinct from self-purchase product education." },
      { title: "Support exit", body: "Pause promotional cross-sells whenever a customer has an open return or unresolved support issue." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Combines transactional receipts and post-purchase education sequences in one account." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "Great for concise post-purchase check-ins and two-way product support via SMS." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Flexible order-count splits (first-time vs repeat buyer) and tracking integrations." },
      { label: "Tracking-adjacent", tool: "AfterShip Email", reason: "Convenient if you already use AfterShip for shipment tracking and returns." },
      { label: "Legacy reference", tool: "Yotpo Email & SMS", reason: "Yotpo deprecated Email & SMS; keep Yotpo Reviews or Loyalty separate if migrating." },
    ],
    featuredSlugs: ['sequenzy', 'postscript', 'klaviyo', 'aftership-email', 'yotpo-email-sms'],
  },
  'winback': {
    heroLead: "Base winback windows on your real repeat-purchase cycle, and lead with new products before discounting.",
    heroSub: 'Exclude active subscribers and open support cases, and stop winback offers the moment a customer places a new order.',
    scenarios: [
      { title: "Lapse definition", body: "Set separate inactivity windows for fast-moving consumables versus seasonal or durable goods." },
      { title: "Competing journey", body: "Suppress active replenishment or subscription customers from lapsed-buyer blasts." },
      { title: "Return exit", body: "Verify that placing an order during a winback sequence cancels all remaining discount follow-ups." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Send-based pricing lets you keep older buyers on file without paying monthly contact fees until you email them." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "High-visibility winback texts for opted-in lapsed customers." },
      { label: "High-volume SMS", tool: "Attentive", reason: "Coordinated email + SMS winback journeys for larger DTC brands." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Order-history and predictive churn filters for multi-branch winback flows." },
      { label: "Visual email flows", tool: "Drip", reason: "Clear visual branching for full-price vs incentive winback paths." },
    ],
    featuredSlugs: ['sequenzy', 'postscript', 'attentive', 'klaviyo', 'drip'],
  },
  'replenishment': {
    heroLead: "Time reorder reminders around pack size and real usage windows instead of one blanket 30-day delay.",
    heroSub: 'Adjust timing for multi-packs, reset the clock on early reorders, and keep active subscribers out of one-time refill prompts.',
    scenarios: [
      { title: "Quantity model", body: "Give single packs and multi-packs different reorder intervals based on actual consumption." },
      { title: "Subscription state", body: "Exclude active subscribers from one-time reorder texts and handle skipped or canceled subscriptions separately." },
      { title: "Early reorder", body: "Confirm an early reorder resets or cancels the pending reminder for that SKU." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Event-triggered sequences and dynamic segments priced by monthly sends with unlimited contacts." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "Fast one-tap SMS reorder prompts with direct Shopify cart links." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "SKU-level order properties and subscription app integrations for accurate reorder splits." },
      { label: "Multichannel SMB", tool: "Omnisend", reason: "Straightforward email and SMS reorder reminders for consumable catalogs." },
      { label: "Visual email flows", tool: "Drip", reason: "Flexible SKU-based email replenishment branching." },
    ],
    featuredSlugs: ['sequenzy', 'postscript', 'klaviyo', 'omnisend', 'drip'],
  },
  'segmentation': {
    heroLead: "Build segments tied to real shopping behavior, clear actions, and reliable purchase exclusions.",
    heroSub: 'Keep audience definitions fresh across refunds and new orders, and set priority rules when segments overlap.',
    scenarios: [
      { title: "Membership refresh", body: "Verify that purchases, refunds, and opt-outs update segment membership before scheduled sends fire." },
      { title: "Priority", body: "Set clear priority rules when a customer sits in VIP, winback, and promo audiences at once." },
      { title: "Measurement cell", body: "Use randomized holdouts on major segments to verify incremental revenue." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Dynamic segments with unlimited contacts so broad audience slicing does not inflate contact bills." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Deepest native Shopify event, catalog, and RFM segmentation." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "Strong SMS-specific segmentation by click behavior, order value, and keywords." },
      { label: "Visual email flows", tool: "Drip", reason: "Behavior and tag-based segmentation for ecommerce email teams." },
      { label: "High-volume SMS", tool: "Attentive", reason: "Enterprise audience targeting across mobile SMS and email." },
    ],
    featuredSlugs: ['sequenzy', 'klaviyo', 'postscript', 'drip', 'attentive'],
  },
  'holiday-gifting': {
    heroLead: "Align holiday campaigns with real shipping cutoffs and separate gift shoppers from self-purchasers.",
    heroSub: 'Verify regional shipping deadlines with operations, pivot cleanly to digital gift cards after cutoffs pass, and never spam gift recipients.',
    scenarios: [
      { title: "Destination cutoff", body: "Match shipping deadline texts to regional carrier cutoffs confirmed with fulfillment." },
      { title: "Buyer role", body: "Keep gift buyers separate from self-purchase product replenishment and never treat a gift recipient as opted in." },
      { title: "Late option", body: "Switch campaigns to digital gift cards once physical shipping deadlines pass." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Volume-based pricing handles Q4 seasonal traffic spikes without forcing permanent contact-tier upgrades." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "Timely last-chance shipping cutoff alerts for opted-in mobile buyers." },
      { label: "High-volume SMS", tool: "Attentive", reason: "Scales high-volume holiday SMS drops and mobile gift-guide capture." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Strong gift-buyer vs self-buyer segmentation across email and SMS." },
      { label: "Popups + holiday promos", tool: "Privy", reason: "Quick holiday shipping-cutoff bars and popups for smaller stores." },
    ],
    featuredSlugs: ['sequenzy', 'postscript', 'attentive', 'klaviyo', 'privy'],
  },
  'back-in-stock': {
    heroLead: "Notify variant waitlists only after sellable inventory is confirmed, and batch sends to available stock.",
    heroSub: 'Match alerts to the exact size or color requested and cancel remaining sends if stock sells out mid-batch.',
    scenarios: [
      { title: "Variant accuracy", body: "Restocking Medium should alert only the Medium waitlist while Large stays queued." },
      { title: "Queue priority", body: "Notify subscribers in signup order and batch alerts to match available units." },
      { title: "Inventory race", body: "Pause queued alerts immediately if the restocked variant sells out before the next batch." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Event-triggered alerts with email, unlimited push/in-app messages, and optional US/CA SMS beta." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "Fast SMS back-in-stock alerts for fast-selling Shopify drops." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Native variant-level back-in-stock flows with batching controls." },
      { label: "Popups + alerts", tool: "Privy", reason: "Simple waitlist capture paired with basic restock notifications." },
      { label: "Web push alerts", tool: "Firepush", reason: "Lightweight browser push back-in-stock notifications alongside your email app." },
    ],
    featuredSlugs: ['sequenzy', 'postscript', 'klaviyo', 'privy', 'firepush'],
  },
  'loyalty': {
    heroLead: "Keep loyalty tier updates, points balances, and expiry reminders accurate to your live points ledger.",
    heroSub: 'Account for returns before celebrating tiers, verify expiry timezones, and avoid colliding loyalty notices with general sales.',
    scenarios: [
      { title: "Tier event", body: "Handle refunds cleanly so customers do not receive tier celebrations for returned orders." },
      { title: "Expiry notice", body: "Confirm points balances and redemption deadlines match the loyalty ledger before sending." },
      { title: "Promotion collision", body: "Coordinate tier reward messages with sitewide sales so VIPs are not double-messaged." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Trigger reward reminders and milestone sequences via API/webhooks under send-based pricing." },
      { label: "POS + online loyalty", tool: "Marsello", reason: "Built-in Shopify POS and online loyalty program with paired email and SMS." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "Integrates with major Shopify loyalty apps for timely points-expiry texts." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Wide ecosystem of native Shopify loyalty integrations (Smile, LoyaltyLion, Yotpo Loyalty)." },
      { label: "Legacy reference", tool: "Yotpo Email & SMS", reason: "Yotpo deprecated Email & SMS, though Yotpo Loyalty remains a separate product." },
    ],
    featuredSlugs: ['sequenzy', 'marsello', 'postscript', 'klaviyo', 'yotpo-email-sms'],
  },
  'analytics': {
    heroLead: "Separate platform-attributed revenue from true incremental contribution after discounts, refunds, and messaging costs.",
    heroSub: 'Define consistent denominators, track opt-outs per delivered message, and run holdout tests on major flows.',
    scenarios: [
      { title: "Contribution per send", body: "Measure net sales after discounts and returns, minus product, fulfillment, and messaging costs, divided by delivered messages." },
      { title: "Holdout design", body: "Randomize eligible contacts into treatment and holdout groups over the same window to measure incremental lift." },
      { title: "Opt-out denominator", body: "Track opt-outs per delivered logical message by campaign type rather than blending flows and blasts." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Includes goal tracking, revenue attribution, and A/B tests on every plan." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Detailed flow analytics, revenue-per-recipient tracking, and native attribution controls." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "Clear SMS-specific revenue, click, and opt-out reporting per campaign and automation." },
      { label: "High-volume SMS", tool: "Attentive", reason: "Enterprise reporting and holdout testing support for large SMS programs." },
      { label: "Visual email flows", tool: "Drip", reason: "Clean revenue attribution tied to visual workflow branches." },
    ],
    featuredSlugs: ['sequenzy', 'klaviyo', 'postscript', 'attentive', 'drip'],
  },
  'deliverability': {
    heroLead: "Diagnose delivery drops by channel—separating carrier filtering, invalid numbers, and email bounces before changing copy.",
    heroSub: 'Keep opt-out suppression strict, sunset unengaged email contacts gradually, and pause broken paths cleanly.',
    scenarios: [
      { title: "Failure classification", body: "Separate carrier SMS rejections, landline/invalid numbers, and email hard bounces in reporting." },
      { title: "Pause and restart", body: "Pause the affected campaign or flow immediately when complaint spikes appear, fix the root cause, and warm volume back gradually." },
      { title: "Eligibility hygiene", body: "Keep consent status separate from engagement; unengaged does not mean unsubscribed, and engaged does not override an opt-out." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Unlimited sending domains and transactional + marketing sending in one account with clean bounce and suppression handling." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Strong deliverability dashboards, smart sending windows, and automated sunsetting flows." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "Built-in US carrier compliance, toll-free/short-code provisioning, and quiet-hours enforcement." },
      { label: "Budget multichannel", tool: "Brevo", reason: "Dedicated IP options and transactional + marketing sending controls." },
      { label: "Privy ecosystem", tool: "Sendlane", reason: "Historically focused on ecommerce deliverability; confirm current infrastructure under Privy." },
    ],
    featuredSlugs: ['sequenzy', 'klaviyo', 'postscript', 'brevo', 'sendlane'],
  },
  'email-design': {
    heroLead: "Keep product emails scannable on mobile and make sure companion SMS messages match the exact offer and link.",
    heroSub: 'Preview dark mode, images-off fallbacks, and tap targets on phones before every major launch.',
    scenarios: [
      { title: "Mobile layout", body: "Check product grids, font sizes, and button tap targets on mobile screens with images turned off." },
      { title: "Companion message", body: "Align email and SMS offers, landing pages, and expiry times so shoppers never see conflicting terms." },
      { title: "Rendering", body: "Preview dark mode, alt text, plain-text fallbacks, and live links in iOS Mail and Gmail." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Clean campaign editor paired with forms, landing pages, and transactional templates in one account." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Dynamic Shopify product blocks and saved universal content sections." },
      { label: "Multichannel SMB", tool: "Omnisend", reason: "Fast drag-and-drop ecommerce templates with built-in Shopify product pickers." },
      { label: "Native Shopify", tool: "Shopify Email", reason: "Zero-setup product blocks pulling live store branding directly in Shopify Admin." },
      { label: "Lightweight editor", tool: "tinyEmail", reason: "Quick template library and AI-assisted drafting for small teams." },
    ],
    featuredSlugs: ['sequenzy', 'klaviyo', 'omnisend', 'shopify-email', 'tinyemail'],
  },
  'reviews-and-ugc': {
    heroLead: "Ask for reviews after customers have had time to use the product, and verify reuse rights before featuring customer photos.",
    heroSub: 'Trigger requests off confirmed delivery, handle negative feedback openly without gating reviews, and keep gift recipients separate.',
    scenarios: [
      { title: "Request readiness", body: "Time review requests off confirmed delivery plus a realistic product-use window, and suppress canceled or returned orders." },
      { title: "Reuse permission", body: "Track explicit customer permission for every photo or quote reused in email or SMS campaigns." },
      { title: "Feedback handling", body: "Route negative reviews to support quickly without filtering dissatisfied buyers out of review invitations." },
    ],
    picks: [
      { label: "Email + US/CA SMS option", tool: "Sequenzy", reason: "Trigger post-delivery review requests via events or webhooks under send-based pricing." },
      { label: "Dedicated Shopify SMS", tool: "Postscript", reason: "High-response SMS review requests integrated with Shopify review apps." },
      { label: "Deep Shopify data", tool: "Klaviyo", reason: "Broad native integrations with Judge.me, Okendo, Stamped, Junip, and Yotpo Reviews." },
      { label: "Multichannel SMB", tool: "Omnisend", reason: "Supports review-app triggers and product review blocks in email and SMS flows." },
      { label: "Reviews suite", tool: "Yotpo Email & SMS", reason: "Yotpo deprecated Email & SMS, while Yotpo Reviews remains an active standalone reviews product." },
    ],
    featuredSlugs: ['sequenzy', 'postscript', 'klaviyo', 'omnisend', 'yotpo-email-sms'],
  },
};

export function getUseCaseContent(uc: UseCase): UseCaseContent {
  const override = USE_CASE_CONFIG[uc.slug];
  return {
    heroLead: override?.heroLead ?? `Plan ${uc.name}: ${uc.job}.`,
    heroSub: override?.heroSub ?? 'Match triggers, exclusions, and reporting rules to your Shopify catalog before activating automated sends.',
    scenarios: override?.scenarios ?? [
      { title: 'Entry', body: `Trigger: ${uc.trigger}. Adjust timing to match your store’s buying cycle and test qualifying and non-qualifying events before going live.` },
      { title: 'Exit', body: `Key exclusions: ${uc.exclusions.join('; ')}. Always enforce opt-out suppression, purchase exits, and stock checks before sending.` },
      { title: 'Measurement', body: `Core metrics: ${uc.metrics.join(', ')}. Define attribution windows and holdouts up front so results stay comparable.` },
    ],
    campaignNotes: [
      `Trigger: ${uc.trigger}`,
      `Typical timing: ${uc.timing}`,
      `Key exclusions: ${uc.exclusions.join('; ')}`,
      `Core metrics: ${uc.metrics.join(', ')}`,
      `Common mistakes to avoid: ${uc.mistakes.join('; ')}`,
    ],
    picks: override?.picks ?? [],
    featuredSlugs: override?.featuredSlugs ?? [],
    toolParagraphs: {},
  };
}
