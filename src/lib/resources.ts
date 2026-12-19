export type ContactLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ServiceResource = {
  id: string;
  name: string;
  description: string;
  address?: string;
  contacts: ContactLink[];
};

export type UrgentItem = {
  name: string;
  detail: string;
  contacts: ContactLink[];
};

export const resourcesIntro =
  "You belong here. This list gathers organizations, health services and support lines that welcome 2SLGBTQIA+ people and their families in Okotoks, the Foothills and Calgary. Hours and programs change, so please call ahead or check the website before you go. Know a service that should be here? Let us know.";

export const jumpLinks = [
  { href: "#need-help", label: "Need help right now?" },
  { href: "#okotoks-foothills", label: "In Okotoks and the Foothills" },
  { href: "#calgary-community", label: "Calgary community organizations" },
  { href: "#health", label: "Health and mental health" },
  { href: "#parents-families", label: "For parents and families" },
  { href: "#more-services", label: "Find more welcoming businesses and services" },
] as const;

export const urgentHelp: UrgentItem[] = [
  {
    name: "Emergency",
    detail: "",
    contacts: [{ label: "Call 911", href: "tel:911" }],
  },
  {
    name: "Distress Centre Calgary",
    detail: "24/7 crisis line",
    contacts: [
      { label: "Call 403-266-4357", href: "tel:+14032664357" },
      {
        label: "Distress Centre Calgary website",
        href: "https://www.distresscentre.com",
        external: true,
      },
    ],
  },
  {
    name: "ConnecTeen",
    detail: "Youth peer support",
    contacts: [
      { label: "Call 403-264-8336", href: "tel:+14032648336" },
      { label: "Text 587-333-2724", href: "sms:+15873332724" },
      {
        label: "ConnecTeen website",
        href: "https://calgaryconnecteen.com",
        external: true,
      },
    ],
  },
  {
    name: "Kids Help Phone",
    detail: "25 and under, 24/7",
    contacts: [
      { label: "Call 1-800-668-6868", href: "tel:+18006686868" },
      { label: "Text CONNECT to 686868", href: "sms:686868" },
      {
        label: "Kids Help Phone website",
        href: "https://kidshelpphone.ca",
        external: true,
      },
    ],
  },
  {
    name: "Trans Lifeline",
    detail: "Peer support by and for trans people, reduced weekday hours",
    contacts: [
      { label: "Call 1-877-330-6366", href: "tel:+18773306366" },
      {
        label: "Trans Lifeline website",
        href: "https://translifeline.org",
        external: true,
      },
    ],
  },
  {
    name: "You Matter",
    detail:
      "Calgary Outlink's non-crisis 2SLGBTQ+ peer support line, Monday to Thursday 5 to 9 pm, Saturday 1 to 5 pm",
    contacts: [{ label: "Call 587-800-4121", href: "tel:+15878004121" }],
  },
  {
    name: "Rowan House",
    detail: "24-hour family violence crisis line, text enabled",
    contacts: [
      { label: "Call 403-652-3311", href: "tel:+14036523311" },
      { label: "Text 403-652-3311", href: "sms:+14036523311" },
    ],
  },
  {
    name: "Health Link",
    detail: "24/7 nurse advice",
    contacts: [{ label: "Call 811", href: "tel:811" }],
  },
  {
    name: "211 Alberta",
    detail: "Find any community service",
    contacts: [
      { label: "Call 211", href: "tel:211" },
      { label: "Text 211", href: "sms:211" },
      {
        label: "211 Alberta website",
        href: "https://ab.211.ca",
        external: true,
      },
    ],
  },
];

