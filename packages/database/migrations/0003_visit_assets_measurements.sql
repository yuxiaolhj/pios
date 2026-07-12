CREATE TABLE digital_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL,
  asset_class text NOT NULL,
  status text NOT NULL DEFAULT 'registered',
  created_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid NOT NULL
);

CREATE TABLE asset_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  asset_id uuid NOT NULL REFERENCES digital_assets(id) ON DELETE RESTRICT,
  version_number integer NOT NULL CHECK (version_number > 0),
  storage_key text NOT NULL,
  content_hash text,
  mime_type text NOT NULL,
  byte_size bigint,
  created_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid NOT NULL,
  UNIQUE (asset_id, version_number)
);

CREATE TABLE visit_assets (
  visit_id uuid NOT NULL REFERENCES visits(id) ON DELETE RESTRICT,
  asset_version_id uuid NOT NULL REFERENCES asset_versions(id) ON DELETE RESTRICT,
  role text NOT NULL DEFAULT 'site_photo',
  PRIMARY KEY (visit_id, asset_version_id)
);

CREATE TABLE visit_measurements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visit_id uuid NOT NULL REFERENCES visits(id) ON DELETE RESTRICT,
  target_ref text NOT NULL,
  value numeric NOT NULL,
  unit text NOT NULL,
  method text NOT NULL,
  confidence text NOT NULL DEFAULT 'observed',
  created_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid NOT NULL
);

CREATE INDEX idx_visit_assets_visit ON visit_assets(visit_id);
CREATE INDEX idx_visit_measurements_visit ON visit_measurements(visit_id);
