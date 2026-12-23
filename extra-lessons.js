// Core gaps identified in the role-coverage review.
export const extraLessons=[
  {
    "minutes": 12,
    "language": "sql",
    "setup": "import sqlite3\nconnection=sqlite3.connect(\":memory:\")\nconnection.executescript(\"CREATE TABLE first_list(email TEXT);INSERT INTO first_list VALUES('a'),('a'),('b');CREATE TABLE second_list(email TEXT);INSERT INTO second_list VALUES('b'),('c');CREATE TABLE orders(order_id INTEGER PRIMARY KEY,amount INTEGER,status TEXT);INSERT INTO orders VALUES(1,20,'paid'),(2,30,'cancelled'),(3,40,'paid');\")\n",
    "steps": [
      "Read the question and identify the required result.",
      "Run the example and compare a boundary case.",
      "Complete the focused exercise before moving on."
    ],
    "id": "union-all-semantics",
    "title": "Combine results without silently removing duplicates",
    "intro": "UNION removes duplicate result rows; UNION ALL preserves them.",
    "paragraphs": [
      "A set operation combines query results with compatible output shapes. UNION removes duplicate result rows, while UNION ALL preserves every occurrence. Neither operation promises a useful display order without a final ORDER BY.",
      "Choose from the data contract: two deliveries of the same event may need deduplication, but two legitimate equal-valued events must not be collapsed merely because their displayed fields match. This example deliberately preserves repeated email values."
    ],
    "analogy": "Stack two lists, then decide explicitly whether repeated entries should remain.",
    "takeaways": [
      "UNION ALL preserves repeated rows.",
      "UNION deduplicates the selected values.",
      "Order the final combined result explicitly."
    ],
    "gotcha": "Deduplicating projected values can collapse different business events if their identities were omitted.",
    "example": "SELECT email FROM first_list UNION SELECT email FROM second_list ORDER BY email;",
    "prompt": "Return all email rows from first_list and second_list, including duplicates. Order by email.",
    "starter": "SELECT email FROM first_list ORDER BY email;",
    "solution": "SELECT email FROM first_list UNION ALL SELECT email FROM second_list ORDER BY email;",
    "tests": "assert rows==[(\"a\",),(\"a\",),(\"b\",),(\"b\",),(\"c\",)], \"Preserve all five input occurrences, including both repeated values.\"",
    "hints": [
      "Stack the two SELECT results.",
      "Use UNION ALL rather than UNION."
    ],
    "question": "Can UNION remove two distinct events with equal selected values?",
    "options": [
      "Yes, when their selected result rows are equal",
      "No, it automatically knows every omitted business key",
      "Only when ORDER BY is absent"
    ],
    "explanation": "Set deduplication operates on the selected result values, not an omitted event identity.",
    "sources": [
      [
        "PostgreSQL combining queries",
        "https://www.postgresql.org/docs/current/queries-union.html"
      ]
    ],
    "quiz": {
      "question": "Can UNION remove two distinct events with equal selected values?",
      "options": [
        "Yes, when their selected result rows are equal",
        "No, it automatically knows every omitted business key",
        "Only when ORDER BY is absent"
      ],
      "correct": 0,
      "explanation": "Set deduplication operates on the selected result values, not an omitted event identity."
    },
    "exercise": {
      "prompt": "Return all email rows from first_list and second_list, including duplicates. Order by email.",
      "starter": "SELECT email FROM first_list ORDER BY email;",
      "solution": "SELECT email FROM first_list UNION ALL SELECT email FROM second_list ORDER BY email;",
      "tests": "assert rows==[(\"a\",),(\"a\",),(\"b\",),(\"b\",),(\"c\",)], \"Preserve all five input occurrences, including both repeated values.\"",
      "hints": [
        "Stack the two SELECT results.",
        "Use UNION ALL rather than UNION."
      ]
    }
  },
  {
    "minutes": 12,
    "language": "sql",
    "setup": "import sqlite3\nconnection=sqlite3.connect(\":memory:\")\nconnection.executescript(\"CREATE TABLE first_list(email TEXT);INSERT INTO first_list VALUES('a'),('a'),('b');CREATE TABLE second_list(email TEXT);INSERT INTO second_list VALUES('b'),('c');CREATE TABLE orders(order_id INTEGER PRIMARY KEY,amount INTEGER,status TEXT);INSERT INTO orders VALUES(1,20,'paid'),(2,30,'cancelled'),(3,40,'paid');\")\n",
    "steps": [
      "Read the question and identify the required result.",
      "Run the example and compare a boundary case.",
      "Complete the focused exercise before moving on."
    ],
    "id": "views-and-materialization",
    "title": "Views are reusable queries, not automatic cached results",
    "intro": "An ordinary view names a query interface over underlying data.",
    "paragraphs": [
      "An ordinary view stores a query definition, not a separate refreshed copy of its result. It provides a named interface that queries can reuse. A materialized view stores a result and needs an engine-specific freshness/refresh contract; SQLite does not provide PostgreSQL-style materialized views.",
      "Views can hide repeated query logic, but do not automatically make it fast or turn every underlying permission model into a secure boundary. Check the engine’s rules and the intended interface before deployment."
    ],
    "analogy": "A saved recipe describes how to prepare the current ingredients; a prepared meal is a separate stored result.",
    "takeaways": [
      "A normal view stores the query definition.",
      "Base-table changes can be reflected when the view is queried.",
      "Stored results need an explicit refresh and access policy."
    ],
    "gotcha": "CREATE TABLE AS SELECT copies a result; it does not create an ordinary view.",
    "example": "CREATE VIEW paid_orders AS SELECT order_id,amount FROM orders WHERE status='paid'; SELECT order_id,amount FROM paid_orders ORDER BY order_id;",
    "prompt": "Create an ordinary view named paid_orders with order_id and amount for paid orders. Query it ordered by order_id. It must reflect later source changes.",
    "starter": "SELECT order_id,amount FROM orders ORDER BY order_id;",
    "solution": "CREATE VIEW paid_orders AS SELECT order_id,amount FROM orders WHERE status='paid'; SELECT order_id,amount FROM paid_orders ORDER BY order_id;",
    "tests": "assert rows==[(1,20),(3,40)], \"Select paid orders only.\"\nassert connection.execute(\"SELECT type FROM sqlite_master WHERE name='paid_orders'\").fetchone()==(\"view\",), \"Create an ordinary view, not a copied table.\"\nconnection.execute(\"UPDATE orders SET status='paid' WHERE order_id=2\")\nassert connection.execute(\"SELECT order_id,amount FROM paid_orders ORDER BY order_id\").fetchall()==[(1,20),(2,30),(3,40)], \"The view must read the changed base data.\"",
    "hints": [
      "Use CREATE VIEW ... AS SELECT ... .",
      "Then SELECT from that view, with an explicit order."
    ],
    "question": "What does an ordinary view primarily store?",
    "options": [
      "A query definition",
      "An automatically refreshed independent backup",
      "A guarantee of index use"
    ],
    "explanation": "Its interface reuses a definition; stored/materialized results and backups are different objects.",
    "sources": [
      [
        "SQLite CREATE VIEW",
        "https://www.sqlite.org/lang_createview.html"
      ],
      [
        "PostgreSQL materialized views",
        "https://www.postgresql.org/docs/current/rules-materializedviews.html"
      ]
    ],
    "quiz": {
      "question": "What does an ordinary view primarily store?",
      "options": [
        "A query definition",
        "An automatically refreshed independent backup",
        "A guarantee of index use"
      ],
      "correct": 0,
      "explanation": "Its interface reuses a definition; stored/materialized results and backups are different objects."
    },
    "exercise": {
      "prompt": "Create an ordinary view named paid_orders with order_id and amount for paid orders. Query it ordered by order_id. It must reflect later source changes.",
      "starter": "SELECT order_id,amount FROM orders ORDER BY order_id;",
      "solution": "CREATE VIEW paid_orders AS SELECT order_id,amount FROM orders WHERE status='paid'; SELECT order_id,amount FROM paid_orders ORDER BY order_id;",
      "tests": "assert rows==[(1,20),(3,40)], \"Select paid orders only.\"\nassert connection.execute(\"SELECT type FROM sqlite_master WHERE name='paid_orders'\").fetchone()==(\"view\",), \"Create an ordinary view, not a copied table.\"\nconnection.execute(\"UPDATE orders SET status='paid' WHERE order_id=2\")\nassert connection.execute(\"SELECT order_id,amount FROM paid_orders ORDER BY order_id\").fetchall()==[(1,20),(2,30),(3,40)], \"The view must read the changed base data.\"",
      "hints": [
        "Use CREATE VIEW ... AS SELECT ... .",
        "Then SELECT from that view, with an explicit order."
      ]
    }
  }
];
