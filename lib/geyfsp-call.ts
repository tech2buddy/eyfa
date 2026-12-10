/**
 * "1st Call for Applications, GEYFSP 2027" (client PDF), copied word for word for the /geyfsp and /calls pages.
 * The client asked that the programme page carry only what is in this document (website review, December 2026).
 * Deliberate differences from the PDF, agreed with the site owner:
 * - The number of places and the age of the chicks are left out (the site never states them publicly).
 * - Two obvious slips in the SDG aims are corrected ("improved nutrition", "sustainable development").
 * - Applicants can apply online (recommended) or by email as the PDF describes; the paper form (PDF pages 5-7) is
 *   at public/geyfsp/GEYFSP-2027-Application-Form.pdf.
 */

export const CALL_TITLE = "1st Call for Applications for the Gauteng Emerging Young Farmers Support Programme (GEYFSP), 2027";
export const CALL_SLOGAN = "Empowering Youth Through Agriculture, Creating a Sustainable Future";

export const ABOUT = [
  "The Gauteng Emerging Young Farmers Support Programme (GEYFSP) is a newly established, annual agricultural development initiative based in the City of Ekurhuleni (CoE), Gauteng, dedicated to empowering and supporting emerging young farmers. The programme seeks to address some of the key challenges facing young people in agriculture by providing access to start-up resources, mentorship, skills development, funding opportunities, and market access.",
  "The initiative is a collaborative effort between Bakwena Poultry and Livestock Farming (Pty) Ltd and the Ekurhuleni Youth Farmers Association, NPO, both of which are committed to promoting sustainable agricultural enterprises among young people while contributing to food security, economic inclusion, and job creation within the province.",
  "As part of its inaugural support programme, GEYFSP will provide layer chicks to qualifying emerging poultry farmers in 2027. This intervention aims to help beneficiaries establish or expand small-scale poultry farming operations, laying the foundation for income generation and long-term agricultural entrepreneurship. Beneficiaries will also gain access to agricultural networks, capacity-building opportunities, and future development initiatives aimed at strengthening the local farming ecosystem.",
  "The long-term vision of the GEYFSP programme is to expand the programme nationally, covering all nine provinces, while developing a new generation of successful, commercially viable young farmers who can contribute meaningfully to the agricultural sector, local economic development, and community food resilience.",
] as const;

export const OBJECTIVES = [
  ["Promote Youth Participation in Agriculture", "Encourage young people to enter and actively participate in the agricultural sector as a viable career and business opportunity."],
  ["Support Emerging Farmers", "Provide qualifying young farmers with start-up resources and support to establish or expand their farming enterprises."],
  ["Enhance Skills and Capacity Development", "Facilitate access to training, mentorship, technical knowledge, and best farming practices to improve productivity and business sustainability."],
  ["Improve Access to Opportunities", "Connect emerging farmers with funding institutions, government support programmes, partnerships, markets, and industry stakeholders."],
  ["Promote Food Security", "Increase local agricultural production and contribute to household and community food security within the Gauteng province."],
  ["Stimulate Economic Development", "Support the growth of youth-owned agricultural enterprises that can create employment opportunities and contribute to the local economy."],
] as const;

export const OUTCOMES = [
  "Establishment of beneficiary-led poultry enterprises through the distribution of day-old layer chicks.",
  "Increased participation of young people in agricultural activities across Gauteng.",
  "Improved technical and business management skills among beneficiary farmers.",
  "Enhanced access to agricultural support networks, funding opportunities, and mentorship programmes.",
  "Increased poultry production capacity among participating beneficiaries.",
  "Improved household incomes and economic opportunities for young farmers.",
  "Strengthened collaboration among youth farmers, agricultural stakeholders, and development partners.",
  "Creation of a sustainable pipeline of emerging farmers capable of transitioning into commercially viable agricultural businesses.",
  "Contribution to local food security, poverty alleviation, and youth economic empowerment within the province.",
] as const;

