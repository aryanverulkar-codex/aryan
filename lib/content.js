// All the words on the site, in the order they appear.

export const person = {
  name: "Aryan Verulkar",
  greeting: "Hi! I am Aryan Verulkar.",
  intro: "You put in an order for an Investment Associate. This page gives you a structured idea of who I am, what my work is, and how I align with the role.",
  // Words between ** and ** are picked out in bold yellow.
  bring: {
    title: "What I bring to Lightspeed",
    text: "I’m a **quick learner and easy to mould**, and I would come in ready to be shaped by the way your team works. In my roles so far, I have taken a **multi-million euro acquisition from LOI to SPA**, conducted **due diligence on M&A targets**, worked on the **fundraising for a Series A**, and worked closely with founders and investors. **My edge is my F&B background**, which is proof of my **people skills, my passion and my ability to work at a fast pace**. My roles have also taken me deep into several industries, so I’m comfortable starting from scratch in a new one and staying with it until I understand it.",
  },
  degree: "Politics, Philosophy and Economics, Ashoka University",
  email: "verulkaryan@gmail.com",
  linkedin: "https://www.linkedin.com/in/aryan-verulkar",
  phone: "+91 96196 30919",
};

// The order: Lightspeed's four asks. `short` is the label on the rail that follows you down the page.
export const order = {
  table: "Lightspeed, Bengaluru",
  role: "Investment Associate, Consumer",
  asks: [
    { id: "built", short: "What I’ve built", ask: "Examples of what you’ve built" },
    { id: "proudest", short: "Proudest project", ask: "The project you’re proudest of, with the choices and trade-offs" },
    { id: "back", short: "Company to back", ask: "One consumer company we should back, and why" },
    { id: "why", short: "Why me", ask: "Why you’d make a great venture investor" },
  ],
};

export const mission = {
  line: "While I can read the same memo, sit in the same meeting and see the same diligence findings as everyone else, my takeaways are guaranteed to be unique.",
  text: "I bring a liberal arts background to investment decisions, backed by 24 months of work across consumer businesses, restaurants, private equity and venture capital.",
  quotes: [
    {
      text: "I’m rooting for the English majors, and the history majors, and the philosophy majors.",
      by: "John Waldron, President and COO, Goldman Sachs",
      href: "https://www.blackstone.com/insights/article/goldman-sachs-president-coo-john-waldron-whats-the-real-wall-street-superpower/",
    },
    { text: "Aryan brought strong strategic curiosity and a critical mindset to the Investments team.", by: "My previous employer" },
  ],
};

export const curiosity = {
  headline: "Curiosity killed the cat, but satisfaction brought it back.",
  text: "I’m always asking questions. It’s how I’ve done well in private equity, venture capital, fintech and restaurants. The other thing that shaped me is basketball. I play shooting guard for Ashoka.",
  gives: [
    ["Form", "The same shot, practised until it holds up under pressure."],
    ["Structure", "Everyone knows the play before it starts."],
    ["Teamwork", "The extra pass is often the better shot."],
    ["A clear role", "My job is to be open, and ready to shoot."],
  ],
};

