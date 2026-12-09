export const articles = [
  {
    slug: "whatsapp-automation",
    title: "WhatsApp automation for Kenyan retailers",
    description:
      "Turn a product enquiry into a quotation that the next staff member can find.",
    service: "automation",
    sections: [
      {
        title: "Start with the handover",
        text: "For a shop taking orders by phone, the first useful automation is often a reference number. Record the item, quantity, delivery area and responsible salesperson. Let staff confirm current stock before a customer pays.",
      },
      {
        title: "Decide which messages need a person",
        text: "A fixed rule can acknowledge receipt and route a request. A discount, substitution or complaint needs someone with authority. Record the customer’s messaging preference and provide a simple way to stop reminders.",
      },
      {
        title: "Test an interrupted order",
        text: "Try an unavailable item, a changed delivery address and a customer who replies after closing time. Measure unanswered enquiries and time to a staff response before adding another automated step.",
      },
    ],
    source: "WhatsApp Business Platform documentation",
    url: "https://developers.facebook.com/docs/whatsapp/",
  },
  {
    slug: "etims-integration",
    title: "What Kenyan businesses should know about eTIMS integrations",
    description:
      "Map how invoices are issued, corrected and reconciled before selecting a connection to KRA.",
    service: "erp-systems",
    sections: [
      {
        title: "Choose an invoicing path",
        text: "List your sales channels, invoicing software, transaction volume and connectivity. KRA offers several eTIMS options. An organisation with an existing invoicing system can review system-to-system integration with its tax adviser.",
      },
      {
        title: "Understand OSCU and VSCU",
        text: "KRA describes OSCU for systems that are always online and VSCU for bulk invoicing where continuous connectivity may be unavailable. Confirm the current onboarding and certification route with KRA or a verified integrator.",
      },
      {
        title: "Rehearse exceptions",
        text: "Ask finance to walk through a sale, credit note, interruption and retry. Assign a person to reconcile rejected or delayed records. Agree how testing evidence and sign-off will be retained before any live change.",
      },
    ],
    source: "Read KRA’s system-to-system integration guidance",
    url: "https://www.kra.go.ke/business/etims-electronic-tax-invoice-management-system/learn-about-etims/etims-system-to-system-integration",
  },
  {
    slug: "choosing-an-erp",
    title: "How to choose an ERP for a growing business",
    description:
      "Use one real transaction to compare fit, migration effort and long-term ownership.",
    service: "erp-systems",
    sections: [
      {
        title: "Write a purchasing scenario",
        text: "Choose a common purchase. Follow a request through approval, receipt, supplier invoice and payment. Ask each supplier to demonstrate a partial delivery and explain who can clear the difference.",
      },
      {
        title: "Estimate the work around the software",
        text: "Count source systems, identify duplicate customers and decide who approves cleansed opening balances. Include migration rehearsals, subscriptions, training and support in the cost comparison.",
      },
      {
        title: "Agree the pilot exit criteria",
        text: "Give a branch team a small set of everyday tasks. Record which tasks need a workaround, reconcile the closing stock and ask the owner to sign off before considering a wider rollout.",
      },
    ],
    source: "",
    url: "",
  },
  {
    slug: "sme-cybersecurity",
    title: "Cybersecurity essentials for Kenyan SMEs",
    description:
      "Give account access, backups and incident reporting a named owner.",
    service: "cybersecurity",
    sections: [
      {
        title: "Start with access to money and email",
        text: "List people who can approve payments, change supplier details or reset other users’ passwords. Use individual accounts and multi-factor authentication where available. Verify payment-detail changes through a known contact.",
      },
      {
        title: "Recover a file before you need it",
        text: "Ask the backup owner to restore a sample document into a separate location. Check the content and time required, and record where recovery instructions are kept if the normal administrator is away.",
      },
      {
        title: "Rehearse a suspicious message",
        text: "Give staff a contact for reporting a suspicious invoice or lost device. Agree who can isolate an account, preserve evidence and seek privacy advice. Review personal data handling against the Kenya Data Protection Act.",
      },
    ],
    source: "ODPC guidance on individual rights and data protection principles",
    url: "https://odpc.go.ke/rights-of-a-data-subject/",
  },
  {
    slug: "mpesa-websites",
    title: "M-Pesa integration options for business websites",
    description:
      "Choose a payment journey that accounts staff can reconcile after checkout.",
    service: "website-design",
    sections: [
      {
        title: "Start with how the order is identified",
        text: "A small catalogue can begin with a staff-confirmed order and merchant payment instructions. Agree how accounts matches the transaction reference, amount and order before fulfilment.",
      },
      {
        title: "Compare gateway and direct integration",
        text: "A hosted gateway can reduce the checkout work your team maintains. Safaricom’s Daraja platform offers APIs and a sandbox for custom web and mobile integrations. Verify commercial terms, production access and settlement arrangements with the provider.",
      },
      {
        title: "Design the exceptions",
        text: "A customer can close the browser before confirmation arrives. Keep the order pending until a trusted provider result is verified, handle duplicate notifications and give accounts a queue for mismatched amounts. Test reversals before launch.",
      },
    ],
    source: "Explore Safaricom’s Daraja platform",
    url: "https://developer.safaricom.co.ke/",
  },
];

export const caseStudies = [
  {
    slug: "veterinary-systems",
    title: "Connecting veterinary imaging and clinical workflows",
    sector: "Veterinary systems",
    status: "Implemented imaging support · ERP in development",
    context:
      "A clinical team needs to retrieve a study while reception and accounts follow the same case through to billing.",
    challenge:
      "Imaging equipment and clinical workstations need a consistent way to organise and find studies. Separate inventory and billing records add another handover.",
    solution:
      "The imaging work configured Orthanc PACS and DICOM connectivity for local access to studies from CT, X-ray and ultrasound workflows.",
    implementation:
      "Separate ERP work covers case-centred records, inventory, billing and role-based access. The repository records active development. Laboratory interfaces and intranet rollout were in planning.",
    outcome:
      "Local imaging configuration and support were implemented. Hospital-wide ERP acceptance and measured clinical outcomes have not been established.",
    service: "erp-systems",
    flow: ["Study acquired", "Study indexed", "Clinician retrieves"],
  },
  {
    slug: "service-website",
    title: "Making solar installation services easier to find",
    sector: "Website support",
    status: "Implemented support",
    context:
      "A solar business serves households and commercial buyers with different installation, maintenance and storage requirements.",
    challenge:
      "Prospective buyers needed a clearer route from a service description to the right conversation.",
    solution:
      "Website support addressed WordPress faults and reorganised service information around the work a customer needed.",
    implementation:
      "The work distinguished residential and commercial services, clarified maintenance and consultation routes, and reviewed the enquiry journey.",
    outcome:
      "The repository records troubleshooting and service-structure support. There are no verified conversion figures or evidence of a completed online checkout.",
    service: "website-design",
    flow: ["Buyer need", "Service detail", "Consultation"],
  },
];
