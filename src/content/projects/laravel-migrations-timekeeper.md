---
title: laravel-migrations-timekeeper
kind: GitHub Action
order: 1
featured: true
summary: GitHub Action that fails a PR when a new Laravel migration is older than what's already on main.
tags: [Shell, GitHub Actions, Laravel]
links:
  - label: Source
    href: https://github.com/ankr/laravel-migrations-timekeeper
snippet:
  lang: yaml
  file: .github/workflows/migrations.yml
  code: |
    jobs:
      check-migrations:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v4
            with:
              fetch-depth: 0
          - uses: ankr/laravel-migrations-timekeeper@v1
            with:
              base_branch: main
---

Makes sure new Laravel migrations don't travel back in time. When two branches
add migrations in parallel, the one merged last can end up with an _older_
timestamp than what's already on `main`, and run in the wrong order. This
action compares against the base branch and fails the pull request before that
ever reaches production.
