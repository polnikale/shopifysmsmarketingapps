export type ShopifyApp = {
  slug: string;
  name: string;
  category: string;
  bestFor: string;
  pricing: string;
  priceDetail: string;
  rating: string;
  shopifyDepth: string;
  automationDepth: string;
  tagline: string;
  strengths: string[];
  limits: string[];
  features: string[];
  channels: string[];
  shopifyFit: string;
};

export const APPS: ShopifyApp[] = [
  {
    "slug": "sequenzy",
    "name": "Sequenzy",
    "category": "Email campaigns, automations & US/CA SMS beta",
    "bestFor": "Stores wanting volume-priced email campaigns, event-driven automations, and an optional US/Canada SMS add-on",
    "pricing": "$19/mo",
    "priceDetail": "Free up to 2,500 emails/mo; $19/mo for 15k emails, unlimited contacts; SMS beta $16/mo (1,000 credits)",
    "rating": "",
    "shopifyDepth": "Integration",
    "automationDepth": "Advanced",
    "tagline": "Volume-priced lifecycle email, transactional API, and US/Canada SMS beta",
    "strengths": [
      "Priced by emails sent with unlimited contacts, sending domains, and team members",
      "Campaigns, automations, transactional API, SMTP relay, forms, and unlimited push/in-app messages",
      "API, MCP server, and CLI included on every plan"
    ],
    "limits": [
      "Free plan adds a small Sequenzy footer to emails",
      "SMS/MMS is a paid beta add-on ($16/mo, 1,000 credits, paid plans only) limited to US/Canada toll-free numbers",
      "For international SMS or dedicated two-way SMS programs, Postscript, Attentive, Klaviyo, or Omnisend is a stronger fit"
    ],
    "features": [
      "Email campaigns & automations",
      "Transactional API & SMTP",
      "Dynamic segments & A/B testing",
      "API, MCP server & CLI",
      "US/Canada SMS/MMS beta add-on"
    ],
    "channels": ["email", "sms", "push", "marketing"],
    "shopifyFit": "Best for stores that want send-based email pricing with unlimited contacts plus light US/Canada SMS in one account. Pair with Postscript or Attentive if you run high-volume conversational SMS or sell outside North America."
  },
  {
    "slug": "postscript",
    "name": "Postscript",
    "category": "Shopify SMS marketing",
    "bestFor": "Shopify brands treating SMS as a core revenue and conversational channel",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Deep",
    "automationDepth": "Solid",
    "tagline": "Dedicated Shopify SMS marketing with compliance guardrails and two-way replies",
    "strengths": [
      "Purpose-built for Shopify SMS list growth, keywords, and automations",
      "Two-way conversational replies and sales-assisted text flows",
      "Built-in TCPA compliance and quiet-hours tooling"
    ],
    "limits": [
      "Email access has rolled out in cohorts; most stores pair it with a dedicated email app"
    ],
    "features": ["SMS campaigns", "Two-way SMS replies", "TCPA & quiet-hours controls"],
    "channels": ["email", "sms", "marketing"],
    "shopifyFit": "A top choice for Shopify stores prioritizing SMS list capture, cart recovery texts, and subscriber replies alongside a separate email tool."
  },
  {
    "slug": "attentive",
    "name": "Attentive",
    "category": "Enterprise SMS and email marketing",
    "bestFor": "High-volume DTC brands running large mobile SMS and email programs",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Deep",
    "automationDepth": "Advanced",
    "tagline": "Mobile-first SMS capture and coordinated email/SMS journeys at scale",
    "strengths": [
      "High-converting two-tap mobile signup units",
      "Coordinated SMS and email journeys with transactional messaging support",
      "Dedicated onboarding and strategic account support"
    ],
    "limits": [
      "Contract-based pricing and minimums are heavy for smaller Shopify stores"
    ],
    "features": ["Email and SMS campaigns", "Mobile signup units", "Audience personalization"],
    "channels": ["email", "sms", "marketing"],
    "shopifyFit": "Suited to established Shopify brands with heavy mobile traffic and the budget for a managed, high-volume SMS program."
  },
  {
    "slug": "klaviyo",
    "name": "Klaviyo",
    "category": "Email and SMS automation",
    "bestFor": "Shopify stores wanting unified customer profiles, deep event filtering, and email + SMS",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Deep",
    "automationDepth": "Advanced",
    "tagline": "Unified Shopify customer data powering granular email and SMS flows",
    "strengths": [
      "Deep real-time Shopify event and catalog sync",
      "Unified email and SMS customer profiles with separate consent tracking",
      "Flexible flow branching, A/B splits, and dynamic product blocks"
    ],
    "limits": [
      "Active-profile pricing scales quickly as subscriber lists grow",
      "SMS availability varies by country and number registration rules"
    ],
    "features": ["Shopify event sync", "Unified customer profiles", "Email and SMS flows"],
    "channels": ["email", "sms", "marketing"],
    "shopifyFit": "Strong all-in-one option when you want email and SMS triggered from the same Shopify event history without maintaining two platforms."
  },
  {
    "slug": "omnisend",
    "name": "Omnisend",
    "category": "Email, SMS and web push",
    "bestFor": "SMB Shopify stores coordinating email, SMS, and push from one builder",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Deep",
    "automationDepth": "Solid",
    "tagline": "Prebuilt multichannel ecommerce flows across email, SMS, and web push",
    "strengths": [
      "Email, SMS, and browser push inside the same workflow builder",
      "Prebuilt Shopify cart recovery, welcome, and post-purchase templates",
      "Built-in signup forms and wheel popups"
    ],
    "limits": [
      "International SMS charges vary by destination country",
      "Less custom data modeling flexibility than Klaviyo"
    ],
    "features": ["Email and SMS campaigns", "Signup forms", "Ecommerce automations"],
    "channels": ["email", "sms", "marketing"],
    "shopifyFit": "Practical fit for small and mid-sized Shopify stores that want email, SMS, and web push working out of the box without enterprise setup overhead."
  },
  {
    "slug": "shopify-email",
    "name": "Shopify Email",
    "category": "Shopify Messaging (formerly Shopify Email)",
    "bestFor": "Smaller stores running straightforward campaigns inside Shopify Admin",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Native",
    "automationDepth": "Basic",
    "tagline": "Native Shopify Admin campaigns with direct catalog access",
    "strengths": [
      "Zero sync lag—built directly inside Shopify Admin",
      "Pulls live product images, prices, and links automatically",
      "Covers basic welcome and abandoned checkout automations"
    ],
    "limits": [
      "Limited branching, segmentation, and SMS tooling compared to dedicated platforms"
    ],
    "features": ["Admin email campaigns", "Live Shopify catalog blocks", "Basic automations"],
    "channels": ["email", "sms", "whatsapp", "marketing"],
    "shopifyFit": "Best as a low-friction baseline for new stores before committing to a dedicated SMS and lifecycle platform."
  },
  {
    "slug": "yotpo-email-sms",
    "name": "Yotpo Email & SMS",
    "category": "Discontinued Email and SMS product",
    "bestFor": "Legacy Yotpo messaging accounts completing migration",
    "pricing": "Discontinued",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "",
    "automationDepth": "",
    "tagline": "Discontinued Yotpo Email & SMS product; retained for migration context",
    "strengths": [
      "Yotpo published migration partner guides for departing merchants"
    ],
    "limits": [
      "Yotpo deprecated Email & SMS at the end of 2025; not available for new deployments",
      "Reviews and Loyalty remain separate Yotpo products"
    ],
    "features": ["Legacy migration reference"],
    "channels": ["marketing"],
    "shopifyFit": "Not an option for new SMS programs. Legacy users should preserve opt-out exports and move sending to an active platform while deciding separately on Yotpo Reviews or Loyalty."
  },
  {
    "slug": "privy",
    "name": "Privy",
    "category": "Onsite capture, email and SMS",
    "bestFor": "Small Shopify stores pairing popups with straightforward email and SMS",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Deep",
    "automationDepth": "Basic",
    "tagline": "Onsite popups paired with basic ecommerce email and SMS",
    "strengths": [
      "Easy-to-launch popups, flyouts, and free-shipping bars",
      "Combines list capture with simple welcome and cart flows",
      "Acquired Sendlane to expand messaging capabilities"
    ],
    "limits": [
      "Simpler segmentation and SMS automation than dedicated SMS apps",
      "Legacy Shopify App Store listing availability has changed; confirm onboarding directly with Privy"
    ],
    "features": ["Popups", "Email and SMS flows", "Coupon delivery"],
    "channels": ["email", "sms", "marketing"],
    "shopifyFit": "Useful for small stores prioritizing onsite signup capture and lightweight welcome or cart reminders."
  },
  {
    "slug": "smsbump",
    "name": "SMSBump",
    "category": "Legacy Yotpo SMS brand",
    "bestFor": "Merchants auditing legacy SMSBump consent and opt-out exports",
    "pricing": "Discontinued",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "",
    "automationDepth": "",
    "tagline": "Legacy SMSBump brand folded into Yotpo Email & SMS and deprecated",
    "strengths": [
      "Historical Shopify SMS platform with Yotpo migration guides"
    ],
    "limits": [
      "Deprecated alongside Yotpo Email & SMS at the end of 2025"
    ],
    "features": ["Legacy migration reference"],
    "channels": ["marketing"],
    "shopifyFit": "Retained as a migration reference only. Ensure historical STOP and suppression records carry cleanly into your replacement SMS tool."
  },
  {
    "slug": "recart",
    "name": "Recart",
    "category": "Shopify SMS and managed services",
    "bestFor": "DTC stores wanting SMS popups, cart recovery, and hands-on strategist support",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Deep",
    "automationDepth": "Basic",
    "tagline": "Shopify SMS list growth and cart recovery with optional managed services",
    "strengths": [
      "Built for Shopify SMS popups and cart recovery flows",
      "Optional managed campaign execution for lean teams"
    ],
    "limits": [
      "SMS-focused; requires a separate email platform for full lifecycle marketing"
    ],
    "features": ["SMS campaigns", "Popup capture", "Managed program options"],
    "channels": ["sms", "marketing"],
    "shopifyFit": "Fits Shopify brands that want managed help launching and running SMS list capture and cart recovery."
  },
  {
    "slug": "mailchimp",
    "name": "Mailchimp",
    "category": "General email and ecommerce marketing",
    "bestFor": "Stores keeping an existing Mailchimp audience connected to Shopify",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Integration",
    "automationDepth": "Basic",
    "tagline": "Broad email marketing platform with Shopify sync and optional SMS",
    "strengths": [
      "Familiar campaign editor and template library",
      "Syncs Shopify customer and order data to existing audiences"
    ],
    "limits": [
      "SMS country availability and ecommerce automation depth trail Shopify-first tools",
      "Separate audiences can cause duplicate contact billing"
    ],
    "features": ["Shopify connection", "Email marketing", "SMS add-on"],
    "channels": ["email", "sms", "marketing"],
    "shopifyFit": "Sensible if you already run an established newsletter in Mailchimp, though dedicated Shopify SMS tools offer stronger mobile workflows."
  },
  {
    "slug": "drip",
    "name": "Drip",
    "category": "Ecommerce email automation",
    "bestFor": "Operators building visual, behavior-based ecommerce email journeys",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Deep",
    "automationDepth": "Advanced",
    "tagline": "Visual ecommerce email workflows and customer-data segmentation",
    "strengths": [
      "Clean visual workflow builder with split testing",
      "Strong Shopify purchase and browse segmentation",
      "Built-in onsite signup forms"
    ],
    "limits": [
      "Email-focused; pair with a dedicated SMS app if SMS is a primary channel"
    ],
    "features": ["Ecommerce email", "Visual workflows", "Customer-data personalization"],
    "channels": ["email", "marketing"],
    "shopifyFit": "Strong email engine to pair with a dedicated SMS tool like Postscript when you want visual email workflows without paying for an all-in-one suite."
  },
  {
    "slug": "activecampaign",
    "name": "ActiveCampaign",
    "category": "Marketing automation and CRM",
    "bestFor": "B2B, wholesale, and high-AOV Shopify stores linking email and SMS to sales pipelines",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Integration",
    "automationDepth": "Advanced",
    "tagline": "Conditional marketing automation combined with CRM sales pipelines",
    "strengths": [
      "Connects Shopify orders to CRM deal pipelines and lead scoring",
      "Deep conditional automation branching",
      "Optional SMS add-ons for transactional and sales reminders"
    ],
    "limits": [
      "Less ecommerce merchandising focus than Klaviyo or Postscript",
      "Extra CRM complexity if you only sell standard DTC"
    ],
    "features": ["Shopify integration", "Marketing automation", "CRM pipelines"],
    "channels": ["email", "sms", "marketing"],
    "shopifyFit": "Best for wholesale or high-ticket Shopify stores where sales reps and automated lifecycle messages need to share one CRM."
  },
  {
    "slug": "brevo",
    "name": "Brevo",
    "category": "Brevo PushOwl for Shopify",
    "bestFor": "Budget-conscious stores wanting email, SMS, web push, and WhatsApp in one stack",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Integration",
    "automationDepth": "Solid",
    "tagline": "Send-based email, SMS, push, and WhatsApp connected to Shopify via PushOwl",
    "strengths": [
      "Shopify customer, catalog, and order sync via PushOwl",
      "Combines email, SMS, web push, and WhatsApp campaigns",
      "Email pricing based on send volume rather than contact count"
    ],
    "limits": [
      "Uses PushOwl as the current Shopify integration rather than Brevo's legacy app",
      "Lighter ecommerce SMS compliance tooling than US-focused SMS specialists"
    ],
    "features": ["Shopify sync via PushOwl", "Email, SMS, push & WhatsApp", "Transactional email"],
    "channels": ["email", "sms", "push", "whatsapp", "marketing"],
    "shopifyFit": "Good budget multichannel fit for stores with large lists looking for send-based email pricing alongside web push and WhatsApp."
  },
  {
    "slug": "sendlane",
    "name": "Sendlane",
    "category": "Ecommerce email & SMS (acquired by Privy)",
    "bestFor": "Existing Sendlane users assessing continuity under Privy",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Deep",
    "automationDepth": "Solid",
    "tagline": "Ecommerce email and SMS platform now operating under Privy",
    "strengths": [
      "Built for ecommerce email and SMS lifecycle flows",
      "Shopify event tracking and revenue reporting"
    ],
    "limits": [
      "Acquired by Privy; clarify account continuity, roadmap, and contract terms directly"
    ],
    "features": ["Email and SMS flows", "Shopify event tracking"],
    "channels": ["email", "sms", "marketing"],
    "shopifyFit": "Mostly relevant to current Sendlane accounts planning continuity under Privy rather than net-new SMS evaluations."
  },
  {
    "slug": "aftership-email",
    "name": "AfterShip Email",
    "category": "AfterShip Email Marketing and SMS",
    "bestFor": "Stores already on AfterShip tracking/returns that want basic paired marketing flows",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Integration",
    "automationDepth": "Basic",
    "tagline": "Email, SMS, and popup marketing built alongside the AfterShip ecosystem",
    "strengths": [
      "Pairs basic email/SMS marketing with AfterShip's post-purchase suite",
      "Includes conversion popups and prebuilt templates"
    ],
    "limits": [
      "Marketing is billed separately from AfterShip Tracking and Returns",
      "Lighter segmentation and SMS controls than specialist apps"
    ],
    "features": ["Behavior-based email flows", "Email and SMS templates", "Popups"],
    "channels": ["email", "sms", "push", "marketing"],
    "shopifyFit": "Convenient add-on if you already run AfterShip for order tracking and want simple promotional flows from the same vendor."
  },
  {
    "slug": "justuno",
    "name": "Justuno",
    "category": "Onsite list capture",
    "bestFor": "Stores upgrading popup targeting and product quizzes to feed email/SMS apps",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Deep",
    "automationDepth": "Minimal",
    "tagline": "Targeted popups, quizzes, and onsite conversion tools for Shopify",
    "strengths": [
      "Advanced popup rules, exit intent, and product quizzes",
      "Passes captured attributes and channel consent to your primary SMS/email app"
    ],
    "limits": [
      "Capture layer only—does not send SMS or email campaigns itself"
    ],
    "features": ["Popups", "Product quizzes", "Audience capture"],
    "channels": ["capture", "marketing"],
    "shopifyFit": "Pair with Postscript, Klaviyo, or Sequenzy when you need richer onsite targeting and quiz-based list growth."
  },
  {
    "slug": "rejoiner",
    "name": "Rejoiner",
    "category": "Managed email and SMS lifecycle",
    "bestFor": "Brands wanting a retention team to run strategy and creative alongside software",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Integration",
    "automationDepth": "Solid",
    "tagline": "Lifecycle email and SMS software paired with managed retention services",
    "strengths": [
      "Combines email/SMS software with dedicated retention strategists and creative production",
      "Focused on cart recovery and repeat purchase journeys"
    ],
    "limits": [
      "Service-led model costs more than self-serve teams need"
    ],
    "features": ["Email and SMS platform", "Managed retention services"],
    "channels": ["email", "sms", "marketing"],
    "shopifyFit": "Fits mid-sized Shopify stores that prefer outsourcing flow copy, design, and ongoing lifecycle maintenance."
  },
  {
    "slug": "marsello",
    "name": "Marsello",
    "category": "Loyalty and multichannel marketing",
    "bestFor": "Retailers uniting Shopify POS loyalty with online email and SMS campaigns",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Deep",
    "automationDepth": "Basic",
    "tagline": "Omnichannel loyalty, POS customer profiles, and email/SMS messaging",
    "strengths": [
      "Connects Shopify POS and online loyalty balances in one account",
      "Built-in points, tier, and referral reward messaging"
    ],
    "limits": [
      "Lighter SMS campaign automation than standalone SMS tools",
      "Phone-only POS customers need email matching to unify online records"
    ],
    "features": ["Loyalty and referrals", "Email and SMS campaigns", "POS sync"],
    "channels": ["email", "sms", "marketing"],
    "shopifyFit": "Strong pick for brick-and-mortar Shopify POS retailers tying loyalty points directly into repeat-visit email and SMS."
  },
  {
    "slug": "firepush",
    "name": "Firepush",
    "category": "Web push and SMS alerts",
    "bestFor": "Stores adding lightweight browser push alerts for cart recovery and price drops",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Basic",
    "automationDepth": "Basic",
    "tagline": "Browser push notifications for cart recovery and back-in-stock alerts",
    "strengths": [
      "Fast setup for browser push cart recovery and price-drop alerts",
      "Captures browser subscribers without requiring an email or phone number"
    ],
    "limits": [
      "Focused on web push; older email and SMS campaign tools were sunset",
      "Limited to browsers that support web push opt-ins"
    ],
    "features": ["Web push notifications", "Cart and price-drop alerts"],
    "channels": ["sms", "push", "marketing"],
    "shopifyFit": "Use as a lightweight web-push companion rather than a full SMS or email platform."
  },
  {
    "slug": "tinyemail",
    "name": "tinyEmail",
    "category": "AI-assisted email marketing",
    "bestFor": "Small Shopify stores wanting quick AI-assisted email drafting and basic flows",
    "pricing": "",
    "priceDetail": "",
    "rating": "",
    "shopifyDepth": "Basic",
    "automationDepth": "Basic",
    "tagline": "Lightweight email builder with templates and AI-assisted copy",
    "strengths": [
      "Simple email editor and template library for small teams",
      "Quick setup for basic newsletters and welcome flows"
    ],
    "limits": [
      "Email-focused; does not replace a dedicated Shopify SMS marketing platform"
    ],
    "features": ["Email editor", "Templates", "Basic automations"],
    "channels": ["email", "marketing"],
    "shopifyFit": "Suited to lean Shopify stores wanting simple email newsletters; pair with an SMS app if text campaigns are a priority."
  }
];

export function appBySlug(slug: string) {
  return APPS.find((a) => a.slug === slug);
}

export function channelApps(channel: string) {
  return APPS.filter((app) => app.channels.includes(channel));
}

export function comparisonPairs() {
  const pairs: [ShopifyApp, ShopifyApp][] = [];
  const emailApps = APPS;
  for (let i = 0; i < emailApps.length; i++) {
    for (let j = i + 1; j < Math.min(emailApps.length, i + 7); j++) {
      pairs.push([emailApps[i], emailApps[j]]);
    }
  }
  return pairs.slice(0, 70);
}
