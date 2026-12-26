export const resourceArticles = [
  {
    slug: "designing-telehealth-workflows",
    category: "Telehealth Systems",
    title: "Designing telehealth around doctors, patients, and workflows",
    description:
      "Explore virtual consultations, doctor-patient connection, appointment scheduling, and follow-up workflows when planning a digital care experience.",
    author: "Managing Director",
    date: "Jan 15, 2026",
    gradient: "linear-gradient(135deg,var(--navy),var(--mint))",
    icon: "M4 7h11v10H4zM15 10l5-3v10l-5-3",
    image: {
      src: "/images/resource-telehealth.jpg",
      alt: "Doctor conducting a video consultation with a patient",
    },
    sections: [
      {
        heading: "Begin with the care journey",
        paragraphs: [
          "Start by mapping what patients and care teams need to do before, during, and after a virtual visit. Scheduling, visit preparation, identity checks, the consultation, and follow-up instructions should form one understandable journey.",
          "Design the experience around the service being delivered. A brief follow-up visit may need a different workflow from an initial consultation or a scheduled check-in.",
        ],
      },
      {
        heading: "Support both patients and clinicians",
        paragraphs: [
          "Patients need clear appointment details, simple ways to join, and guidance when they encounter a connection problem. Clinicians need a useful view of their schedule, relevant context, and a predictable way to document next steps.",
          "Consider accessibility, device size, language, and connectivity early. These details affect whether people can complete the visit, not just how the screens look.",
        ],
      },
      {
        heading: "Plan operational and safety boundaries",
        paragraphs: [
          "Define who can access visit information, how consent and records are handled, and what support is available when a virtual appointment cannot continue. Escalation procedures should follow the organization's clinical policies.",
          "Telehealth software should support care teams and their established judgment; it should not replace clinical decision-making.",
        ],
      },
    ],
  },
  {
    slug: "clinic-patient-management-software",
    category: "Healthcare Software",
    title: "Scoping clinic and patient management software",
    description:
      "Map appointments, patient registration, provider workflows, and existing systems before planning a healthcare software product.",
    author: "Technical Director",
    date: "Jan 10, 2026",
    gradient: "linear-gradient(135deg,#123049,var(--lime-deep))",
    icon: "M4 5h16v14H4zM4 9h16M9 13l-2 2 2 2M12 17l3-4",
    image: {
      src: "/images/resource-healthcare-software.jpg",
      alt: "Doctor reviewing patient management software on a tablet",
    },
    sections: [
      {
        heading: "Map roles and everyday workflows",
        paragraphs: [
          "List the people who will use the system and the tasks they perform. Patient registration, appointment changes, provider schedules, records access, and administrative follow-up often involve different roles and permissions.",
          "Document where information is created, who updates it, and where handoffs commonly occur. This helps distinguish a real workflow need from a feature request without context.",
        ],
      },
      {
        heading: "Understand data and existing systems",
        paragraphs: [
          "Identify the systems that must exchange information, the data that needs to move, and which system remains authoritative for each record. Include reporting, identity matching, and error handling in the discussion.",
          "Review privacy, access-control, retention, and operational requirements with the appropriate stakeholders before selecting an integration approach.",
        ],
      },
      {
        heading: "Choose a manageable first release",
        paragraphs: [
          "Prioritize a small set of complete user journeys and validate them with the staff who will use the product. Agree on how usability, reliability, and support needs will be evaluated.",
          "A staged scope makes it easier to test assumptions, gather feedback, and plan future capabilities without disrupting essential clinic operations.",
        ],
      },
    ],
  },
  {
    slug: "ai-healthcare-operations",
    category: "Healthcare AI",
    title: "Using AI to support healthcare operations",
    description:
      "Questions for choosing an administrative workflow, involving staff, and keeping clinical decisions with qualified professionals.",
    author: "Procurement Lead",
    date: "Jan 4, 2026",
    gradient: "linear-gradient(135deg,var(--navy),#24406b)",
    icon: "M6 6h12v12H6zM9 9h6v6H9zM4 10h2m-2 4h2m12-4h2m-2 4h2M10 4v2m4-2v2m-4 12v2m4-2v2",
    image: {
      src: "/images/resource-healthcare-ai.jpg",
      alt: "Healthcare AI dashboard displaying a neurological analysis",
    },
    sections: [
      {
        heading: "Start with a bounded administrative task",
        paragraphs: [
          "Look for repetitive, well-defined work such as sorting incoming documents, routing requests, or preparing information for staff review. Describe the task, its inputs, its expected output, and who is accountable for the result.",
          "Prefer a workflow where staff can easily review the output and correct it before it affects downstream work.",
        ],
      },
      {
        heading: "Keep people responsible for decisions",
        paragraphs: [
          "Make it clear when a system is generating a suggestion, summary, or classification. Define who reviews it, what they should check, and how corrections or exceptions are handled.",
          "AI tools should not make autonomous clinical decisions. Clinical judgment and accountability remain with qualified professionals.",
        ],
      },
      {
        heading: "Evaluate before expanding",
        paragraphs: [
          "Test with representative examples and measure quality against the current workflow. Include failure cases, privacy and security controls, access permissions, staff feedback, and a way to pause or roll back the feature.",
          "Expand only when the people responsible for the workflow understand the tool's limitations and the review process works in practice.",
        ],
      },
    ],
  },
  {
    slug: "healthcare-platform-integrations",
    category: "Healthcare IT",
    title: "Planning integrations for healthcare platforms",
    description:
      "Map systems, information flows, users, and available interfaces to clarify integration requirements before project planning.",
    author: "Nebro Company",
    date: "Dec 22, 2025",
    gradient: "linear-gradient(135deg,#0E1A2C,var(--mint))",
    icon: "M7 7h5v5H7zM12 12h5v5h-5zM12 9h2a3 3 0 0 1 3 3v0",
    image: {
      src: "/images/resource-healthcare-it.jpg",
      alt: "Healthcare interoperability diagram linking clinical systems",
    },
    sections: [
      {
        heading: "Inventory systems and information flows",
        paragraphs: [
          "List the systems involved, their owners, the users of the data, and what information needs to move between them. Include when updates happen and what teams should do when information is delayed or incomplete.",
          "Clarify which system is authoritative for each data element and how records will be matched across systems.",
        ],
      },
      {
        heading: "Agree on interfaces and data meaning",
        paragraphs: [
          "Review the interfaces each system actually supports, along with authentication, rate limits, and vendor constraints. Standards such as HL7 or FHIR may be useful where they are supported and fit the exchange requirements.",
          "Document field mappings, terminology, identifiers, and validation rules so that connected systems interpret information consistently.",
        ],
      },
      {
        heading: "Plan for secure, reliable operation",
        paragraphs: [
          "Define access controls, protected data handling, audit needs, monitoring, retry behavior, and how errors are surfaced to the teams responsible for resolving them.",
          "A limited pilot can validate real data flows and operational ownership before an integration is expanded to more users or locations.",
        ],
      },
    ],
  },
];
