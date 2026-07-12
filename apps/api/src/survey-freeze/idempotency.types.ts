export interface IdempotencyRecord {
  workspaceId: string;
  actorId: string;
  key: string;
  requestHash: string;
  commandName: string;
  responseStatus: number;
  responseBody: unknown;
}