// Word for word from the CV, newest first.
export const experience = {
  headline: "From the restaurant floor to the deal table.",
  jobs: [
    {
      year: "2026", months: "Jun to Sep",
      where: "August One", href: "https://www.august.one/", what: "European Impact Fund (€50M AUM)", role: "Investments & Portfolio Apprentice",
      sub: "Worked on €5.5M of live PE deals and portfolio management at a €50M fund, owning the analysis, valuation and diligence behind capital commitments",
      points: [
        "Drove a €3M buyout from LOI to SPA, coordinating advisors, counsel and seller; reconciled seller model to FDD, flagged diligence gaps",
        "Evaluated a €2.5M investment in a German precision manufacturer using DCF and Multiples, then produced the due diligence questionnaire",
        "Modelled bespoke financing and payout structures for a buyout, incl. a convertible-note repayment schedule adopted as a firm-wide template",
        "Led GTM for a pet-supplement pharma formulation, scoping formulators and building a €375K, 3-market launch plan targeting ~€1M ARR",
      ],
    },
    {
      year: "2025", months: "May to Aug",
      where: "Fiori", href: "https://www.instagram.com/fiori.lonavala/?hl=en", what: "Upscale European Restaurant (Lonavala’s 1st Glasshouse)", role: "Strategy & Operations",
      sub: "Ran strategy and operations at Fiori, an upscale European restaurant under ex-Impresario Chef Gracian de Souza, within a ~₹200 Cr hotel operation",
      points: [
        "Self-started delivery on Zomato and Swiggy with thin process, adding ₹3 LPM and 8.5% of revenue through vendor and product management",
        "Set pricing and menu costing, including packaging costs, for the delivery launch to protect margins after aggregator commissions",
      ],
    },
    {
      year: "2024", months: "May to Aug",
      where: "ANQ Finance", href: "https://anq.finance/", what: "DeFi Wealth-Creation Platform", role: "Founder’s Office",
      sub: "Worked in the Founder’s Office of a DeFi wealth platform, driving Series A fundraising, investor outreach and operational process design",
      points: [
        "Created the Series A investor deck with the founders, securing funding from marquee backers Kunal Shah (CRED), InnoVen Capital and M2P",
        "Built a unit-economics revenue forecast for the Series A and supported the dataroom, cap table and investor diligence question and answer",
        "Drove fundraising and investor outreach, sourcing ~$1.1M within a $15M raise by building an early-stage investor pipeline",
      ],
    },
    {
      year: "2023", months: "Dec to Jan 2024",
      where: "GrowthCap Ventures", href: "https://growthcap.vc/", what: "SEBI Cat-2 AIF (₹50, 100 and 1,000 Cr)", role: "Founder’s Office",
      sub: "Founder’s Office at a SEBI Cat-2 AIF, covering deal screening, IC memos, portfolio management and LP reporting across Fintech, SaaS & Deep Tech",
      points: [
        "Wrote IC memos for the AIF’s Fund 1 (₹20 Cr) that unlocked ₹6 Cr, and supported portfolio management and fund updates to LPs",
        "Sat in on founder pitches and wrote post-call notes with pass, track or advance recommendations for the partners",
        "Built sector-specific briefs and screened deals on Tracxn and Taghash, streamlining sourcing for Fund 2 (₹50 Cr) and Fund 3 (₹100 Cr)",
        "Tracked RBI, SEBI and CBDC policy shifts to assess compliance exposure and market sentiment across fintech pipeline deals",
      ],
    },
    {
      year: "2022", months: "Jun to Jul",
      where: "Kelp Global", href: "https://www.kelpglobal.com/", what: "PE Deal-Intelligence Platform (w/ True North)", role: "Sentiment Analyst Intern",
      sub: "Built deal-intelligence and sentiment tooling for a True North-backed platform helping alternative investors make sharper, faster decisions",
      points: [
        "Pitched a proprietary deal-intelligence tool mapping customer grievances to financial performance, tailored to PE/VC diligence needs",
        "Built an AI sentiment-insights dashboard by testing and validating sentiment-analysis engines, presented to the Founder as a decision tool",
      ],
    },
  ],
};

export const jd = {
  headline: "Your job description, served line by line.",
  rows: [
    ["A builder with strong product foundations", [
      "Started Fiori’s delivery business, from menu pricing to vendors",
      "Built ANQ’s Series A deck and revenue forecast",
      "Designed Tastemaker, a taste and allergy app for diners",
      "Pitched it to people in my F&B network",
    ]],
    ["AI-native, with proof", [
      "Scroll below for proof of concept",
      "There’s also more on how I use AI in my daily life",
    ]],
    ["Strong product instincts and practical opinions", [
      "Priced Fiori’s delivery menu",
      "Made sure the margin survived the platforms’ commissions",
    ]],
    ["Bias for action and ownership", [
      "August One was paying to test candidates",
      "I built our own test, and it replaced the paid ones",
    ]],
    ["Curious about people, and articulate", [
      "My last employer said I excelled at “asking insightful questions”",
    ]],
    ["Drive deals from start to finish", [
      "Took a buyout from letter of intent to purchase agreement",
      "Wrote memos at a VC fund",
      "Built a Series A deck",
    ]],
  ],
};

export const built = {
  headline: "AI-native, but for the right things.",
  things: [
    {
      name: "My deal terminal",
      points: [
        "Takes its cue from Bloomberg",
        "It’s where I file and order the information I need on live acquisitions and market news",
        "I type a deal’s code, and its terms, players, value chain and sources come up on one screen",
      ],
      image: { src: "/work/terminal.jpg", alt: "The deal terminal open on an acquisition, showing its terms and key players" },
    },
    {
      name: "AI hiring portal",
      points: [
        "August One needed an IT lead who could take over a 20-year-old online shop",
        "I built a timed test in the browser, with 15 questions in an hour",
        "It goes from reading code to working with AI and leading a migration",
      ],
      image: { src: "/work/portal.jpg", alt: "The hiring portal’s start page: 15 questions, 60 minutes, 4 parts" },
    },
    {
      name: "My daily DealBook agent",
      points: [
        "It files every NYT DealBook story by topic",
        "It recalls when each topic last came up",
        "Applying it is my job. The more I use AI, the more careful I am to keep my edge in thinking",
      ],
      image: { src: "/work/brief.jpg", alt: "The daily brief: each topic listed with when it was last covered" },
    },
  ],
};

