export const visualizationJobStates = [
  'draft',
  'queued',
  'running',
  'generated',
  'checking',
  'review',
  'approved',
  'failed',
  'needs_correction',
  'rejected',
] as const;

export type VisualizationJobState = (typeof visualizationJobStates)[number];

const transitions: Record<VisualizationJobState, readonly VisualizationJobState[]> = {
  draft: ['queued'],
  queued: ['running', 'failed'],
  running: ['generated', 'failed'],
  generated: ['checking', 'failed'],
  checking: ['review', 'needs_correction', 'failed'],
  review: ['approved', 'rejected', 'needs_correction'],
  approved: [],
  failed: ['queued'],
  needs_correction: ['queued', 'rejected'],
  rejected: ['queued'],
};

export function canTransitionVisualizationJob(
  from: VisualizationJobState,
  to: VisualizationJobState,
): boolean {
  return transitions[from].includes(to);
}

export function transitionVisualizationJob(
  from: VisualizationJobState,
  to: VisualizationJobState,
): VisualizationJobState {
  if (!canTransitionVisualizationJob(from, to)) {
    throw new Error(`INVALID_VISUALIZATION_JOB_TRANSITION:${from}->${to}`);
  }
  return to;
}

export function visualizationJobTransitions(
  state: VisualizationJobState,
): readonly VisualizationJobState[] {
  return transitions[state];
}
