// All the words on the page.
// x and y place a spot on the half court (500 wide, 470 deep, basket at 250,52).
// The nearer a spot is to the basket, the more recent the work. `label` is the side its name sits on.
export const person = {
  name: "Aryan Verulkar",
  intro:
    "I study politics, philosophy and economics at Ashoka University. I’ve worked at an impact fund, a fintech startup and a restaurant, and I play shooting guard.",
  email: "verulkaryan@gmail.com",
  linkedin: "https://www.linkedin.com/in/aryan-verulkar",
};

export const spots = [
  {
    id: "august-one",
    name: "August One",
    role: "Investments and portfolio apprentice",
    when: "June to September 2026",
    text: "A European impact fund with €50M under management. I drove a €3M buyout from letter of intent to purchase agreement, and evaluated a €2.5M investment in a German manufacturer.",
    x: 114, y: 160, label: "below",
  },
  {
    id: "tastemaker",
    name: "Tastemaker",
    role: "My product, in prototype",
    when: "November 2026 to now",
    text: "A taste and allergy profile that belongs to the diner and travels with them, so a first visit to a restaurant feels like the tenth. I wrote the business case and built the prototype.",
    link: ["Try the prototype", "https://claude.ai/artifact/BZHGsp5yELYRiNJMuRAQym"],
    x: 352, y: 72, label: "right",
  },
  {
    id: "basketball",
    name: "Ashoka basketball",
    role: "Shooting guard",
    when: "August 2025 to now",
    text: "A-team starter, picked from a squad of 35. We play inter-collegiate tournaments across India.",
    x: 250, y: 124, label: "below",
  },
  {
    id: "deal-terminal",
    name: "Deal Terminal",
    role: "A tool I built",
    when: "October 2026",
    text: "Looks up investment banking deals the way a trading terminal looks up stocks. Type a company, a firm or a term and see who bought, who advised and how the deal was put together, all from public sources.",
    link: ["Open the terminal", "https://claude.ai/artifact/5tF8MrVAkqk9d7C3Z12AyY"],
    x: 384, y: 146, label: "below",
  },
  {
    id: "fiori",
    name: "Fiori",
    role: "Strategy and operations",
    when: "May to August 2025",
    text: "An upscale European restaurant in Lonavala. I launched delivery on Zomato and Swiggy, which added ₹3 lakh a month, and set prices that held the margin after commissions.",
    x: 205, y: 262, label: "left",
  },
  {
    id: "behavioural-insights",
    name: "Behavioural Insights",
    role: "Consultant, Ashoka Behavioural Insights Team",
    when: "January to May 2025",
    text: "I co-wrote the Nudgeathon case on student hygiene and helped run the competition: more than 100 participants, with a team of over 50.",
    x: 338, y: 306, label: "right",
  },
  {
    id: "entrepreneurship-club",
    name: "Entrepreneurship Club",
    role: "Head of finance",
    when: "September 2023 to December 2024",
    text: "I raised more than ₹70,000 in sponsorship, led by Red Bull, and guided an early campus startup through pre-incubation.",
    x: 318, y: 372, label: "right",
  },
  {
    id: "anq",
    name: "ANQ Finance",
    role: "Founder’s office",
    when: "May to August 2024",
    text: "A fintech startup. I built the Series A investor deck and the unit economics forecast with the founders.",
    x: 176, y: 390, label: "right",
  },
  {
    id: "growthcap",
    name: "GrowthCap Ventures",
    role: "Investments and portfolio intern",
    when: "December 2023 to January 2024",
    text: "A venture fund. I wrote investment committee memos on fintech deals and tracked how RBI, SEBI and digital currency policy could affect them.",
    x: 42, y: 412, label: "right",
  },
];