// Tastemaker keeps its own look. The slides are the originals from Figma, in public/tastemaker/deck.
export const tastemaker = {
  name: "Tastemaker",
  line: "My F&B lens showed me the problem on the restaurant floor, my investor lens asked whether it was worth solving, and my builder lens worked out what the solution could be.",
  note: "This is a working model. I’ve been speaking to people in my F&B network about it, so there is more to send after we speak.",
  deckTitle: "The pitch deck",
  deck: [
    "Every guest is a regular. The cover, with the diner app and the restaurant’s screen",
    "Regulars get remembered. Everyone else gets a script",
    "Two sides, one profile: the diner app and the POS side",
    "One scan at the table. The whole floor knows",
    "The floor knows before the first hello",
    "Allergies sit on top of every ticket",
    "We’re not replacing waiters. We’re giving them a memory",
    "The diner stays in control",
    "Every visit sharpens the next",
    "Owners see what the floor sees",
    "One table, one night: a service at Fiori from 7:30pm to 9:00pm",
    "From a few regulars to the whole room: 14% of covers known today, 80% by month 12 in an illustrative model",
    "What one venue could see: return rate up 8 points in an illustrative model",
    "Three outlets first, then the group: the 2027 plan",
    "Let’s make every guest a regular",
  ],
  choicesTitle: "What I chose, and what it cost",
  choices: [
    {
      chose: "The diner scans, and decides what to share",
      was: "In the first version, the waiter scanned the guest to pull up their profile.",
      became: "I turned that around, so the diner scans the table and picks what to send. The profile holds their allergies, tastes and past visits, and I felt the person it belongs to should be the one handing it over.",
      cost: "The restaurant can’t start the process on a guest’s behalf, so Tastemaker only works when the diner is willing to take that first step.",
    },
    {
      chose: "No phones during the meal",
      was: "I wanted dish reviews as early as possible, so I proposed prompting guests to take a photo, or select what they liked from the menu, and rate it on the spot.",
      became: "That took too much away from the dining experience, and I wanted the table to be a no-phone space. The rating now comes after the meal.",
      cost: "I gave up gathering data quickly. I now rely on diners going back to the app to rate their dishes and build their taste.",
    },
    {
      chose: "Allergies are shared with or without the AI",
      was: "At first, allergies, tastes and suggestions were all part of one AI experience, so a diner who opted out would have lost the allergy note along with everything else.",
      became: "I separated the two. Diet and allergies now always reach the kitchen, and the AI suggestions sit on top for the diners who want them.",
      cost: "The part of the product people need most works without the AI, which makes the AI harder to sell on its own.",
    },
  ],
};

