import React, { Suspense, lazy, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import NotificationsProvider from '@/components/providers/NotificationsProvider';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import DemoOverlay from "@/components/demo/DemoOverlay";
import AdminOnly from "@/components/routes/AdminOnly";
import AppAccessGate from "@/components/routes/AppAccessGate";
import { CurrencyProvider } from '@/components/providers/CurrencyProvider';
import { TenantProvider } from '@/contexts/TenantContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { PublicChatNode } from "@/components/chat/PublicChatNode";
import { FoundingActivationGate } from "@/components/navigation/FoundingActivationGate";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { RouteErrorBoundary } from "@/components/error/RouteErrorBoundary";
import { usePrivateRouteRobots } from "@/hooks/usePrivateRouteRobots";
import { AnalyticsRouteTracker } from "@/components/AnalyticsRouteTracker";
import { PublicSiteInstrumentation } from "@/components/analytics/PublicSiteInstrumentation";
import Index from "./pages/Index";
import OrchestrationView from "./pages/OrchestrationView";
import DuplicatePipelinePreviewPage from "./pages/DuplicatePipelinePreview";
import Routine from "./pages/Routine";
import SandboxDemo from "./pages/SandboxDemo";
import DemoSceneOne from "./pages/DemoSceneOne";
import DemoSceneTwo from "./pages/DemoSceneTwo";
import DemoSceneThree from "./pages/DemoSceneThree";
import DemoSceneFour from "./pages/DemoSceneFour";
import DemoSceneFive from "./pages/DemoSceneFive";
import DemoSceneSix from "./pages/DemoSceneSix";
import DemoSceneSeven from "./pages/DemoSceneSeven";
import DemoSceneEight from "./pages/DemoSceneEight";
import DemoSceneNine from "./pages/DemoSceneNine";
import DemoSceneTen from "./pages/DemoSceneTen";
import DemoHero from "./pages/DemoHero";
import TryDemo from "./pages/TryDemo";
import TryDemoTwo from "./pages/TryDemoTwo";
import TryDemoThree from "./pages/TryDemoThree";
import TryDemoFour from "./pages/TryDemoFour";
import TryDemoFive from "./pages/TryDemoFive";
import TryDemoSix from "./pages/TryDemoSix";
import TryDemoSeven from "./pages/TryDemoSeven";
import TryDemoEight from "./pages/TryDemoEight";
import TryDemoNine from "./pages/TryDemoNine";
import TryDemoTen from "./pages/TryDemoTen";
import TryDemoEleven from "./pages/TryDemoEleven";
import TryDemoTwelve from "./pages/TryDemoTwelve";
import TryDemoThirteen from "./pages/TryDemoThirteen";
import TryDemoFourteen from "./pages/TryDemoFourteen";
import TryDemoFifteen from "./pages/TryDemoFifteen";
import TryDemoSixteen from "./pages/TryDemoSixteen";

// Route-level code splitting
const Dashboard = lazy(() => import("@/components/layout/Dashboard").then(m => ({ default: m.Dashboard })));
const NotFound = lazy(() => import("./pages/NotFound"));
const Login = lazy(() => import("./pages/Login"));
const Settings = lazy(() => import("./pages/Settings"));
const IntegrationsHub = lazy(() => import("./pages/IntegrationsHub"));
const Recoveries = lazy(() => import("./pages/Recoveries"));
const ApprovedReimbursements = lazy(() => import("./pages/ApprovedReimbursements"));
const FilingPipeline = lazy(() => import("./pages/FilingPipeline"));
const Discrepancies = lazy(() => import("./pages/Discrepancies"));
const DisputeCases = lazy(() => import("./pages/DisputeCases"));
const Appeals = lazy(() => import("./pages/Appeals"));
const AppealsReview = lazy(() => import("./pages/AppealsReview"));
const CaseDetail = lazy(() => import("./pages/CaseDetail"));
const ResolveCase = lazy(() => import("./pages/ResolveCase"));
const DataUpload = lazy(() => import("./pages/DataUpload"));
const SellerAuditHandoff = lazy(() => import("./pages/SellerAuditHandoff"));
const AmazonAuditIntro = lazy(() => import("./pages/AmazonAuditIntro"));
const ReviewConsent = lazy(() => import("./pages/ReviewConsent"));
const EvidenceLocker = lazy(() => import("./pages/EvidenceLocker"));
const DemoTests = lazy(() => import("./pages/DemoTests"));
const DemoDuplicateTests = lazy(() => import("./pages/DemoDuplicateTests"));
const DocumentDetail = lazy(() => import("./pages/DocumentDetail"));
const Billing = lazy(() => import("./pages/Billing"));
const InvoiceDetail = lazy(() => import("./pages/InvoiceDetail"));
const TeamManagement = lazy(() => import("./pages/TeamManagement"));
const ExportCenter = lazy(() => import("./pages/ExportCenter"));
const NotificationHub = lazy(() => import("./pages/NotificationHub"));
const ApiAccess = lazy(() => import("./pages/ApiAccess"));
const Help = lazy(() => import("./pages/Help"));
const WhatsNew = lazy(() => import("./pages/WhatsNew"));
const TenantRedirect = lazy(() => import('./components/navigation/TenantRedirect').then(module => ({ default: module.TenantRedirect })));

// Analytics injection
const OAuthCallback = lazy(() => import("./pages/OAuthCallback"));
const ClerkOAuthCallback = lazy(() => import("./pages/ClerkOAuthCallback"));
const OAuthCallbackRedirect = lazy(() => import("./pages/OAuthCallbackRedirect"));
const SystemErrorPreview = lazy(() => import("./pages/SystemErrorPreview"));
const StripeCallback = lazy(() => import("./pages/StripeCallback"));
const Careers = lazy(() => import("./pages/Careers"));
const Docs = lazy(() => import("./pages/Docs"));
const ErpSystems = lazy(() => import("./pages/ErpSystems"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Security = lazy(() => import("./pages/Security"));
const BlogProviderAccountability = lazy(() => import("./pages/BlogProviderAccountability"));
const BlogOperationalComplexity = lazy(() => import("./pages/BlogOperationalComplexity"));
const BlogFinancialPeriodClosure = lazy(() => import("./pages/BlogFinancialPeriodClosure"));
const BlogSixMillionFinancialPeriod = lazy(() => import("./pages/BlogSixMillionFinancialPeriod"));
const AccessScope = lazy(() => import("./pages/AccessScope"));
const Moonshots = lazy(() => import("./pages/Moonshots"));
const Workflows = lazy(() => import("./pages/Workflows"));
const TransactionReconciliation = lazy(() => import("./pages/TransactionReconciliation"));
const AmazonDiscrepancyDetection = lazy(() => import("./pages/AmazonDiscrepancyDetection"));
const RecoveryEligibilityTiming = lazy(() => import("./pages/RecoveryEligibilityTiming"));
const ResponseAppealsManagement = lazy(() => import("./pages/ResponseAppealsManagement"));
const PayoutVerification = lazy(() => import("./pages/PayoutVerification"));
const ReversalAccountingReconciliation = lazy(() => import("./pages/ReversalAccountingReconciliation"));
const RecoveryEvidence = lazy(() => import("./pages/RecoveryEvidence"));
const SellerApprovalFiling = lazy(() => import("./pages/SellerApprovalFiling"));
const EvidenceBackedRecoveryCasePreparation = lazy(() => import("./pages/EvidenceBackedRecoveryCasePreparation"));
const IntegrationConnectors = lazy(() => import("./pages/IntegrationConnectors"));
const RevenueModel = lazy(() => import("./pages/RevenueModel"));
const Admin = lazy(() => import("./pages/Admin"));
const AdminUsersAndIntegrations = lazy(() => import("./pages/AdminUsersAndIntegrations"));
const AmazonAuthTest = lazy(() => import("./pages/AmazonAuthTest"));
const Terms = lazy(() => import("./pages/Terms"));
const RefundPolicy = lazy(() => import("./pages/RefundPolicy"));
const LearningInsights = lazy(() => import("./pages/LearningInsights"));
const AdminRevenue = lazy(() => import("./pages/AdminRevenue"));
const QueueDashboard = lazy(() => import("./pages/QueueDashboard"));
const Contact = lazy(() => import("./pages/Contact"));
const ConsumerRecovery = lazy(() => import("./pages/ConsumerRecovery"));
const SlackInterface = lazy(() => import("./pages/SlackInterface"));
const GmailDemoPage = lazy(() => import("./pages/GmailDemoPage"));
const QuestionScene = lazy(() => import("./pages/QuestionScene"));

const Sales = lazy(() => import("./pages/Sales"));
const SalesLeads = lazy(() => import("./pages/SalesLeads"));
const AmazonFbaReimbursement = lazy(() => import("./pages/AmazonFbaReimbursement"));
const ReimbursementAcquisitionPage = lazy(() => import("./pages/ReimbursementAcquisitionPage"));
const GetidaAlternative = lazy(() => import("./pages/GetidaAlternative"));
const SellerboardAlternative = lazy(() => import("./pages/SellerboardAlternative"));
const Waitlist = lazy(() => import("./pages/Waitlist"));
const EarlyAccess = lazy(() => import("./pages/EarlyAccess"));
const AuditFirst = lazy(() => import("./pages/AuditFirst"));
const InformationRequired = lazy(() => import("./pages/InformationRequired"));
const RecoverOnce = lazy(() => import('./pages/RecoverOnce'));
const EstablishedFbaBrands = lazy(() => import('./pages/EstablishedFbaBrands'));
const AgenciesAmazonOperators = lazy(() => import('./pages/AgenciesAmazonOperators'));
const FounderLed = lazy(() => import('./pages/FounderLed'));
const FinanceTeams = lazy(() => import('./pages/FinanceTeams'));
const MarketplaceOperations = lazy(() => import('./pages/MarketplaceOperations'));
const AggregatorsMultiBrand = lazy(() => import('./pages/AggregatorsMultiBrand'));
const EnterpriseMultiMarketplace = lazy(() => import('./pages/EnterpriseMultiMarketplace'));
const RecoveryWorkspace = lazy(() => import('./pages/RecoveryWorkspace'));
const DocumentIngestion = lazy(() => import('./pages/DocumentIngestion'));
const SpeakToSales = lazy(() => import('./pages/SpeakToSales'));
const PositioningPreview = lazy(() => import('./pages/PositioningPreview'));
const FilingPipelinePreview = lazy(() => import('./pages/FilingPipelinePreview'));
const EvidenceRequired = lazy(() => import('./pages/EvidenceRequired'));
const AmazonThreadReview = lazy(() => import('./pages/AmazonThreadReview'));
const ProgressReview = lazy(() => import('./pages/ProgressReview'));
const FinancialReconciliation = lazy(() => import('./pages/FinancialReconciliation'));
const PaymentProofDemo = lazy(() => import('./pages/PaymentProofDemo'));
const MarginStandardDeliverable = lazy(() => import('./pages/MarginStandardDeliverable'));
const AutoSubmitPreview = lazy(() => import('./pages/AutoSubmitPreview'));
const DocumentUploads = lazy(() => import("@/components/documentuploads"));
const PricingAdjust = lazy(() => import("./pages/PricingAdjust"));
const ReviewStarted = lazy(() => import("./pages/ReviewStarted"));
const Standalone = lazy(() => import("./pages/standalone"));
const StandardAgreement = lazy(() => import("./pages/StandardAgreement"));
const EmailActionRedirect = lazy(() => import("./pages/EmailActionRedirect"));
const AboutMargin = lazy(() => import("./pages/AboutMargin"));
const Research = lazy(() => import("./pages/Research"));
const PaymentSuccess = lazy(() => import("./pages/PaymentSuccess"));
const RecoverOnceEngagement = lazy(() => import("./pages/RecoverOnceEngagement"));
const FoundingActivationStatus = lazy(() => import("./pages/FoundingActivationStatus"));
const DesignSimulate = lazy(() => import("./pages/designsimulate"));
const PlatformSimulate = lazy(() => import("./pages/platformsimulate"));
const DocumentSimulate = lazy(() => import("./pages/documentsimulate"));
const AuditSimulate = lazy(() => import("./pages/auditsimulate"));
const Audit = lazy(() => import("./pages/audit"));
const TimelineSimulation = lazy(() => import("./pages/TimelineSimulation"));
const ReadinessSimulate = lazy(() => import("./pages/ReadinessSimulate"));
const ReadinessSimulateTwo = lazy(() => import("./pages/readiness-simulate-two"));
const MemorySimulate = lazy(() => import("./pages/MemorySimulate"));
const ReconciliationSimulate = lazy(() => import("./pages/ReconciliationSimulate"));
const PlatformFly = lazy(() => import("./pages/platformfly"));
const AccuracyGraph = lazy(() => import("./pages/AccuracyGraph"));
const ScatterDesign = lazy(() => import("./pages/scatterdesign"));
const Countdown = lazy(() => import("./pages/Countdown"));
const Plane = lazy(() => import("./pages/plane"));
const ClosingCTA = lazy(() => import("./pages/ClosingCTA"));
const ClaimSimulate = lazy(() => import("@/components/ClaimSimulate"));
const FileSimulate = lazy(() => import("@/components/FileSimulate"));
const ApiConnection = lazy(() => import("@/components/api-connection"));
const EvidenceAnalysis = lazy(() => import("@/components/evidence-analysis"));
const EvidenceMatch = lazy(() => import("@/components/evidence-match"));
const RejectionLoop = lazy(() => import("@/components/rejection-loop"));
const ReportGeneration = lazy(() => import("@/components/report-generation"));
const AccuracyScaling = lazy(() => import("@/components/accuracy-scaling"));
const FeedbackLearning = lazy(() => import("@/components/feedback-learning"));
const AuditableWorkspace = lazy(() => import("@/components/auditable-workspace"));
const AuditableOutputs = lazy(() => import("@/components/auditable-outputs"));
const EveryCase = lazy(() => import("@/components/every-case"));
const OpenStatement = lazy(() => import("@/components/openstatement"));
const MarginTakesOver = lazy(() => import("@/components/margin-takes-over"));
const MarginReads = lazy(() => import("@/components/margin-reads"));
const EvidenceBeforeAsked = lazy(() => import("@/components/evidence-before-asked"));
const RecoveryLifecycle = lazy(() => import("@/components/recovery-lifecycle"));
const LearningRecovery = lazy(() => import("@/components/learning-recovery"));
const AuditReadyHistory = lazy(() => import("@/components/audit-ready-history"));
const AmazonAsks = lazy(() => import("@/components/Amazon-asks"));
const ClockSimulate = lazy(() => import("@/components/ClockSimulate"));
const RejectSimulate = lazy(() => import("@/components/RejectSimulate"));
const StareSimulate = lazy(() => import("@/components/StareSimulate"));
const DiscrepancySimulate = lazy(() => import("@/components/DiscrepancySimulate"));
const ReframeSimulate = lazy(() => import("@/components/ReframeSimulate"));
const DiscoverySimulate = lazy(() => import("@/components/DiscoverySimulate"));
const StatementSimulate = lazy(() => import("@/components/StatementSimulate"));
const ComparisonSimulate = lazy(() => import("@/components/ComparisonSimulate"));
const FinalPayoffSimulate = lazy(() => import("@/components/FinalPayoffSimulate"));
const Finality = lazy(() => import("@/components/Finality"));
const EvidenceChaseSimulate = lazy(() => import("@/components/EvidenceChaseSimulate"));
const EvidenceInsightSimulate = lazy(() => import("@/components/EvidenceInsightSimulate"));
const LaunchCountdownSimulate = lazy(() => import("@/components/LaunchCountdownSimulate"));
const GivingUpSimulate = lazy(() => import("@/components/GivingUpSimulate"));
const ResultsScrollSimulate = lazy(() => import("@/components/ResultsScrollSimulate"));
const SupplierChatSimulate = lazy(() => import("@/components/SupplierChatSimulate"));
const GoogleDriveSimulate = lazy(() => import("@/components/GoogleDriveSimulate"));
const IntroPainSimulate = lazy(() => import("@/components/IntroPainSimulate"));
const ActionSimulate = lazy(() => import("@/components/ActionSimulate"));
const RejectionScreenSimulate = lazy(() => import("@/components/RejectionScreenSimulate"));
const RejectCard = lazy(() => import("@/components/RejectCard"));
const ReAppealSimulate = lazy(() => import("@/components/ReAppealSimulate"));
const DiscrepancyStack = lazy(() => import("@/components/discrepancy-stack"));

// New Evidence Pages
const EvidenceOnboarding = lazy(() => import("./pages/EvidenceOnboarding"));
const EvidenceSearch = lazy(() => import("./pages/EvidenceSearch"));
const MarginBoard = lazy(() => import("./pages/MarginBoard"));
const Branding = lazy(() => import("./pages/Branding"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000, // Increased to 60s for better caching
      gcTime: 10 * 60_000, // Increased to 10 minutes
      refetchOnWindowFocus: true,
      refetchOnMount: false, // Don't refetch on mount if data is fresh
      refetchOnReconnect: true,
      retry: 2,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // Exponential backoff
    },
    mutations: {
      retry: 1,
    },
  },
});

const PRELOAD_ROUTES = [
  () => import("./pages/Index"),
  () => import("./components/report-generation"),
  () => import("./pages/PricingAdjust"),
  () => import("./pages/AboutMargin"),
  () => import("./pages/Sales"),
  () => import("./pages/Research"),
  () => import("./pages/Docs"),
  () => import("./pages/Contact"),
  () => import("./pages/Waitlist"),
  () => import("./pages/ClosingCTA"),
  () => import("./pages/PaymentSuccess"),
  () => import("./pages/FoundingActivationStatus"),
  () => import("./pages/Privacy"),
  () => import("./pages/AccessScope"),
  () => import("./pages/Terms"),
  () => import("./pages/RefundPolicy"),
] as const;

type WindowWithIdleCallback = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout?: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

const RouteSkeleton = () => {
  const [isTakingTooLong, setIsTakingTooLong] = React.useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setIsTakingTooLong(true), 10000);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#FAFAF7] px-5 text-[#182026]">
      <div className="flex max-w-md flex-col items-center justify-center text-center">
        <div className="inline-flex items-center justify-center gap-2.5 sm:gap-3">
          <img src="/logoimagetwo.png" alt="Margin" className="h-6 w-auto shrink-0 object-contain sm:h-7" />
          <span className="route-loading-brand-text brand-wordmark font-merriweather text-xl tracking-normal text-[#182026] sm:text-2xl">Margin</span>
        </div>
        {isTakingTooLong ? (
          <div className="mt-8 border-t border-[#DCE8EE] pt-5">
            <p className="text-[14px] leading-6 text-[#5F6D77]">This page is taking longer than expected to load.</p>
            <button type="button" onClick={() => window.location.reload()} className="mt-4 rounded-md bg-[#0B74DE] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#075EA8]">Reload Margin</button>
          </div>
        ) : null}
      </div>
    </div>
  );
};

