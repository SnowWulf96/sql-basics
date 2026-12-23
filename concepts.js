// Plain-language prerequisite explanations and primary reading links.
export const concepts = [
  {
    "id": "tables-rows-columns-and-sql",
    "title": "Tables, rows, columns, and SQL",
    "pattern": "SELECT|table|row|column|SQL",
    "explanation": "A table stores a collection of records. A row is one record and a column is one named field, such as order_id or amount. SQL means Structured Query Language: it describes data to read or change in a relational database.",
    "example": "SELECT name FROM customers asks for the name column from each customer row.",
    "reading": "https://www.postgresql.org/docs/current/tutorial-table.html"
  },
  {
    "id": "query-result-and-projection",
    "title": "Query, result, and projection",
    "pattern": "query|SELECT|projection",
    "explanation": "A query asks a database for data. Its result is the set of rows and columns returned for that request, rather than a new permanent table unless explicitly stored. Projection means choosing which columns or expressions to return.",
    "example": "SELECT name, amount returns two output fields; SELECT * requests every available column.",
    "reading": "https://www.postgresql.org/docs/current/queries-select-lists.html"
  },
  {
    "id": "predicates-filtering-and-where",
    "title": "Predicates, filtering, and WHERE",
    "pattern": "WHERE|predicate|filter|condition",
    "explanation": "A predicate is an expression that tests a condition. WHERE keeps rows for which its condition is true. Rows for which it is false or unknown are excluded; the condition does not change those source rows.",
    "example": "WHERE amount >= 10 keeps amounts of 10 or more. WHERE amount = NULL does not test for missing values: use IS NULL.",
    "reading": "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-WHERE"
  },
  {
    "id": "ordering-limits-and-ties",
    "title": "Ordering, limits, and ties",
    "pattern": "ORDER|LIMIT|top.N|tie|determin",
    "explanation": "ORDER BY requests a result order. A limit takes only a chosen number of rows. Ties occur when several rows have the same sort value; add an appropriate stable key if choosing between tied rows must be repeatable.",
    "example": "ORDER BY created_at DESC, order_id DESC gives a defined tie-breaker when two orders share a timestamp.",
    "reading": "https://www.postgresql.org/docs/current/queries-order.html"
  },
  {
    "id": "null-and-three-valued-logic",
    "title": "NULL and three-valued logic",
    "pattern": "NULL|unknown|COALESCE|NULLIF",
    "explanation": "NULL represents missing or unknown information. It is different from zero and from an empty text string. Ordinary comparisons involving NULL generally produce unknown, so SQL conditions have true, false, and unknown outcomes.",
    "example": "NULL = NULL is unknown. IS NULL tests for missingness. COALESCE(amount, 0) chooses zero only when the supplied amount is NULL.",
    "reading": "https://www.postgresql.org/docs/current/functions-comparison.html"
  },
  {
    "id": "case-and-expressions",
    "title": "CASE and expressions",
    "pattern": "CASE|expression|CAST|ROUND",
    "explanation": "An expression calculates one value. CASE chooses a result from conditions; CAST requests a conversion to a type; ROUND requests a rounding operation. The rules for division and conversion can vary between database engines.",
    "example": "CASE WHEN amount >= 100 THEN 'large' ELSE 'small' END labels each row without splitting the query into separate programs.",
    "reading": "https://www.postgresql.org/docs/current/functions-conditional.html"
  },
  {
    "id": "joins-matches-and-cardinality",
    "title": "Joins, matches, and cardinality",
    "pattern": "join|match|one.to.many",
    "explanation": "A join combines rows using a relationship or condition. Cardinality here means how many matching rows one input row can have. An INNER JOIN keeps matches; a LEFT JOIN also retains left-side rows with no match, using NULL for missing right-side fields.",
    "example": "One customer with three orders contributes three joined rows. Joining does not automatically reduce those rows to one customer.",
    "reading": "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN"
  },
  {
    "id": "grain-and-double-counting",
    "title": "Grain and double counting",
    "pattern": "grain|repeated total|pre.aggregate|preaggregate",
    "explanation": "Grain means exactly what one result row represents, such as one order or one order line. Joining to several matching rows changes the result grain and can repeat a measure. Pre-aggregating means summarising a child table to the needed grain before joining.",
    "example": "Joining an order worth £20 to two line rows repeats the order total twice; summing it would incorrectly produce £40.",
    "reading": "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-GROUP"
  },
  {
    "id": "aliases-and-self-joins",
    "title": "Aliases and self joins",
    "pattern": "alias|self.join",
    "explanation": "An alias is a temporary name used inside a query. A self join reads the same table in two roles, so aliases distinguish them. Each reference still has its own row in the query’s relationship.",
    "example": "employees AS worker joined to employees AS manager lets worker.manager_id match manager.employee_id.",
    "reading": "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-TABLE-ALIASES"
  },
  {
    "id": "aggregations-group-by-and-having",
    "title": "Aggregations, GROUP BY, and HAVING",
    "pattern": "aggregat|GROUP BY|HAVING|SUM|COUNT|AVG",
    "explanation": "An aggregation summarises several rows into a value, such as a count or sum. GROUP BY creates a group for each combination of grouping values. WHERE filters input rows; HAVING filters the groups after their aggregate values are available.",
    "example": "GROUP BY region creates one summary row per region. HAVING COUNT(*) >= 3 keeps only regions with at least three rows.",
    "reading": "https://www.postgresql.org/docs/current/tutorial-agg.html"
  },
  {
    "id": "denominators-and-weighted-rates",
    "title": "Denominators and weighted rates",
    "pattern": "denominator|ratio|rate|average",
    "explanation": "A rate divides a numerator, the amount counted, by a denominator, the population or opportunity it refers to. Averaging group rates without considering their denominators can give the wrong overall answer. SQL COUNT(*) counts rows, while COUNT(column) excludes NULL in that column.",
    "example": "1 success from 2 attempts and 90 from 100 gives 91/102 overall, rather than the simple average of 50% and 90%.",
    "reading": "https://www.postgresql.org/docs/current/functions-aggregate.html"
  },
  {
    "id": "subqueries-scalar-values-and-correlation",
    "title": "Subqueries, scalar values, and correlation",
    "pattern": "subquer|scalar|correlat|outer row",
    "explanation": "A subquery is a query inside another statement. A scalar result supplies one value. A correlated subquery refers to a row from the surrounding query, so its answer depends on that outer row; a database may optimise how it evaluates it.",
    "example": "Compare each employee’s salary with the average for that employee’s department, rather than with one company-wide average.",
    "reading": "https://www.postgresql.org/docs/current/sql-expressions.html#SQL-SYNTAX-SCALAR-SUBQUERIES"
  },
  {
    "id": "exists-not-exists-and-anti-joins",
    "title": "EXISTS, NOT EXISTS, and anti joins",
    "pattern": "EXISTS|NOT IN|anti.join|exclusion",
    "explanation": "EXISTS asks whether a subquery returns any row. NOT EXISTS asks whether none match; this is an anti-join pattern for finding absent relationships. NOT IN needs care when its input may contain NULL, because unknown comparisons can exclude rows unexpectedly.",
    "example": "Find customers with no orders by checking that no order exists with their customer_id.",
    "reading": "https://www.postgresql.org/docs/current/functions-subquery.html"
  },
  {
    "id": "ctes-and-named-query-stages",
    "title": "CTEs and named query stages",
    "pattern": "CTE|WITH|intermediate",
    "explanation": "CTE means common table expression: a named query result made available within one statement by WITH. It helps break a query into readable stages. Its name alone does not guarantee a saved table, a single evaluation, or a faster plan.",
    "example": "WITH totals AS (...) SELECT ... FROM totals gives a name to an intermediate summary for the rest of that statement.",
    "reading": "https://www.postgresql.org/docs/current/queries-with.html"
  },
  {
    "id": "recursion-anchor-and-termination",
    "title": "Recursion, anchor, and termination",
    "pattern": "recurs|hierarch|anchor",
    "explanation": "Recursion repeats a rule using earlier results. A recursive CTE starts with initial rows, called the anchor, then uses a recursive step to find more. It needs a stopping rule and appropriate cycle handling so loops in the source relationship cannot continue indefinitely.",
    "example": "Start with one manager, then find direct reports, then reports of those reports, while tracking visited identities.",
    "reading": "https://www.postgresql.org/docs/current/queries-with.html#QUERIES-WITH-RECURSIVE"
  },
  {
    "id": "window-functions-partitions-and-frames",
    "title": "Window functions, partitions, and frames",
    "pattern": "window|PARTITION|frame|RANK|LAG|ROW_NUMBER",
    "explanation": "A window function calculates across related result rows while keeping each row visible. PARTITION BY splits them into independent calculation groups. ORDER BY determines their order within a window, and a frame specifies which rows around the current row contribute to a frame-based calculation.",
    "example": "A running sum per customer keeps each order row and adds the amounts up to that row; GROUP BY would instead collapse rows into summaries.",
    "reading": "https://www.postgresql.org/docs/current/tutorial-window.html"
  },
  {
    "id": "ranking-and-lag",
    "title": "Ranking and LAG",
    "pattern": "RANK|DENSE_RANK|ROW_NUMBER|LAG|latest.row",
    "explanation": "ROW_NUMBER numbers rows in a specified order. RANK gives tied rows the same rank and leaves gaps; DENSE_RANK gives ties the same rank without gaps. LAG reads a previous row’s value in the chosen window order, rather than finding the previous calendar period automatically.",
    "example": "For scores 10, 10, 8: RANK gives 1, 1, 3; DENSE_RANK gives 1, 1, 2. Add a tie-breaker when choosing exactly one latest row.",
    "reading": "https://www.postgresql.org/docs/current/functions-window.html"
  },
  {
    "id": "dml-constraints-and-affected-rows",
    "title": "DML, constraints, and affected rows",
    "pattern": "INSERT|UPDATE|DELETE|constraint|DML",
    "explanation": "DML means data manipulation language: statements such as INSERT, UPDATE, and DELETE that change rows. A constraint is a rule the database enforces. Check the intended target and resulting rows; a statement completing successfully does not by itself prove it changed the correct records.",
    "example": "UPDATE orders SET status='paid' WHERE order_id=7 targets one identity; omitting WHERE can update every order.",
    "reading": "https://www.postgresql.org/docs/current/dml.html"
  },
  {
    "id": "parameters-and-binding",
    "title": "Parameters and binding",
    "pattern": "parameter|bind|placeholder|caller",
    "explanation": "A parameter is an input supplied separately from a statement’s structure. Binding gives the database driver those values through its supported interface. Values can then include quote characters without being treated as new SQL instructions.",
    "example": "Use WHERE name=? with a separately supplied value in SQLite. A placeholder normally stands for a value, not an arbitrary table name.",
    "reading": "https://www.postgresql.org/docs/current/sql-prepare.html"
  },
  {
    "id": "transactions-commit-rollback-and-atomicity",
    "title": "Transactions, commit, rollback, and atomicity",
    "pattern": "transaction|commit|rollback|atomic|BEGIN",
    "explanation": "A transaction treats related database operations as a unit. Commit accepts its changes; rollback abandons its uncommitted changes. Atomicity means the unit either succeeds completely or is undone, rather than leaving half of a business action behind.",
    "example": "Transferring £10 needs both the debit and credit in the same transaction. A later empty BEGIN/COMMIT cannot retroactively group earlier committed writes.",
    "reading": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
  },
  {
    "id": "stored-procedures-and-server-side-execution",
    "title": "Stored procedures and server-side execution",
    "pattern": "procedure|CALL|server.side",
    "explanation": "A stored procedure is a named routine kept and executed by a database server. Its parameters form a calling interface, and its permissions and transaction behaviour depend on the engine and routine definition. SQLite browser practice does not become a PostgreSQL procedure engine.",
    "example": "A PostgreSQL CALL can invoke a procedure that records a business operation. The external lab states the server and privileges required.",
    "reading": "https://www.postgresql.org/docs/current/xproc.html"
  },
  {
    "id": "union-versus-union-all",
    "title": "UNION versus UNION ALL",
    "pattern": "UNION|duplicate result",
    "explanation": "UNION combines compatible query results and removes duplicate output rows. UNION ALL preserves every occurrence. These compare the fields you selected, so different events can collapse if their distinguishing identities were omitted. Set-operation duplicate rules also differ from an ordinary NULL equality condition.",
    "example": "first_list has a,a,b and second_list has b,c. UNION returns a,b,c; UNION ALL retains a,a,b,b,c. Add ORDER BY for a defined presentation order.",
    "reading": "https://www.postgresql.org/docs/current/queries-union.html",
    "lessons": [
      "union-all-semantics"
    ]
  },
  {
    "id": "views-versus-stored-or-materialized-results",
    "title": "Views versus stored or materialized results",
    "pattern": "view|materializ|materialis",
    "explanation": "An ordinary view is a stored query definition, evaluated against its underlying data when queried under the engine’s rules. A materialized view stores a result with a separate refresh/freshness contract. A copied table is also stored data, not an ordinary view.",
    "example": "The paid_orders view reads orders currently marked paid. Updating a source order’s status can change the next view result without recreating the view.",
    "reading": "https://www.postgresql.org/docs/current/rules-materializedviews.html",
    "lessons": [
      "views-and-materialization"
    ]
  }
];
