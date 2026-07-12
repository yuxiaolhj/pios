export function resolveException(
  snapshot: Record<string, unknown>,
  exceptionIndex: number,
  resolution: { actorId: string; reason: string },
) {
  const source = snapshot as {
    manifestItems?: unknown[];
    exceptions?: Array<Record<string, unknown>>;
  };
  const exceptions = [...(source.exceptions ?? [])];
  const target = exceptions[exceptionIndex];
  if (!target) throw new Error('EXCEPTION_NOT_FOUND');

  exceptions[exceptionIndex] = {
    ...target,
    severity: 'resolved',
    resolvedBy: resolution.actorId,
    resolvedAt: new Date().toISOString(),
    resolutionReason: resolution.reason,
  };

  return {
    ...snapshot,
    exceptions,
    amendment: {
      type: 'exception_resolution',
      actorId: resolution.actorId,
      reason: resolution.reason,
      createdAt: new Date().toISOString(),
    },
  };
}
