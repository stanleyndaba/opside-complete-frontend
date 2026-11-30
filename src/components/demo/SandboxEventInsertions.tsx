import type { ReactNode } from "react";
import EvidenceRequired from "@/pages/EvidenceRequired";
import {
  AmazonCorrespondenceStage,
  ArtifactAnalysisStage,
  AuditFindingsStage,
  EvidenceIntakeStage,
  EvidenceMatchStage,
  EvidenceRegisterStage,
  IssuesFoundStage,
  ReconciledAnomalies,
  __previewRecords,
} from "@/pages/DuplicatePipelinePreview";
import {
  FinancialAnalysisWorkspace,
  FinancialResolutionWorkflow,
} from "@/pages/Routine";
import { ReportGenerationStage } from "@/components/report-generation";

function DirectSandboxEvent({ children }: { children: ReactNode }) {
  return <section className="mt-7 border-t border-[#E4E4E4] pt-6" aria-label="Direct sandbox event insertion">{children}</section>;
}

export function SceneTwoSandboxEvents() {
  return (
    <DirectSandboxEvent>
      <EvidenceRequired showSearch={false} showSidebar={false} flat />
    </DirectSandboxEvent>
  );
}

export function SceneThreeSandboxEvents() {
  return (
    <DirectSandboxEvent>
      <EvidenceIntakeStage stage="documents" />
      <EvidenceRegisterStage />
      <EvidenceMatchStage />
      <ArtifactAnalysisStage onComplete={() => undefined} />
    </DirectSandboxEvent>
  );
}

export function SceneFourSandboxEvents() {
  return (
    <DirectSandboxEvent>
      <AuditFindingsStage onComplete={() => undefined} />
      <IssuesFoundStage onComplete={() => undefined} />
    </DirectSandboxEvent>
  );
}

export function SceneFiveSandboxEvents() {
  return (
    <DirectSandboxEvent>
      <FinancialAnalysisWorkspace reduceMotion={false} />
    </DirectSandboxEvent>
  );
}

export function SceneSixSandboxEvents() {
  return (
    <DirectSandboxEvent>
      <FinancialResolutionWorkflow />
    </DirectSandboxEvent>
  );
}

export function SceneEightSandboxEvents() {
  return (
    <DirectSandboxEvent>
      <AmazonCorrespondenceStage />
      <ReconciledAnomalies cards={__previewRecords} />
    </DirectSandboxEvent>
  );
}

export function SceneNineSandboxEvents() {
  return (
    <DirectSandboxEvent>
      <ReportGenerationStage onComplete={() => undefined} />
    </DirectSandboxEvent>
  );
}
