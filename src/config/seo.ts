import { SITE_META } from './site';

export type RouteMeta = {
  path: string;
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogUrl: string;
  image: string;
  robots?: string;
};

const siteUrl = SITE_META.url.replace(/\/$/, '');

const routeUrl = (path: string) => `${siteUrl}${path === '/' ? '/' : path}`;

export const PUBLIC_ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    path: '/',
    title: SITE_META.title,
    description: SITE_META.description,
    canonical: routeUrl('/'),
    ogTitle: SITE_META.title,
    ogDescription:
      'For Amazon FBA sellers with an unresolved recovery or recurring recovery work: see what is supported, approve the work that moves forward, and understand the payout outcome.',
    ogUrl: routeUrl('/'),
    image: SITE_META.image,
  },
  '/try-demo': {
    path: '/try-demo',
    title: 'Try the Margin Evidence Visual | Margin',
    description:
      'Explore how Margin connects financial exposure, source records, required evidence, and approval position before recovery action.',
    canonical: routeUrl('/try-demo'),
    ogTitle: 'Try the Margin Evidence Visual | Margin',
    ogDescription:
      'See how Margin reconstructs a financial history from connected records and separates established evidence from what remains unresolved.',
    ogUrl: routeUrl('/try-demo'),
    image: SITE_META.image,
  },
  '/try-demo-two': {
    path: '/try-demo-two',
    title: 'Try the Margin Recovery Operations Visual | Margin',
    description:
      'Explore the coded recovery operations view that keeps seller approvals, filings, Amazon responses, payouts, and reconciled outcomes connected.',
    canonical: routeUrl('/try-demo-two'),
    ogTitle: 'Try the Margin Recovery Operations Visual | Margin',
    ogDescription:
      'See the recovery operations record that preserves what changed, what remains unresolved, and what happens next.',
    ogUrl: routeUrl('/try-demo-two'),
    image: SITE_META.image,
  },
  '/try-demo-three': {
    path: '/try-demo-three',
    title: 'Try the Margin Financial Position Visual | Margin',
    description:
      'Explore the coded duplicate-pipeline view that connects incoming Amazon activity, evidence, settlement records, and an established financial position.',
    canonical: routeUrl('/try-demo-three'),
    ogTitle: 'Try the Margin Financial Position Visual | Margin',
    ogDescription:
      'See how Margin turns incoming Amazon activity and connected financial records into an established, evidence-backed position.',
    ogUrl: routeUrl('/try-demo-three'),
    image: SITE_META.image,
  },
  '/try-demo-four': {
    path: '/try-demo-four',
    title: 'Try the Margin Issues Found Visual | Margin',
    description:
      'Explore the coded financial exposure register that connects findings, source lineage, evidence state, and the next controlled step.',
    canonical: routeUrl('/try-demo-four'),
    ogTitle: 'Try the Margin Issues Found Visual | Margin',
    ogDescription:
      'See how Margin records issues as controlled financial positions rather than disconnected alerts.',
    ogUrl: routeUrl('/try-demo-four'),
    image: SITE_META.image,
  },
  '/try-demo-five': {
    path: '/try-demo-five',
    title: 'Try the Margin Progress Review Visual | Margin',
    description:
      'Explore the direct Progress Review visual that carries a financial event from scope and evidence through approval, settlement, and residual close state.',
    canonical: routeUrl('/try-demo-five'),
    ogTitle: 'Try the Margin Progress Review Visual | Margin',
    ogDescription:
      'See how Margin preserves the controlled history behind a recovery outcome, including settlement verification and remaining residual exposure.',
    ogUrl: routeUrl('/try-demo-five'),
    image: SITE_META.image,
  },
  '/try-demo-six': {
    path: '/try-demo-six',
    title: 'Try the Margin Evidence Required Visual | Margin',
    description:
      'Explore the direct Evidence Required visual that connects source artifacts, evidence sufficiency, and the controlled financial position.',
    canonical: routeUrl('/try-demo-six'),
    ogTitle: 'Try the Margin Evidence Required Visual | Margin',
    ogDescription:
      'See how Margin keeps required documents, evidence relationships, and outstanding source classes visible before action proceeds.',
    ogUrl: routeUrl('/try-demo-six'),
    image: SITE_META.image,
  },
  '/try-demo-seven': {
    path: '/try-demo-seven',
    title: 'Try the Margin Recovery Decision Visual | Margin',
    description:
      'Explore the direct Recover Once visual that connects the established financial position, supporting evidence, decision boundary, and controlled recovery action.',
    canonical: routeUrl('/try-demo-seven'),
    ogTitle: 'Try the Margin Recovery Decision Visual | Margin',
    ogDescription:
      'See how Margin preserves the evidence-backed recovery stance while keeping approval and decision authority with your team.',
    ogUrl: routeUrl('/try-demo-seven'),
    image: SITE_META.image,
  },
  '/try-demo-eight': {
    path: '/try-demo-eight',
    title: 'Try the Margin Discrepancy Analysis Visual | Margin',
    description:
      'Explore the direct discrepancy-analysis visual that tests reversals, adjustments, reimbursements, timing differences, and duplicate entries before further action.',
    canonical: routeUrl('/try-demo-eight'),
    ogTitle: 'Try the Margin Discrepancy Analysis Visual | Margin',
    ogDescription:
      'See how Margin separates explained variance from unresolved exposure and prepares an evidence-backed basis for the next decision.',
    ogUrl: routeUrl('/try-demo-eight'),
    image: SITE_META.image,
  },
  '/try-demo-nine': {
    path: '/try-demo-nine',
    title: 'Try the Margin Governed Submission Visual | Margin',
    description:
      'Explore the direct governed submission visual that prepares authorized recovery actions, tracks Amazon responses, and keeps exceptions held for review.',
    canonical: routeUrl('/try-demo-nine'),
    ogTitle: 'Try the Margin Governed Submission Visual | Margin',
    ogDescription:
      'See how Margin operates within the business approval boundary while tracking evidence, submission states, Amazon responses, and outstanding requirements.',
    ogUrl: routeUrl('/try-demo-nine'),
    image: SITE_META.image,
  },
  '/try-demo-ten': {
    path: '/try-demo-ten',
    title: 'Try the Margin Case Follow-through Visual | Margin',
    description:
      'Explore the direct case follow-through visual that connects submitted evidence, Amazon responses, subsequent adjustments, settlement records, and outcome verification.',
    canonical: routeUrl('/try-demo-ten'),
    ogTitle: 'Try the Margin Case Follow-through Visual | Margin',
    ogDescription:
      'See how Margin carries an authorized discrepancy investigation beyond Amazon case closure while keeping Finance in control of consequential decisions.',
    ogUrl: routeUrl('/try-demo-ten'),
    image: SITE_META.image,
  },
  '/try-demo-eleven': {
    path: '/try-demo-eleven',
    title: 'Try the Margin Appeals Review Visual | Margin',
    description:
      'Explore the direct Appeals Review visual that tests Amazon rejections against the original submission, evidence sufficiency, residual exposure, and the controlled next action.',
    canonical: routeUrl('/try-demo-eleven'),
    ogTitle: 'Try the Margin Appeals Review Visual | Margin',
    ogDescription:
      'See how Margin keeps rejected cases connected to their evidence, financial position, response window, and authorized resubmission path.',
    ogUrl: routeUrl('/try-demo-eleven'),
    image: SITE_META.image,
  },
  '/try-demo-twelve': {
    path: '/try-demo-twelve',
    title: 'Try the Margin Financial Reconciliation Visual | Margin',
    description:
      'Explore the direct financial reconciliation visual that connects approved recoveries to reimbursement, adjustment, settlement, payout, attribution, and ledger records.',
    canonical: routeUrl('/try-demo-twelve'),
    ogTitle: 'Try the Margin Financial Reconciliation Visual | Margin',
    ogDescription:
      'See what Amazon approved, what was recorded, what reached settlement, and what remains unresolved before a financial position is treated as closed.',
    ogUrl: routeUrl('/try-demo-twelve'),
    image: SITE_META.image,
  },
  '/try-demo-thirteen': {
    path: '/try-demo-thirteen',
    title: 'Try the Margin Recovery Explanation Visual | Margin',
    description:
      'Explore the direct recovery support visual that connects case history, evidence, Amazon responses, financial position, and accountable next action in one explanation.',
    canonical: routeUrl('/try-demo-thirteen'),
    ogTitle: 'Try the Margin Recovery Explanation Visual | Margin',
    ogDescription:
      'See how Margin explains a recovery decision from the recorded financial work instead of simply repeating a status or submission instruction.',
    ogUrl: routeUrl('/try-demo-thirteen'),
    image: SITE_META.image,
  },
  '/try-demo-fourteen': {
    path: '/try-demo-fourteen',
    title: 'Try the Margin Repeatable Controls Visual | Margin',
    description:
      'Explore the direct Routine visual that preserves established findings and turns recurring financial work into repeatable, evidence-backed controls.',
    canonical: routeUrl('/try-demo-fourteen'),
    ogTitle: 'Try the Margin Repeatable Controls Visual | Margin',
    ogDescription:
      'See how Margin carries prior evidence, explanations, decisions, and outcomes forward so recurring discrepancies do not require the same investigation twice.',
    ogUrl: routeUrl('/try-demo-fourteen'),
    image: SITE_META.image,
  },
  '/try-demo-fifteen': {
    path: '/try-demo-fifteen',
    title: 'Try the Margin Initial Financial Position Review | Margin',
    description:
      'Explore the direct Recovery Workspace visual for a read-only review of what Amazon records can and cannot establish.',
    canonical: routeUrl('/try-demo-fifteen'),
    ogTitle: 'Try the Margin Initial Financial Position Review | Margin',
    ogDescription:
      'Review supported exposure, accounted-for activity, evidence gaps, and unresolved financial positions before deciding what work is justified.',
    ogUrl: routeUrl('/try-demo-fifteen'),
    image: SITE_META.image,
  },
  '/try-demo-sixteen': {
    path: '/try-demo-sixteen',
    title: 'Try the Margin Resolution Evaluation Visual | Margin',
    description:
      'Explore the direct Accuracy Graph visual that preserves evidence, decisions, linked financial events, and verified outcomes for future investigations.',
    canonical: routeUrl('/try-demo-sixteen'),
    ogTitle: 'Try the Margin Resolution Evaluation Visual | Margin',
    ogDescription:
      'See how resolved discrepancies become reusable evidence for later financial investigations and control decisions.',
    ogUrl: routeUrl('/try-demo-sixteen'),
    image: SITE_META.image,
  },
  '/pricing': {
    path: '/pricing',
    title: 'Margin Pricing | Engagement-Based Financial Control',
    description:
      'Margin scopes financial examination, recovery, and control work around the position established by the evidence—not software tiers or public prices.',
    canonical: routeUrl('/pricing'),
    ogTitle: 'Margin Pricing | Engagement-Based Financial Control',
    ogDescription:
      'Engagement-based financial examination, recovery, and control work scoped to the position the evidence establishes.',
    ogUrl: routeUrl('/pricing'),
    image: SITE_META.image,
  },
  '/review-started': {
    path: '/review-started',
    title: 'Financial Position Review Started | Margin',
    description: 'Payment received. Margin confirms the defined review boundary and begins a records-first, read-only financial examination.',
    canonical: routeUrl('/review-started'),
    ogTitle: 'Financial Position Review Started | Margin',
    ogDescription: 'A defined, records-first handoff for the Margin Financial Position Review.',
    ogUrl: routeUrl('/review-started'),
    image: SITE_META.image,
    robots: 'noindex, nofollow',
  },
  '/progress-review': {
    path: '/progress-review',
    title: 'Progress Review | Margin',
    description:
      'Review the work completed across an Amazon recovery operation, including agent progress, evidence coverage, and the remaining controlled steps.',
    canonical: routeUrl('/progress-review'),
    ogTitle: 'Progress Review | Margin',
    ogDescription:
      'See what has been reviewed, what evidence is connected, and what remains in an Amazon recovery operation.',
    ogUrl: routeUrl('/progress-review'),
    image: SITE_META.image,
  },
  '/document-ingestion': {
    path: '/document-ingestion',
    title: 'Document Ingestion | Margin',
    description:
      'Connect the source records Margin needs to establish an evidence-backed financial position.',
    canonical: routeUrl('/document-ingestion'),
    ogTitle: 'Document Ingestion | Margin',
    ogDescription:
      'Connect source systems, ingest supporting documents, and preserve evidence lineage around the underlying financial event.',
    ogUrl: routeUrl('/document-ingestion'),
    image: SITE_META.image,
  },
  '/amazon-fba-reimbursement': {
    path: '/amazon-fba-reimbursement',
    title: 'Amazon FBA Reimbursement Service | Margin',
    description:
      'Recover money Amazon owes your business. Margin identifies reimbursement opportunities, organizes evidence, manages claim filing, handles disputes, and tracks payouts through resolution.',
    canonical: routeUrl('/amazon-fba-reimbursement'),
    ogTitle: 'Amazon FBA Reimbursement Service | Margin',
    ogDescription:
      'Margin helps Amazon sellers recover money by identifying FBA reimbursement issues, organizing evidence, managing filing, handling disputes, and reconciling payouts.',
    ogUrl: routeUrl('/amazon-fba-reimbursement'),
    image: SITE_META.image,
  },
  '/amazon-lost-inventory-reimbursement': {
    path: '/amazon-lost-inventory-reimbursement',
    title: 'Amazon Lost Inventory Reimbursement | Margin',
    description:
      'Recover money tied to lost Amazon inventory. Margin identifies inventory discrepancies, organizes supporting evidence, manages claim preparation, and tracks reimbursement outcomes through resolution.',
    canonical: routeUrl('/amazon-lost-inventory-reimbursement'),
    ogTitle: 'Amazon Lost Inventory Reimbursement | Margin',
    ogDescription:
      'Margin helps Amazon sellers identify lost inventory discrepancies, organize evidence, prepare claims, and track reimbursement outcomes through resolution.',
    ogUrl: routeUrl('/amazon-lost-inventory-reimbursement'),
    image: SITE_META.image,
  },
  '/amazon-reimbursement-audit': {
    path: '/amazon-reimbursement-audit',
    title: 'Amazon Reimbursement Audit | Margin',
    description:
      'Identify reimbursement opportunities across inventory losses, shipment discrepancies, fee errors, and payout mismatches. Margin helps organize audit findings into actionable recovery workflows.',
    canonical: routeUrl('/amazon-reimbursement-audit'),
    ogTitle: 'Amazon Reimbursement Audit | Margin',
    ogDescription:
      'Margin turns Amazon reimbursement audit findings across inventory, shipment, fee, and payout discrepancies into actionable recovery workflows.',
    ogUrl: routeUrl('/amazon-reimbursement-audit'),
    image: SITE_META.image,
  },
  '/amazon-inbound-shipment-shortage': {
    path: '/amazon-inbound-shipment-shortage',
    title: 'Amazon Inbound Shipment Shortage Reimbursement | Margin',
    description:
      'Track inbound shipment shortages, organize shipment evidence, and monitor reimbursement eligibility before claim windows expire.',
    canonical: routeUrl('/amazon-inbound-shipment-shortage'),
    ogTitle: 'Amazon Inbound Shipment Shortage Reimbursement | Margin',
    ogDescription:
      'Margin helps Amazon sellers track inbound shipment shortages, organize shipment evidence, and monitor reimbursement eligibility before claim windows expire.',
    ogUrl: routeUrl('/amazon-inbound-shipment-shortage'),
    image: SITE_META.image,
  },
  '/amazon-fee-overcharge-reimbursement': {
    path: '/amazon-fee-overcharge-reimbursement',
    title: 'Amazon Fee Overcharge Reimbursement | Margin',
    description:
      'Identify fee discrepancies, measurement errors, and overcharges. Margin helps structure evidence and recovery workflows around fee-related reimbursement opportunities.',
    canonical: routeUrl('/amazon-fee-overcharge-reimbursement'),
    ogTitle: 'Amazon Fee Overcharge Reimbursement | Margin',
    ogDescription:
      'Margin helps Amazon sellers identify fee discrepancies, measurement errors, and overcharge signals, then structure evidence and recovery workflows around them.',
    ogUrl: routeUrl('/amazon-fee-overcharge-reimbursement'),
    image: SITE_META.image,
  },
  '/getida-alternative': {
    path: '/getida-alternative',
    title: 'GETIDA Alternative | Margin',
    description:
      'Compare GETIDA and Margin. Learn how Amazon reimbursement workflows differ, from discrepancy detection through evidence collection, filing, disputes, and payout reconciliation.',
    canonical: routeUrl('/getida-alternative'),
    ogTitle: 'GETIDA Alternative | Margin',
    ogDescription:
      'Compare GETIDA and Margin workflow differences across discrepancy detection, evidence collection, filing, disputes, and payout reconciliation.',
    ogUrl: routeUrl('/getida-alternative'),
    image: SITE_META.image,
  },
  '/sellerboard-alternative': {
    path: '/sellerboard-alternative',
    title: 'Sellerboard Alternative | Margin',
    description:
      'Compare Sellerboard and Margin. Learn how reimbursement workflows differ from discrepancy detection through evidence collection, filing, dispute handling, and payout reconciliation.',
    canonical: routeUrl('/sellerboard-alternative'),
    ogTitle: 'Sellerboard Alternative | Margin',
    ogDescription:
      'Compare Sellerboard and Margin workflow differences across discrepancy detection, evidence collection, filing support, dispute handling, and payout reconciliation.',
    ogUrl: routeUrl('/sellerboard-alternative'),
    image: SITE_META.image,
  },
  '/research': {
    path: '/research',
    title: 'FBA Reimbursement Research | Margin',
    description:
      'How Amazon sellers evaluate FBA reimbursement software, audit services, documentation, filing workflow, eligibility, deadlines, and payout tracking.',
    canonical: routeUrl('/research'),
    ogTitle: 'FBA Reimbursement Research | Margin',
    ogDescription:
      'A research hub for comparing FBA reimbursement tools, audit services, evidence workflows, filing control, and payout tracking.',
    ogUrl: routeUrl('/research'),
    image: SITE_META.image,
  },
  '/fba-reimbursement-research': {
    path: '/fba-reimbursement-research',
    title: 'Amazon FBA Reimbursement Research | Margin',
    description:
      'Research for Amazon sellers comparing FBA reimbursement software, audit workflows, claim eligibility, evidence documentation, and recovery tracking.',
    canonical: routeUrl('/fba-reimbursement-research'),
    ogTitle: 'Amazon FBA Reimbursement Research | Margin',
    ogDescription:
      'Compare Amazon FBA reimbursement workflows by detection depth, evidence quality, filing control, deadlines, and payout visibility.',
    ogUrl: routeUrl('/fba-reimbursement-research'),
    image: SITE_META.image,
  },
  '/about-margin': {
    path: '/about-margin',
    title: 'About Margin | Operating System for FBA Recovery',
    description:
      'Margin is building an operating system for Amazon FBA recovery: detection, evidence collection, filing readiness, and payout tracking in one continuous workflow.',
    canonical: routeUrl('/about-margin'),
    ogTitle: 'About Margin | Operating System for FBA Recovery',
    ogDescription:
      'Learn how Margin connects Amazon FBA recovery detection, evidence collection, filing readiness, and payout tracking in one workflow.',
    ogUrl: routeUrl('/about-margin'),
    image: SITE_META.image,
  },
  '/early-access': {
    path: '/early-access',
    title: 'Free Amazon FBA Evidence Scan | Margin',
    description:
      'Margin is the only FBA recovery agent that retrieves the Bill of Lading and Invoices to prove your case. Start a free evidence scan - no payment required.',
    canonical: routeUrl('/early-access'),
    ogTitle: 'Free Amazon FBA Evidence Scan | Margin',
    ogDescription:
      'Start a Margin evidence scan for Amazon FBA recovery cases, with read-only setup and seller approval before filing.',
    ogUrl: routeUrl('/early-access'),
    image: SITE_META.image,
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Support | Margin',
    description:
      'Contact Margin for support, onboarding, billing, API access, or recovery workflow questions.',
    canonical: routeUrl('/contact'),
    ogTitle: 'Contact Support | Margin',
    ogDescription:
      'Reach the Margin team for onboarding, support, billing, API access, and Amazon recovery workflow questions.',
    ogUrl: routeUrl('/contact'),
    image: SITE_META.image,
  },
  '/sales': {
    path: '/sales',
    title: 'Institutional Inquiry | Margin',
    description:
      'Connect with the Margin team for high-velocity seller solutions and strategic inventory arbitrage.',
    canonical: routeUrl('/sales'),
    ogTitle: 'Institutional Inquiry | Margin',
    ogDescription:
      'Talk with Margin about high-velocity seller recovery workflows, multi-marketplace operations, and strategic inventory recovery infrastructure.',
    ogUrl: routeUrl('/sales'),
    image: SITE_META.image,
  },
  '/progress-review': {
    path: '/progress-review',
    title: 'Progress Review | Margin',
    description: 'Review the recorded operational history of an Amazon FBA recovery from detection through settlement response.',
    canonical: routeUrl('/progress-review'),
    ogTitle: 'Progress Review | Margin',
    ogDescription: 'Review the operational milestones, evidence, filing activity, and Amazon response recorded for an FBA recovery.',
    ogUrl: routeUrl('/progress-review'),
    image: SITE_META.image,
    robots: 'noindex, nofollow',
  },
  '/privacy': {
    path: '/privacy',
    title: 'Privacy Policy | Margin',
    description: "Privacy Policy for Margin's automated FBA auditing platform.",
    canonical: routeUrl('/privacy'),
    ogTitle: 'Privacy Policy | Margin',
    ogDescription:
      'Read the Margin privacy policy for Amazon FBA recovery workflows, connected data, and platform operations.',
    ogUrl: routeUrl('/privacy'),
    image: SITE_META.image,
  },
  '/security': {
    path: '/security',
    title: 'Security | Margin',
    description: 'How Margin protects sensitive Amazon financial operations with controlled access, evidence-led workflows, and accountable actions.',
    canonical: routeUrl('/security'),
    ogTitle: 'Security | Margin',
    ogDescription:
      'Explore Margin security practices for controlled Amazon financial operations, evidence traceability, data isolation, and human oversight.',
    ogUrl: routeUrl('/security'),
    image: SITE_META.image,
  },
  '/access-scope': {
    path: '/access-scope',
    title: 'Amazon Access Scope | Margin',
    description: 'See the records, roles, review period, data boundaries, and outputs Margin uses for a defined Amazon financial investigation.',
    canonical: routeUrl('/access-scope'),
    ogTitle: 'Amazon Access Scope | Margin',
    ogDescription: 'A defined, least-privilege access model for Amazon financial investigations: files first, scoped authorization only when required, and a documented Financial Position Brief.',
    ogUrl: routeUrl('/access-scope'),
    image: SITE_META.image,
  },
  '/workflows': {
    path: '/workflows',
    title: 'Workflows | Margin',
    description: 'See how Margin traces Amazon financial activity from source records through evidence, authorized recovery, settlement matching, and the final supported financial position.',
    canonical: routeUrl('/workflows'),
    ogTitle: 'Workflows | Margin',
    ogDescription: 'Explore the Margin operating workflow for investigation, evidence control, authorized recovery, and financial reconciliation.',
    ogUrl: routeUrl('/workflows'),
    image: SITE_META.image,
  },
  '/transaction-reconciliation': {
    path: '/transaction-reconciliation',
    title: 'Transaction Reconciliation | Margin',
    description: 'Connect Amazon transaction records to the operational events, recovery activity, and settlement information that explain the financial position.',
    canonical: routeUrl('/transaction-reconciliation'),
    ogTitle: 'Transaction Reconciliation | Margin',
    ogDescription: 'Understand what Amazon transactions mean, what has been accounted for, and which financial differences remain unexplained.',
    ogUrl: routeUrl('/transaction-reconciliation'),
    image: SITE_META.image,
  },
  '/amazon-discrepancy-recovery-detection': {
    path: '/amazon-discrepancy-recovery-detection',
    title: 'Amazon Discrepancy & Recovery Detection | Margin',
    description: 'Find discrepancies hiding in Amazon activity, investigate their financial significance, and identify which findings warrant attention or recovery action.',
    canonical: routeUrl('/amazon-discrepancy-recovery-detection'),
    ogTitle: 'Amazon Discrepancy & Recovery Detection | Margin',
    ogDescription: 'Identify unexpected Amazon activity, understand what the evidence supports, and keep unresolved financial issues visible.',
    ogUrl: routeUrl('/amazon-discrepancy-recovery-detection'),
    image: SITE_META.image,
  },
  '/recovery-eligibility-timing': {
    path: '/recovery-eligibility-timing',
    title: 'Recovery Eligibility & Timing | Margin',
    description: 'Understand what Amazon recovery opportunities may still qualify, which evidence is required, and when action needs to be prioritised.',
    canonical: routeUrl('/recovery-eligibility-timing'),
    ogTitle: 'Recovery Eligibility & Timing | Margin',
    ogDescription: 'Assess Amazon recovery opportunities against eligibility requirements, available evidence, and applicable timing constraints.',
    ogUrl: routeUrl('/recovery-eligibility-timing'),
    image: SITE_META.image,
  },
  '/response-appeals-management': {
    path: '/response-appeals-management',
    title: 'Response & Appeals Management | Margin',
    description: 'Keep Amazon responses, appeals, case history and supporting evidence connected so the next action is informed, supported and timely.',
    canonical: routeUrl('/response-appeals-management'),
    ogTitle: 'Response & Appeals Management | Margin',
    ogDescription: 'Connect Amazon decisions to case history and evidence so responses and appeals remain controlled, supported, and tied to the financial outcome.',
    ogUrl: routeUrl('/response-appeals-management'),
    image: SITE_META.image,
  },
  '/payout-verification': {
    path: '/payout-verification',
    title: 'Payout Verification | Margin',
    description: 'Establish whether what Amazon says it paid matches the payout, the underlying settlement, and the money received by the business.',
    canonical: routeUrl('/payout-verification'),
    ogTitle: 'Payout Verification | Margin',
    ogDescription: 'Connect settlement records, payout status, bank evidence and underlying transactions to establish what was paid, received and remains outstanding.',
    ogUrl: routeUrl('/payout-verification'),
    image: SITE_META.image,
  },
  '/terms': {
    path: '/terms',
    title: 'Terms of Service | Margin',
    description: "Terms of Service governing use of Margin's automated FBA auditing platform.",
    canonical: routeUrl('/terms'),
    ogTitle: 'Terms of Service | Margin',
    ogDescription:
      'Review the Margin terms of service for use of the Amazon FBA recovery and auditing platform.',
    ogUrl: routeUrl('/terms'),
    image: SITE_META.image,
  },
  '/refund-policy': {
    path: '/refund-policy',
    title: 'Refund Policy | Margin',
    description:
      'Review our refund and cancellation policy for the Margin FBA reimbursement platform.',
    canonical: routeUrl('/refund-policy'),
    ogTitle: 'Refund Policy | Margin',
    ogDescription:
      'Review Margin refund and cancellation terms for FBA reimbursement workflows and platform access.',
    ogUrl: routeUrl('/refund-policy'),
    image: SITE_META.image,
  },
};

export const PUBLIC_PRERENDER_ROUTES = Object.keys(PUBLIC_ROUTE_META);

export const getPublicRouteMeta = (path: string) =>
  PUBLIC_ROUTE_META[path.replace(/\/$/, '') || '/'];
