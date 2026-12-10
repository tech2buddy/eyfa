/**
 * EYFA organisation details and content used across the site.
 * Source: the revised "Ekurhuleni Youth Farmers Association: Organisational Profile" and the client's website review
 * (December 2026). The client asked for his exact wording, so the texts below are copied word for word.
 * Still to come from the client: NPO registration number, physical address, contact person, phone,
 * office-bearers and social pages. Add them here when they arrive; nothing on the site invents them.
 */
export const EYFA = {
  name: "Ekurhuleni Youth Farmers Association",
  short: "EYFA",
  url: "https://eyfa.co.za",
  email: "info@eyfa.co.za",
  area: "Ekurhuleni, Gauteng",
  areaFull: "Ekurhuleni, Gauteng, South Africa",
  tagline: ["Empowering Youth.", "Growing Agriculture.", "Building Sustainable Futures."],
  /** Set when the client sends the number from the NPO certificate. */
  npoNumber: "",
} as const;

/** EYFA's official pages. One without an address is not shown; add the Facebook link when the client sends it. */
const SOCIAL_PAGES: { name: "LinkedIn" | "Facebook"; url: string }[] = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/ekurhuleni-youth-farmers-association" },
  { name: "Facebook", url: "" },
];
export const SOCIAL = SOCIAL_PAGES.filter((s) => s.url);

/** The client's slogan (website review, December 2026). */
export const SLOGAN = "Transforming Lives Through Agriculture, Empowering Youth, Building Sustainable Communities";

/** Revised organisational profile (December 2026), word for word. */
export const ABOUT_LINE = "A platform for youth participation, skills development and enterprise in agriculture.";

export const OVERVIEW = [
  "Ekurhuleni Youth Farmers Association (EYFA) is a registered non-profit organisation that empowers and supports young people interested in \u201ceverything\u201d agriculture. The organisation aims to create pathways for youth to participate meaningfully in the agricultural sector through agricultural education, practical skills development, mentorship, entrepreneurship support and connections to relevant opportunities.",
  "EYFA recognises agriculture as an important contributor to food security, economic development, and skills creation. It aims to help young people build the knowledge, confidence, and capacity to pursue agricultural activities, develop farming projects, and explore sustainable agri-business opportunities.",
] as const;

/** The profile's details table (the NPO number is added to EYFA.npoNumber when the client sends it). */
export const PROFILE_FACTS = [
  ["Organisation name", "Ekurhuleni Youth Farmers Association"],
  ["Abbreviation", "EYFA"],
  ["Legal status", "Registered Non-Profit Organisation (NPO)"],
  ["Sector", "Agriculture and youth development"],
  ["Geographical focus", "Ekurhuleni, Gauteng, South Africa"],
  ["Primary beneficiaries", "Young people interested in agriculture and related industries"],
] as const;

export const VISION =
  "To become a leading youth agricultural development organisation that enables young people to participate in and contribute towards a sustainable, inclusive and productive agricultural sector.";

export const MISSION =
  "To develop the next generation of agricultural entrepreneurs by providing youth with training, mentorship, resources, and market-linked opportunities that foster sustainable livelihoods, food security, and inclusive local economic development.";

/** The five pillars of EYFA's youth empowerment approach. */
export const PILLARS = [
  ["Education", "Access to agricultural information, learning and skills development."],
  ["Practical development", "Exposure to farming activities and opportunities to gain hands-on experience."],
  ["Mentorship", "Relationships with experienced farmers, agricultural practitioners and relevant professionals."],
  ["Enterprise development", "Support and guidance for youth exploring agricultural businesses and income-generating projects."],
  ["Partnerships", "Collaboration with institutions and stakeholders able to contribute expertise, resources and opportunities."],
] as const;

/** Organisational objectives, word for word from the revised profile. */
export const OBJECTIVES = [
  "To promote meaningful participation of young people in the agricultural sector through the provision of education, skills development, and enterprise development opportunities that enhance their capacity to participate in and contribute to agricultural value chains.",
  "To strengthen youth agricultural entrepreneurship and sustainable livelihoods by supporting the development, establishment, and growth of commercially viable and environmentally sustainable agricultural enterprises.",
  "To facilitate access to resources, opportunities, and support services including funding, land, equipment, agricultural inputs, markets, mentorship, and technical assistance necessary for successful agricultural participation.",
  "To advance food security and sustainable agricultural development by encouraging the adoption of responsible farming practices that improve productivity, environmental stewardship, and community resilience.",
  "To establish and maintain strategic partnerships with government institutions, educational and research organisations, private sector entities, development agencies, and other stakeholders to expand opportunities and resources for youth in agriculture.",
  "To promote inclusivity, equity, and economic empowerment by creating pathways for the participation and advancement of young women and youth from historically disadvantaged, underserved, and rural communities within the agricultural sector.",
] as const;

/** Programmes and areas of focus, word for word from the revised profile. */
export const FOCUS_AREAS = [
  ["Crop Production", "Promoting sustainable field crop production to enhance food security, improve household resilience, and create income-generating opportunities for young farmers."],
  ["Poultry Farming", "Supporting youth participation in broiler and layer production through sustainable poultry farming practices."],
  ["Livestock Farming", "Encouraging responsible livestock production, including cattle, goats, sheep, pigs, and other animal enterprises."],
  ["Agricultural Training and Skills Development", "Providing training, mentorship, and practical learning opportunities to strengthen agricultural knowledge and skills."],
  ["Agricultural Entrepreneurship", "Developing the entrepreneurial and business management capabilities of young people in agriculture."],
  ["Access to Resources and Opportunities", "Facilitating access to funding, land, equipment, inputs, technical support, and market opportunities."],
  ["Environmental Sustainability", "Promoting climate-smart agriculture, natural resource conservation, and environmentally responsible farming practices."],
] as const;

