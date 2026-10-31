# Project instructions: MediaTracker

Görevle ilgili kaynaklardan başla, mevcut mimariyi ve kullanıcı değişikliklerini koru.
Yalnız hızlı, yerel ve hedefli doğrulama yap; çalıştırılmayan kontrolleri belirt.
Kullanıcı istemedikçe commit/push veya harici mutation yapma.

## Critical rules

- `cloud-authorization-boundary` (`supabase/**`, error): Preserve owner authorization/RLS, revision/idempotency/tombstone contracts and immutable event behavior; production migrations require explicit target and rollback acceptance.
- `deterministic-recommendation-authority` (`features/recommendations/**`, error): Recommendation V2 owns candidate identity, eligibility and final deterministic ranking; research and LLM output cannot invent candidates or override hard constraints.
- `grounded-research-security` (`features/recommendations/research/**`, error): Keep exact identity/revision-bound provenance, validated source/URL/network boundaries, bounded inputs and fail-closed public citations; missing evidence is not absence.
- `installed-nextjs-guidance` (`**`, error): Before framework-specific changes read the relevant installed guide in node_modules/next/dist/docs and heed deprecation notices.
- `owner-local-first-integrity` (`lib/**`, error): Preserve guest/user owner isolation, stale async guards and verified local mutations when optional cloud side effects fail.
- `server-provider-gates` (`app/api/**`, error): Enforce server-verified authorization and fail-closed provider/research capability gates; do not expose service-role or provider credentials.
