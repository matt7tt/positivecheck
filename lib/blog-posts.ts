// lib/blog-posts.ts
// Single source of truth for blog post metadata. Used by the blog listing,
// the RSS feed, and per-post pages. Ordered newest first; posts[0] is the
// featured article on /blog.

export interface BlogPost {
  slug: string;
  title: string;
  description: string;      // listing excerpt + feed description
  datePublished: string;    // YYYY-MM-DD
  dateModified: string;     // YYYY-MM-DD: bump when a post is materially updated
  displayDate: string;      // human-readable, e.g. "July 20, 2026"
  readTime: string;
  image: string;            // site-relative path under /public
  articleSection: string;
  keywords: string[];
  listed?: boolean;         // default true; false = live route but not on /blog
}

export const APCM_BILLING_POST: BlogPost = {
  slug: "apcm-billing-2026",
  title: "APCM Billing in 2026: G0556, G0557, and G0558 Requirements and Reimbursement",
  description: "APCM billing in 2026: G0556, G0557, and G0558 eligibility, required services, reimbursement, CCM and RPM billing rules, and new behavioral health add-ons.",
  datePublished: "2026-09-20",
  dateModified: "2026-09-20",
  displayDate: "September 20, 2026",
  readTime: "11 min read",
  image: "/images/apcm-billing-2026.png",
  articleSection: "CMS Billing & Compliance",
  keywords: ["APCM billing 2026", "G0556", "G0557", "G0558", "advanced primary care management", "APCM reimbursement", "APCM vs CCM", "G0568", "G0569", "G0570"],
}

export const TCM_WORKFLOW_POST: BlogPost = {
  slug: 'post-discharge-follow-up-workflow',
  title: 'Post-Discharge Follow-Up: A TCM Workflow With Clear Staff Handoffs',
  description: 'Plan post-discharge outreach from the discharge list to staff review. Separate automated contact, scheduling and clinical responsibilities in a TCM workflow.',
  datePublished: '2026-10-09',
  dateModified: '2026-10-09',
  displayDate: 'October 9, 2026',
  readTime: '6 min read',
  image: '/images/healthcare-care-coordinator.png',
  articleSection: 'Care Management Operations',
  keywords: ['post-discharge follow-up workflow', 'TCM outreach', 'care management handoffs', 'transitional care management'],
}

export const AI_PATIENT_CALLS_POST: BlogPost = {
  slug: 'ai-patient-calls-sms-front-office-ongoing-care',
  title: 'AI Patient Calls and SMS: From Front Office to Ongoing Care',
  description: 'How AI patient calls and SMS support new inquiries, scheduling, reminders, RPM, CCM and post-discharge follow-up while keeping practice staff in control.',
  datePublished: '2026-10-14',
  dateModified: '2026-10-14',
  displayDate: 'October 14, 2026',
  readTime: '6 min read',
  image: '/images/ai-patient-calls-sms-front-office-ongoing-care.jpg',
  articleSection: 'Patient Communication & Practice Operations',
  keywords: ['AI patient calls', 'patient SMS', 'front office automation', 'appointment reminders', 'RPM outreach', 'CCM check-ins', 'patient communication'],
}

export const AI_CARE_ASSISTANT_POST: BlogPost = {
  slug: 'introducing-ai-care-assistant-to-patients',
  title: 'Lola Is Part of Your Care Team: 4 Ways to Build Patient Trust and Engagement',
  description: 'Learn how to introduce an AI care assistant to patients, build trust, improve engagement, and connect automated outreach with your care team.',
  datePublished: '2026-11-22',
  dateModified: '2026-11-22',
  displayDate: 'November 22, 2026',
  readTime: '7 min read',
  image: '/images/care-companion-lola-calling.webp',
  articleSection: 'Patient Engagement & Care Management',
  keywords: ['AI care assistant', 'AI patient engagement', 'patient outreach', 'virtual care assistant', 'patient communication', 'care management', 'patient trust'],
}

