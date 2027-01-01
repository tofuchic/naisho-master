# Issue tracker: GitHub

Issues and specs for this repo live as GitHub issues. Use the `gh` CLI for all operations.

## Conventions

- Create issues with `gh issue create --title "..." --body "..."`.
- Read issues with `gh issue view <number>`.
- List issues with `gh issue list`, using appropriate state and label filters.
- Comment with `gh issue comment <number> --body "..."`.
- Apply or remove labels with `gh issue edit <number> --add-label "..."` or `--remove-label "..."`.
- Close an issue only after posting the resolution or explanation.

Infer the repository from `git remote -v`; `gh` normally resolves it automatically from this clone. File issues only in `tofuchic/naisho-master`, not in the upstream skills repository.

## Pull requests as a triage surface

**PRs as a request surface: no.** External pull requests are not treated as feature requests by default.

## When a skill says "publish to the issue tracker"

Create a GitHub issue.
