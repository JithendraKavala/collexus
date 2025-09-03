-- Projects Module Database Schema
-- This migration creates all tables needed for the projects module

-- External accounts for GitHub integration
CREATE TABLE external_account (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    provider VARCHAR(20) NOT NULL CHECK (provider IN ('GITHUB')),
    provider_user_id VARCHAR(100) NOT NULL,
    username VARCHAR(100) NOT NULL,
    avatar_url TEXT,
    access_token_encrypted TEXT,
    scopes TEXT[],
    linked_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_sync_at TIMESTAMP WITH TIME ZONE,
    revoked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(provider, user_id)
);

-- GitHub repository snapshots for caching
CREATE TABLE github_repo_snapshot (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    repo_full_name VARCHAR(200) NOT NULL,
    stars INTEGER DEFAULT 0,
    forks INTEGER DEFAULT 0,
    watchers INTEGER DEFAULT 0,
    primary_language VARCHAR(50),
    topics TEXT[],
    last_pushed_at TIMESTAMP WITH TIME ZONE,
    fetched_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, repo_full_name)
);

-- Main projects table
CREATE TABLE project (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_key VARCHAR(50) NOT NULL DEFAULT 'default',
    owner_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    slug VARCHAR(200) NOT NULL,
    source_type VARCHAR(20) NOT NULL CHECK (source_type IN ('GITHUB', 'MANUAL')),
    title VARCHAR(200) NOT NULL,
    short_desc VARCHAR(200),
    desc_markdown TEXT,
    cover_url TEXT,
    gallery_json JSONB DEFAULT '[]'::jsonb,
    repo_full_name VARCHAR(200), -- e.g., user/repo
    repo_url TEXT,
    default_branch VARCHAR(100) DEFAULT 'main',
    live_url TEXT,
    tags TEXT[] DEFAULT '{}',
    visibility VARCHAR(20) DEFAULT 'PUBLIC' CHECK (visibility IN ('PUBLIC', 'PRIVATE')),
    pinned_on_profile BOOLEAN DEFAULT FALSE,
    featured BOOLEAN DEFAULT FALSE,
    status VARCHAR(20) DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'ACTIVE', 'ARCHIVED')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(tenant_key, slug)
);

-- Project collaborators
CREATE TABLE project_collaborator (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role VARCHAR(30) NOT NULL CHECK (role IN ('OWNER', 'STUDENT_COLLABORATOR', 'TEACHER_MENTOR')),
    added_by UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(project_id, user_id)
);

