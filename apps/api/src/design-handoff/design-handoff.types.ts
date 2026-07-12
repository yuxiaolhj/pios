export type DesignPackage = {
  id: string;
  workspaceId: string;
  projectId: string;
  sourceVersionIds: string[];
  intendedDesignerId: string;
  scope: string;
  protectedContent: unknown;
  status: string;
  createdAt: string;
  createdBy: string;
};

export type DesignBrief = {
  id: string;
  designPackageId: string;
  sourceVersionIds: string[];
  originalContent: unknown;
  derivedSummary: string;
  openQuestions: string[];
  aiGenerated: true;
  status: string;
  createdAt: string;
  createdBy: string;
};