export const GLP1_OUTREACH_POST: BlogPost = {
  slug: 'ai-patient-outreach-glp-1-clinics',
  title: 'AI Patient Outreach for GLP-1 Clinics: Check-ins, Refills, and Keeping Patients Enrolled',
  description: 'Learn how AI patient outreach helps GLP-1 clinics support medication adherence, run check-ins, send refill reminders, and keep patients engaged by call and text.',
  datePublished: '2026-11-27',
  dateModified: '2026-11-27',
  displayDate: 'November 27, 2026',
  readTime: '7 min read',
  image: '/images/ai-patient-outreach-glp-1-clinics.webp',
  articleSection: 'Patient Engagement & Care Management',
  keywords: ['GLP-1 patient outreach', 'GLP-1 patient retention', 'GLP-1 medication adherence', 'medical weight loss patient engagement', 'automated patient check-ins', 'AI patient outreach', 'GLP-1 side effects check-in', 'refill reminders', 'patient engagement', 'AI care assistant'],
}

export const OUTREACH_GUIDE_POST: BlogPost = {
  slug: 'how-to-choose-ai-patient-outreach-platform',
  title: 'How to Choose an AI Patient Outreach Platform: 10 Questions to Ask Before You Buy',
  description: 'Comparing AI patient outreach platforms? Ask these 10 questions about HIPAA, patient safety, voice and SMS, EHR integration, pricing, and more.',
  datePublished: '2026-12-07',
  dateModified: '2026-12-07',
  displayDate: 'December 7, 2026',
  readTime: '12 min read',
  image: '/images/how-to-choose-ai-patient-outreach-platform.jpg',
  articleSection: 'Patient Engagement',
  keywords: ['AI patient outreach platform', 'AI patient engagement platform', 'AI patient calling software'],
}

export const RPM_CHECK_IN_POST: BlogPost = {
  slug: 'ai-check-in-calls-remote-patient-monitoring',
  title: 'AI Check-In Calls for Remote Patient Monitoring (RPM): How to Compare Vendors',
  description: 'Compare AI check-in calls for remote patient monitoring (RPM). See how Positive Check, Hello Patient, Hyro, and Lightbeam differ on clinical outreach and escalation.',
  datePublished: '2026-12-13',
  dateModified: '2026-12-13',
  displayDate: 'December 13, 2026',
  readTime: '10 min read',
  image: '/images/ai-check-in-calls-remote-patient-monitoring.jpg',
  articleSection: 'Remote Patient Monitoring',
  keywords: ['AI check-in calls for remote patient monitoring', 'AI RPM check-in calls', 'AI voice and SMS outreach for RPM', 'RPM patient engagement software', 'daily AI patient check-in calls', 'Hello Patient alternative', 'Hyro alternative'],
}

export const VIRTUAL_ASSISTANT_POST: BlogPost = {
  slug: 'virtual-assistant-vs-patient-check-ins',
  title: '“We Already Have a Virtual Assistant”: Why AI Receptionists and Patient Check-Ins Do Different Jobs',
  description: 'AI receptionists book appointments. AI patient outreach keeps patients engaged between visits. Learn how recurring-care clinics can benefit from both.',
  datePublished: '2026-12-30',
  dateModified: '2026-12-30',
  displayDate: 'December 30, 2026',
  readTime: '6 min read',
  image: '/images/virtual-assistant-vs-patient-check-ins.jpg',
  articleSection: 'Patient Engagement',
  keywords: ['AI receptionist vs. patient outreach', 'medical virtual assistant', 'AI scheduling assistant', 'patient check-in calls', 'patient retention for cash-pay clinics'],
}

