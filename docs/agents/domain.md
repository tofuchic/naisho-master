# Domain Docs

How engineering skills should consume this repo's domain documentation.

## Before exploring

- Read `GLOSSARY.md` at the repository root if it exists.
- Read `GLOSSARY-MAP.md` if it exists; follow it to relevant context glossaries.
- Read relevant decisions in `docs/adr/`.
- If a referenced file does not exist, proceed without treating its absence as a blocker.

## Layout

This is a single-context repository. Domain documentation belongs in the root `GLOSSARY.md` and system-level decisions belong in `docs/adr/`.

## Vocabulary and decisions

Use domain terms as defined in the glossary. If a needed term is missing, note the gap rather than silently inventing inconsistent terminology.

If work conflicts with an existing ADR, identify the conflict explicitly rather than silently overriding the decision.
