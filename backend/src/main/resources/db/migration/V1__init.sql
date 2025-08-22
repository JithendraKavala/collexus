-- V1__init.sql
-- Initial migration for Collexus backend

CREATE TABLE IF NOT EXISTS college_config (
  id              BIGSERIAL PRIMARY KEY,
  tenant_key      VARCHAR(64) NOT NULL UNIQUE,
  name            VARCHAR(200) NOT NULL,
  logo_url        TEXT,
  primary_color   VARCHAR(16) DEFAULT '#0ea5e9',
  domain          VARCHAR(255),
  theme           JSONB DEFAULT '{}'::jsonb,
  created_at      TIMESTAMPTZ DEFAULT now(),
  updated_at      TIMESTAMPTZ DEFAULT now()
);

-- Create index on tenant_key for fast lookups
CREATE INDEX IF NOT EXISTS idx_college_config_tenant_key ON college_config(tenant_key);
CREATE INDEX IF NOT EXISTS idx_college_config_domain ON college_config(domain);

-- Insert seed data for demo tenant
INSERT INTO college_config (tenant_key, name, logo_url, primary_color, domain, theme)
VALUES ('demo', 'Collexus Demo College', NULL, '#0ea5e9', NULL, '{}'::jsonb)
ON CONFLICT (tenant_key) DO NOTHING;

-- Add comment to table
COMMENT ON TABLE college_config IS 'College branding and configuration data';
COMMENT ON COLUMN college_config.tenant_key IS 'Unique identifier for the college tenant';
COMMENT ON COLUMN college_config.primary_color IS 'Primary brand color in hex format';
COMMENT ON COLUMN college_config.theme IS 'JSON configuration for advanced theming';