/** Official UN goal colours. */
export const SDGS = [
  { n: 1, t: "No Poverty", c: "#E5243B", aim: "Aims to end poverty in all its forms.", d: "The programme provides qualifying young farmers with layer chicks, mentorship, technical support, and access to development opportunities. These resources enable beneficiaries to start or expand poultry enterprises that can generate sustainable income. As farmers begin selling eggs and poultry products, they create livelihoods for themselves and potentially for others they employ." },
  { n: 2, t: "Zero Hunger", c: "#DDA63A", aim: "Focuses on ending hunger, achieving food security and improved nutrition, and promoting sustainable agriculture.", d: "The programme directly supports food production through poultry farming. By increasing local egg production, beneficiaries can contribute to the availability of affordable protein within their communities. The programme’s stated objective of promoting food security aligns directly with this SDG." },
  { n: 4, t: "Quality Education", c: "#C5192D", aim: "Ensures inclusive and equitable quality education and lifelong learning opportunities for all.", d: "The programme places significant emphasis on training, mentorship, technical support, business management education, the best agricultural practices, and skills development. Beneficiaries are also required to attend training programmes facilitated by programme partners." },
  { n: 5, t: "Gender Equality", c: "#FF3A21", aim: "Seeks to ensure gender equality and empower all women and girls.", d: "The application process is open to all qualifying youth residents in Gauteng without discrimination. The programme encourages inclusive participation and provides equal access to agricultural resources, training, and support opportunities." },
  { n: 8, t: "Decent Work and Economic Growth", c: "#A21942", aim: "Seeks to promote sustained, inclusive and sustainable economic growth, productive employment, and decent work for all.", d: "One of the primary objectives of the programme is to stimulate economic development through youth-owned agricultural enterprises. Beneficiaries are encouraged to establish commercially viable poultry businesses that generate income and create employment opportunities." },
  { n: 10, t: "Reduced Inequalities", c: "#DD1367", aim: "Aims to reduce inequality within and among countries.", d: "Young people often face significant barriers to entering agriculture, including lack of capital, mentorship, networks, market access, and technical knowledge. GEYFSP addresses these barriers by providing resources, support systems, and development opportunities specifically targeted at emerging young farmers." },
  { n: 17, t: "Partnerships for the Goals", c: "#19486A", aim: "Seeks to strengthen means of implementation and revitalise the global partnership for sustainable development.", d: "The programme itself is founded on a partnership between Bakwena Poultry and Livestock Farming (Pty) Ltd and Ekurhuleni Youth Farmers Association. The initiative also seeks collaboration with funding institutions, government programmes, agricultural stakeholders, markets, and development partners." },
] as const;

/**
 * "Instructions and qualifications": the lines that apply to the online form. The PDF's section numbers, "attach
 * as one batch" and "complete on a computer" refer to the paper form; the online form handles those itself.
 */
export const INSTRUCTIONS = [
  "Please read the following instructions carefully before completing the Application Form.",
  "Make sure you fully understand the questions before completing.",
  "Complete all the sections applicable to you.",
] as const;

export const WHO_CAN_APPLY = [
  "Must be a South African citizen.",
  "Must be 35 years of age or younger.",
  "Must reside in Gauteng province to be considered.",
  "Must be a business or individual with a passion for poultry farming, particularly layers.",
] as const;

/** Applying by email, as the PDF describes. */
export const EMAIL_APPLY = {
  to: "info@bakwenagroup.co.za",
  subject: "Re: Application for the GEYFSP Programme",
  form: "/geyfsp/GEYFSP-2027-Application-Form.pdf",
  steps: [
    "Complete Sections 1 and 3 to 7 if this application is made on behalf of a registered business.",
    "Complete Sections 2 to 7 if this application is made by an individual with no registered business.",
    "Attach the Application Form and documents as one batch.",
    "NB: For environmental friendliness, please complete the form on a computer. Alternatively, you may print and scan if you do not have access to a computer.",
  ],
} as const;
