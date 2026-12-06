/**
 * EYFA organisation details and content used across the site.
 * Source: "Ekurhuleni Youth Farmers Association: Organisational Profile" (client document).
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
  tagline: ["Empowering youth.", "Growing agriculture.", "Building sustainable futures."],
  /** Set when the client sends the number from the NPO certificate. */
  npoNumber: "",
} as const;

export const VISION =
  "To become a leading youth agricultural development organisation that enables young people to participate in and contribute towards a sustainable, inclusive and productive agricultural sector.";

export const MISSION =
  "To empower young people through agricultural education, skills development, entrepreneurship, mentorship and access to opportunities and resources, so they can pursue sustainable agricultural activities, build enterprises and contribute to food security and local economic development.";

/** The five pillars of EYFA's youth empowerment approach. */
export const PILLARS = [
  ["Education", "Access to agricultural information, learning and skills development."],
  ["Practical development", "Exposure to farming activities and real opportunities to gain hands-on experience."],
  ["Mentorship", "Relationships with experienced farmers, agricultural practitioners and professionals."],
  ["Enterprise development", "Support and guidance for young people building agricultural businesses and income-generating projects."],
  ["Partnerships", "Collaboration with institutions and stakeholders who bring expertise, resources and opportunities."],
] as const;

/** Programmes and areas of focus: what young people farm, and how EYFA helps them build it. */
export const SECTORS = [
  {
    title: "Crop production and vegetable farming",
    short: "Crops and vegetables",
    text: "Vegetables, fruit, field crops, food gardens, greenhouse cultivation and other crop-based farming.",
    photo: 6511178,
    alt: "A young woman with gloves and a watering can tending seedlings in a greenhouse",
    pos: "50% 40%",
  },
  {
    title: "Poultry farming",
    short: "Poultry",
    text: "Broiler and egg production, poultry management, animal welfare and biosecurity.",
    photo: 3049057,
    alt: "A young woman feeding chickens and ducks beside a corrugated-iron shed",
    pos: "74% 50%",
  },
  {
    title: "Livestock farming",
    short: "Livestock",
    text: "Cattle, goats, sheep, pigs and other livestock, with responsible animal husbandry.",
    photo: 32721023,
    alt: "A Nguni cow standing in green grassland under a cloudy sky",
    pos: "62% 50%",
  },
] as const;

export const SUPPORT_AREAS = [
  ["Training and skills development", "Workshops, learning opportunities, practical exposure and knowledge sharing with experienced farmers and agricultural professionals."],
  ["Agricultural entrepreneurship", "Exploring agri-business opportunities and building skills in planning, financial literacy, operations and enterprise management."],
  ["Access to resources and opportunities", "Information on funding programmes, land, equipment, production inputs, technical support and markets."],
  ["Environmental sustainability", "Responsible soil management, water conservation, climate-conscious production and the sustainable use of natural resources."],
] as const;

export const OBJECTIVES = [
  ["Youth in agriculture", "Promote youth participation and involvement in agriculture and related industries."],
  ["Knowledge and skills", "Equip young people with relevant agricultural knowledge, practical skills and business capabilities."],
  ["Viable projects", "Encourage youth entrepreneurship and the development of viable agricultural projects."],
  ["Access to resources", "Connect young people to agricultural funding, land, equipment, inputs and technical support."],
  ["Food security", "Promote food security and sustainable agricultural practices."],
  ["Mentorship", "Support emerging and aspiring farmers through mentorship, information sharing and capacity building."],
  ["Partnerships", "Build partnerships with government, private institutions, educational bodies and agricultural stakeholders."],
  ["Inclusion", "Encourage participation by young women and youth from underserved communities."],
] as const;

/** Who EYFA is for. */
export const BENEFICIARIES = [
  "Unemployed young people interested in farming and agricultural careers",
  "Aspiring and emerging young farmers",
  "Young entrepreneurs developing agri-business ideas",
  "Youth from disadvantaged and underserved communities",
  "Young women seeking opportunities in agriculture",
  "Young farmers who want further skills, mentorship or business support",
] as const;

/** What EYFA is working towards (intended outcomes, not reported results). */
export const IMPACT = [
  "Better access to agricultural knowledge and skills for young people",
  "More young people farming and running agricultural enterprises",
  "Self-employment and livelihood opportunities",
  "Local food production and community food security",
  "Stronger links between emerging farmers and the wider sector",
  "Sustainable, responsible farming practices",
] as const;

export const PARTNER_TYPES =
  "Government departments, municipalities, youth development agencies, agricultural institutions, educational organisations, commercial farmers, private companies, funders and community organisations.";

/** Financial and non-financial support that helps EYFA deliver. */
export const SUPPORT_NEEDS = [
  "Agricultural land, demonstration sites and farming infrastructure",
  "Tools, machinery, equipment and protective gear",
  "Seeds, seedlings, fertiliser, feed and other production inputs",
  "Poultry and livestock facilities and start-up resources",
  "Training, workshops, technical expertise and mentorship",
  "Transport, programme coordination and operational support",
  "Business development, market access and value-chain opportunities",
] as const;

export { px, srcSet } from "@/lib/photos";

export const NAV = [
  ["/about", "About"],
  ["/programmes", "Programmes"],
  ["/get-involved", "Get involved"],
  ["/contact", "Contact"],
] as const;

export const mailto = (subject: string) => `mailto:${EYFA.email}?subject=${encodeURIComponent(subject)}`;
