# SQL Foundations

[Open the course](https://snowwulf96.github.io/sql-basics/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

Query correctly: joins, aggregations, subqueries, CTEs, windows, and procedure concepts.

30 lessons across 9 modules. Each lesson includes a core explanation, a worked example, an exercise, hints, a solution, and a quiz. The course also has a searchable reference, downloads, and browser-local progress.

## Learning path

You can start with this course. See the hub for suggested routes.

| Module | Topic | Lessons | Coverage |
| --- | --- | --- | --- |
| 1 | Read your first tables | 3 | SELECT: ask for named columns; WHERE: select the right population; ORDER BY and stable top-N results |
| 2 | Values, expressions, and missing data | 3 | NULL is unknown, not zero; CASE: describe a business rule; Types, division, and explicit rounding |
| 3 | Join related tables | 3 | INNER and LEFT JOIN; One-to-many joins and repeated totals; Self joins and meaningful aliases |
| 4 | Summarise without losing meaning | 3 | GROUP BY and HAVING; Conditional counts and sums; Counts, averages, and honest ratios |
| 5 | Ask a question inside a question | 3 | Use a scalar subquery; EXISTS and the NULL trap in NOT IN; A benchmark for each outer row |
| 6 | Build a query in named stages | 3 | Name intermediate results with WITH; Pre-aggregate two child tables; Follow a hierarchy with recursion |
| 7 | Keep detail and add analytical context | 4 | RANK, DENSE_RANK, and ties; ROW_NUMBER: latest row per group; Window frames and running totals; LAG and period-to-period comparisons |
| 8 | Change data deliberately | 5 | INSERT with explicit columns and constraints; DELETE only the intended records; INSERT, UPDATE, DELETE, and verification; Bind values instead of assembling SQL; Commit or roll back a complete change |
| 9 | Stored procedures and server-side work | 3 | What a stored procedure is; Parameters, function results, and caller contracts; Errors and atomic business operations |

## Practice environment

Browser exercises run locally in a pinned Pyodide 0.27.7 Python runtime, with SQLite when needed. They do not connect to a production database or cloud account. SQL practice uses SQLite; database-specific syntax and behaviour are labelled. Each run starts with fresh sample data and temporary files.

3 lessons also include explicitly labelled external-tool labs. Those need the named tool or platform and suitable access; they are not executed by the browser or the local curriculum test suite. Cloud labs may incur costs if you choose to run them.

Progress and drafts are saved in this browser only, without an account or cross-device sync. Clearing browser storage clears progress. Download code you want to retain. Do not paste secrets.

## Develop and verify

Use Node.js 22+ and Python 3 with SQLite. There are no npm dependencies.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The server prints a localhost URL. Serve over HTTP rather than opening index.html directly. GitHub Actions checks the course and deploys main-branch pushes to GitHub Pages.

Content is in curriculum.js. Branding is in course.js. Static output is built into dist/.

## Verification and limits

The recorded run passed 130 execution checks and 8 engine/metadata tests. See [REVIEW.md](REVIEW.md) and [verification.json](verification.json). These checks catch specified mistakes, not every possible incorrect program.

## Primary references

- [SQLite SELECT](https://www.sqlite.org/lang_select.html)
- [SQLite expressions and NULL](https://www.sqlite.org/lang_expr.html)
- [PostgreSQL comparisons and NULL](https://www.postgresql.org/docs/current/functions-comparisons.html)
- [SQLite aggregate functions](https://www.sqlite.org/lang_aggfunc.html)
- [PostgreSQL joins tutorial](https://www.postgresql.org/docs/current/tutorial-join.html)
- [SQLite WITH and recursion](https://www.sqlite.org/lang_with.html)
- [SQLite window functions](https://www.sqlite.org/windowfunctions.html)
- [SQLite INSERT](https://www.sqlite.org/lang_insert.html)
- [SQLite DELETE](https://www.sqlite.org/lang_delete.html)
- [SQLite transactions](https://www.sqlite.org/lang_transaction.html)
- [SQLite UPDATE](https://www.sqlite.org/lang_update.html)
- [Python SQLite parameter binding](https://docs.python.org/3/library/sqlite3.html)
- [PostgreSQL CREATE PROCEDURE](https://www.postgresql.org/docs/current/sql-createprocedure.html)
- [PostgreSQL procedural errors](https://www.postgresql.org/docs/current/plpgsql-errors-and-messages.html)
- [PostgreSQL procedural transaction management](https://www.postgresql.org/docs/current/plpgsql-transactions.html)