export const foothillsResources: ServiceResource[] = [
  {
    id: "true-colors",
    name: "True Colors Rainbow Alliance",
    description:
      "An Okotoks non-profit and queer/straight alliance that creates inclusive spaces for local youth. Organizers of the Pride Foothills Wide street festival in Olde Towne Okotoks.",
    contacts: [],
  },
  {
    id: "foothills-pride",
    name: "Foothills Pride Society (High River)",
    description:
      "Community events for 2SLGBTQ+ people and allies across the Foothills, including craft and movie nights, queer trivia and Pride in the Park.",
    contacts: [],
  },
  {
    id: "foothills-rainbow",
    name: "Foothills Rainbow Collective",
    description:
      "Local grassroots group supporting 2SLGBTQ+ community and allies in the Foothills.",
    contacts: [],
  },
  {
    id: "okotoks-frc",
    name: "Okotoks Family Resource Centre",
    description:
      "Free help finding counselling, support groups, family programs and financial supports in Okotoks and Foothills County.",
    address: "11 Cimarron Common (Okotoks Health and Wellness Centre)",
    contacts: [
      { label: "Call 403-995-2626", href: "tel:+14039952626" },
      {
        label: "Email familyresources@okotoks.ca",
        href: "mailto:familyresources@okotoks.ca",
      },
      {
        label: "Okotoks Family Resource Centre website",
        href: "https://www.okotoks.ca/your-community/community-support/okotoks-family-resource-centre",
        external: true,
      },
    ],
  },
  {
    id: "okotoks-food-bank",
    name: "Okotoks Food Bank",
    description:
      "Emergency food for individuals and families in Okotoks and the surrounding area, including hampers and help-yourself shelves.",
    address: "220 Stockton Avenue, Unit 120, Okotoks",
    contacts: [
      { label: "Call 403-651-6629", href: "tel:+14036516629" },
      {
        label: "Okotoks Food Bank website",
        href: "https://okotoksfoodbank.ca",
        external: true,
      },
    ],
  },
];

export const calgaryResources: ServiceResource[] = [
  {
    id: "calgary-outlink",
    name: "Calgary Outlink: Centre for Gender and Sexual Diversity",
    description:
      "Calgary's longest-running 2SLGBTQIA+ community hub, serving since 1984. Peer support groups for adults, older adults, men, women and racialized community members, plus InsideOut, a youth group for ages 13 to 18 and their friends and family.",
    contacts: [
      { label: "Call 403-234-8973", href: "tel:+14032348973" },
      {
        label: "Email info@calgaryoutlink.ca",
        href: "mailto:info@calgaryoutlink.ca",
      },
      {
        label: "Calgary Outlink website",
        href: "https://calgaryoutlink.ca",
        external: true,
      },
    ],
  },
  {
    id: "skipping-stone",
    name: "Skipping Stone",
    description:
      "Affirming support for trans and gender-diverse youth, adults and families across Alberta. Help with medical and mental health navigation, counselling, name and gender marker changes, human rights matters, gender-affirming gear and community events.",
    contacts: [
      { label: "Call 587-333-4342", href: "tel:+15873334342" },
      {
        label: "Email info@skippingstone.ca",
        href: "mailto:info@skippingstone.ca",
      },
      {
        label: "Skipping Stone website",
        href: "https://skippingstone.ca",
        external: true,
      },
    ],
  },
  {
    id: "centre-for-sexuality",
    name: "Centre for Sexuality",
    description:
      "Counselling for 2SLGBTQ+ youth and their families, programs for parents of 2SLGBTQ+ kids, Camp fYrefly for 2SLGBTQ+ youth, Gender Creative Family Nights and support for school GSAs and QSAs.",
    address: "700, 1509 Centre Street SW, Calgary",
    contacts: [
      { label: "Call 403-283-5580", href: "tel:+14032835580" },
      {
        label: "Email info@centreforsexuality.ca",
        href: "mailto:info@centreforsexuality.ca",
      },
      {
        label: "Centre for Sexuality website",
        href: "https://www.centreforsexuality.ca",
        external: true,
      },
    ],
  },
  {
    id: "pflag-calgary",
    name: "pflag Calgary",
    description:
      "Monthly peer support meetings for 2SLGBTQIA+ people, parents, families, friends and allies. All are welcome.",
    contacts: [
      {
        label: "Email calgaryab@pflagcanada.ca",
        href: "mailto:calgaryab@pflagcanada.ca",
      },
      {
        label: "National support line: 1-888-530-6777",
        href: "tel:+18885306777",
      },
      {
        label: "pflag Calgary website",
        href: "https://pflagcanada.ca/chapter/pflag-calgary/",
        external: true,
      },
    ],
  },
  {
    id: "end-of-the-rainbow",
    name: "End of the Rainbow Foundation",
    description:
      "Peer support, settlement help and refugee hearing support for 2SLGBTQ+ newcomers in the Calgary area.",
    contacts: [
      {
        label: "End of the Rainbow Foundation website",
        href: "https://endoftherainbow.ca",
        external: true,
      },
    ],
  },
];

