export const DATA = {
  name: "Dayanidhi Naidu",
  title: "Technology Transformation Leader",
  tagline: "I take ownership of technology transformation, from delivery to commercial growth.",
  location: "Based in UK • Working across EMEA • Global customers",
  profile: "I’ve spent 21 years leading technology change across financial services, telecom, healthcare, retail and energy.",
  principles: [
    "Own the P&L, not just the programme",
    "Partner with CxOs on outcomes",
    "Build teams that stay and scale",
  ],
  stats: [
  { value: "£50M+", label: "Overall Portfolio Led" },
  { value: "£1M+", label: "Annual Savings" },
  { value: "250+", label: "Apps Migrated" },
  { value: "150+", label: "Engineers Led" },
],
 
  entrepreneurMindset: [
    { title: "Ownership Mentality", text: "Treat every engagement like my own business - P&L, outcomes, reputation on the line." },
    { title: "Commercial Growth", text: "Grow portfolios, expand offerings, win and retain enterprise customers." },
    { title: "Build & Scale", text: "Build teams, practices and platforms from scratch and scale them." },
    { title: "Customer Outcomes First", text: "If it doesn't move revenue, cost, or customer experience, it doesn't matter." }
  ],
  
  consulting: [
  {
    title: "Cloud Transformation",
    metrics: [
      { value: "40%", label: "Infra Reduction" },
      { value: "3x", label: "Faster Delivery" },
    ],
    text: "End-to-end migration, modernisation and cost optimisation.",
  },
  {
    title: "Managed Services",
    metrics: [
      { value: "£10M+", label: "Portfolio" },
      { value: "95%+", label: "Retention" },
    ],
    text: "EMEA professional services & managed services growth.",
  },
  {
    title: "AI & AIOps",
    metrics: [
      { value: "AI Readiness", label: "Outcome" },
      { value: "Governance", label: "Built-In" },
    ],
    text: "Enterprise AI readiness and AIOps adoption with governance.",
  },
],
  // Sample wording, editable in data.ts.
  work: [
    {
      slug: "professional-managed-services-growth",
      title: "Professional & Managed Services Growth",
      context: "EMEA",
      metrics: [{ value: "£20M+", label: "Portfolio" }],
      verdict: "I led growth across EMEA by connecting professional services with ongoing managed services.",
      before: ["Customers needed help delivering change.", "They also needed support once the work went live."],
      after: ["The portfolio covered delivery and ongoing operations.", "Customer retention was part of the growth plan."],
      timeline: [
        { phase: "Scope", detail: "Identify what customers needed during delivery and in operation." },
        { phase: "Connect", detail: "Plan ongoing support alongside each engagement." },
        { phase: "Grow", detail: "Review where existing customers needed additional services." },
      ],
      decisions: [
        { decision: "Manage both services together", why: "Delivery choices affect ongoing support.", result: "The portfolio covered both responsibilities." },
        { decision: "Include retention in growth reviews", why: "Growth depended on keeping existing customers.", result: "Reviews covered renewals alongside new work." },
        { decision: "Start with customer outcomes", why: "Customers needed a reason to expand an engagement.", result: "Each proposal linked the service to a customer need." },
      ],
      turningPoint: "Asking who would support the change after delivery brought managed services into the initial conversation.",
      differently: "I would ask customers earlier how they would judge the value of ongoing support.",
      outcome: "Led a £20M+ EMEA portfolio spanning professional and managed services.",
    },
    {
      slug: "enterprise-cloud-migration",
      title: "Enterprise Cloud Migration",
      context: "Energy & Utilities",
      metrics: [
        { value: "250+", label: "Apps Migrated" },
        { value: "40%", label: "Cost Reduction" },
        { value: "£50M", label: "Revenue Programme" },
      ],
      verdict: "I led a regulated energy and utilities customer’s move from on-premises infrastructure to the cloud.",
      before: ["Applications ran on premises.", "The customer needed to reduce infrastructure costs."],
      after: ["250+ applications moved to the cloud.", "Infrastructure spend fell by 40%."],
      timeline: [
        { phase: "Assess", detail: "Review the applications and their on-premises costs." },
        { phase: "Migrate", detail: "Move applications to the cloud in groups." },
        { phase: "Review", detail: "Compare cloud spend with the original infrastructure costs." },
      ],
      decisions: [
        { decision: "Plan around applications", why: "Each application needed a clear destination.", result: "Application moves became the unit of progress." },
        { decision: "Include regulatory requirements in planning", why: "The customer operated in a regulated sector.", result: "The migration plan included checks before each move." },
        { decision: "Track spend throughout migration", why: "Application counts alone could not show savings.", result: "The team could compare costs before and after each move." },
      ],
      turningPoint: "Comparing costs alongside application counts showed where migration was delivering savings.",
      differently: "I would agree how to compare costs for each application before grouping them for migration.",
      outcome: "The £50M programme moved 250+ applications and reduced infrastructure costs by 40%.",
    },
    {
      slug: "cloud-management-portal",
      title: "Cloud Management Portal",
      context: "Global Pharma",
      metrics: [{ value: "£1M+", label: "Annual Savings" }],
      verdict: "I led the build-or-buy decision and the delivery of an in-house cloud management portal.",
      before: ["Cloud management depended on a vendor.", "The team needed to weigh buying against building."],
      after: ["The team owned the portal in-house.", "The customer removed vendor lock-in."],
      timeline: [
        { phase: "Compare", detail: "Weigh vendor costs and control against an in-house build." },
        { phase: "Build", detail: "Develop the cloud management portal internally." },
        { phase: "Review", detail: "Check the annual savings after moving away from the vendor." },
      ],
      decisions: [
        { decision: "Compare both options", why: "Buying and building carried different ongoing costs.", result: "The team could assess both on annual spend." },
        { decision: "Prioritise independence", why: "Vendor lock-in constrained future choices.", result: "Control of the portal became a selection criterion." },
        { decision: "Build in-house", why: "The customer wanted control over cloud management.", result: "The internal team took ownership of the portal." },
      ],
      turningPoint: "The choice became clearer when we considered who would control future changes to the portal.",
      differently: "I would include the ongoing effort of maintaining the portal earlier in the comparison.",
      outcome: "The in-house portal removed vendor lock-in and saved £1M+ annually.",
    },
    {
      slug: "platform-release-transformation",
      title: "Platform & Release Transformation",
      context: "Legacy BSS",
      metrics: [
        { value: "40%", label: "Fewer Incidents" },
        { value: "70%", label: "Faster Deployment" },
      ],
      verdict: "I led the move to cloud-enabled releases that kept the legacy BSS running during deployment.",
      before: ["Legacy releases exposed customers to downtime.", "Deployment speed and incidents needed attention."],
      after: ["Teams could deploy without downtime.", "Deployments were faster and incidents fell."],
      timeline: [
        { phase: "Review", detail: "Identify where releases could interrupt service." },
        { phase: "Modernise", detail: "Adapt the platform for cloud-enabled deployments." },
        { phase: "Validate", detail: "Review deployment speed and incident levels together." },
      ],
      decisions: [
        { decision: "Design for continuity", why: "Customers relied on the platform during releases.", result: "Zero downtime became a release requirement." },
        { decision: "Change the platform and release process together", why: "The legacy platform constrained deployment.", result: "Teams could use cloud-enabled delivery." },
        { decision: "Measure incidents alongside speed", why: "A faster release could still disrupt service.", result: "Reviews showed how reliability changed as delivery accelerated." },
      ],
      turningPoint: "Keeping the service running during deployment became the test for each platform change.",
      differently: "I would bring incident reviews into release planning earlier.",
      outcome: "Zero-downtime delivery with 40% fewer incidents and 70% faster deployment.",
    },
    {
      slug: "aiops-ai-readiness",
      title: "AIOps & AI Readiness",
      context: "Enterprise operations and governance",
      metrics: [],
      verdict: "I’m working with customers to prepare operations teams for governed AI adoption.",
      before: ["Teams need to assess AI readiness.", "They need a clear goal for operational response."],
      after: ["The proposed approach includes governance from the start.", "Response time is the measure for the adoption target."],
      timeline: [
        { phase: "Assess", detail: "Review how teams respond to operational issues today." },
        { phase: "Prepare", detail: "Agree where AI can assist and who oversees its use." },
        { phase: "Evaluate", detail: "Compare response times against the target as adoption progresses." },
      ],
      decisions: [
        { decision: "Start with readiness", why: "Adoption depends on what teams can support.", result: "The plan starts with current operating practices." },
        { decision: "Include governance early", why: "Teams need clarity on responsibility for AI-assisted actions.", result: "The approach includes oversight during adoption." },
        { decision: "Focus on response time", why: "Customers care how quickly operations teams respond.", result: "The plan has a measurable target for evaluation." },
      ],
      turningPoint: "Asking which operational response should improve gave the readiness work a concrete purpose.",
      differently: "I would define the starting response time with each customer at the outset.",
      outcome: "The target is 70% faster Ops response. Work towards it is ongoing.",
    },
    {
      slug: "symantec-transition",
      title: "Transition Experience",
      context: "Symantec, HP to Cognizant",
      metrics: [],
      verdict: "The transition of Symantec services from HP to Cognizant centred on continuity and knowledge transfer.",
      before: ["HP held operational knowledge.", "Cognizant needed to prepare for handover."],
      after: ["Cognizant took on service responsibilities.", "The focus shifted to stabilisation."],
      timeline: [
        { phase: "Prepare", detail: "Identify the responsibilities moving between teams." },
        { phase: "Transfer", detail: "Pass operational knowledge from HP to Cognizant." },
        { phase: "Stabilise", detail: "Follow up on questions that surfaced after handover." },
      ],
      decisions: [
        { decision: "Plan around service continuity", why: "Symantec needed ongoing support during the transition.", result: "The plan identified who covered each responsibility." },
        { decision: "Transfer knowledge before handover", why: "Incoming teams needed context for day-to-day work.", result: "Cognizant could clarify procedures with HP." },
        { decision: "Allow time for stabilisation", why: "Some questions emerge only after taking responsibility.", result: "The team had a period to resolve outstanding issues." },
      ],
      turningPoint: "The handover shifted attention from what HP had explained to what Cognizant could handle independently.",
      differently: "I would ask the incoming team to walk through service responsibilities earlier in the transfer.",
      outcome: "The HP to Cognizant transition covered knowledge transfer, service continuity and post-handover stabilisation for Symantec.",
    },
  ],
 blogs: [
  {
    title: "Why Transformation Fails Without Ownership",
    date: "June 2026",
    excerpt: "Tools don't transform businesses. Ownership does.",
    link: "https://medium.com/@dayanidhi.naidu/why-transformations-fail-without-ownership-5772b686ec11",
  },
],
  experience: [
    { dates: "Feb 2022 - Present", role: "Transformation Lead, EMEA Professional Services & Managed Services", company: "Rackspace Technology EMEA Ltd", points: ["Lead portfolio £10M+, partner with CTO/COO on strategy and business outcomes", "20% faster deployments, 30% fewer incidents, 30% cloud savings", "AIOps adoption, operational frameworks, professional & managed services growth"] },
    { dates: "Apr 2021 - Feb 2022", role: "Associate Director, Platform Engineering & Release Transformation", company: "Netcracker Technology", points: ["Zero-downtime deployment capability across enterprise products", "60% improved release efficiency, 40% incident reduction"] },
    { dates: "Apr 2012 - Apr 2021", role: "Transformation Manager — Built Cloud & DevOps practice", company: "Cognizant Technology Solutions EMEA Ltd", points: ["Built the Cloud & DevOps practice from scratch — offerings, delivery frameworks, hiring and capability building", "Portfolio £50M+, 250+ apps migration, £50M Energy programme", "Global Pharma CMP build-vs-buy - £1M annual savings", "Led 150+ engineers, supported 500+ hires, 40% infra spend reduction"] },
    { dates: "Dec 2009 - Apr 2012", role: "Middleware Integration Consultant", company: "Infosys" },
    { dates: "Aug 2005 - Nov 2009", role: "Senior Software Engineer", company: "TCS" }
  ],
  certifications: ["Microsoft Azure Fundamentals (AZ-900)", "Microsoft Azure AI - Business Solutions Architect (AB-100)", "Google Cloud Professional Cloud Architect", "Google Cloud Associate Cloud Engineer", "AWS DevOps Engineer - Professional", "EXIN Agile Scrum Master"],
  education: "MCA + BSc Computer Science - Pt. Ravishankar Shukla University, Raipur",
  contact: {
    email: "dayanidhi.naidu@gmail.com",
    phone: "07733 323 520",
    linkedin: "https://www.linkedin.com/in/dayanidhi-naidu-4b484b16/",
    calendly: "https://calendly.com/dayanidhi-naidu/new-meeting",
    ctaTitle: "Build What's Next Together",
    ctaText: "Partner with me to grow, transform, and scale your technology business."
  }
};

export const UI = {
  home: "Home",
  about: "About",
  consulting: "Consulting",
  work: "Work",
  blogs: "Blogs",
  experience: "Experience",
  contact: "Contact",
  certifications: "Certifications",
  education: "Education",
  skip: "Skip to content",
  navigation: "Main navigation",
  book: "Book a call",
  viewConsulting: "View all consulting services",
  viewWork: "View all work",
  viewBlogs: "View all blogs",
  backToBlogs: "Back to blogs",
  linkedin: "LinkedIn",
  github: "GitHub"
};
