import {
  canTransitionVisualizationJob,
  transitionVisualizationJob,
  visualizationJobTransitions,
} from './visualization-job';

describe('visualization job state machine', () => {
  it('allows the controlled preview lifecycle', () => {
    expect(transitionVisualizationJob('draft', 'queued')).toBe('queued');
    expect(transitionVisualizationJob('queued', 'running')).toBe('running');
    expect(transitionVisualizationJob('running', 'generated')).toBe('generated');
    expect(transitionVisualizationJob('generated', 'checking')).toBe('checking');
    expect(transitionVisualizationJob('checking', 'review')).toBe('review');
    expect(transitionVisualizationJob('review', 'approved')).toBe('approved');
  });

  it('keeps failed and uncertain outputs out of approval', () => {
    expect(canTransitionVisualizationJob('failed', 'approved')).toBe(false);
    expect(canTransitionVisualizationJob('needs_correction', 'approved')).toBe(false);
    expect(canTransitionVisualizationJob('rejected', 'approved')).toBe(false);
    expect(() => transitionVisualizationJob('review', 'approved')).not.toThrow();
  });

  it('supports retry without overwriting the previous output state', () => {
    expect(transitionVisualizationJob('failed', 'queued')).toBe('queued');
    expect(transitionVisualizationJob('needs_correction', 'queued')).toBe('queued');
    expect(transitionVisualizationJob('rejected', 'queued')).toBe('queued');
  });

  it('rejects illegal transitions and exposes the next allowed states', () => {
    expect(() => transitionVisualizationJob('draft', 'approved')).toThrow(
      'INVALID_VISUALIZATION_JOB_TRANSITION:draft->approved',
    );
    expect(visualizationJobTransitions('approved')).toEqual([]);
    expect(visualizationJobTransitions('checking')).toEqual([
      'review',
      'needs_correction',
      'failed',
    ]);
  });
});