-- Project comments
CREATE TABLE project_comment (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    parent_id UUID REFERENCES project_comment(id) ON DELETE CASCADE,
    body TEXT NOT NULL CHECK (length(body) >= 2 AND length(body) <= 2000),
    soft_delete BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Project likes
CREATE TABLE project_like (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(project_id, user_id)
);

-- Notifications
CREATE TABLE notification (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL,
    payload_json JSONB NOT NULL,
    read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_external_account_user_id ON external_account(user_id);
CREATE INDEX idx_external_account_provider ON external_account(provider);
CREATE INDEX idx_github_repo_snapshot_user_id ON github_repo_snapshot(user_id);
CREATE INDEX idx_github_repo_snapshot_repo_name ON github_repo_snapshot(repo_full_name);
CREATE INDEX idx_project_owner ON project(owner_user_id);
CREATE INDEX idx_project_tenant ON project(tenant_key);
CREATE INDEX idx_project_status ON project(status);
CREATE INDEX idx_project_visibility ON project(visibility);
CREATE INDEX idx_project_featured ON project(featured);
CREATE INDEX idx_project_pinned ON project(pinned_on_profile);
CREATE INDEX idx_project_created_at ON project(created_at);
CREATE INDEX idx_project_updated_at ON project(updated_at);
CREATE INDEX idx_project_collaborator_project ON project_collaborator(project_id);
CREATE INDEX idx_project_collaborator_user ON project_collaborator(user_id);
CREATE INDEX idx_project_comment_project ON project_comment(project_id);
CREATE INDEX idx_project_comment_created_at ON project_comment(created_at);
CREATE INDEX idx_project_comment_parent ON project_comment(parent_id);
CREATE INDEX idx_project_like_project ON project_like(project_id);
CREATE INDEX idx_project_like_user ON project_like(user_id);
CREATE INDEX idx_notification_user ON notification(user_id);
CREATE INDEX idx_notification_read ON notification(read);
CREATE INDEX idx_notification_created_at ON notification(created_at);

-- Full-text search indexes
CREATE INDEX idx_project_title_search ON project USING gin(to_tsvector('english', title));
CREATE INDEX idx_project_desc_search ON project USING gin(to_tsvector('english', coalesce(short_desc, '')));
CREATE INDEX idx_project_tags_search ON project USING gin(tags);

-- Functions for updating timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_external_account_updated_at BEFORE UPDATE ON external_account FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_project_updated_at BEFORE UPDATE ON project FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_project_comment_updated_at BEFORE UPDATE ON project_comment FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to generate project slug
CREATE OR REPLACE FUNCTION generate_project_slug(title TEXT, tenant_key TEXT DEFAULT 'default')
RETURNS TEXT AS $$
DECLARE
    base_slug TEXT;
    final_slug TEXT;
    counter INTEGER := 1;
BEGIN
    -- Convert title to slug format
    base_slug := lower(regexp_replace(title, '[^a-zA-Z0-9\s]', '', 'g'));
    base_slug := regexp_replace(base_slug, '\s+', '-', 'g');
    base_slug := trim(both '-' from base_slug);
    
    -- Limit length
    IF length(base_slug) > 50 THEN
        base_slug := left(base_slug, 50);
        base_slug := trim(both '-' from base_slug);
    END IF;
    
    final_slug := base_slug;
    
    -- Check for uniqueness and add counter if needed
    WHILE EXISTS (SELECT 1 FROM project WHERE slug = final_slug AND tenant_key = generate_project_slug.tenant_key) LOOP
        final_slug := base_slug || '-' || counter;
        counter := counter + 1;
    END LOOP;
    
    RETURN final_slug;
END;
$$ LANGUAGE plpgsql;

-- Function to get user's highest role for badge display
CREATE OR REPLACE FUNCTION get_user_role_badge(user_id UUID)
RETURNS TEXT AS $$
DECLARE
    user_role TEXT;
BEGIN
    SELECT 
        CASE 
            WHEN EXISTS (SELECT 1 FROM users WHERE id = user_id AND role = 'ADMIN') THEN 'Admin'
            WHEN EXISTS (SELECT 1 FROM users WHERE id = user_id AND role = 'TEACHER') THEN 'Faculty'
            WHEN EXISTS (SELECT 1 FROM users WHERE id = user_id AND role = 'STUDENT') THEN 'Student'
            ELSE 'User'
        END
    INTO user_role;
    
    RETURN user_role;
END;
$$ LANGUAGE plpgsql;

-- Function to get project stats (likes, comments count)
CREATE OR REPLACE FUNCTION get_project_stats(project_id UUID)
RETURNS JSONB AS $$
DECLARE
    likes_count INTEGER;
    comments_count INTEGER;
    result JSONB;
BEGIN
    SELECT COUNT(*) INTO likes_count FROM project_like WHERE project_id = get_project_stats.project_id;
    SELECT COUNT(*) INTO comments_count FROM project_comment WHERE project_id = get_project_stats.project_id AND soft_delete = FALSE;
    
    result := jsonb_build_object(
        'likes_count', likes_count,
        'comments_count', comments_count
    );
    
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Insert default tenant if not exists
INSERT INTO tenant (key, name, description) 
VALUES ('default', 'Default Tenant', 'Default tenant for projects')
ON CONFLICT (key) DO NOTHING;