export const breethr = {
  headline: "Back Breethr, if the pre-orders turn into paid orders.",
  text: "Breethr makes one machine that heats, cools, filters, dries and brings in fresh air. The founding team is targeting India, and selling abroad is part of how they get there. It makes the P1 an aspirational buy and shows it working outside, which helps convince people in India to buy.",
  view: "This demonstrates how I view deals. The memo is one anyone could write, and each thinker brings out something different in it.",
  image: { src: "/breethr/p1-close.jpg", alt: "The Breethr P1 indoor unit, a rounded bar with a dotted light panel", caption: "Breethr P1, product render from breethr.com" },
  readout: [["Price in India", "₹1,25,000"], ["To book in India", "₹9,500"], ["Price in the US", "$1,299"], ["Pre-orders reported", "$1.6M"], ["Launch film views", "13M"], ["Deliveries in India", "From March 2027"]],
  // Each line of the memo is read by one thinker.
  memo: [
    { by: "harvey", text: "The P1 brings fresh air into your home and cleans it on the way in." },
    { by: "girard", text: "Its launch video passed 13 million views, from an account with about 7,000 followers." },
    { by: "taleb", text: "It reports $1.6M in pre-orders. In India, a refundable ₹9,500 books a ₹1,25,000 machine." },
    { by: "kojeve", text: "The company promises better health and a longer life." },
  ],
  readings: [
    { id: "girard", who: "René Girard", idea: "Mimetic desire", field: "Psychology", note: "We want things because someone else wants them first. 13 million views tells me who watched. It doesn’t tell me who they were copying.", ask: "Do buyers come from a gym or a friend that already has one, or only from the video?" },
    { id: "taleb", who: "Nassim Taleb", idea: "Skin in the game", field: "Economics", note: "₹9,500 is a small bet on a ₹1,25,000 machine, and buyers can take it back. When walking away is cheap, plenty of people will.", ask: "How many bookings end up paid in full?" },
    { id: "kojeve", who: "Alexandre Kojève", idea: "Authority", field: "Philosophy", note: "You have authority when people could refuse you and choose not to. Nobody can see clean air, so buyers have to take Breethr’s word. It can’t sell the machine and also be the judge of it.", ask: "Who has tested it, apart from Breethr?" },
    { id: "harvey", who: "David Harvey", idea: "Accumulation by dispossession", field: "Politics", note: "Something everyone shared becomes something you pay for. I wrote about this with Bengaluru’s water. It makes a big market, and one that shrinks if governments clean the air.", ask: "Does it still sell in a city where the air is good?" },
  ],
  gap: {
    title: "The number I’d watch",
    now: 1230, target: 20000,
    nowText: "about 1,230 machines, if $1.6M is all at $1,299",
    targetText: "20,000 machines, Breethr’s target by summer 2027",
  },
  link: "Read the full page on Breethr",
};