export const healthResources: ServiceResource[] = [
  {
    id: "alex-youth",
    name: "The Alex Youth Health Centre (ages 12 to 24)",
    description:
      "Free, youth-friendly health care with doctors, nurses, social workers and psychology. Offers gender-affirming medical care and Queermmunity, a weekly youth-led group for 2SLGBTQ+ youth and allies.",
    address: "104, 2840 2 Avenue SE, Calgary",
    contacts: [
      { label: "Call 403-520-6270", href: "tel:+14035206270" },
      { label: "Text 403-680-9627", href: "sms:+14036809627" },
      {
        label: "Email youthinfo@thealex.ca",
        href: "mailto:youthinfo@thealex.ca",
      },
      {
        label: "The Alex Youth Health Centre website",
        href: "https://www.thealex.ca/clinics-programs/youth-health-clinic/",
        external: true,
      },
    ],
  },
  {
    id: "foria-clinic",
    name: "Foria Clinic (virtual, Alberta-wide)",
    description:
      "Virtual gender-affirming care for trans, non-binary and gender-diverse adults, including hormone therapy, surgical referrals and mental health support. Covered by Alberta Health Care.",
    contacts: [
      {
        label: "Foria Clinic website",
        href: "https://foriaclinic.com",
        external: true,
      },
    ],
  },
  {
    id: "ahs-gender-clinic",
    name: "AHS Adult Gender Clinic (Calgary)",
    description:
      "Assessment and support through transition, with connections to hormone providers and referrals for gender-affirming surgeries. Ask your family doctor for a referral.",
    contacts: [
      {
        label: "AHS Adult Gender Clinic website",
        href: "https://www.albertahealthservices.ca/findhealth/service.aspx?Id=1072906",
        external: true,
      },
    ],
  },
  {
    id: "ucalgary-psychology",
    name: "University of Calgary Psychology Clinic: Services for Gender Diverse Calgarians",
    description:
      "Affordable psychological services for trans and gender-diverse people, offered in partnership with Skipping Stone.",
    contacts: [
      {
        label: "University of Calgary Psychology Clinic website",
        href: "https://arts.ucalgary.ca/psychology-clinic/our-services/services-gender-diverse-calgarians",
        external: true,
      },
    ],
  },
  {
    id: "kickstand",
    name: "Kickstand Connect (ages 11 to 25)",
    description:
      "Free, confidential virtual mental health support for youth and families, including groups for 2SLGBTQ+ youth.",
    contacts: [
      {
        label: "Kickstand Connect website",
        href: "https://mykickstand.ca/connect/",
        external: true,
      },
    ],
  },
  {
    id: "trans-wellness-directory",
    name: "Trans Wellness Initiative: Affirming Provider Directory",
    description:
      "Search for affirming doctors, therapists, speech-language pathologists and other providers across Alberta, including Calgary.",
    contacts: [
      {
        label: "Trans Wellness Initiative directory",
        href: "https://transwellnessinitiative.ca",
        external: true,
      },
    ],
  },
];

export const parentLinks = [
  {
    href: "#pflag-calgary",
    label: "pflag Calgary: monthly meetings for parents and caregivers",
  },
  {
    href: "#centre-for-sexuality",
    label: "Centre for Sexuality: parent programs and Gender Creative Family Nights",
  },
  {
    href: "#skipping-stone",
    label: "Skipping Stone: family counselling and support",
  },
  {
    href: "#calgary-outlink",
    label: "Calgary Outlink: the InsideOut youth group welcomes friends and family",
  },
] as const;

export const moreServiceLinks = [
  {
    href: "https://transwellnessinitiative.ca",
    label: "Trans Wellness Initiative directory",
  },
  { href: "https://www.qbiz.ca", label: "Rainbow Connect" },
  { href: "https://safespacealliance.com", label: "Safe Space Alliance" },
  { href: "https://ab.211.ca", label: "211 Alberta" },
] as const;