/** "Partnerships and Collaboration" from the revised profile, word for word. */
export const PARTNERSHIPS_TEXT = [
  "EYFA recognises that sustainable agricultural development requires cooperation. The organisation seeks to build constructive relationships with relevant government departments, municipalities, youth development agencies, agricultural institutions, educational organisations, commercial farmers, private companies, funders and community organisations.",
  "Potential areas of collaboration include training, mentorship, demonstration projects, access to production resources, enterprise development, market linkages and funding support. Any partnership will be pursued in line with the organisation\u2019s mandate and capacity.",
] as const;

/** The three farming sectors shown on the home page, with the profile's wording. */
export const SECTORS = [
  {
    title: FOCUS_AREAS[0][0],
    text: FOCUS_AREAS[0][1],
    photo: 6511178,
    alt: "A young woman with gloves and a watering can tending seedlings in a greenhouse",
    pos: "50% 40%",
  },
  {
    title: FOCUS_AREAS[1][0],
    text: FOCUS_AREAS[1][1],
    photo: 3049057,
    alt: "A young woman feeding chickens and ducks beside a corrugated-iron shed",
    pos: "74% 50%",
  },
  {
    title: FOCUS_AREAS[2][0],
    text: FOCUS_AREAS[2][1],
    photo: 32721023,
    alt: "A Nguni cow standing in green grassland under a cloudy sky",
    pos: "62% 50%",
  },
] as const;

/** Target beneficiaries, word for word from the revised profile. */
export const BENEFICIARIES = [
  "Unemployed youth interested in farming and agricultural careers.",
  "Aspiring and emerging young farmers.",
  "Young agricultural entrepreneurs and people developing agri-business ideas.",
  "Youth from disadvantaged or underserved communities.",
  "Young women seeking opportunities in agriculture.",
  "Existing young farmers who require further skills, mentorship or business development support.",
] as const;

/** Funding and resource mobilisation: the support EYFA welcomes, word for word from the revised profile. */
export const SUPPORT_NEEDS = [
  "Agricultural land, demonstration sites and farming infrastructure.",
  "Tools, machinery, equipment and protective resources.",
  "Seeds, seedlings, fertilisers, feed and other production inputs.",
  "Poultry and livestock facilities and related start-up resources.",
  "Training, workshops, technical expertise and mentorship.",
  "Transport, programme coordination and operational support.",
  "Business development, market access and agricultural value-chain opportunities.",
] as const;

export { px, srcSet } from "@/lib/photos";

export type NavItem = { href: string; label: string; sub?: readonly (readonly [string, string])[] };

/** Main menu, in the order the client asked for (website review, December 2026). */
export const NAV: readonly NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/about",
    label: "About Us",
    sub: [
      ["/about#about-eyfa", "About EYFA"],
      ["/about#leadership", "Leadership Team"],
      ["/about#slogan", "Our Slogan"],
      ["/about#mission", "Our Mission"],
      ["/about#vision", "Our Vision"],
      ["/about#objectives", "Our Objectives"],
      ["/about#focus", "Our Key Areas of Focus"],
      ["/about#partnerships", "Our Partnerships"],
    ],
  },
  {
    href: "/get-involved",
    label: "Get Involved",
    sub: [
      ["/get-involved/donate", "Donate"],
      ["/get-involved/volunteer", "Volunteer"],
      ["/get-involved/partner", "Partner"],
      ["/get-involved/sponsor", "Sponsor"],
    ],
  },
  {
    href: "/calls",
    label: "Call for Applications",
    sub: [
      ["/calls#open", "Open Calls"],
      ["/calls#closed", "Closed Calls"],
    ],
  },
  { href: "/contact", label: "Contact" },
];

export const mailto = (subject: string) => `mailto:${EYFA.email}?subject=${encodeURIComponent(subject)}`;

/** "Community Development and Expected Impact", word for word from the revised profile. */
export const IMPACT = [
  "Improved access to agricultural knowledge and skills for young people.",
  "Greater youth participation in farming and agricultural enterprise.",
  "Development of self-employment and livelihood opportunities.",
  "Support for local food production and community food security.",
  "Stronger links between emerging farmers and agricultural stakeholders.",
  "Increased awareness of sustainable and responsible farming practices.",
] as const;
export const IMPACT_NOTE =
  "These are intended areas of impact. Specific targets and results will be measured as programmes are implemented and reliable monitoring information becomes available.";

/** "Why Partner with EYFA?", word for word from the revised profile. */
export const WHY_PARTNER = [
  "Working with Ekurhuleni Youth Farmers Association offers stakeholders an opportunity to contribute to youth development through agriculture. Collaboration can help connect young people with learning, practical experience, mentorship, resources and pathways into agricultural enterprise.",
  "EYFA seeks partnerships that are purposeful, transparent and aligned with measurable community benefit. The organisation welcomes engagement with institutions and individuals who share an interest in youth empowerment, agricultural development and sustainable livelihoods.",
] as const;