const appRoute = (element: React.ReactNode) => (
  <AppAccessGate>{element}</AppAccessGate>
);

const PreserveSearchRedirect = ({ to }: { to: string }) => {
  const location = useLocation();
  return <Navigate to={`${to}${location.search}${location.hash}`} replace />;
};

const RoutePreloader = () => {
  useEffect(() => {
    void import("./components/report-generation");
    const preloadRoutes = () => PRELOAD_ROUTES.forEach((loadRoute) => {
      void loadRoute();
    });

    const win = window as WindowWithIdleCallback;

    if (typeof win.requestIdleCallback === "function") {
      const idleId = win.requestIdleCallback(preloadRoutes, { timeout: 5000 });
      return () => win.cancelIdleCallback?.(idleId);
    }

    const fallbackId = window.setTimeout(preloadRoutes, 3000);
    return () => window.clearTimeout(fallbackId);
  }, []);

  return null;
};

import { SessionProvider } from '@/contexts/SessionContext';

// ... (route-level imports)

const RouteOverlays = () => {
  const location = useLocation();
  usePrivateRouteRobots(location.pathname);
  const hidePublicChat = ['/review-consent', '/try-demo', '/try-demo-two', '/try-demo-three', '/try-demo-four', '/try-demo-five', '/try-demo-six', '/try-demo-seven', '/try-demo-eight', '/try-demo-nine', '/try-demo-ten', '/try-demo-eleven', '/try-demo-twelve', '/try-demo-thirteen', '/try-demo-fourteen', '/try-demo-fifteen', '/try-demo-sixteen', '/designsimulate', '/platformsimulate', '/documentsimulate', '/auditsimulate', '/platformfly', '/accuracy-graph', '/scatterdesign', '/countdown', '/plane', '/closingcta', '/finality', '/finalpayoffsimulate', '/amazon-asks', '/evidence-chase', '/evidence-insight', '/launch-countdown', '/giving-up', '/results-scroll', '/supplier-chat', '/google-drive', '/intro-pain', '/action-simulate', '/rejection-screen', '/card-review', '/api-connection', '/evidence-analysis', '/evidence-match', '/rejection-loop', '/report-generation', '/duplicate-pipeline-preview', '/routine', '/demo-flow', '/sandbox-demo', '/demo-tests', '/demo-scene-one', '/demo-scene-two', '/demo-scene-three', '/demo-scene-four', '/demo-scene-five', '/demo-scene-six', '/demo-scene-seven', '/demo-scene-eight', '/demo-scene-nine', '/demo-scene-ten', '/progress-review', '/evidence-required', '/issues-found', '/filing-pipeline-preview', '/progress-preview', '/amazon-thread-review', '/auto-submit-preview', '/appeals-review', '/financial-reconciliation', '/accuracy-scaling', '/feedback-learning', '/auditable-workspace', '/auditable-outputs', '/every-case', '/openstatement', '/margin-takes-over', '/margin-reads', '/evidence-before-asked', '/recovery-lifecycle', '/learning-recovery', '/audit-ready-history', '/AppealSimulate', '/appealsimulate', '/timeline-simulation', '/readiness-simulate', '/readiness-simulate-two', '/memory-simulate', '/reconciliation-simulate', '/currency-margin', '/standalone', '/slack-interface', '/question-scene'].includes(location.pathname);

  return (
    <>
      <DemoOverlay />
      {!hidePublicChat ? <PublicChatNode /> : null}
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <ThemeProvider>
        <SessionProvider>
          <TooltipProvider>
            <CurrencyProvider>
              <TenantProvider>
                <NotificationsProvider>
                  <Toaster />
                  <Sonner />
                  <SmoothScrollProvider>
                    <RoutePreloader />
                      <RouteErrorBoundary>
                      <AnalyticsRouteTracker />
                      <PublicSiteInstrumentation />
                      <Suspense fallback={<RouteSkeleton />}>
                        <Routes>
                        {/* PUBLIC ROUTES - No tenant required */}
                        <Route path="/" element={<Index />} />
                        <Route path="/information-required" element={<InformationRequired />} />
                        <Route path='/recover-once' element={<RecoverOnce />} />
                        <Route path='/established-fba-brands' element={<EstablishedFbaBrands />} />
                        <Route path='/agencies-amazon-operators' element={<AgenciesAmazonOperators />} />
                        <Route path='/founder-led' element={<FounderLed />} />
                        <Route path='/finance-teams' element={<FinanceTeams />} />
                        <Route path='/marketplace-operations' element={<MarketplaceOperations />} />
                        <Route path='/aggregators-multi-brand' element={<AggregatorsMultiBrand />} />
                        <Route path='/enterprise-multi-marketplace' element={<EnterpriseMultiMarketplace />} />
                        <Route path='/recovery-workspace' element={<RecoveryWorkspace />} />
                        <Route path='/document-ingestion' element={<DocumentIngestion />} />
                        <Route path='/speak-to-sales' element={<SpeakToSales />} />
                        <Route path='/talk-to-sales' element={<SpeakToSales />} />
                        <Route path='/positioning-preview' element={<PositioningPreview />} />
                        <Route path='/orchestration-view' element={<OrchestrationView />} />
                        <Route path='/filing-pipeline-preview' element={<FilingPipelinePreview />} />
                        <Route path='/duplicate-pipeline-preview' element={<DuplicatePipelinePreviewPage />} />
                        <Route path='/routine' element={<Routine />} />
                        <Route path='/demo-flow' element={<Navigate to='/demo-scene-one' replace />} />
                        <Route path='/sandbox-demo' element={<SandboxDemo />} />
                        <Route path='/demo-scene-one' element={<DemoSceneOne />} />
                        <Route path='/demo-scene-two' element={<DemoSceneTwo />} />
                        <Route path='/demo-scene-three' element={<DemoSceneThree />} />
                        <Route path='/demo-scene-four' element={<DemoSceneFour />} />
                        <Route path='/demo-scene-five' element={<DemoSceneFive />} />
                        <Route path='/demo-scene-six' element={<DemoSceneSix />} />
                        <Route path='/demo-scene-seven' element={<DemoSceneSeven />} />
                        <Route path='/demo-scene-eight' element={<DemoSceneEight />} />
                        <Route path='/demo-scene-nine' element={<DemoSceneNine />} />
                        <Route path='/demo-scene-ten' element={<DemoSceneTen />} />
                        <Route path='/demo-hero' element={<DemoHero />} />
                        <Route path='/try-demo' element={<TryDemo />} />
                        <Route path='/try-demo-two' element={<TryDemoTwo />} />
                        <Route path='/try-demo-three' element={<TryDemoThree />} />
                        <Route path='/try-demo-four' element={<TryDemoFour />} />
                        <Route path='/try-demo-five' element={<TryDemoFive />} />
                        <Route path='/try-demo-six' element={<TryDemoSix />} />
                        <Route path='/try-demo-seven' element={<TryDemoSeven />} />
                        <Route path='/try-demo-eight' element={<TryDemoEight />} />
                        <Route path='/try-demo-nine' element={<TryDemoNine />} />
                        <Route path='/try-demo-ten' element={<TryDemoTen />} />
                        <Route path='/try-demo-eleven' element={<TryDemoEleven />} />
                        <Route path='/try-demo-twelve' element={<TryDemoTwelve />} />
                        <Route path='/try-demo-thirteen' element={<TryDemoThirteen />} />
                        <Route path='/try-demo-fourteen' element={<TryDemoFourteen />} />
                        <Route path='/try-demo-fifteen' element={<TryDemoFifteen />} />
                        <Route path='/try-demo-sixteen' element={<TryDemoSixteen />} />
                        <Route path='/evidence-required' element={<EvidenceRequired withDemoShell />} />
                        <Route path='/amazon-thread-review' element={<AmazonThreadReview />} />
                        <Route path='/progress-review' element={<ProgressReview withDemoShell />} />
                        <Route path='/progress-preview' element={<ProgressReview />} />
                        <Route path='/financial-reconciliation' element={<FinancialReconciliation />} />
                        <Route path='/payment-proof-demo' element={<PaymentProofDemo />} />
                        <Route path='/margin-standard-deliverable' element={<MarginStandardDeliverable />} />
                        <Route path='/auto-submit-preview' element={<AutoSubmitPreview />} />
                        <Route path='/appeals-review' element={<AppealsReview />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/connect-amazon" element={<Navigate to="/audit" replace />} />
                        <Route path="/careers" element={<Careers />} />
                        <Route path="/docs" element={<Docs />} />
                        <Route path="/privacy" element={<Privacy />} />
                        <Route path="/security" element={<Security />} />
                        <Route path="/blog/provider-accountability" element={<BlogProviderAccountability />} />
                        <Route path="/blog/operational-complexity" element={<BlogOperationalComplexity />} />
                        <Route path="/blog/financial-period-closure" element={<BlogFinancialPeriodClosure />} />
                        <Route path="/blog/six-million-amazon-financial-period" element={<BlogSixMillionFinancialPeriod />} />
                        <Route path="/access-scope" element={<AccessScope />} />
                        <Route path="/moonshots" element={<Moonshots />} />
                        <Route path="/workflows" element={<Workflows />} />
                        <Route path="/transaction-reconciliation" element={<TransactionReconciliation />} />
                        <Route path="/amazon-discrepancy-recovery-detection" element={<AmazonDiscrepancyDetection />} />
                        <Route path="/recovery-eligibility-timing" element={<RecoveryEligibilityTiming />} />
                        <Route path="/response-appeals-management" element={<ResponseAppealsManagement />} />
                        <Route path="/payout-verification" element={<PayoutVerification />} />
                        <Route path="/reversal-accounting-reconciliation" element={<ReversalAccountingReconciliation />} />
                        <Route path="/recovery-evidence" element={<RecoveryEvidence />} />
                        <Route path="/seller-approval-filing" element={<SellerApprovalFiling />} />
                        <Route path="/evidence-backed-recovery-case-preparation" element={<EvidenceBackedRecoveryCasePreparation />} />
                        <Route path="/integration-connectors" element={<IntegrationConnectors />} />
                        <Route path="/erp-systems" element={<ErpSystems />} />
                        <Route path="/terms" element={<Terms />} />
                        <Route path="/refund-policy" element={<RefundPolicy />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/consumer-recovery" element={<ConsumerRecovery />} />
                        <Route path="/slack-interface" element={<SlackInterface />} />
                        <Route path="/gmail-interface" element={<GmailDemoPage initialMode="inbox" />} />
                        <Route path="/open-gmail-interface" element={<GmailDemoPage initialMode="message" />} />
                        <Route path="/question-scene" element={<QuestionScene />} />
                        <Route path="/sales" element={<Sales />} />
                        <Route path="/amazon-fba-reimbursement" element={<AmazonFbaReimbursement />} />
                        <Route path="/amazon-lost-inventory-reimbursement" element={<ReimbursementAcquisitionPage />} />
                        <Route path="/amazon-reimbursement-audit" element={<ReimbursementAcquisitionPage />} />
                        <Route path="/amazon-inbound-shipment-shortage" element={<ReimbursementAcquisitionPage />} />
                        <Route path="/amazon-fee-overcharge-reimbursement" element={<ReimbursementAcquisitionPage />} />
                        <Route path="/getida-alternative" element={<GetidaAlternative />} />
                        <Route path="/sellerboard-alternative" element={<SellerboardAlternative />} />
                        <Route path="/about" element={<AboutMargin />} />
                        <Route path="/about-margin" element={<AboutMargin />} />
                        <Route path="/research" element={<Research />} />
                        <Route path="/fba-reimbursement-research" element={<Research />} />
                        <Route path="/pricing" element={<PricingAdjust />} />
                        <Route path="/review-started" element={<ReviewStarted />} />
                        <Route path="/currency-margin" element={<Navigate to="/pricing" replace />} />
                        <Route path="/standalone" element={<Standalone />} />
                        <Route path="/payment/success" element={<PaymentSuccess />} />
                        <Route path="/founding-500/status" element={<FoundingActivationStatus />} />
                        <Route path="/designsimulate" element={<DesignSimulate />} />
                        <Route path="/platformsimulate" element={<PlatformSimulate />} />
                        <Route path="/documentsimulate" element={<DocumentSimulate />} />
                        <Route path="/auditsimulate" element={<AuditSimulate />} />
                        <Route path="/audit" element={<Audit />} />
                        <Route path="/timeline-simulation" element={<TimelineSimulation />} />
                        <Route path="/readiness-simulate" element={<ReadinessSimulate />} />
                        <Route path="/readiness-simulate-two" element={<ReadinessSimulateTwo />} />
                        <Route path="/memory-simulate" element={<MemorySimulate />} />
                        <Route path="/reconciliation-simulate" element={<ReconciliationSimulate />} />
                        <Route path="/platformfly" element={<PlatformFly />} />
                        <Route path="/accuracy-graph" element={<AccuracyGraph />} />
                        <Route path="/scatterdesign" element={<ScatterDesign />} />
                        <Route path="/countdown" element={<Countdown />} />
                        <Route path="/plane" element={<Plane />} />
                        <Route path="/closingcta" element={<ClosingCTA />} />
                        <Route path="/claimsimulate" element={<ClaimSimulate />} />
                        <Route path="/filesimulate" element={<FileSimulate />} />
                        <Route path="/api-connection" element={<ApiConnection />} />
                        <Route path="/evidence-analysis" element={<EvidenceAnalysis />} />
                        <Route path="/evidence-match" element={<EvidenceMatch />} />
                        <Route path="/rejection-loop" element={<RejectionLoop />} />
                        <Route path="/report-generation" element={<ReportGeneration />} />
                        <Route path="/accuracy-scaling" element={<AccuracyScaling />} />
                        <Route path="/feedback-learning" element={<FeedbackLearning />} />
                        <Route path="/auditable-workspace" element={<AuditableWorkspace />} />
                        <Route path="/auditable-outputs" element={<AuditableOutputs />} />
                        <Route path="/every-case" element={<EveryCase />} />
                        <Route path="/openstatement" element={<OpenStatement />} />
                        <Route path="/margin-takes-over" element={<MarginTakesOver />} />
                        <Route path="/margin-reads" element={<MarginReads />} />
                        <Route path="/evidence-before-asked" element={<EvidenceBeforeAsked />} />
                        <Route path="/recovery-lifecycle" element={<RecoveryLifecycle />} />
                        <Route path="/learning-recovery" element={<LearningRecovery />} />
                        <Route path="/audit-ready-history" element={<AuditReadyHistory />} />
                        <Route path="/amazon-asks" element={<AmazonAsks />} />
                        <Route path="/clocksimulate" element={<ClockSimulate />} />
                        <Route path="/rejectsimulate" element={<RejectSimulate />} />
                        <Route path="/staresimulate" element={<StareSimulate />} />
                        <Route path="/discrepancysimulate" element={<DiscrepancySimulate />} />
                        <Route path="/reframesimulate" element={<ReframeSimulate />} />
                        <Route path="/discoverysimulate" element={<DiscoverySimulate />} />
                        <Route path="/statementsimulate" element={<StatementSimulate />} />
                        <Route path="/comparisonsimulate" element={<ComparisonSimulate />} />
                        <Route path="/finality" element={<Finality />} />
                        <Route path="/finalpayoffsimulate" element={<FinalPayoffSimulate />} />
                        <Route path="/evidence-chase" element={<EvidenceChaseSimulate />} />
                        <Route path="/evidence-insight" element={<EvidenceInsightSimulate />} />
                        <Route path="/launch-countdown" element={<LaunchCountdownSimulate />} />
                        <Route path="/giving-up" element={<GivingUpSimulate />} />
                        <Route path="/results-scroll" element={<ResultsScrollSimulate />} />
                        <Route path="/supplier-chat" element={<SupplierChatSimulate />} />
                        <Route path="/google-drive" element={<GoogleDriveSimulate />} />
                        <Route path="/intro-pain" element={<IntroPainSimulate />} />
                        <Route path="/action-simulate" element={<ActionSimulate />} />
                        <Route path="/rejection-screen" element={<RejectionScreenSimulate />} />
                        <Route path="/card-review" element={<RejectCard />} />
                        <Route path="/AppealSimulate" element={<ReAppealSimulate />} />
                        <Route path="/appealsimulate" element={<ReAppealSimulate />} />
                        <Route path="/discrepancy-stack" element={<DiscrepancyStack />} />
                        <Route path="/waitlist" element={<Waitlist />} />
                        <Route path="/early-access" element={<EarlyAccess />} />
                        <Route path="/onboarding-approval" element={<AuditFirst />} />
                        <Route path="/document-uploads" element={<DocumentUploads />} />
                        <Route path="/pricing/standard-agreement" element={<StandardAgreement />} />
                        <Route path="/branding" element={<Branding />} />
                        {/* AUTH & OAUTH ROUTES - No tenant required */}
                        <Route path="/auth/clerk/callback" element={<ClerkOAuthCallback />} />
                        <Route path="/auth/callback" element={<OAuthCallback />} />
                        <Route path="/auth/callback/redirect" element={<OAuthCallbackRedirect />} />
                        <Route path="/auth/redirect/callback" element={<OAuthCallbackRedirect />} />
                        <Route path="/auth/success" element={<OAuthCallback />} />
                        <Route path="/auth/sandbox-callback" element={<OAuthCallback />} />
                        <Route path="/system-error-preview" element={<SystemErrorPreview />} />
                        <Route path="/stripe/callback" element={<StripeCallback />} />
                        <Route path="/data-upload" element={<DataUpload />} />
                        <Route path="/seller-audit" element={<SellerAuditHandoff />} />
                        <Route path="/audit-intake" element={<SellerAuditHandoff />} />
                        <Route path="/review-consent" element={<ReviewConsent />} />
                        <Route path="/audit-start" element={<AmazonAuditIntro />} />
                        <Route path="/amazon-audit" element={<AmazonAuditIntro />} />
                        <Route path="/demo-tests" element={<DemoTests />} />
                        <Route path="/demo-duplicate-tests" element={<DemoDuplicateTests />} />
                        <Route path="/issues-found" element={<Discrepancies />} />
                        <Route path="/discrepancies" element={<Discrepancies />} />
                        {/* TENANT-SCOPED ROUTES - Require :tenantSlug */}
                        <Route path="/app" element={<Navigate to="/onboarding-approval" replace />} />
                        <Route path="/app/redirect" element={<EmailActionRedirect />} />
                        <Route path="/app/:tenantSlug" element={appRoute(<FoundingActivationGate><Dashboard /></FoundingActivationGate>)} />
                        <Route path="/app/:tenantSlug/dashboard" element={appRoute(<FoundingActivationGate><Dashboard /></FoundingActivationGate>)} />
                        <Route path="/app/:tenantSlug/reports" element={appRoute(<Navigate to="../dashboard" replace />)} />
                        <Route path="/app/:tenantSlug/export" element={appRoute(<ExportCenter />)} />
                        <Route path="/app/:tenantSlug/learning-insights" element={appRoute(<LearningInsights />)} />
                        <Route path="/app/:tenantSlug/auth/callback" element={appRoute(<FoundingActivationGate><OAuthCallback /></FoundingActivationGate>)} />
                        <Route path="/app/:tenantSlug/auth/success" element={appRoute(<FoundingActivationGate><OAuthCallback /></FoundingActivationGate>)} />
                        <Route path="/app/:tenantSlug/integrations-hub" element={appRoute(<FoundingActivationGate><IntegrationsHub /></FoundingActivationGate>)} />
                        <Route path="/app/:tenantSlug/recoveries" element={appRoute(<Recoveries />)} />
                        <Route path="/app/:tenantSlug/discrepancies" element={appRoute(<Discrepancies />)} />
                        <Route path="/app/:tenantSlug/filing-pipeline" element={appRoute(<FilingPipeline />)} />
                        <Route path="/app/:tenantSlug/approved-reimbursements" element={appRoute(<ApprovedReimbursements />)} />
                        <Route path="/app/:tenantSlug/dispute-cases" element={appRoute(<DisputeCases />)} />
                        <Route path="/app/:tenantSlug/appeals" element={appRoute(<Appeals />)} />
                        <Route path="/app/:tenantSlug/cases/:caseId" element={appRoute(<CaseDetail />)} />
                        <Route path="/app/:tenantSlug/recoveries/:caseId" element={appRoute(<CaseDetail />)} />
                        <Route path="/app/:tenantSlug/resolve/:id" element={appRoute(<ResolveCase />)} />
                        <Route path="/app/:tenantSlug/history" element={appRoute(<Navigate to="../billing" replace />)} />
                        <Route path="/app/:tenantSlug/documents" element={appRoute(<EvidenceLocker />)} />
                        <Route path="/app/:tenantSlug/evidence-locker" element={appRoute(<EvidenceLocker />)} />
                        <Route path="/app/:tenantSlug/documents/:id" element={appRoute(<DocumentDetail />)} />
                        <Route path="/app/:tenantSlug/notifications" element={appRoute(<NotificationHub />)} />
                        <Route path="/app/:tenantSlug/settings" element={appRoute(<Settings />)} />
                        <Route path="/app/:tenantSlug/upcoming-payments" element={appRoute(<Navigate to="../billing" replace />)} />
                        <Route path="/app/:tenantSlug/reconnect-amazon" element={appRoute(<Navigate to="/audit" replace />)} />
                        <Route path="/app/:tenantSlug/connect-amazon" element={appRoute(<Navigate to="/audit" replace />)} />
                        <Route path="/app/:tenantSlug/integrations/reconnect/amazon" element={appRoute(<Navigate to="/audit" replace />)} />
                        <Route path="/app/:tenantSlug/billing" element={appRoute(<FoundingActivationGate><Billing /></FoundingActivationGate>)} />
                        <Route path="/app/:tenantSlug/recover-once/:engagementId" element={appRoute(<RecoverOnceEngagement />)} />
                        <Route path="/app/:tenantSlug/api-access" element={appRoute(<ApiAccess />)} />
                        <Route path="/app/:tenantSlug/help" element={appRoute(<Help />)} />
                        <Route path="/app/:tenantSlug/whats-new" element={appRoute(<WhatsNew />)} />
                        <Route path="/app/:tenantSlug/evidence-onboarding" element={appRoute(<FoundingActivationGate><EvidenceOnboarding /></FoundingActivationGate>)} />
                        <Route path="/app/:tenantSlug/evidence-search" element={appRoute(<EvidenceSearch />)} />
                        <Route path="/app/:tenantSlug/margin-board" element={appRoute(<MarginBoard />)} />
                        <Route path="/app/:tenantSlug/data-upload" element={appRoute(<FoundingActivationGate><DataUpload /></FoundingActivationGate>)} />
                        <Route path="/app/:tenantSlug/pricing/standard-agreement" element={appRoute(<StandardAgreement />)} />
                        <Route path="/app/:tenantSlug/pricing-adjust" element={appRoute(<PricingAdjust />)} />
                        <Route path="/app/:tenantSlug/admin" element={appRoute(<AdminOnly><Admin /></AdminOnly>)} />
                        <Route path="/app/:tenantSlug/admin/users-integrations" element={appRoute(<AdminOnly><AdminUsersAndIntegrations /></AdminOnly>)} />
                        <Route path="/app/:tenantSlug/admin/amazon-auth-test" element={appRoute(<AdminOnly><AmazonAuthTest /></AdminOnly>)} />
                        <Route path="/app/:tenantSlug/revenue-model" element={appRoute(<AdminOnly><RevenueModel /></AdminOnly>)} />
                        <Route path="/app/:tenantSlug/admin/revenue-model" element={appRoute(<AdminOnly><RevenueModel /></AdminOnly>)} />
                        <Route path="/app/:tenantSlug/admin/revenue" element={appRoute(<AdminOnly><AdminRevenue /></AdminOnly>)} />
                        <Route path="/app/:tenantSlug/admin/sales-leads" element={appRoute(<AdminOnly><SalesLeads /></AdminOnly>)} />
                        <Route path="/app/:tenantSlug/admin/queue" element={appRoute(<AdminOnly><QueueDashboard /></AdminOnly>)} />
                        <Route path="/app/:tenantSlug/admin/team" element={appRoute(<AdminOnly><TeamManagement /></AdminOnly>)} />
                        {/* LEGACY REDIRECTS */}
                        <Route path="/integrations-hub" element={<TenantRedirect />} />
                        <Route path="/cases/:caseId" element={<TenantRedirect preservePath />} />
                        <Route path="/recoveries/:caseId" element={<TenantRedirect preservePath />} />
                        <Route path="/recoveries" element={<TenantRedirect />} />
                        <Route path="/filing-pipeline" element={<TenantRedirect />} />
                        <Route path="/approved-reimbursements" element={<TenantRedirect targetPath="/approved-reimbursements" />} />
                        <Route path="/dispute-cases" element={<TenantRedirect />} />
                        <Route path="/appeals" element={<TenantRedirect />} />
                        <Route path="/settings" element={<TenantRedirect />} />
                        <Route path="/reconnect-amazon" element={<Navigate to="/audit" replace />} />
                        <Route path="/connect-amazon-account" element={<Navigate to="/audit" replace />} />
                        <Route path="/billing" element={<TenantRedirect />} />
                        <Route path="/history" element={<TenantRedirect targetPath="/billing" />} />
                        <Route path="/upcoming-payments" element={<TenantRedirect targetPath="/billing" />} />
                        <Route path="/admin/queue" element={<TenantRedirect />} />
                        <Route path="/admin/users-integrations" element={<TenantRedirect />} />
                        <Route path="/pricing-adjust" element={<TenantRedirect />} />
                        <Route path="*" element={<NotFound />} />
                        </Routes>
                        <RouteOverlays />
                      </Suspense>
                    </RouteErrorBoundary>
                  </SmoothScrollProvider>
                </NotificationsProvider>
              </TenantProvider>
            </CurrencyProvider>
          </TooltipProvider>
        </SessionProvider>
      </ThemeProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