export const blogPosts: BlogPost[] = [
  VIRTUAL_ASSISTANT_POST,
  RPM_CHECK_IN_POST,
  OUTREACH_GUIDE_POST,
  GLP1_OUTREACH_POST,
  AI_CARE_ASSISTANT_POST,
  AI_PATIENT_CALLS_POST,
  TCM_WORKFLOW_POST,
  APCM_BILLING_POST,
  {
    slug: "2027-rpm-proposed-rule",
    title: "2027 RPM Proposed Rule: Initiating Visits, Employed Staff, and What Could Change",
    description:
      "CMS has proposed material RPM and RTM policy changes for 2027, including an initiating-visit requirement and limits on contracted clinical staff. See what is proposed, what remains current law, and what practices should review before the September 14 comment deadline.",
    datePublished: "2026-07-30",
    dateModified: "2026-07-30",
    displayDate: "July 30, 2026",
    readTime: "9 min read",
    image: "/images/healthcare-administrator-desk.png",
    articleSection: "CMS Billing & Compliance",
    keywords: [
      "2027 RPM proposed rule",
      "CMS 2027 RPM",
      "remote patient monitoring 2027",
      "RPM initiating visit",
      "RPM employed clinical staff",
      "CMS-1848-P",
    ],
  },
  {
    slug: "why-rpm-programs-fail",
    title: "Why RPM Programs Fail: Four Operational Problems and How to Fix Them",
    description:
      "RPM and CCM programs often struggle with enrollment, adherence, alert overload, and staff capacity. Learn how to fix each operational failure point with structured, automated patient outreach.",
    datePublished: "2026-07-20",
    dateModified: "2026-07-20",
    displayDate: "July 20, 2026",
    readTime: "6 min read",
    image: "/images/why-rpm-programs-fail.jpg",
    articleSection: "RPM & CCM Operations",
    keywords: [
      "why RPM programs fail",
      "RPM patient engagement",
      "RPM patient adherence",
      "remote patient monitoring challenges",
      "RPM enrollment strategies",
      "automated patient outreach",
    ],
  },
  {
    slug: "2026-rpm-cpt-codes",
    title: "RPM Billing in 2026: CPT Codes, Requirements and Reimbursement",
    description:
      "The CY 2026 Physician Fee Schedule added two new RPM codes (99445 and 99470), creating billable pathways for shorter transmission and treatment-management periods. Learn what each code covers and how to keep documentation defensible.",
    datePublished: "2026-07-12",
    dateModified: "2026-07-12",
    displayDate: "July 12, 2026",
    readTime: "12 min read",
    image: "/images/2026-rpm-cpt-codes-billing-guide.png",
    articleSection: "CMS Billing & Compliance",
    keywords: [
      "RPM billing 2026",
      "CPT 99445",
      "CPT 99454",
      "CPT 99457",
      "CPT 99458",
      "CPT 99470",
      "remote patient monitoring reimbursement",
    ],
  },
  {
    slug: "ccm-billing-2026-cpt-codes-guide",
    title: "CCM Billing in 2026: The Complete Guide to CPT 99490, 99439, 99487, and 99489",
    description:
      "The CY 2026 Physician Fee Schedule raised rates across all four staff-directed CCM codes. Learn what each code covers, how to choose non-complex vs. complex CCM, and how to keep documentation audit-defensible.",
    datePublished: "2026-07-02",
    dateModified: "2026-07-02",
    displayDate: "July 2, 2026",
    readTime: "12 min read",
    image: "/images/ccm-billing-2026-guide.png",
    articleSection: "CMS Billing & Compliance",
    keywords: [
      "CCM billing 2026",
      "CPT 99490",
      "CPT 99439",
      "CPT 99487",
      "CPT 99489",
      "chronic care management reimbursement",
    ],
  },
  {
    slug: "ai-companions-for-senior-loneliness-and-caregiver-stress",
    title: "Can AI Companions Help Seniors and Caregivers?",
    description:
      "Discover how AI companions like Positive Check reduce senior loneliness and caregiver stress with daily wellness calls and timely updates delivered to you.",
    datePublished: "2025-07-05",
    dateModified: "2025-07-05",
    displayDate: "July 5, 2025",
    readTime: "8 min read",
    image: "/images/ai-companion-senior-wellness.png",
    articleSection: "Senior Wellness",
    keywords: [
      "AI companions for seniors",
      "senior loneliness",
      "caregiver stress",
      "AI wellness calls",
    ],
  },
  {
    slug: "senior-sleep-health-fall-prevention-wellness-monitoring",
    title: "Why Sleep Quality Is Critical for Senior Safety & Health",
    description:
      "Poor sleep increases fall risk by 30% in seniors. Learn why quality sleep matters for aging adults and how daily wellness monitoring can help prevent issues.",
    datePublished: "2025-06-27",
    dateModified: "2025-06-27",
    displayDate: "June 27, 2025",
    readTime: "8 min read",
    image: "/images/senior-sleep-safety-bedroom.png",
    articleSection: "Senior Wellness",
    keywords: [
      "senior sleep health",
      "fall prevention",
      "wellness monitoring",
      "elderly sleep quality",
    ],
  },
  {
    slug: "importance-of-checking-in-care-communities",
    title: "The Importance of Checking In: Ensuring Seniors in Care Communities Receive Proper Attention",
    description:
      "While care communities strive to provide quality service, regular check-ins are crucial for ensuring seniors receive consistent, individualized attention and maintaining their well-being.",
    datePublished: "2025-03-17",
    dateModified: "2025-03-17",
    displayDate: "March 17, 2025",
    readTime: "8 min read",
    image: "/images/senior-care-family-visit.png",
    articleSection: "Senior Care",
    keywords: [
      "senior care communities",
      "checking in on seniors",
      "assisted living care quality",
    ],
  },
  {
    slug: "maintaining-social-connections",
    title: "Maintaining Social Connections in Senior Years",
    description:
      "Social connections play a vital role in maintaining mental and physical health as we age. Learn effective strategies to help seniors stay socially active and engaged.",
    datePublished: "2025-03-10",
    dateModified: "2025-03-10",
    displayDate: "March 10, 2025",
    readTime: "8 min read",
    image: "/images/senior-social-connections.png",
    articleSection: "Senior Wellness",
    keywords: [
      "senior social connections",
      "senior isolation",
      "aging and mental health",
    ],
  },
  {
    slug: "senior-phone-check-ins-mental-health-safety-benefits",
    title: "7 Ways Phone Check-ins Help Senior Mental Health",
    description:
      "Discover how regular phone check-ins improve senior mental health and safety, providing proven benefits for aging in place and caregiver peace of mind.",
    datePublished: "2025-01-25",
    dateModified: "2025-01-25",
    displayDate: "January 25, 2025",
    readTime: "8 min read",
    image: "/images/senior-phone-check-in.png",
    articleSection: "Senior Wellness",
    keywords: [
      "senior phone check-ins",
      "senior mental health",
      "aging in place",
    ],
  },
  {
    slug: "role-of-technology-in-senior-care",
    title: "The Role of Technology in Senior Care",
    description:
      "How AI-powered tools and telehealth are transforming senior care delivery, improving patient outcomes, and helping providers scale wellness monitoring.",
    datePublished: "2025-01-25",
    dateModified: "2025-01-25",
    displayDate: "January 25, 2025",
    readTime: "8 min read",
    image: "/images/senior-talking-on-the-phone1.webp",
    articleSection: "Senior Care",
    keywords: [
      "technology in senior care",
      "telehealth for seniors",
      "AI in elder care",
    ],
    listed: false,
  },
];

export const featuredPost = blogPosts[0];
export const listedPosts = blogPosts.filter((p) => p.listed !== false);
export const gridPosts = listedPosts.slice(1);
export const providerGridPosts = gridPosts.filter(p => !p.datePublished.startsWith('2025-'));
export const earlierCarePosts = gridPosts.filter(p => p.datePublished.startsWith('2025-'));
