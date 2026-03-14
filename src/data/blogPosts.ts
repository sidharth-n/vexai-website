export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  dateISO: string
  cover: string
  tag: string
  readTime: string
  content: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'what-happens-after-acquisition',
    title: 'What Happens to Your App After an Acquisition?',
    excerpt:
      'Most founders worry about what comes next. Here\'s how we approach transition, continuity, and long-term product investment.',
    date: 'Mar 1, 2026',
    dateISO: '2026-03-01',
    cover: '/images/blog-acquisition.png',
    tag: 'Insights',
    readTime: '8 min read',
    content: `
For most founders, selling a software business is one of the most consequential decisions of their career. They've spent years — sometimes a decade or more — building something they care deeply about. And the question that keeps them up at night isn't usually about valuation. It's about what happens *after*.

Will the product be shut down? Will the team be gutted? Will the users they fought so hard to win be treated as an afterthought?

These are fair concerns. The software acquisition landscape is littered with stories of products that were acquired, stripped for parts, and left to rot. We understand why founders approach these conversations with skepticism.

At VexAI, we think about acquisitions differently.

## We buy to build, not to strip

Our model is straightforward: we acquire software products with strong fundamentals — a loyal user base, a clear value proposition, and real utility — and we invest in making them better.

This isn't a financial engineering exercise. We don't buy companies to cut costs, jack up prices, and flip them in 18 months. We acquire products because we believe they have untapped potential, and we have the teams and technology to unlock it.

## The first 90 days

When we complete an acquisition, the first 90 days are focused on three things:

**1. Listening.** Before we change anything, we need to understand what we've acquired. That means deep technical audits, user research, and conversations with the outgoing team. We want to understand the product inside and out — what works, what doesn't, and where the biggest opportunities lie.

**2. Stabilization.** Every acquired product has tech debt. Some of it is critical, some of it is benign. Our engineering teams prioritize the bugs and infrastructure issues that affect user experience. We fix what's broken before we build what's new.

**3. Roadmap alignment.** Within the first 90 days, we develop a clear product roadmap for the next 12 months. This roadmap is informed by data — usage analytics, churn analysis, support ticket patterns — not by assumptions.

## What about the team?

This is often the most sensitive topic. Here's how we think about it:

We value the institutional knowledge that existing teams bring. The people who built the product understand its users, its quirks, and its potential in ways that no amount of due diligence can replicate.

Where possible, we retain key team members and integrate them into our operational structure. In some cases, founders choose to stay on in an advisory role. In others, the transition is clean — the founder exits, and our team takes the reins.

There's no one-size-fits-all approach. What matters is that the transition is planned, transparent, and respectful of everyone involved.

## Investment, not extraction

After the initial transition period, the real work begins. This is where we deploy our cross-functional teams — product managers, engineers, designers, data scientists — to accelerate the product's growth.

Our typical investments include:

- **Infrastructure modernization.** Migrating to more scalable architectures, improving CI/CD pipelines, and reducing hosting costs.
- **AI integration.** Implementing machine learning models for personalization, recommendation, pricing optimization, and automated support.
- **Product expansion.** Adding features that users have been requesting, expanding into adjacent use cases, and improving onboarding flows.
- **Monetization refinement.** Testing pricing tiers, optimizing conversion funnels, and reducing involuntary churn through smarter payment recovery.

These aren't cosmetic changes. They represent sustained, multi-quarter commitments to making the product genuinely better for its users.

## The long game

We're not building a portfolio to sell. We acquire products to own and operate them for the long term. That means we're aligned with the same outcomes that founders care about: happy users, sustainable revenue, and a product that continues to evolve.

If you're a founder thinking about a transition, the most important question to ask any acquirer isn't about the price. It's about the plan.

What will happen to your product after the deal closes? What does the acquirer's track record look like? Do they have the operational capability to actually execute on their promises?

Those are the questions we welcome — because we have good answers for them.

---

*If you're exploring options for your software business and want to understand what a transition with VexAI looks like, [reach out](/contact). Every conversation is confidential.*
    `,
  },
  {
    slug: 'how-we-value-software-businesses',
    title: 'How We Think About Valuing Software Businesses',
    excerpt:
      'Revenue multiples are only part of the story. We look at product quality, user loyalty, and untapped potential.',
    date: 'Feb 12, 2026',
    dateISO: '2026-02-12',
    cover: '/images/blog-valuation.png',
    tag: 'Process',
    readTime: '10 min read',
    content: `
When founders first consider selling their software business, the conversation inevitably turns to multiples. "What's the market rate?" "Is my company worth 3x or 5x revenue?"

These are reasonable questions, and multiples do matter. But in our experience, the best acquisitions — for both sides — happen when the valuation reflects the full picture, not just a formula applied to last year's ARR.

Here's how we think about valuing software businesses at VexAI.

## The limits of revenue multiples

Revenue multiples are a useful starting point, but they can be misleading if used in isolation.

The median private SaaS company sells for roughly 3x to 5x annual revenue. Venture-backed companies with rapid growth might command 7x to 10x or more. Smaller, bootstrapped products sometimes trade at lower multiples but with higher relative profitability.

But these ranges obscure enormous variation. Two companies with identical revenue can have wildly different valuations based on factors that don't show up in a simple multiple:

- **Revenue quality.** A company with 95% recurring revenue, paid annually, is fundamentally different from one with 95% monthly subscriptions and high churn.
- **Growth trajectory.** Accelerating growth commands a premium. Decelerating growth raises questions about market saturation or product-market fit erosion.
- **Margin profile.** Gross margins above 80% are the norm for SaaS, but operating margins can vary from negative to 40%+.

## What we look at beyond the numbers

At VexAI, we evaluate software businesses through a lens that goes beyond financials. We're looking for products where we can create substantial value — and that means understanding the business at a deeper level.

### Product quality and technical foundation

We conduct thorough technical assessments as part of our due diligence. Not because we're looking for reasons to lower the price, but because the state of the codebase directly affects how quickly we can invest and improve.

Products built on modern, maintainable architectures give us a head start. But we're not scared of technical debt — we have the engineering capacity to address it. What matters more is whether the underlying product concept is sound and whether the technical challenges are tractable.

### User loyalty and engagement

We pay close attention to user engagement metrics: daily/weekly/monthly active users, session length, feature adoption, and — critically — organic growth. Products with strong word-of-mouth dynamics and loyal user communities are disproportionately valuable.

Net Revenue Retention (NRR) is one of our most-watched metrics. An NRR above 100% means existing customers are spending more over time — a powerful signal of product-market fit. Companies with NRR above 120% can command significant premiums, and rightly so.

### Untapped potential

This is where our assessment differs most from a purely financial buyer.

We actively seek software products that are *underperforming relative to their potential*. This might mean:

- A product with engaged users but poor monetization
- A tool with excellent core functionality but outdated design
- An app with strong organic traffic but no conversion optimization
- A platform with a loyal niche community but no expansion strategy

These are exactly the scenarios where our operational capabilities — AI implementation, growth engineering, product design, monetization expertise — create the most value.

## The Rule of 40 and efficient growth

One framework we find useful is the **Rule of 40**, which states that a healthy SaaS company's revenue growth rate plus its EBITDA margin should equal or exceed 40%.

A company growing at 30% with 15% margins (= 45) is healthier than one growing at 50% while burning cash at -20% margins (= 30). This framework captures the balance between growth and efficiency that we believe in.

For companies that don't yet meet the Rule of 40, we look at the *trajectory*. Can we get there within 12-18 months of operational improvement? If the answer is yes, that potential is factored into our valuation.

## Our valuation approach

We typically consider multiple valuation methodologies and triangulate:

| Method | Best For | Our Perspective |
|--------|----------|----------------|
| Revenue multiples (EV/ARR) | High-growth SaaS | Useful benchmark, adjusted for quality |
| EBITDA multiples | Profitable, mature businesses | Reflects cash generation capacity |
| Discounted Cash Flow | Complex scenarios | Captures long-term value creation |
| Comparable transactions | Market calibration | Grounded in recent deal data |

We don't apply a one-size-fits-all formula. Each business is unique, and our valuations reflect that.

## What founders should focus on

If you're thinking about selling your software business, here are the levers that typically have the biggest impact on valuation:

1. **Clean, predictable revenue.** Reduce reliance on one-time fees. Build recurring revenue streams.
2. **Strong retention metrics.** Logo retention above 90% and NRR above 100% are clear signals of value.
3. **Documented processes.** Businesses that can operate without the founder's daily involvement command a premium.
4. **Growth with efficiency.** Profitable growth, or a clear path to profitability, matters more than raw growth rate.
5. **Clear data trail.** Clean analytics, well-tracked cohorts, and transparent financials accelerate due diligence and build buyer confidence.

## The human side of valuation

Numbers tell an important story, but they don't tell the whole story. We also consider:

- The founder's goals and timeline
- The team's experience and willingness to transition
- The competitive dynamics of the market
- The strategic fit with our existing portfolio

A great acquisition is one where both sides feel the deal was fair and the transition was smooth. That requires more than getting the multiple right — it requires understanding what the business is really worth, in the fullest sense of the word.

---

*Curious what your software business might be worth? We're happy to have a confidential, no-pressure conversation. [Get in touch](/contact).*
    `,
  },
  {
    slug: 'ai-opportunity-undermonetized-apps',
    title: 'The AI Opportunity in Undermonetized Apps',
    excerpt:
      'Thousands of well-built apps are leaving money on the table. AI can unlock growth that wasn\'t possible two years ago.',
    date: 'Mar 11, 2026',
    dateISO: '2026-03-11',
    cover: '/images/blog-ai.png',
    tag: 'Thesis',
    readTime: '7 min read',
    content: `
There's a class of software product that we find particularly compelling: apps that have achieved genuine product-market fit, have loyal users, and generate steady revenue — but are dramatically undermonetized relative to their potential.

These products exist everywhere. They're productivity tools charging $4/month when comparable products charge $12. They're mobile apps with millions of downloads but single-digit conversion rates to paid. They're SaaS platforms with excellent core functionality but no expansion revenue strategy.

Two years ago, improving these products required significant engineering investment. Today, AI has fundamentally changed the economics of software improvement — and the opportunity is enormous.

## The undermonetization gap

Let's put numbers to this. In the mobile app space alone, the average revenue per user (ARPU) varies by more than 100x between the top-performing apps and the median. Most of this gap isn't explained by product quality or market size. It's explained by monetization sophistication.

The typical undermonetized app shares some common characteristics:

- **Built by product-focused founders.** The founder cared about building a great product, not about squeezing every dollar from the user base. Admirable, but it leaves money on the table.
- **Generic pricing.** One price, for everyone, everywhere. No dynamic pricing, no geographic segmentation, no value-based tiers.
- **Minimal conversion optimization.** The free-to-paid funnel hasn't been A/B tested. The paywall is an afterthought. The upgrade prompts are either non-existent or annoying.
- **No expansion revenue.** Existing users have no reason to spend more over time. No add-ons, no premium features, no usage-based pricing.

These aren't product failures. They're monetization gaps — and AI is uniquely suited to closing them.

## How AI changes the equation

The reason AI is so transformative for undermonetized apps isn't that it's a magic revenue button. It's that AI dramatically reduces the cost and complexity of implementing sophisticated monetization and engagement strategies.

### Personalized pricing and offers

Traditional A/B testing of pricing requires significant traffic, time, and statistical expertise. AI-powered pricing systems can learn individual willingness-to-pay patterns and dynamically adjust offers.

This doesn't mean showing different prices to different people. It means intelligently determining the right moment to present an upgrade offer, the right feature to highlight, and the right price point for a given market segment — all in real time.

Companies like RevenueCat report that apps implementing AI-driven paywall optimization see 15-30% improvements in conversion rates within the first quarter.

### Intelligent feature enhancement

AI allows us to add meaningful features to existing products at a fraction of the cost of traditional development:

- **Smart recommendations** that help users discover features they didn't know existed
- **Automated content generation** that increases the value proposition of creative and productivity tools
- **Predictive analytics** that transform data-heavy apps from reporting tools into decision-making tools
- **Natural language interfaces** that make complex products accessible to a broader audience

Each of these enhancements increases the product's perceived value, which supports premium pricing.

### Churn prediction and prevention

Perhaps the highest-ROI application of AI in subscription apps is churn prediction. Machine learning models can identify users likely to cancel days or weeks before they actually do, based on behavioral signals:

- Declining usage frequency
- Reduced feature breadth
- Support ticket patterns
- Payment failure history

With these predictions, we can proactively intervene — adjusting the experience, offering personalized incentives, or simply reaching out to understand what's not working.

Reducing churn by just 5 percentage points on a $5M ARR product is worth $250K in annual revenue. At scale, the numbers become transformative.

### Smarter user acquisition

AI has revolutionized how we think about user acquisition economics. Modern ML models can:

- Predict lifetime value (LTV) at the point of acquisition
- Optimize ad spend across channels in real time
- Identify high-value user segments that organic channels miss
- Generate and test creative assets at scale

For undermonetized apps, where the gap between current and potential LTV is largest, these capabilities translate directly into profitable growth.

## Why now?

Two years ago, adding AI-powered features to an existing product required a dedicated ML team, months of development, and significant infrastructure investment. Today, the cost has dropped by an order of magnitude. Foundation models, pre-trained embeddings, and cloud-hosted inference APIs mean a small team can ship meaningful AI features in weeks, not quarters.

This shift has created a category of opportunity that didn't exist before: products with strong foundations that can be dramatically improved and more effectively monetized with modern AI capabilities.

## What we look for

When we evaluate undermonetized apps, we ask three questions:

1. **Is there real product-market fit?** Retention curves, organic growth, and user engagement don't lie. If users love the product, the monetization gap is solvable.

2. **Is the monetization gap structural or intentional?** Some founders deliberately keep prices low. Others simply haven't invested in monetization. Both are opportunities, but they require different approaches.

3. **Can AI create meaningful value?** Not every product benefits from AI. We look for use cases where machine learning can genuinely improve the user experience — not just add a chatbot for the sake of having one.

## The window of opportunity

The current moment is uniquely favorable for this strategy.

Large language models and generative AI capabilities are becoming cheaper and more accessible by the month. The cost of implementing AI features that would have required a dedicated ML team two years ago has dropped by an order of magnitude.

At the same time, many founders of successful software products are reaching natural transition points — they've built something valuable but don't have the AI expertise or operational bandwidth to capture the next wave of growth.

This intersection — accessible AI + available products + experienced operators — is where enormous value will be created in the next few years.

---

*If you've built a product you're proud of but feel you've hit a ceiling, we should talk. We're actively looking for applications where AI can unlock the next chapter of growth. [Let's connect](/contact).*
    `,
  },
  {
    slug: 'cold-email-strategies-that-actually-work-in-2026',
    title: 'Cold Email Strategies That Actually Work in 2026',
    excerpt:
      `The rules have changed. Here's what we've learned about deliverability, signal-based targeting, and writing emails that get replies — not spam complaints.`,
    date: 'Mar 14, 2026',
    dateISO: '2026-03-14',
    cover: '/images/blog-cold-email.png',
    tag: 'Playbook',
    readTime: '12 min read',
    content: `
Cold email isn't dead. But the version of cold email most people are still running — blast a bought list, track every open, send seven follow-ups — is dead. And it deserves to be.

The landscape in 2026 looks fundamentally different from even two years ago. Google and Microsoft have tightened sender requirements. AI-generated spam has flooded inboxes, making recipients more skeptical than ever. And the tools available to do outreach *well* have gotten dramatically better.

We've spent the last year refining our own outreach processes — both for deal sourcing and for connecting with founders who might be open to a conversation. Here's what actually works.

## The foundation: deliverability infrastructure

None of your messaging matters if your emails land in spam. Before writing a single outreach email, the infrastructure has to be airtight.

### Domain and inbox setup

The first rule is non-negotiable: **never use your primary domain for cold outreach.** One spam complaint on your main domain can tank deliverability for your entire organization — including transactional emails to existing customers.

Instead, set up secondary domains. For any meaningful volume, you'll want 10+ secondary domains, each with 2-3 inboxes maximum. The math works like this:

- **Sends per inbox per day:** 15-30 maximum (the old "50+" advice will get you flagged)
- **Inboxes per domain:** 2-3
- **So per domain:** 30-90 sends/day
- **For 500 sends/day:** ~6-8 domains minimum

### Authentication is mandatory

Every domain needs all three authentication protocols configured *before* your first send:

- **SPF** (Sender Policy Framework) — tells receiving servers which IPs are authorized to send on your behalf
- **DKIM** (DomainKeys Identified Mail) — cryptographically signs your emails to prove they haven't been tampered with
- **DMARC** (Domain-based Message Authentication) — tells receivers what to do with emails that fail SPF/DKIM checks

Google and Microsoft now explicitly require all three. Missing even one dramatically increases your spam probability.

### Warm-up is non-negotiable

New inboxes need a minimum 21-day warm-up period (3-4 weeks is safer) before sending any cold emails. During warm-up, the inbox exchanges emails with a network of other inboxes to build sender reputation.

Start at 2-3 emails per day and gradually ramp to your target volume. Tools like Instantly, Smartlead, and Warmbox automate this, but the timeline can't be shortcut.

## The biggest shift: signal-based prospecting

This is the single most important change in cold email strategy. The old model was simple: build a list of companies that fit your ideal customer profile, write a template, and blast it out. Response rates were 1-3%.

Signal-based prospecting flips this. Instead of targeting everyone who *could* be a fit, you target people who are *showing intent right now*.

### What signals look like

The signals depend on your use case. For software acquisition outreach, the signals we watch include:

- **App update frequency declining** — a founder shipping fewer updates might be running out of energy or resources
- **Team size shrinking** — LinkedIn data showing reduced headcount
- **Competitor acquisitions** — when one player in a space gets acquired, others start thinking about their options
- **Pricing page changes** — can signal monetization struggles
- **Founder activity shifts** — posting about burnout, new projects, or "what's next" on social media
- **Review sentiment declining** — app store reviews trending negative suggest underinvestment

### The impact on response rates

The difference is dramatic. Generic cold email averages 3-4% reply rates. Signal-based outreach consistently delivers 15-25% reply rates. That's a 5-7x improvement — not from better copywriting, but from better *targeting*.

The reason is simple: you're reaching people at the moment they're most receptive to your message.

### Tools for signal detection

The modern signal-based stack typically includes:

- **Clay** or **Cargo** for data enrichment and workflow orchestration
- **LinkedIn Sales Navigator** for people and company signals
- **BuiltWith** or **Wappalyzer** for technology signals
- **Google Alerts** and **Mention** for news and social signals
- **App store monitoring** tools for update frequency and review trends

The investment in tooling pays for itself many times over in response quality.

## Writing emails that get replies

Once you're reaching the right people at the right time, the email itself needs to earn a response. Here's what the data says works in 2026.

### Keep it short

The optimal email length is 50-125 words, with under 80 being the sweet spot. Every word needs to earn its place.

This is counterintuitive for complex pitches. But the goal of the first email isn't to close a deal — it's to start a conversation. Everything that doesn't serve that goal is noise.

### Plain text only

No HTML templates. No images. No fancy formatting. Plain text emails look like one human wrote them to another human, which is exactly the signal you want to send.

Bold claim backed by data: turning off open tracking alone can improve reply rates by up to 68%. Tracking pixels add HTML that spam filters detect, and they signal "mass email" to increasingly sophisticated filtering algorithms.

### The anatomy of a strong cold email

**Subject line:** 3-6 words, all lowercase, no punctuation. It should look like something a colleague would write. "quick question about [product name]" outperforms "Exciting Partnership Opportunity!!!" by an order of magnitude.

**Opening line:** Reference something specific about the recipient. Not their company's "impressive growth" — something only someone who did real research would know. A recent feature launch, a specific review, a conference talk.

**Value proposition:** One or two sentences about what you can do for them. Focus on their problem, not your solution.

**CTA:** Ask for something small and low-commitment. "Would it be worth a 15-minute conversation?" works. "Want me to share how we've helped similar companies?" is even better. Never lead with "Can we hop on a call?" — it's the most-ignored CTA in cold email.

### Sequence design

The days of 7-12 email sequences are over. Modern best practice is 3-5 emails total:

- **Email 1:** Lead with value and the signal that prompted your outreach
- **Email 2 (3-4 days later):** Different angle, additional value
- **Email 3 (5-7 days later):** Brief, direct follow-up
- **Email 4 (optional, 7-10 days):** Breakup email or new value piece

Each email should be self-contained — don't reference previous emails with "Just following up on my last email." Nobody likes being reminded they ignored you.

## Cold email for app acquisition

Our specific use case — reaching founders about potential acquisitions — has its own set of best practices.

### Lead with respect

Founders built something they care about. The email needs to acknowledge that immediately. Generic "we want to buy your company" messages get deleted. Specific observations about their product — what works well, what differentiates it, what you admire — earn attention.

### Confidentiality is paramount

Many founders haven't told anyone they're considering a sale. Your email needs to make it clear that the conversation is confidential and there's no pressure.

### Offer value first

The most effective CTA we've found isn't "let's discuss an acquisition." It's offering something useful with no strings attached:

- A free market analysis or competitive landscape overview
- Revenue benchmarking data for their category
- A confidential valuation estimate

This reframes the relationship from "buyer trying to buy" to "knowledgeable partner offering perspective."

### Think long-term

The best acquisitions come from relationships built over 6-18 months, not from a single email. The first email is the start of a relationship, not a transaction. Many founders we've eventually worked with initially responded with "not now" — and we respected that completely.

## Key benchmarks for 2026

For anyone running cold outreach, here are the numbers to measure against:

| Metric | 2026 Standard |
|--------|---------------|
| Average reply rate | 3-5% (generic) |
| Signal-based reply rate | 15-25% |
| Optimal email length | 50-125 words |
| Sequence length | 3-5 emails |
| Max sends per inbox/day | 15-30 |
| Warm-up period | 21+ days |
| Bounce rate limit | < 2% |
| Spam complaint limit | < 0.1% |

## The bottom line

Cold email in 2026 rewards precision over volume. The playbook is clear: build proper infrastructure, target signals not lists, write short human emails, and think in relationships not transactions.

The irony is that as AI makes it cheaper to send more emails, the winners are the teams sending *fewer* but *better* ones. Quality outreach — to the right person, at the right time, with the right message — remains one of the most effective channels for starting meaningful business conversations.

---

*We practice what we preach. If you've received an email from us, it's because we noticed something specific about your product and genuinely believe a conversation could be valuable. [Learn more about how we work](/contact).*
    `,
  },
]

