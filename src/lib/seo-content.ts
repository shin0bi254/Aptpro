export const industries = [
  {
    slug: "veterinary",
    label: "Veterinary & animal healthcare",
    title: "Veterinary systems and IT services in Kenya",
    description:
      "Connect clinical workflows, imaging access, pharmacy stock and billing around the needs of a veterinary practice.",
    challenge:
      "Reception, clinicians and accounts need to follow the same case without re-entering patient details at every handover.",
    blocks: [
      {
        title: "Case-centred records",
        text: "Connect visits, treatment and billing to the right animal and owner.",
      },
      {
        title: "Imaging access",
        text: "Agree which teams need to retrieve studies and how access will work inside the clinic.",
      },
    ],
    planning: [
      {
        title: "Trial a visit",
        text: "Use fictional cases to check whether reception, clinicians and accounts can complete their parts.",
      },
      {
        title: "Plan continuity",
        text: "Identify how the practice will record urgent work during a connectivity interruption.",
      },
    ],
  },
  {
    slug: "property-management",
    label: "Property management",
    title: "Technology for Kenyan property managers",
    description:
      "Organise property listings, viewing appointments, tenant requests and collection reports.",
    challenge:
      "A letting enquiry can move from a website to WhatsApp and on to a caretaker before a viewing is recorded.",
    blocks: [
      {
        title: "Viewing coordination",
        text: "Route prospective tenants to an available agent and record whether the viewing took place.",
      },
      {
        title: "Collection reports",
        text: "Match payment references against units and flag balances that need an accounts review.",
      },
    ],
    planning: [
      {
        title: "Agree unit identifiers",
        text: "Use the same building and unit references across listings and finance exports.",
      },
      {
        title: "Limit tenant access",
        text: "Agree what a caretaker, agent and property owner can see in maintenance requests.",
      },
    ],
  },
  {
    slug: "professional-services",
    label: "Professional services",
    title: "Business systems for Kenyan consulting firms",
    description:
      "Connect assessments, engagement records and management reports for consulting teams.",
    challenge:
      "A consultant may gather evidence in a spreadsheet while a partner needs a comparable assessment across engagements.",
    blocks: [
      {
        title: "Assessment delivery",
        text: "Capture scoring criteria and supporting notes together so reviewers can follow the judgement.",
      },
      {
        title: "Executive reporting",
        text: "Translate approved measures into client-ready reports with documented assumptions.",
      },
    ],
    planning: [
      {
        title: "Review confidentiality",
        text: "Separate client workspaces and agree who can export evidence.",
      },
      {
        title: "Define acceptance",
        text: "Ask a lead consultant to reproduce a score and trace a report back to its sources.",
      },
    ],
  },
  {
    slug: "energy-solar",
    label: "Energy & solar",
    title: "Websites and workflows for Kenyan energy businesses",
    description:
      "Connect installation enquiries, site surveys and maintenance services for solar and energy businesses.",
    challenge:
      "A quotation depends on the site, power needs and installation constraints. A generic contact form can miss the information a surveyor needs.",
    blocks: [
      {
        title: "Service discovery",
        text: "Help a buyer distinguish installation, storage upgrades and maintenance before requesting a visit.",
      },
      {
        title: "Survey handover",
        text: "Pass the site location and project type to the person arranging the technical inspection.",
      },
    ],
    planning: [
      {
        title: "Agree quotation inputs",
        text: "Check which details customers can provide and which require an on-site measurement.",
      },
      {
        title: "Separate aftercare",
        text: "Route faults from existing installations to support and new system requests to sales.",
      },
    ],
  },
  {
    slug: "smes",
    label: "SMEs & growing businesses",
    title: "Websites, automation and IT for Kenyan SMEs",
    description:
      "Start with a mobile buying journey, a reliable payment reference or one simpler daily report.",
    challenge:
      "When sales, stock and reminders depend on one person’s phone, a busy day can leave orders unanswered.",
    blocks: [
      {
        title: "A first website",
        text: "Publish the offer, delivery area and a direct route to the person who can quote.",
      },
      {
        title: "Daily reconciliation",
        text: "Match a small set of orders to KES receipts before expanding into a full stock system.",
      },
    ],
    planning: [
      {
        title: "Choose one owner",
        text: "Give a named colleague responsibility for checking new enquiries each afternoon.",
      },
      {
        title: "Budget for running costs",
        text: "Separate the initial build from monthly hosting, messaging and support.",
      },
    ],
  },
] as const;
