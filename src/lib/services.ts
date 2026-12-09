export const services = [
  {
    slug: "website-design",
    name: "Websites & Digital Commerce",
    headline: "Turn a product search into a conversation or a paid order.",
    audience:
      "For retailers, professional practices and service businesses whose customers research and buy on a phone.",
    problem: "Customers cannot tell what you sell or how to order.",
    deliverables: [
      {
        title: "Mobile-first pages",
        text: "Organise services, products and landing pages around the questions buyers ask before contacting you.",
      },
      {
        title: "Search and lead capture",
        text: "Give each offer a searchable page, a clear enquiry form and a WhatsApp route to the right team.",
      },
      {
        title: "Catalogue and checkout",
        text: "Agree stock ownership and delivery areas, then scope M-Pesa confirmation and reconciliation before connecting a catalogue to checkout.",
      },
      {
        title: "Analytics and maintenance",
        text: "Measure enquiry actions and document content updates, hosting and recovery responsibilities.",
      },
    ],
    stages: [
      {
        title: "Map the buying journey",
        text: "Check search intent, devices and the route from a landing page to a sale.",
      },
      {
        title: "Review a working layout",
        text: "Sign off mobile navigation, product details and content ownership.",
      },
      {
        title: "Test and hand over",
        text: "Trial a purchase or enquiry with staff and provide an editing guide.",
      },
    ],
    evidence: "Compare M-Pesa options for a website",
    href: "/resources/mpesa-websites",
    flow: [
      "A buyer finds a product",
      "Checks delivery options",
      "Places an order",
    ],
  },
  {
    slug: "automation",
    name: "Business & AI Automation",
    headline: "Give staff their time back between an enquiry and a payment.",
    audience:
      "For teams that copy WhatsApp requests into spreadsheets, chase invoices or manually compile the same report each week.",
    problem: "Enquiries arrive quickly but follow-up depends on one person.",
    deliverables: [
      {
        title: "Enquiries and quotations",
        text: "Route WhatsApp Business requests to a sales owner and draft a quotation for approval.",
      },
      {
        title: "Bookings and onboarding",
        text: "Collect agreed details once, reserve an appointment and send reminders using the customer’s chosen channel.",
      },
      {
        title: "Invoice follow-up",
        text: "Match outstanding balances to reminder rules and route disputed payments to accounts.",
      },
      {
        title: "Documents and support",
        text: "Use AI for drafting replies or extracting variable text, with human review. Use fixed rules for prices, deadlines and approvals.",
      },
    ],
    stages: [
      {
        title: "Trace one repeated task",
        text: "Measure handovers, exceptions and where consent or staff approval is needed.",
      },
      {
        title: "Pilot with examples",
        text: "Test ordinary bookings, cancellations, missing documents and duplicate messages.",
      },
      {
        title: "Assign an owner",
        text: "Schedule reports, monitor failed jobs and give staff a manual recovery route.",
      },
    ],
    evidence: "Read the retailer workflow guide",
    href: "/resources/whatsapp-automation",
    flow: ["Customer asks", "Staff approve a quote", "Reminder scheduled"],
  },
  {
    slug: "erp-systems",
    name: "ERP & Business Systems",
    headline: "Connect the customer record to the stock movement and the bill.",
    audience:
      "For growing SMEs and institutions that reconcile sales, procurement and operations across several systems.",
    problem: "Stock and billing records disagree.",
    deliverables: [
      {
        title: "Customer and operational records",
        text: "Use a shared reference across customer management, service delivery and billing so teams can follow a transaction.",
      },
      {
        title: "Inventory and procurement",
        text: "Connect purchase approvals, goods received and stock movements to trace a balance back to its source.",
      },
      {
        title: "Access and reporting",
        text: "Set role-based access for operators, approvers and finance, with reports based on agreed definitions.",
      },
      {
        title: "Migration and integrations",
        text: "Clean duplicates, map record identifiers and run trial imports before connecting external systems.",
      },
    ],
    stages: [
      {
        title: "Map records and roles",
        text: "Agree the owner and approval rule for each business event.",
      },
      {
        title: "Prove one workflow",
        text: "Pilot a purchase or service transaction through stock, billing and reporting.",
      },
      {
        title: "Rehearse migration",
        text: "Reconcile a trial import and agree rollback criteria with the process owner.",
      },
      {
        title: "Train and hand over",
        text: "Observe staff completing acceptance scenarios before opening the next module.",
      },
    ],
    evidence: "Prepare an ERP selection brief",
    href: "/resources/choosing-an-erp",
    flow: ["Order approved", "Stock received", "Accounts reconciled"],
  },
  {
    slug: "data-intelligence",
    name: "Data & Decision Intelligence",
    headline: "Build a management report whose numbers your team can explain.",
    audience:
      "For consulting firms and institutions commissioning custom assessments, procurement analytics and executive decision-support systems.",
    problem: "Managers spend the meeting reconciling reports.",
    deliverables: [
      {
        title: "Assessment platforms",
        text: "Capture evidence and scoring criteria together so a consultant can explain how an organisational assessment was reached.",
      },
      {
        title: "Procurement and operations dashboards",
        text: "Connect purchasing, supplier and operational records to agreed KPI definitions and reporting periods.",
      },
      {
        title: "Financial and scenario models",
        text: "Compare options under explicit volume, price and capacity assumptions, including KES reporting.",
      },
      {
        title: "Assisted exploration",
        text: "Explore documented measures and geospatial patterns with appropriate source permissions. AI-assisted answers require analyst review.",
      },
    ],
    stages: [
      {
        title: "Frame the decision",
        text: "Choose a recurring management question and identify the people accountable for its answer.",
      },
      {
        title: "Reconcile the inputs",
        text: "Review source ownership, missing values and calculation rules against a sample period.",
      },
      {
        title: "Validate the model",
        text: "Have decision owners reproduce selected figures and test alternative assumptions.",
      },
    ],
    evidence: "Explore technology for consulting firms",
    href: "/industries/professional-services",
    flow: ["Source records", "Defined measures", "Management decision"],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    headline: "Know which risks need attention and who will fix them.",
    audience:
      "For businesses adding cloud services, reviewing access or preparing staff to respond to a security incident.",
    problem: "Access has grown faster than oversight.",
    deliverables: [
      {
        title: "Vulnerability and architecture assessments",
        text: "Review agreed applications, cloud settings and trust boundaries. Authorised penetration testing requires written permission, named assets and a test window.",
      },
      {
        title: "Network and endpoint hardening",
        text: "Review device policy, network separation and administrative access, then prioritise configuration changes.",
      },
      {
        title: "Incident readiness and awareness",
        text: "Practise escalation, recovery decisions and staff reporting with a facilitated scenario.",
      },
      {
        title: "Data protection assessments",
        text: "Map where personal data is collected and shared, identify access owners and document questions for the organisation’s privacy adviser.",
      },
    ],
    stages: [
      {
        title: "Agree authority and scope",
        text: "Record asset owners, exclusions, contact points and stopping conditions.",
      },
      {
        title: "Review controls",
        text: "Collect only the evidence needed to explain observed exposure and business impact.",
      },
      {
        title: "Verify remediation",
        text: "Give each finding an owner and agree how closure will be checked.",
      },
    ],
    evidence: "Read the SME security guide",
    href: "/resources/sme-cybersecurity",
    flow: ["Agreed scope", "Observed risk", "Verified change"],
  },
  {
    slug: "it-infrastructure",
    name: "IT Infrastructure & Managed Support",
    headline:
      "Keep the network, devices and backups ready for the working day.",
    audience:
      "For offices, clinics and multi-site businesses that need dependable connectivity and a clear support owner.",
    problem: "Recurring faults interrupt customer service.",
    deliverables: [
      {
        title: "Networks and Wi-Fi",
        text: "Survey coverage, separate guest traffic and plan for connectivity constraints at each site.",
      },
      {
        title: "Servers and cloud infrastructure",
        text: "Document hosting dependencies, configure access and agree who patches and monitors each service.",
      },
      {
        title: "Backup and continuity",
        text: "Set recovery priorities, protect backup access and practise a restore with the people who use the data.",
      },
      {
        title: "Endpoint management and IT support",
        text: "Record device ownership, handle onboarding and departures, and track recurring faults through maintenance reviews.",
      },
    ],
    stages: [
      {
        title: "Survey the site",
        text: "Record the critical services, power, connectivity and current support contacts.",
      },
      {
        title: "Stabilise operations",
        text: "Prioritise recurring faults and test backup restoration before changing dependencies.",
      },
      {
        title: "Set the support schedule",
        text: "Agree service hours, escalation, monitoring, maintenance windows and separately billed on-site visits.",
      },
    ],
    evidence: "Plan connectivity across Nairobi locations",
    href: "/nairobi",
    flow: ["Site assessed", "Fault isolated", "Service restored"],
  },
] as const;

