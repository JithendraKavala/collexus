-- Create external_accounts table for GitHub OAuth integration
CREATE TABLE IF NOT EXISTS external_accounts (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    provider VARCHAR(50) NOT NULL, -- 'GITHUB', 'GOOGLE', etc.
    provider_user_id VARCHAR(255) NOT NULL, -- GitHub user ID
    username VARCHAR(255) NOT NULL, -- GitHub username
    email VARCHAR(255),
    avatar_url TEXT,
    access_token_encrypted TEXT, -- Encrypted access token
    refresh_token_encrypted TEXT, -- Encrypted refresh token (if available)
    scopes TEXT[], -- Array of granted scopes
    linked_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_sync_at TIMESTAMP WITH TIME ZONE,
    revoked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign key constraint
    CONSTRAINT fk_external_accounts_user_id 
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    
    -- Unique constraint for provider + provider_user_id
    CONSTRAINT uk_external_accounts_provider_user 
        UNIQUE (provider, provider_user_id),
    
    -- Unique constraint for user + provider (one account per provider per user)
    CONSTRAINT uk_external_accounts_user_provider 
        UNIQUE (user_id, provider)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_external_accounts_user_id ON external_accounts(user_id);
CREATE INDEX IF NOT EXISTS idx_external_accounts_provider ON external_accounts(provider);
CREATE INDEX IF NOT EXISTS idx_external_accounts_username ON external_accounts(username);
CREATE INDEX IF NOT EXISTS idx_external_accounts_linked_at ON external_accounts(linked_at);

-- Add comments for documentation
COMMENT ON TABLE external_accounts IS 'Stores external OAuth account connections (GitHub, Google, etc.)';
COMMENT ON COLUMN external_accounts.provider IS 'OAuth provider name (GITHUB, GOOGLE, etc.)';
COMMENT ON COLUMN external_accounts.provider_user_id IS 'User ID from the external provider';
COMMENT ON COLUMN external_accounts.access_token_encrypted IS 'Encrypted OAuth access token';
COMMENT ON COLUMN external_accounts.scopes IS 'Array of OAuth scopes granted by the user';
COMMENT ON COLUMN external_accounts.revoked IS 'Whether the user has revoked access to this account';
