# SQL Foundations

[Open the course](https://snowwulf96.github.io/sql-basics/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

Query correctly: joins, aggregations, subqueries, CTEs, windows, and procedure concepts.

32 focused lessons in 10 modules, with 23 linked concept guides. Each guide uses a course example and links to primary documentation. Lessons keep definitions optional rather than inserting a glossary wall into the exercise. Related commands and methods are grouped around useful tasks.

Practice includes runnable examples, challenges, hints, solutions, and a quick concept question. Progress stays in this browser only; there is no account or cross-device sync.

## Learning path

You can start here; the hub also has suggested role-based paths.

| Module | Topic | Lessons |
| --- | --- | --- |
| 1 | Read your first tables | SELECT: ask for named columns; WHERE: select the right population; ORDER BY and stable top-N results |
| 2 | Values, expressions, and missing data | NULL is unknown, not zero; CASE: describe a business rule; Types, division, and explicit rounding |
| 3 | Join related tables | INNER and LEFT JOIN; One-to-many joins and repeated totals; Self joins and meaningful aliases |
| 4 | Summarise without losing meaning | GROUP BY and HAVING; Conditional counts and sums; Counts, averages, and honest ratios |
| 5 | Ask a question inside a question | Use a scalar subquery; EXISTS and the NULL trap in NOT IN; A benchmark for each outer row |
| 6 | Build a query in named stages | Name intermediate results with WITH; Pre-aggregate two child tables; Follow a hierarchy with recursion |
| 7 | Sets and reusable query interfaces | Combine results without silently removing duplicates; Views are reusable queries, not automatic cached results |
| 8 | Keep detail and add analytical context | RANK, DENSE_RANK, and ties; ROW_NUMBER: latest row per group; Window frames and running totals; LAG and period-to-period comparisons |
| 9 | Change data deliberately | INSERT with explicit columns and constraints; DELETE only the intended records; INSERT, UPDATE, DELETE, and verification; Bind values instead of assembling SQL; Commit or roll back a complete change |
| 10 | Stored procedures and server-side work | What a stored procedure is; Parameters, function results, and caller contracts; Errors and atomic business operations |

## Practice environment

Python and SQLite exercises run in pinned Pyodide 0.27.7 with fresh sample data. Vendor-specific syntax and platform labs are labelled. Browser models do not run DAX/M, Spark, Terraform, Kubernetes, Argo, or cloud administration.

3 lessons have optional external labs with their required tools and permissions stated. AD, Microsoft 365, Power BI, cloud, and other vendor services were not provisioned or changed by this course. Some portable Bash/CMD/Git examples were separately run in isolated practice folders; the central release report records that exact scope.

## Develop and check

Use Node.js 22+ and Python 3 with SQLite. No npm dependencies are required.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The build writes dist/. GitHub Actions checks and publishes main-branch updates to Pages. Use HTTP localhost, rather than opening index.html as a file. Lessons are in curriculum.js and any imported lesson files; linked guide content is in concepts.js.

## Recorded verification

11 engine/metadata tests and 140 execution checks passed. These establish the specified contracts, not correctness of arbitrary submissions or production configuration. See [REVIEW.md](REVIEW.md), [verification.json](verification.json), and the [central coverage review](https://github.com/SnowWulf96/data-learning-hub/blob/main/COVERAGE.md).
