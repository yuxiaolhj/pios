export type PackageValidationResult = {
  valid: boolean;
  findings: Array<{ code: string; severity: 'blocking' | 'warning'; message: string }>;
};

export function validatePackageSnapshot(snapshot: Record<string, unknown>): PackageValidationResult {
  const source = snapshot as {
    manifestItems?: unknown[];
    exceptions?: Array<{ severity?: string; description?: string }>;
  };
  const findings: PackageValidationResult['findings'] = [];
  if (!source.manifestItems?.length) {
    findings.push({ code: 'MANIFEST_ITEMS_REQUIRED', severity: 'blocking', message: 'At least one manifest item is required.' });
  }
  for (const exception of source.exceptions ?? []) {
    if (exception.severity === 'blocking') {
      findings.push({
        code: 'BLOCKING_EXCEPTION_UNRESOLVED',
        severity: 'blocking',
        message: exception.description ?? 'A blocking exception remains unresolved.',
      });
    }
  }
  return { valid: !findings.some((finding) => finding.severity === 'blocking'), findings };
}
