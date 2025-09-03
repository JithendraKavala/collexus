# Frontend Reset Guide

If you encounter issues removing the frontend directory due to git submodule artifacts, run these commands:

## Clean Git Submodule Artifacts

```bash
# Remove from git cache
git rm --cached frontend

# Remove .gitmodules entry if it exists
# Edit .gitmodules file and remove any frontend-related entries

# Remove the directory forcefully
rm -rf frontend

# Clean up any remaining git references
git config --remove-section submodule.frontend 2>/dev/null || true
```

## Alternative Force Remove

If the above doesn't work, try:

```bash
# Find and kill any processes using frontend files
lsof +D frontend/ 2>/dev/null | awk 'NR>1 {print $2}' | xargs kill -9 2>/dev/null || true

# Force remove with find
find frontend -type f -exec rm -f {} + 2>/dev/null || true
find frontend -type d -exec rmdir {} + 2>/dev/null || true

# Final cleanup
rm -rf frontend
```

## Verify Clean State

```bash
# Check if frontend is completely removed
ls -la | grep frontend

# Should return nothing if successful
```