// The page at /breethr. Every number here comes from the sources at the bottom.
export const memo = {
  title: "Why we should back Breethr",
  image: { src: "/breethr/p1-wall.jpg", alt: "The Breethr P1 indoor unit mounted on a wall", caption: "Breethr P1, product render from breethr.com" },
  call: "Lead a seed round, on one condition: enough of the pre-orders turn into paid orders.",
  parts: [
    ["What it is", "The P1 is a home unit that heats, cools, filters, dries and brings in fresh air. An indoor unit connects to an outdoor one through the window. It was announced on 20 October 2026. It costs $1,299 in the US and ₹1,25,000 in India, where ₹9,500 books one and deliveries start in March 2027."],
    ["India, by way of the world", "The founding team is targeting India. They are selling abroad to make the P1 an aspirational buy and to show it working outside, which should make it easier to convince people in India to buy. It is made in India, and the US is the first main market for deliveries."],
    ["Why now", "Clean air is becoming a normal thing to buy. Croma’s air purifier volumes more than doubled in 2026, and Xiaomi India reported roughly fourfold growth. But a purifier only filters the air already in the room. It doesn’t bring in fresh air, cool it or dry it."],
    ["Why this team", "Abhinav Gupta has built hardware since 2008 and ran an air monitoring company before this. Breethr sold to hospitals, gyms and IVF clinics first, with 157 clients by November 2025. Those are harder customers than a living room."],
    ["Who wants it", "The launch video passed 13 million views from an account with about 7,000 followers. That shows interest, not demand. The pre-orders are the better signal."],
    ["What the numbers say", "At $1,299 each, $1.6M is about 1,230 units. The target is 20,000 by the end of summer 2027, or 16 times that. A booking costs $99 in the US or ₹9,500 in India and can be refunded, so much of the $1.6M may still be a promise."],
    ["Who pays, and why they come back", "Today it looks like a single purchase. I couldn’t find a filter or service price. Whether Breethr earns from a home every year decides if this is an appliance or a company worth a venture cheque."],
  ],
  fit: {
    title: "Does it fit Lightspeed’s thesis?",
    verdict: "Mostly, with one real gap. It fits on stage, founder and going global. Customer love is promising and still unproven. AI is where it falls short, and that matters because your new India fund is aimed at early-stage AI companies.",
    points: [
      { name: "Early stage", score: 5, why: "You invest from seed. Breethr calls itself bootstrapped and plans to raise outside capital." },
      { name: "Founder insight", score: 4, why: "You look for founders with on-the-ground insight early in a long shift. Abhinav has spent 14 years in air quality and HVAC." },
      { name: "India to the world", score: 4, why: "You have backed companies that build in India and sell abroad. The P1 is made in India and sold in the US, with demand from the UAE." },
      { name: "Customer love, large market", score: 3, why: "You keep backing deep customer love in large markets. The pre-orders are a good sign, but few people have lived with a P1 yet." },
      { name: "AI at the core", score: 2, why: "The P1 senses a room and adjusts by itself. That is smart hardware, and I wouldn’t call it an AI company yet." },
    ],
    ask: "What I’d ask: does the data from every home make the next P1 better? If it does, the weakest point becomes the reason to back them.",
    note: "Scores are out of 5 and are my own reading of what Lightspeed has said in public.",
  },
  risksTitle: "What could go wrong",
  risks: [
    "Hardware slips. Deliveries are due between December 2026 and March 2027, and the outdoor unit weighs 110 lb.",
    "One P1 covers 250 sq ft, so a whole home needs several.",
    "Dyson, Daikin or LG could build the same bundle and already have the shops.",
    "The health benefits are the pitch, and I haven’t seen independent tests.",
  ],
  mindTitle: "What would change my mind",
  mind: "If fewer than half of the reservations turn into orders, or independent tests don’t back the air quality claims, I’d pass.",
  asksTitle: "What I’d ask first",
  asks: [
    "How many reservations are there, and how many are paid in full?",
    "What does a P1 cost to build, ship and install?",
    "What do gyms and hospitals pay in year two?",
  ],
  founder: {
    title: "Behind the scenes",
    notes: [
      ["The founders", "They are smart, and they are clear about what they are selling. They know the P1 is an aspirational product, and they plan around that."],
      ["Funnel and go-to-market", "Because they are sure of who it’s for, the funnel and the go-to-market are already quite decided."],
      ["Traction", "The launch film they made with Munchable has brought them great traction. It has passed 13 million views on X."],
      ["Sales", "They understand the nuances of selling, which matters for a ₹1,25,000 machine in a category most people haven’t heard of."],
    ],
  },
  sourcesNote: "The public sources behind this page.",
  sources: [
    ["Entrackr, December 2026: interview with Abhinav Gupta", "https://entrackr.com/interview/bootstrapped-breethr-targets-20000-all-in-one-ac-sales-by-summer-2027-after-16-mn-in-preorders-12872478"],
    ["Breethr: India pre-order page", "https://breethr.com/preorder"],
    ["Startup77, December 2026: pre-orders, target, funding", "https://startup77.com/technology-innovation/product-development-technology-innovation/breethr-p1-20000-sales"],
    ["Doomers AI, October 2026: launch, price, views", "https://doomers.ai/launches/breethr"],
    ["Breethr: product and specifications", "https://breethr.com/"],
    ["Munchable: the launch film", "https://www.munchable.tv/work/breethr-launch-film/"],
    ["YourStory, November 2025: founders and clients", "https://yourstory.com/2025/11/breethr-hq-promises-oxygen-rich-clean-air-indoors"],
    ["Channel IAM, November 2026: Croma and Xiaomi sales", "https://en.channeliam.com/2026/11/22/india-air-purifier-market-growth/"],
    ["TechCrunch, September 2026: Lightspeed’s new India fund", "https://techcrunch.com/2026/09/24/lightspeed-targets-250m-for-new-india-fund-focusing-on-early-stage-ai/"],
    ["Forbes India: what Lightspeed India’s partners look for", "https://www.forbesindia.com/article/startups/lightspeed-india-is-leading-the-way-in-ai-ev-and-climatetech-investments-heres-why/94242/1"],
    ["Lightspeed India: on founders and large markets", "https://lsip.com/stories/building-a-new-tomorrow-for-india-today/"],
  ],
};

export const why = {
  headline: "I’ve stood on every side of a consumer business.",
  text: "At August One I was on the investor’s side, working through diligence on live deals. At Fiori I saw what a delivery order earns after the platform takes its cut. At ANQ I sat with founders raising their Series A. At GrowthCap I was on the investor’s side again, writing memos for the investment committee.",
  bill: [
    ["My advantage", "When a founder shows me a plan, I’ve worked close to each part of it: the customer, the cost, the raise and the deal."],
    ["My skill", "I ask the question behind the question, and I bring politics, philosophy and psychology to a room full of finance."],
    ["What I’d build first", "A new lens for evaluating consumer companies, one that reads the qualitative side as carefully as the numbers. It would bring together why people want the product, whether they trust the company, what the founder and the buyer each have at stake, and who is affected as it grows.", "Consumer insight is what I’d bring to it. Working on the restaurant floor taught me to watch what people do as well as listen to what they say, and that’s how Tastemaker began. I’d want to work the same way at Lightspeed, spending time with the people who use a product before we decide on it."],
  ],
  total: ["Total", "1 Investment Associate"],
  signoff: "Long-term games with long-term people.",
  signoffBy: "Naval Ravikant’s line, and how I work",
};
