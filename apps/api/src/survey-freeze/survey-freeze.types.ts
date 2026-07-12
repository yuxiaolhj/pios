export type PackageVersionStatus = 'draft' | 'review' | 'approved' | 'frozen';

export interface SurveyActivity {
  id: string;
  projectId: string;
  purpose: string;
  status: 'planned' | 'in_progress' | 'ready_for_review' | 'completed' | 'cancelled';
  ownerId: string;
}

export interface Visit {
  id: string;
  surveyActivityId: string;
  recorderId: string;
  occurredAt: string;
  notes?: string;
}

export interface PackageVersion {
  id: string;
  packageId: string;
  versionNumber: number;
  status: PackageVersionStatus;
  manifestHash: string;
  sourceSnapshot: Record<string, unknown>;
}

export interface FreezeRecord {
  id: string;
  packageVersionId: string;
  actorId: string;
  reason: string;
  frozenAt: string;
}
