# Research log

Judgement calls, numbered S001, S002… Same style as the thesis decision log: what was decided, why, and what it affects.

## S001 — How raw Sayari responses are stored (2026-12-02)
The agent receives Sayari MCP responses in conversation, not as files. "Raw" responses are therefore saved to `research/private/` as faithful transcriptions of the fields used (IDs, names, relationships, %, dates, record IDs, flags), one file per module/group. Nothing under `research/private/` is committed (git-ignored before the first commit).

## S002 — Workspace (2026-12-02)
Repo cloned to `~/Desktop/Thesis-Sayari/` per the build prompt. The prompt file itself lives at `~/Thesis-Sayari/` (inside the home-directory git repo); it is read from there and not copied into this public repo.