export type Service = (typeof services)[number];

export const serviceActions = [
  {
    slug: "website-design",
    label: "Request a website quote",
    work: [["Tesni Energies website support", "/projects/service-website"]],
  },
  {
    slug: "automation",
    label: "Automate my business",
    work: [
      [
        "Consulting assessments and reporting at Prochain Intelligence",
        "/projects/prochain-intelligence",
      ],
    ],
  },
  {
    slug: "erp-systems",
    label: "Discuss an ERP implementation",
    work: [
      [
        "NASCAH clinical records, inventory and billing",
        "/projects/veterinary-systems",
      ],
    ],
  },
  {
    slug: "data-intelligence",
    label: "Discuss a data intelligence platform",
    work: [
      [
        "Prochain Intelligence procurement assessments",
        "/projects/prochain-intelligence",
      ],
      [
        "AFYA360 pharmaceutical decision intelligence",
        "/projects/afya360-intelligence",
      ],
    ],
  },
  {
    slug: "cybersecurity",
    label: "Request a cybersecurity assessment",
    work: [["NETAFANDE endpoint research", "/labs/netafande"]],
  },
  {
    slug: "it-infrastructure",
    label: "Request managed IT support",
    work: [
      [
        "Imaging infrastructure at NASCAH Veterinary Hospital",
        "/projects/veterinary-systems",
      ],
    ],
  },
] as const;
