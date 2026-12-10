# Project instructions: MediaTracker: cloud-sync-auth

Inherit root AGENTS.md project rules. Routing owner: cloud-sync-auth. Relevant tests: tests/cloud-media-v2-sync-manager.test.ts, tests/native-backend-foundation.test.ts, tests/native-auth-boundary.test.ts, tests/native-postgres-pool.test.ts, tests/native-postgres-live.integration.test.ts, tests/native-release-policy.test.mjs, tests/native-auth-browser-adapter.test.ts, tests/native-cloud-domain.test.ts, tests/native-migrations.test.mjs, tests/native-remaining-domains.test.ts, tests/native-filesystem.test.ts, tests/native-asset-workflow.test.ts, tests/native-domain-schema.test.mjs, tests/native-privacy-ops.test.mjs. These paths are repository-relative; resolve them from the repository root.

## Critical rules

- `cloud-authorization-boundary` (`supabase/**`, error): Preserve owner authorization/RLS, revision/idempotency/tombstone contracts and immutable event behavior; production migrations require explicit target and rollback acceptance.
