export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  content: string;
  tags: string[];
  author: string;
  date: string;
  image: string;
  metaTitle: string;
  metaDescription: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "custom-crm-vs-spreadsheets-growing-businesses",
    title: "Why Growing Businesses Outgrow Spreadsheets and Need a Structured CRM",
    category: "Enterprise Software",
    readTime: "5 min read",
    excerpt:
      "When enquiries arrive across WhatsApp, website forms, and phone calls, manual spreadsheets leak revenue. Here is how a focused CRM unifies follow-ups.",
    tags: ["CRM", "Sales Operations", "Automation", "Pune"],
    author: "Rahul Pawar",
    date: "March 18, 2025",
    image: "/media/photos/products/software-code.jpg",
    metaTitle: "Custom CRM vs Spreadsheets for Growing Businesses | PTS Journal",
    metaDescription:
      "Learn how growing teams replace fragmented spreadsheets with structured CRM pipelines, SLA reminders, and conversion visibility.",
    content: `**The Hidden Cost of Scattered Lead Tracking**
Most fast-moving founders start with shared spreadsheets to log incoming enquiries. It works for the first twenty leads, but as campaigns scale across Google Ads, Meta Ads, WhatsApp, and referrals, rows are overwritten, follow-up dates slip, and managers lose visibility into which deals are actually moving.

**What Changes With a Purpose-Built CRM**
- Every inbound enquiry is captured automatically with source attribution and timestamped ownership.
- Sales reps work from clear daily follow-up queues instead of searching through chat threads.
- Founders inspect pipeline stages, deal velocity, and team conversion health in one view.

**Choosing Pragmatic Automation Over Bloat**
Large legacy enterprise CRMs often overwhelm lean teams with dozens of unused modules. At Pawar Technology Services, our CRM workflows focus on clean deal stages, role-based access, and instant notification hooks tailored to Indian sales teams.`,
  },
  {
    id: "2",
    slug: "gst-billing-automation-indian-smes",
    title: "Eliminating Manual Invoicing Errors With GST-Ready Billing Automation",
    category: "FinTech & Billing",
    readTime: "4 min read",
    excerpt:
      "Manual invoice edits cause tax reconciliation headaches every quarter. Explore the core controls every GST-ready billing platform should enforce.",
    tags: ["GST Billing", "FinTech", "ERP", "Compliance"],
    author: "Kunal Pawar",
    date: "March 04, 2025",
    image: "/media/photos/office/desktop-workstation.jpg",
    metaTitle: "GST-Ready Billing Automation for Indian Businesses | PTS Journal",
    metaDescription:
      "Discover how automated CGST/SGST/IGST calculation, sequential numbering, and payment reconciliation streamline monthly accounting.",
    content: `**Why Spreadsheet Invoices Break at Scale**
Manually calculating CGST, SGST, or IGST across multi-rate service and product lines invites subtle rounding mismatches and duplicate invoice numbers. Resolving those discrepancies during filing costs hours of finance bandwidth.

**Core Pillars of Reliable Billing Software**
- Deterministic tax rules tied to HSN/SAC codes and customer state codes.
- Sequential, tamper-resistant invoice numbering with clear credit-note workflows.
- Real-time payment status tracking connecting partial receipts, overdue reminders, and ledger exports.

**Connecting Billing to CRM and ERP**
When a deal closes in your CRM or inventory dispatches from your ERP, generating a compliant GST invoice should take one click rather than re-typing customer details twice.`,
  },
  {
    id: "3",
    slug: "private-limited-vs-llp-registration-india",
    title: "Private Limited vs LLP vs Proprietorship: Choosing Your Business Structure",
    category: "Business Advisory",
    readTime: "6 min read",
    excerpt:
      "Incorporating early with the right entity structure protects personal liability, simplifies banking, and prepares startups for institutional growth.",
    tags: ["Company Registration", "Startups", "Compliance", "India"],
    author: "Chetan Pawar",
    date: "February 19, 2025",
    image: "/media/photos/services/company-registration.jpg",
    metaTitle: "Private Limited vs LLP vs Proprietorship in India | PTS Journal",
    metaDescription:
      "Compare Private Limited, LLP, and Sole Proprietorship company registration options in India for startups and growing enterprises.",
    content: `**Start With Your 3-Year Growth Horizon**
Selecting an entity type is one of the highest-leverage early decisions for a founder. Switching structures mid-flight creates unnecessary tax and contract overhead.

**Comparing the Three Core Options**
- Sole Proprietorship: Fastest to launch for solo consultants testing early demand, though it carries unlimited personal liability.
- Limited Liability Partnership (LLP): Ideal for service agencies and multi-partner consulting practices seeking liability protection with lighter compliance.
- Private Limited Company: The gold standard for technology startups planning equity fundraising, ESOPs, or enterprise B2B contracts.

**Post-Incorporation Essentials**
Registration is step one. Securing GST, MSME/Udyam registration, current banking, and clean corporate brand collateral ensures your new entity launches ready for enterprise buyers.`,
  },
  {
    id: "4",
    slug: "high-trust-ecommerce-ux-architecture",
    title: "Designing High-Trust E-Commerce Storefronts for Mobile Buyers",
    category: "Web Engineering",
    readTime: "5 min read",
    excerpt:
      "Visual polish alone does not convert cautious online buyers. Speed, clarity, and security cues decide whether visitors check out.",
    tags: ["E-Commerce", "React", "UI/UX", "Conversion"],
    author: "Swapnil Gunake",
    date: "February 06, 2025",
    image: "/media/photos/services/web-engineering.jpg",
    metaTitle: "High-Trust E-Commerce UX Architecture | PTS Journal",
    metaDescription:
      "Architectural lessons from building fast mobile e-commerce storefronts for jewellery and retail brands.",
    content: `**Why Mobile Speed Shapes Buyer Trust**
Over seventy percent of initial product discovery for Indian retail and jewellery brands occurs on mobile data networks. Heavy, unoptimized image carousels cause layout shifts and immediate drop-offs.

**Practical Engineering Standards We Apply**
- Progressive image loading with crisp aspect-ratio locks so product cards never jump.
- Clear collection navigation and instant filtering without full-page reloads.
- Transparent shipping, certification, and support pathways visible directly near checkout actions.

**Security Built Into the Cart**
Clean API validation, HTTPS enforcement, and audited checkout flows protect both merchant revenue and customer confidence.`,
  },
  {
    id: "5",
    slug: "owasp-security-checklist-for-web-apps",
    title: "Practical OWASP Security Hardening Before Every Production Launch",
    category: "Cybersecurity & QA",
    readTime: "6 min read",
    excerpt:
      "Security cannot be bolted on after an incident. Here is the pre-launch QA and OWASP verification baseline we run on client applications.",
    tags: ["Cybersecurity", "OWASP", "Node.js", "API Security"],
    author: "Faizan Sheikh",
    date: "January 24, 2025",
    image: "/media/photos/services/cybersecurity-ops.jpg",
    metaTitle: "OWASP Security Checklist for Modern Web Apps | PTS Journal",
    metaDescription:
      "Key authentication, input validation, and access-control checks every production React and Express application should pass.",
    content: `**Moving Security Into Everyday Engineering**
Many fast-built web applications ship with silent vulnerabilities: client-side only route guards, unvalidated JSON payloads, or weak credential hashing.

**Five Non-Negotiable Production Checks**
- Enforce server-side authentication and role checks on every protected API endpoint.
- Validate all incoming payloads strictly using typed schemas such as Zod before persistence.
- Hash passwords with memory-hard or salted algorithms like scrypt and verify tokens in constant time.
- Strip debug stack traces and sensitive configuration details from production error responses.
- Run automated OWASP ZAP scans alongside manual role-escalation testing prior to release.`,
  },
  {
    id: "6",
    slug: "measurable-performance-marketing-attribution",
    title: "Turning Ad Spend Into Measurable Pipeline With Clean Lead Attribution",
    category: "Digital Growth",
    readTime: "5 min read",
    excerpt:
      "Clicks and impressions never pay the bills. Aligning Google Ads, Meta campaigns, and CRM lead stages creates true ROI clarity.",
    tags: ["Digital Marketing", "Google Ads", "Meta Ads", "Attribution"],
    author: "Tushar Goswami",
    date: "January 11, 2025",
    image: "/media/photos/services/data-analytics.jpg",
    metaTitle: "Measurable Lead Attribution for Digital Marketing | PTS Journal",
    metaDescription:
      "How connecting performance ads with landing pages and CRM qualification stages improves return on ad spend.",
    content: `**Moving Beyond Vanity Metrics**
High click-through rates mean little if your sales team spends half the week calling unqualified leads. Growth marketing succeeds when campaign targeting connects directly with downstream sales qualification.

**Closing the Attribution Loop**
- Route paid traffic to fast, purpose-built landing pages rather than generic homepages.
- Tag every form and WhatsApp inquiry with campaign source parameters.
- Review qualified-lead rates weekly so budget shifts continuously toward high-converting keywords and audiences.`,
  },
];

export function getBlogBySlug(slug?: string): BlogPost | undefined {
  if (!slug) return undefined;
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(
  currentId: string,
  category: string
): BlogPost[] {
  const sameCategory = blogPosts.filter(
    (post) => post.id !== currentId && post.category === category
  );
  const others = blogPosts.filter(
    (post) => post.id !== currentId && post.category !== category
  );
  return [...sameCategory, ...others].slice(0, 2);
}
