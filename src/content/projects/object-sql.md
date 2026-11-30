---
title: object-sql.js
kind: JavaScript library
order: 2
featured: true
summary: Query plain JavaScript objects with a SQL-like, chainable API.
tags: [JavaScript, Jasmine]
links:
  - label: Docs
    href: https://ankr.dk/object-sql.js/
  - label: Source
    href: https://github.com/ankr/object-sql.js
snippet:
  lang: js
  file: query.js
  code: |
    const users = [
      { name: 'Alice', age: 35 },
      { name: 'Bob', age: 25 },
      { name: 'Charlie', age: 30 },
    ];

    q()
      .select((u) => u.name)
      .from(users)
      .where((u) => u.age >= 30)
      .execute();
    // ['Alice', 'Charlie']
---

Query plain JavaScript arrays and objects with a SQL-like, chainable API:
`select`, `from`, `where`, `group`, `having`, `order`, plus joins across
multiple sources. Started life as a solution to a Codewars kata and grew into a
fully tested library with its own documentation site.
