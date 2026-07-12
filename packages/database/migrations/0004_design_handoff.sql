CREATE TABLE design_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL,
  project_id uuid NOT NULL,
  source_version_ids jsonb NOT NULL CHECK (jsonb_typeof(source_version_ids) = 'array' AND jsonb_array_length(source_version_ids) > 0),
  intended_designer_id uuid NOT NULL,
  scope text NOT NULL CHECK (length(trim(scope)) > 0),
  protected_content jsonb,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'review', 'approved', 'frozen')),
  created_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid NOT NULL
);

CREATE TABLE design_briefs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  design_package_id uuid NOT NULL REFERENCES design_packages(id) ON DELETE RESTRICT,
  source_version_ids jsonb NOT NULL CHECK (jsonb_typeof(source_version_ids) = 'array' AND jsonb_array_length(source_version_ids) > 0),
  original_content jsonb NOT NULL,
  derived_summary text NOT NULL CHECK (length(trim(derived_summary)) > 0),
  open_questions jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(open_questions) = 'array'),
  ai_generated boolean NOT NULL DEFAULT true CHECK (ai_generated = true),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'review', 'approved', 'frozen')),
  created_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid NOT NULL
);

CREATE INDEX idx_design_packages_project ON design_packages(project_id);
CREATE INDEX idx_design_packages_workspace ON design_packages(workspace_id);
CREATE INDEX idx_design_briefs_package ON design_briefs(design_package_id);
