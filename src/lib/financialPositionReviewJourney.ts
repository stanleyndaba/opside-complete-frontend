export const FINANCIAL_POSITION_REVIEW_STATUSES = [
  'payment_pending',
  'payment_received',
  'payment_exception',
  'scope_pending',
  'scope_confirmed',
  'records_requested',
  'intake_submitted',
  'upload_opened',
  'upload_confirmed',
  'records_received',
  'records_checked',
  'more_records_requested',
  'on_hold',
  'review_in_progress',
  'position_ready',
  'final_payment_requested',
  'final_payment_received',
  'delivered',
  'closed',
  'extended',
  'cancelled',
] as const;

export type FinancialPositionReviewStatus = typeof FINANCIAL_POSITION_REVIEW_STATUSES[number];

export type PersistedSellerIntakeStatus =
  | 'upload_opened'
  | 'upload_confirmed'
  | 'files_received_verified';

type StatusPresentation = {
  label: string;
  detail: string;
  nextAction: string;
  tone: 'neutral' | 'active' | 'success' | 'attention';
};

export const STATUS_PRESENTATION: Record<FinancialPositionReviewStatus, StatusPresentation> = {
  payment_pending: { label: 'Payment pending', detail: 'The commercial start has not been confirmed.', nextAction: 'Confirm the Paystack or agreed payment reference.', tone: 'attention' },
  payment_received: { label: 'Payment received', detail: 'The initial payment is recorded.', nextAction: 'Confirm the defined review scope.', tone: 'success' },
  payment_exception: { label: 'Payment exception', detail: 'Payment or reference matching needs attention.', nextAction: 'Resolve the payment record before work begins.', tone: 'attention' },
  scope_pending: { label: 'Scope pending', detail: 'The account, marketplace, entity, period or question is incomplete.', nextAction: 'Confirm the one-question review boundary.', tone: 'attention' },
  scope_confirmed: { label: 'Scope confirmed', detail: 'The review boundary is defined.', nextAction: 'Send the records request and upload link.', tone: 'success' },
  records_requested: { label: 'Records requested', detail: 'The customer has been given the required handoff instructions.', nextAction: 'Wait for the upload or follow up on the request.', tone: 'active' },
  intake_submitted: { label: 'Intake submitted', detail: 'Customer details are recorded and the handoff can be opened.', nextAction: 'Confirm that the upload request was opened.', tone: 'active' },
  upload_opened: { label: 'Upload opened', detail: 'The customer opened the external Dropbox request.', nextAction: 'Wait for the upload confirmation, then check Dropbox.', tone: 'active' },
  upload_confirmed: { label: 'Customer says uploaded', detail: 'The customer marked the submission complete. Receipt is not verified.', nextAction: 'Check Dropbox and match the files to the intake.', tone: 'attention' },
  records_received: { label: 'Records received', detail: 'The submission is matched to the customer and scope.', nextAction: 'Check source coverage, period and contradictions.', tone: 'active' },
  records_checked: { label: 'Records checked', detail: 'Usable sources, gaps and contradictions are documented.', nextAction: 'Start the read-only review or request the missing evidence.', tone: 'success' },
  more_records_requested: { label: 'More records requested', detail: 'The first submission does not establish the position completely.', nextAction: 'Track the outstanding request and dependency.', tone: 'attention' },
  on_hold: { label: 'On hold', detail: 'The review cannot proceed until a named dependency is resolved.', nextAction: 'Record the dependency, owner and follow-up date.', tone: 'attention' },
  review_in_progress: { label: 'Review in progress', detail: 'The agreed read-only examination is underway.', nextAction: 'Complete the evidence position and record qualifications.', tone: 'active' },
  position_ready: { label: 'Position ready', detail: 'The Financial Position Brief is complete and quality-checked.', nextAction: 'Prepare delivery and the remaining-payment request.', tone: 'success' },
  final_payment_requested: { label: 'Final payment requested', detail: 'The remaining balance was requested with the delivery notice.', nextAction: 'Track payment or record an agreed payment exception.', tone: 'active' },
  final_payment_received: { label: 'Final payment received', detail: 'The remaining balance is recorded.', nextAction: 'Confirm delivery and close the engagement.', tone: 'success' },
  delivered: { label: 'Delivered', detail: 'The brief and supporting evidence were sent through the agreed channel.', nextAction: 'Confirm receipt and record the customer decision.', tone: 'success' },
  closed: { label: 'Closed', detail: 'The defined engagement has been completed.', nextAction: 'Archive the evidence and any payment references.', tone: 'success' },
  extended: { label: 'Extended', detail: 'Additional work has been separately scoped and approved.', nextAction: 'Open the new scope and keep it separate from the original review.', tone: 'active' },
  cancelled: { label: 'Cancelled', detail: 'The engagement will not proceed or continue within the current scope.', nextAction: 'Record the reason, payment treatment and retention decision.', tone: 'neutral' },
};

export function mapPersistedIntakeStatus(status?: string | null): FinancialPositionReviewStatus {
  switch (status) {
    case 'upload_opened':
      return 'upload_opened';
    case 'upload_confirmed':
      return 'upload_confirmed';
    case 'files_received_verified':
      return 'records_checked';
    default:
      return 'intake_submitted';
  }
}

export function getStatusPresentation(status?: string | null): StatusPresentation {
  return STATUS_PRESENTATION[mapPersistedIntakeStatus(status)];
}
