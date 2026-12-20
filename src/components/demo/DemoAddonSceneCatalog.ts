export type AddonSceneId =
  | "evidence-analysis"
  | "audit-findings"
  | "activity-queue"
  | "create-routine"
  | "investigation-basis"
  | "routine-plan"
  | "all-routines"
  | "implementing-routine"
  | "proof-required"
  | "evidence-required"
  | "analysis-workspace"
  | "building-controls"
  | "reconciled-outcome"
  | "recovery-position"
  | "erp-systems";

export const addonSceneLabels: Record<AddonSceneId, string> = {
  "evidence-analysis": "Evidence analysis",
  "audit-findings": "Audit findings",
  "activity-queue": "Activity Queue",
  "create-routine": "Create Routine",
  "investigation-basis": "Investigation Basis",
  "routine-plan": "Routine Plan",
  "all-routines": "All Routines",
  "implementing-routine": "Implementing routine",
  "proof-required": "Proof required",
  "evidence-required": "Evidence Required",
  "analysis-workspace": "Analysis Workspace",
  "building-controls": "Building Controls",
  "reconciled-outcome": "Reconciled outcome",
  "recovery-position": "Recovery position",
  "erp-systems": "ERP systems",
};
