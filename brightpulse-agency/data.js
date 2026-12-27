const BP_SERVICES = {
  'seo-ai-search': {
    id: 'seo-ai-search',
    tag: 'Organic Growth · SEO & GEO',
    title: 'Technical SEO & AI Search Visibility',
    retainer: '$2,800 / mo',
    image: 'images/agency-analytics.webp',
    summary: 'Capture high-intent commercial buyers across Google Organic, AI Overviews, and Perplexity with clean technical architecture and bottom-funnel content.',
    deliverables: [
      'Full Core Web Vitals, crawl budget & schema JSON-LD remediation',
      '12 commercial-intent landing pages & comparison hubs per quarter',
      'Generative Engine Optimization (GEO) for ChatGPT & AI Overviews',
      'High-authority digital PR & contextual editorial link acquisition',
      'Live Looker Studio revenue & pipeline attribution dashboard'
    ],
    sprint: [
      'Days 1–30: Technical crawl audit, conversion tracking fix & quick-win keyword map',
      'Days 31–60: Launch money-page refreshes, comparison hubs & schema upgrades',
      'Days 61–90: Authority link velocity, CRO headline tests & pipeline scaling'
    ]
  },
  'paid-acquisition': {
    id: 'paid-acquisition',
    tag: 'Performance Ads · Google & Meta',
    title: 'Paid Search, Social & YouTube Scaling',
    retainer: '$3,500 / mo',
    image: 'images/agency-team.webp',
    summary: 'Profitable customer acquisition powered by server-side CAPI tracking, weekly creative sprint testing, and strict MER/CAC guardrails.',
    deliverables: [
      'Google Search, PMax & YouTube full-funnel campaign restructuring',
      'Meta Ads Advantage+ creative testing (8 new static/UGC hooks monthly)',
      'Server-side GA4, Meta CAPI & CRM offline conversion syncing',
      'Dedicated high-converting landing page wireframes & copy',
      'Weekly Slack performance digest + bi-weekly growth calls'
    ],
    sprint: [
      'Days 1–30: Wasted spend audit, server-side CAPI setup & winning angle matrix',
      'Days 31–60: Scale top 20% ad sets & launch dedicated landing page split tests',
      'Days 61–90: Expand to YouTube/LinkedIn retargeting & lower blended CAC by 25%+'
    ]
  },
  'cro-funnels': {
    id: 'cro-funnels',
    tag: 'Conversion Rate Optimization',
    title: 'Landing Pages & Funnel CRO Sprints',
    retainer: '$2,500 / mo',
    image: 'images/agency-studio.webp',
    summary: 'Turn existing traffic into booked demos and checkouts with heatmap research, rapid A/B testing, and persuasive UX redesigns.',
    deliverables: [
      'Session recording, scroll-depth & checkout drop-off diagnostics',
      '4 statistically valid A/B experiments shipped every month',
      'Custom high-speed WordPress / Webflow landing page builds',
      'Interactive ROI calculators & multi-step lead qualification forms'
    ],
    sprint: [
      'Days 1–30: Funnel leak audit, user interviews & prioritized test backlog',
      'Days 31–60: Ship top 4 hero, pricing & checkout friction A/B tests',
      'Days 61–90: Roll out winning templates site-wide & compound conversion lift'
    ]
  },
  'lifecycle-retention': {
    id: 'lifecycle-retention',
    tag: 'Email, SMS & CRM Retention',
    title: 'Lifecycle Email & Automated Revenue Flows',
    retainer: '$2,200 / mo',
    image: 'images/agency-analytics.webp',
    summary: 'Build a predictable 30%+ repeat revenue engine using segmented Klaviyo/HubSpot automations, win-back sequences, and VIP launch campaigns.',
    deliverables: [
      '8 core automated flows (Welcome, Abandonment, Post-Purchase, Win-Back)',
      'Deliverability & DMARC/DKIM inbox placement optimization',
      'Weekly segmented campaign calendar with plain-text & design tests',
      'Cohort LTV tracking & churn-prevention triggers'
    ],
    sprint: [
      'Days 1–30: Deliverability audit, list hygiene & core automated flows live',
      'Days 31–60: Behavioral segmentation & VIP loyalty trigger sequences',
      'Days 61–90: Scale automated revenue share to 30%–40% of total sales'
    ]
  }
};

const BP_CASES = {
  'cloudmetric': {
    id: 'cloudmetric',
    cat: 'seo',
    client: 'CloudMetric SaaS',
    metric: '+312% Organic Pipeline',
    sub: 'B2B Analytics Platform · SEO & GEO',
    image: 'images/agency-analytics.webp',
    challenge: 'CloudMetric relied 90% on expensive LinkedIn ads with a $1,420 cost per qualified demo and almost zero visibility on bottom-funnel comparison queries.',
    solution: 'We rebuilt their technical taxonomy, launched 28 competitor comparison & integration hubs, and implemented structured schema that captured Google AI Overviews.',
    results: ['+312% qualified organic demo requests in 6 months', '44% reduction in blended customer acquisition cost', '$2.4M attributed organic pipeline added']
  },
  'verve-home': {
    id: 'verve-home',
    cat: 'paid',
    client: 'Verve Home Goods',
    metric: '4.8x Blended ROAS',
    sub: 'DTC Home & Lighting · Google & Meta Ads',
    image: 'images/agency-team.webp',
    challenge: 'Rising Meta CPMs stalled monthly revenue at $140K/mo while broken browser tracking under-reported 30% of conversions.',
    solution: 'Deployed server-side Meta CAPI, restructured Google Shopping feeds by margin tier, and shipped 16 modular UGC + studio ad creatives.',
    results: ['Scaled from $140K to $410K/mo in 120 days', 'Maintained 4.8x blended ROAS at 2.9x higher spend', '+38% landing page conversion rate']
  },
  'northstar-health': {
    id: 'northstar-health',
    cat: 'cro',
    client: 'NorthStar Clinics',
    metric: '+64% Booked Consults',
    sub: 'Multi-Location Health Group · CRO & Funnels',
    image: 'images/agency-studio.webp',
    challenge: 'Over 18,000 monthly visitors landed on slow service pages with a confusing 11-field contact form, yielding a 1.1% booking rate.',
    solution: 'Designed a 3-step interactive appointment matcher, simplified mobile pricing tables, and ran 9 consecutive A/B tests across hero and social proof blocks.',
    results: ['+64% lift in confirmed patient consultations', 'Form completion rate jumped from 1.1% to 2.9%', '$840K annualized new patient revenue']
  }
};
