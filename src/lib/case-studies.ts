export const caseStudies = [
  {
    slug: "prochain-intelligence",
    title: "Prochain Intelligence",
    sector: "Procurement and supply chain intelligence",
    status: "Ready for private UAT",
    context:
      "How does a consulting team turn an assessment into a recommendation a finance director can trace?",
    challenge:
      "Consultants working across spreadsheets can lose the link between a score, the evidence behind it and a proposed financial benefit.",
    solution:
      "AptPro developed a consulting intelligence platform that links an engagement’s assessments, evidence, operational KPIs and management review.",
    implementation:
      "The Next.js and TypeScript application uses PostgreSQL, Prisma and role-based access. The workflow separates evidence collection, assessment review and executive presentation.",
    outcome:
      "The core consulting workflow has passed documented private UAT checks. Production rollout and client acceptance are unconfirmed. Structured ingestion and AI-assisted exploration have separate feature gates.",
    service: "data-intelligence",
    flow: [
      "Evidence → assessment",
      "Finding → recommendation",
      "Financial value → review",
    ],
    capabilities: [
      {
        title: "Assessment and evidence",
        text: "Organise client engagements, configurable maturity domains, question libraries, scoring, findings, risks and recommended actions.",
      },
      {
        title: "Financial intelligence",
        text: "Connect value at stake, implementation cost, opportunity valuation and probability-weighted exposure so a reviewer can question each assumption.",
      },
      {
        title: "Operational diagnostics",
        text: "Review warehouse stock, fleet and logistics, procurement-to-pay, cash flow and payment days, and vendor consolidation in the context of an engagement.",
      },
      {
        title: "Executive presentation",
        text: "Carry approved findings and their evidence references into KPI reporting and an interactive management presentation.",
      },
    ],
  },
  {
    slug: "veterinary-systems",
    title: "NASCAH Veterinary Hospital",
    sector: "Veterinary healthcare and IT operations",
    status: "Imaging implemented · ERP in development",
    context:
      "A clinician needs to retrieve a study while reception, pharmacy and accounts follow the same case.",
    challenge:
      "Appointments, diagnostic studies, dispensary stock and charges move between different teams. A lost handover can mean searching for a study or re-entering a bill.",
    solution:
      "The initiative brings clinical and financial requirements together in a veterinary ERP and supports local retrieval of diagnostic imaging.",
    implementation:
      "Ted Gachunu Nganga’s professional affiliation with NASCAH includes hands-on IT operations and imaging support through his hospital responsibilities. The ERP development work is a distinct software contribution. The hospital’s internal operations are not an AptPro managed-service contract.",
    outcome:
      "PACS configuration and imaging support were implemented. Veterinary ERP development is active. Hospital-wide rollout, diagnostic outcomes and a completed laboratory deployment have not been verified.",
    service: "erp-systems",
    flow: ["Clinical case", "Imaging study", "Controlled retrieval"],
    capabilities: [
      {
        title: "Veterinary ERP",
        text: "The development scope connects customer and patient records, appointments, triage, clinical and laboratory workflows, pharmacy, inventory, billing and reporting.",
      },
      {
        title: "Imaging infrastructure",
        text: "Orthanc PACS organises DICOM studies for local storage and retrieval. The documented support covers CT, X-ray and ultrasound workflows.",
      },
      {
        title: "Operational controls",
        text: "Role-based access separates clinical and accounts responsibilities. Network availability, endpoint support and recovery affect how reliably staff can retrieve records.",
      },
      {
        title: "Integration planning",
        text: "Equipment interfaces and laboratory result handovers require equipment-specific validation before clinical deployment.",
      },
    ],
  },
  {
    slug: "afya360-intelligence",
    title: "AFYA360 Intelligence",
    sector: "Pharmaceutical strategy and healthcare planning",
    status: "Demonstration MVP",
    context:
      "Where might regional production or pooled procurement change exposure to a medicine shortage?",
    challenge:
      "Demand estimates, manufacturing capacity and dependence on imported medicines and active pharmaceutical ingredients are difficult to compare across markets.",
    solution:
      "The demonstration brings country-level demand, production capacity and supply-security scenarios into a geospatial decision dashboard.",
    implementation:
      "A standalone browser demonstration links African market views, disease categories, medicine demand and scenario controls. A change in model assumptions updates the decision context for discussion.",
    outcome:
      "The MVP uses demonstration data. Its scenarios illustrate how an analyst could explore a decision. They are not validated population estimates, investment forecasts or evidence of government adoption.",
    service: "data-intelligence",
    flow: ["Demand by market", "Capacity and imports", "Scenario comparison"],
    capabilities: [
      {
        title: "Map demand and capacity",
        text: "Review geographic demand profiles, disease-to-medicine relationships, local manufacturing capacity and import dependency.",
      },
      {
        title: "Compare localisation opportunities",
        text: "Explore which market assumptions affect potential localisation and dependency on imported active ingredients.",
      },
      {
        title: "Stress-test supply",
        text: "Compare supplier disruption, utilisation, treatment coverage and pooled procurement assumptions to understand potential resilience trade-offs.",
      },
      {
        title: "Present a decision",
        text: "Bring map context and scenario comparisons into an executive discussion so analysts can identify which inputs require validation.",
      },
    ],
  },
  {
    slug: "service-website",
    title: "Tesni Energies",
    sector: "Websites and digital commerce",
    status: "Implemented website support",
    context:
      "Help households and commercial buyers find the right solar installation, storage or maintenance service.",
    challenge:
      "A mixed service catalogue made it difficult for buyers to find the next step or arrange a consultation.",
    solution:
      "WordPress troubleshooting and service-structure work separated installation enquiries, maintenance needs and storage options.",
    implementation:
      "Existing WordPress content and enquiry paths were reviewed around residential and commercial customer needs.",
    outcome:
      "The documented delivery is website support. A completed commerce checkout, active payment connection and conversion uplift have not been verified.",
    service: "website-design",
    flow: ["Buyer requirement", "Relevant service", "Consultation"],
    capabilities: [
      {
        title: "Service structure",
        text: "Organise installation, storage and maintenance around the buyer’s question.",
      },
      {
        title: "Website operations",
        text: "Troubleshoot the publishing platform and review the route into a consultation.",
      },
    ],
  },
] as const;
export type ProjectStudy = (typeof caseStudies)[number];
