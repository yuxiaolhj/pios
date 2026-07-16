CREATE TABLE visualization_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL,
  project_id uuid NOT NULL,
  status text NOT NULL DEFAULT 'draft' CHECK (
    status IN (
      'draft',
      'queued',
      'running',
      'generated',
      'checking',
      'review',
      'approved',
      'failed',
      'needs_correction',
      'rejected'
    )
  ),
  input_provenance jsonb NOT NULL CHECK (jsonb_typeof(input_provenance) = 'object'),
  parameters jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(parameters) = 'object'),
  provider text,
  provider_model text,
  provider_request_id text,
  derived_asset_uri text,
  confidence numeric CHECK (confidence IS NULL OR (confidence >= 0 AND confidence <= 1)),
  quality_gates jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(quality_gates) = 'array'),
  failure jsonb CHECK (failure IS NULL OR jsonb_typeof(failure) = 'object'),
  created_by uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_visualization_jobs_project ON visualization_jobs(project_id);
CREATE INDEX idx_visualization_jobs_workspace ON visualization_jobs(workspace_id);
CREATE INDEX idx_visualization_jobs_status ON visualization_jobs(status);
