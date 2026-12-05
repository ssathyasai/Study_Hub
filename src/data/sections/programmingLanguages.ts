import { Section } from '../../types/study';

export const programmingLanguagesSection: Section = {
  id: 'programming-languages',
  order: 1,
  title: 'Programming Languages',
  shortTitle: 'Languages',
  tagline: 'Syntax, paradigms, memory models & language internals',
  description:
    'Core concepts, idioms, standard library patterns, and interview nuances across your programming languages.',
  accentColor: '#6366f1',
  accentSoft: 'rgba(99, 102, 241, 0.14)',
  iconName: 'Code2',
  suggestedTopics: ['SQL', 'Python', 'C / C++', 'Java', 'JavaScript / TypeScript'],
  topics: [
    {
      id: 'sql',
      title: 'SQL (Structured Query Language)',
      description:
        'Relational database fundamentals, DDL/DML/DCL/TCL commands, filtering, sorting, functions, GROUP BY & HAVING, joins, and subqueries.',
      tags: ['SQL', 'DDL / DML', 'Joins', 'Subqueries', 'Functions'],
      concepts: [],
      subTopics: [
        {
          id: 'sql-basics',
          title: '1. SQL Basics, Data Types & Constraints',
          description:
            'Core SQL terminology, Primary & Foreign Keys, 10 standard SQL data types, and 6 table column constraints.',
          tags: ['Terminology', 'Data Types', 'Constraints', 'Keys'],
          concepts: [
            {
              id: 'sql-what-is-and-terminology',
              title: 'What Is SQL & Basic Terminology',
              summary:
                'Purpose of Structured Query Language, relational terms (Database, Table, Row, Col), and Primary vs Foreign Keys.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['SQL Intro', 'Primary Key', 'Foreign Key'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'important',
                  title: 'What Is SQL?',
                  text: '**SQL = Structured Query Language.** Used to communicate with a relational database. **Main Purpose:** Create tables, Store data, Retrieve data, Modify data, Analyze data.',
                },
                {
                  type: 'list',
                  title: 'Basic Terminology',
                  items: [
                    '**Database**: Collection of related tables.',
                    '**Table**: Collection of rows and columns.',
                    '**Col (Column)**: Attribute / property.',
                    '**Row**: One record.',
                    '**Primary Key**: Uniquely identifies a row. Properties: must be unique, cannot contain `NULL`, a table can have only one primary key constraint, and it can consist of one or multiple columns.',
                    '**Foreign Key**: A column that creates a relationship between two tables by referring to a key in another table.',
                  ],
                },
              ],
            },
            {
              id: 'sql-datatypes-and-constraints',
              title: 'SQL Data Types & Constraints',
              summary:
                'Reference tables for common SQL data types (INT, VARCHAR, DATE, etc.) and column constraints (NOT NULL, UNIQUE, CHECK, DEFAULT, PK, FK).',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Data Types', 'Constraints'],
              blocks: [
                {
                  type: 'table',
                  title: 'SQL Data Types',
                  headers: ['Data Type', 'Description', 'Example'],
                  rows: [
                    ['`INT`', 'Integer value', '`25`'],
                    ['`DECIMAL(10,2)`', 'Fixed decimal value', '`85.50`'],
                    ['`FLOAT`', 'Floating-point value', '`85.5`'],
                    ['`VARCHAR(n)`', 'Variable-length text', "`'Sai'`"],
                    ['`CHAR(n)`', 'Fixed-length text', "`'A'`"],
                    ['`DATE`', 'Date value', "`'2026-11-24'`"],
                    ['`TIME`', 'Time value', "`'10:30:00'`"],
                    ['`DATETIME`', 'Date and time', 'Date + Time'],
                    ['`TIMESTAMP`', 'Timestamp value', 'Date + Time'],
                    ['`BOOLEAN`', 'TRUE or FALSE', '`TRUE`'],
                  ],
                },
                {
                  type: 'table',
                  title: 'SQL Constraints',
                  headers: ['Constraint', 'Description'],
                  rows: [
                    ['`NOT NULL`', 'Does not allow NULL values.'],
                    ['`UNIQUE`', 'Does not allow duplicate values.'],
                    [
                      '`CHECK`',
                      'Allows values only when a condition is satisfied.',
                    ],
                    [
                      '`DEFAULT`',
                      'Provides a default value when no value is supplied.',
                    ],
                    ['`PRIMARY KEY`', 'Uniquely identifies each row in a table.'],
                    [
                      '`FOREIGN KEY`',
                      "Connects two tables by referencing another table's col.",
                    ],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'sql-ddl',
          title: '2. DDL — Data Definition Language',
          description:
            'Define and modify database structures with CREATE (Database, Table, View, Index), ALTER, DROP, and TRUNCATE.',
          tags: ['DDL', 'CREATE', 'ALTER', 'DROP', 'TRUNCATE', 'VIEW', 'INDEX'],
          concepts: [
            {
              id: 'sql-ddl-create',
              title: '1. CREATE',
              summary:
                'CREATE is used to create new database objects: databases, tables, views, and indexes.',
              difficulty: 'Beginner',
              estimatedMinutes: 8,
              tags: ['CREATE DATABASE', 'CREATE TABLE', 'VIEW', 'INDEX'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'DDL — Data Definition Language',
                  text: 'DDL commands define or modify the structure of database objects (databases, tables, views, indexes). **DDL Commands:** `CREATE`, `ALTER`, `DROP`, `TRUNCATE`.',
                },
                {
                  type: 'list',
                  title: 'Commonly Used For',
                  items: [
                    '`CREATE DATABASE`',
                    '`CREATE TABLE`',
                    '`CREATE VIEW`',
                    '`CREATE INDEX`',
                  ],
                },
                {
                  type: 'heading',
                  text: 'i. CREATE DATABASE',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- Syntax
CREATE DATABASE db_name;

-- Examples
CREATE DATABASE college;
CREATE DATABASE IF NOT EXISTS college;`,
                },
                {
                  type: 'heading',
                  text: 'ii. CREATE TABLE',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- Syntax
CREATE TABLE tb_name (
    col1 DATA_TYPE CONSTRAINT,
    col2 DATA_TYPE CONSTRAINT,
    col3 DATA_TYPE DEFAULT value,
    PRIMARY KEY (col1),
    FOREIGN KEY (col3) REFERENCES other_table(col_name),
    CHECK (condition)
);

-- Example
CREATE TABLE students (
    student_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE,
    age INT,
    city VARCHAR(50) DEFAULT 'Hyderabad',
    department_id INT,
    PRIMARY KEY (student_id),
    FOREIGN KEY (department_id) REFERENCES departments(department_id),
    CHECK (age >= 18 AND age <= 60)
);`,
                },
                {
                  type: 'heading',
                  text: 'iii. VIEW in SQL',
                },
                {
                  type: 'paragraph',
                  text: 'A **View** is a virtual table created from the result of a `SELECT` query.',
                },
                {
                  type: 'list',
                  title: 'Uses of Views',
                  items: [
                    '**Simplifies** complex queries.',
                    '**Security** — shows only required columns or rows.',
                    '**Reusability** — saves a query for repeated use.',
                    '**Abstraction** — hides underlying table complexity.',
                  ],
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- Syntax
CREATE VIEW view_name AS
SELECT col1, col2 FROM tb_name
WHERE condition;

-- Example
CREATE VIEW high_scorers AS
SELECT student_id, name, marks
FROM students
WHERE marks > 80;

-- View with JOIN Example
CREATE VIEW student_department AS
SELECT s.student_id, s.name, d.department_name
FROM students s
JOIN departments d
ON s.department_id = d.department_id;`,
                },
                {
                  type: 'heading',
                  text: 'iv. INDEX in SQL',
                },
                {
                  type: 'paragraph',
                  text: 'An **Index** is a database structure that helps SQL retrieve rows faster.',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- Syntax
CREATE INDEX idx_name ON tb_name (col_name);

-- Single-Column Index Example
CREATE INDEX idx_student_email
ON students (email);

-- Searches involving email can now use this index:
SELECT * FROM students
WHERE email = 'abc@gmail.com';

-- Multiple-Column Index Example
CREATE INDEX idx_student_name_age
ON students (name, age);`,
                },
              ],
            },
            {
              id: 'sql-ddl-alter',
              title: '2. ALTER',
              summary:
                'ALTER is a DDL command used to modify the structure of an existing database object, mainly a table.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['ALTER', 'ADD COL', 'MODIFY COL', 'RENAME', 'CONSTRAINT'],
              blocks: [
                {
                  type: 'paragraph',
                  text: '`ALTER` is a DDL command used to modify the structure of an existing database object, mainly a table.',
                },
                {
                  type: 'heading',
                  text: 'A. ADD COL & B. ADD MULTIPLE COLS',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- A. ADD COL
ALTER TABLE tb_name
ADD col_name DATA_TYPE;

ALTER TABLE students
ADD email VARCHAR(100);

-- B. ADD MULTIPLE COLS
ALTER TABLE tb_name
ADD col1 DATA_TYPE,
ADD col2 DATA_TYPE;

ALTER TABLE students
ADD phone VARCHAR(15),
ADD city VARCHAR(50);`,
                },
                {
                  type: 'heading',
                  text: 'C. MODIFY COL (MySQL), D. RENAME COL & E. RENAME TABLE',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- C. MODIFY COL (MySQL): Change data type or properties of an existing col
ALTER TABLE tb_name
MODIFY col_name DATA_TYPE;

ALTER TABLE students
MODIFY email VARCHAR(150);

-- D. RENAME COL
ALTER TABLE tb_name
RENAME COL old_name TO new_name;

ALTER TABLE students
RENAME COL email TO email_id;

-- E. RENAME TABLE
ALTER TABLE tb_name
RENAME TO new_tb_name;

ALTER TABLE students
RENAME TO student_details;`,
                },
                {
                  type: 'heading',
                  text: 'F. ADD CONSTRAINT',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- Syntax
ALTER TABLE tb_name
ADD CONSTRAINT constraint_name constraint_definition;

-- Example
ALTER TABLE student_details
ADD CONSTRAINT chk_age CHECK (age >= 18);`,
                },
              ],
            },
            {
              id: 'sql-ddl-drop',
              title: '3. DROP',
              summary:
                'DROP is used to permanently remove a database object, such as a table, database, view, or index.',
              difficulty: 'Beginner',
              estimatedMinutes: 3,
              tags: ['DROP', 'DROP TABLE', 'DROP DATABASE', 'DROP VIEW', 'DROP INDEX'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'warning',
                  title: 'Permanent Removal',
                  text: '`DROP` permanently removes a database object (table, database, view, or index) along with its structure and data.',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- A. DROP TABLE
DROP TABLE students;

-- B. DROP DATABASE
DROP DATABASE college;

-- C. DROP VIEW
DROP VIEW high_scorers;

-- D. DROP INDEX (MySQL)
DROP INDEX index_name ON tb_name;
DROP INDEX idx_student_email ON students;`,
                },
              ],
            },
            {
              id: 'sql-ddl-truncate',
              title: '4. TRUNCATE',
              summary:
                'TRUNCATE is used to remove all rows from a table while keeping its structure.',
              difficulty: 'Beginner',
              estimatedMinutes: 2,
              tags: ['TRUNCATE', 'DDL'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'TRUNCATE Table',
                  text: '`TRUNCATE` removes **all rows** from a table while **keeping its structure** (columns, constraints, schema) intact.',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- Syntax
TRUNCATE TABLE tb_name;

-- Example
TRUNCATE TABLE students;`,
                },
              ],
            },
          ],
        },
        {
          id: 'sql-dml-dcl-tcl',
          title: '3. DML, DCL & TCL Commands',
          description:
            'Data manipulation (INSERT, UPDATE, DELETE, SELECT), access control (GRANT, REVOKE & 13 privileges), and transactions (COMMIT, ROLLBACK, SAVEPOINT).',
          tags: ['DML', 'DCL', 'TCL', 'Transactions', 'Privileges'],
          concepts: [
            {
              id: 'sql-dml-commands',
              title: 'DML — Data Manipulation Language',
              summary:
                'Insert, modify, delete, and retrieve data inside database tables using INSERT, UPDATE, DELETE, and SELECT.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['DML', 'INSERT', 'UPDATE', 'DELETE', 'SELECT'],
              blocks: [
                {
                  type: 'table',
                  title: 'Main DML Commands',
                  headers: ['Command', 'Purpose'],
                  rows: [
                    ['`INSERT`', 'Adds new records.'],
                    ['`UPDATE`', 'Modifies existing records.'],
                    ['`DELETE`', 'Removes records.'],
                    ['`SELECT`', 'Retrieves records.'],
                  ],
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- 1. INSERT
INSERT INTO tb_name (col1, col2, ...) VALUES (val1, val2, ...);
INSERT INTO students (id, name, age) VALUES (1, 'Sathya', 22);

-- 2. UPDATE
UPDATE tb_name SET col1 = val1, col2 = val2 WHERE condition;
UPDATE students SET age = 23 WHERE id = 1;

-- 3. DELETE
DELETE FROM tb_name WHERE condition;
DELETE FROM students WHERE id = 1;

-- 4. SELECT
SELECT col1, col2 FROM tb_name WHERE condition;
SELECT name, age FROM students WHERE age > 20;`,
                },
              ],
            },
            {
              id: 'sql-dcl-commands',
              title: 'DCL — Data Control Language (GRANT & REVOKE)',
              summary:
                'Control user access and database permissions using GRANT, REVOKE, and the 13 standard privileges.',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['DCL', 'GRANT', 'REVOKE', 'Privileges'],
              blocks: [
                {
                  type: 'table',
                  title: 'Main DCL Commands',
                  headers: ['Command', 'Purpose'],
                  rows: [
                    ['`GRANT`', 'Gives permissions to users.'],
                    ['`REVOKE`', 'Removes permissions from users.'],
                  ],
                },
                {
                  type: 'table',
                  title: 'DCL Privileges',
                  headers: ['Privilege', 'Purpose'],
                  rows: [
                    ['`SELECT`', 'Read data.'],
                    ['`INSERT`', 'Add records.'],
                    ['`UPDATE`', 'Modify records.'],
                    ['`DELETE`', 'Remove records.'],
                    ['`CREATE`', 'Create database objects.'],
                    ['`ALTER`', 'Modify database objects.'],
                    ['`DROP`', 'Delete database objects.'],
                    ['`INDEX`', 'Create indexes.'],
                    ['`REFERENCES`', 'Create foreign-key references.'],
                    ['`EXECUTE`', 'Execute procedures/functions.'],
                    ['`TRIGGER`', 'Create triggers.'],
                    ['`USAGE`', 'Use database or schema resources.'],
                    ['`ALL PRIVILEGES`', 'Grant all available permissions.'],
                  ],
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- 1. GRANT (Single & Multiple Privileges)
GRANT privilege ON db_name.tb_name TO user_name;
GRANT SELECT ON college.students TO user1;

GRANT privilege1, privilege2 ON db_name.tb_name TO user_name;
GRANT SELECT, INSERT, UPDATE ON college.students TO user1;

-- 2. REVOKE (Single & Multiple Privileges)
REVOKE privilege ON db_name.tb_name FROM user_name;
REVOKE INSERT ON college.students FROM user1;

REVOKE INSERT, UPDATE ON clg.students FROM user1;`,
                },
              ],
            },
            {
              id: 'sql-tcl-commands',
              title: 'TCL — Transaction Control Language',
              summary:
                'Manage database transactions as single units of work with COMMIT, ROLLBACK, and SAVEPOINT.',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['TCL', 'COMMIT', 'ROLLBACK', 'SAVEPOINT'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'What Is a Transaction?',
                  text: 'A **transaction** is a group of one or more SQL operations treated as a single unit of work. **TCL Commands:** `COMMIT`, `ROLLBACK`, `SAVEPOINT`.',
                },
                {
                  type: 'list',
                  items: [
                    '**COMMIT**: Permanently saves the changes made in a transaction.',
                    '**ROLLBACK**: Undoes changes made after the transaction started or after the last COMMIT.',
                    '**SAVEPOINT**: Creates a checkpoint inside a transaction, allowing partial rollback.',
                  ],
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- 1. COMMIT
UPDATE students SET age = 23 WHERE id = 1;
COMMIT;

-- 2. ROLLBACK
UPDATE students SET age = 25 WHERE id = 1;
ROLLBACK;

-- 3. SAVEPOINT
UPDATE students SET age = 23 WHERE id = 1;
SAVEPOINT sp1;

UPDATE students SET age = 24 WHERE id = 2;
ROLLBACK TO sp1;

COMMIT;`,
                },
              ],
            },
          ],
        },
        {
          id: 'sql-filtering-sorting',
          title: '4. Filtering & Sorting Data',
          description:
            'Filter rows with WHERE, logical operators, BETWEEN, IN, LIKE wildcards (% and _), NULL checks, and sort with ORDER BY / LIMIT / OFFSET.',
          tags: ['WHERE', 'LIKE', 'ORDER BY', 'LIMIT', 'OFFSET'],
          concepts: [
            {
              id: 'sql-filtering-operators',
              title: 'SQL Filtering Operators (WHERE, LIKE, IN, NULL)',
              summary:
                'All 9 SQL filtering operators, LIKE pattern wildcards (% and _), and checking for NULL vs non-NULL values.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['WHERE', 'AND/OR/NOT', 'BETWEEN', 'IN', 'LIKE', 'IS NULL'],
              blocks: [
                {
                  type: 'table',
                  title: 'SQL Filtering Operators',
                  headers: ['Operator', 'Purpose'],
                  rows: [
                    ['`WHERE`', 'Filters rows based on a condition.'],
                    ['`AND`', 'All conditions must be TRUE.'],
                    ['`OR`', 'At least one condition must be TRUE.'],
                    ['`NOT`', 'Reverses a condition.'],
                    ['`BETWEEN`', 'Checks whether a value is within range.'],
                    ['`IN`', 'Matches values from a list.'],
                    ['`LIKE`', 'Matches a specified pattern.'],
                    ['`IS NULL`', 'Finds missing (NULL) values.'],
                    ['`IS NOT NULL`', 'Finds non-NULL values.'],
                  ],
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- 1. WHERE
SELECT * FROM students WHERE age > 20;

-- 2. AND
SELECT * FROM students WHERE age > 20 AND marks > 80;

-- 3. OR
SELECT * FROM students WHERE city = 'Delhi' OR city = 'Pune';

-- 4. NOT
SELECT * FROM students WHERE NOT city = 'Delhi';

-- 5. BETWEEN
SELECT * FROM students WHERE age BETWEEN 20 AND 22;

-- 6. IN
SELECT * FROM students WHERE city IN ('Delhi', 'Pune', 'Mumbai');`,
                },
                {
                  type: 'table',
                  title: 'LIKE Pattern Matching Wildcards',                  headers: ['Wildcard', 'Purpose'],
                  rows: [
                    ['`%`', 'Represents any number of characters (including zero).'],
                    ['`_`', 'Represents exactly one character.'],
                  ],
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- A. Starts with R
SELECT * FROM students WHERE name LIKE 'R%';

-- B. Ends with a
SELECT * FROM students WHERE name LIKE '%a';

-- C. Contains "av"
SELECT * FROM students WHERE name LIKE '%av%';

-- D. Second character is "a"
SELECT * FROM students WHERE name LIKE '_a%';

-- 8. IS NULL
SELECT * FROM students WHERE city IS NULL;

-- 9. IS NOT NULL
SELECT * FROM students WHERE city IS NOT NULL;`,
                },
              ],
            },
            {
              id: 'sql-sorting',
              title: 'SQL Sorting (ORDER BY, ASC, DESC, LIMIT, OFFSET)',
              summary:
                'Arranging query result rows in ascending/descending order and paginating with LIMIT and OFFSET.',
              difficulty: 'Beginner',
              estimatedMinutes: 3,
              tags: ['ORDER BY', 'ASC', 'DESC', 'LIMIT', 'OFFSET'],
              blocks: [
                {
                  type: 'table',
                  title: 'Main Sorting Commands',
                  headers: ['Command', 'Purpose'],
                  rows: [
                    ['`ORDER BY`', 'Sorts the result rows.'],
                    ['`ASC`', 'Sorts in ascending order.'],
                    ['`DESC`', 'Sorts in descending order.'],
                    ['`LIMIT`', 'Restricts the number of rows returned.'],
                    ['`OFFSET`', 'Skips a specified number of rows.'],
                  ],
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- 1. ORDER BY (default ascending)
SELECT * FROM tb_name ORDER BY col_name;
SELECT * FROM students ORDER BY marks;

-- 2. ASC
SELECT * FROM tb_name ORDER BY col_name ASC;
SELECT * FROM students ORDER BY marks ASC;`,
                },
              ],
            },
          ],
        },
        {
          id: 'sql-functions',
          title: '5. SQL Functions',
          description:
            'Predefined SQL functions across 4 categories: Aggregate, String, Numeric, and Date functions.',
          tags: ['Aggregate', 'String', 'Numeric', 'Date Functions'],
          concepts: [
            {
              id: 'sql-aggregate-functions',
              title: '1. Aggregate Functions',
              summary:
                'Perform calculations across multiple rows and return a single result: COUNT(), SUM(), AVG(), MIN(), MAX().',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX'],
              blocks: [
                {
                  type: 'table',
                  title: 'Aggregate Functions',
                  headers: ['Function', 'Purpose'],
                  rows: [
                    ['`COUNT()`', 'Counts the no. of rows or non-NULL values.'],
                    ['`SUM()`', 'Returns the total of a numeric column.'],
                    ['`AVG()`', 'Returns the average value.'],
                    ['`MIN()`', 'Returns the smallest value.'],
                    ['`MAX()`', 'Returns the largest value.'],
                  ],
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- A. COUNT()
SELECT COUNT(id) FROM students;
SELECT COUNT(*) FROM students; -- Count all rows

-- B. SUM()
SELECT SUM(marks) FROM students;

-- C. AVG()
SELECT AVG(marks) FROM students;

-- D. MIN()
SELECT MIN(marks) FROM students;

-- E. MAX()
SELECT MAX(marks) FROM students;`,
                },
              ],
            },
            {
              id: 'sql-string-functions',
              title: '2. String Functions',
              summary:
                'Manipulate and format text values with UPPER(), LOWER(), CONCAT(), LENGTH(), SUBSTRING(), and TRIM().',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['UPPER', 'LOWER', 'CONCAT', 'LENGTH', 'SUBSTRING', 'TRIM'],
              blocks: [
                {
                  type: 'table',
                  title: 'String Functions',
                  headers: ['Function', 'Purpose'],
                  rows: [
                    ['`UPPER()`', 'Converts text to uppercase.'],
                    ['`LOWER()`', 'Converts text to lowercase.'],
                    ['`CONCAT()`', 'Combines two or more strings.'],
                    ['`LENGTH()`', 'Returns the length of a string in bytes.'],
                    ['`SUBSTRING()`', 'Extracts a portion of a string.'],
                    ['`TRIM()`', 'Removes leading and trailing spaces.'],
                  ],
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- A. UPPER()
SELECT UPPER(name) FROM students;

-- B. LOWER()
SELECT LOWER(name) FROM students;

-- C. CONCAT()
SELECT CONCAT(first_name, ' ', last_name) FROM students;

-- D. LENGTH()
SELECT LENGTH(name) FROM students;

-- E. SUBSTRING()
SELECT SUBSTRING(name, 1, 3) FROM students;

-- F. TRIM()
SELECT TRIM(name) FROM students;`,
                },
              ],
            },
            {
              id: 'sql-numeric-and-date-functions',
              title: '3. Numeric Functions & 4. Date Functions',
              summary:
                'Mathematical operations (ROUND, ABS) and date extraction/difference functions (CURRENT_DATE, YEAR, MONTH, DATEDIFF).',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['ROUND', 'ABS', 'CURRENT_DATE', 'YEAR', 'MONTH', 'DATEDIFF'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Numeric Functions',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- A. ROUND(): Rounds a number to specified decimal places
SELECT ROUND(85.6789, 2);  -- Output: 85.68

-- B. ABS(): Returns the absolute (positive) value
SELECT ABS(-25);           -- Output: 25`,
                },
                {
                  type: 'heading',
                  text: 'Date Functions',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- A. CURRENT_DATE: Returns the current date
SELECT CURRENT_DATE;

-- B. YEAR(): Extracts the year from a date
SELECT YEAR(join_date) FROM students;

-- C. MONTH(): Extracts the month from a date
SELECT MONTH(join_date) FROM students;

-- D. DATEDIFF() (MySQL): Difference between two dates in days
SELECT DATEDIFF(end_date, start_date) FROM tb_name;
SELECT DATEDIFF(CURRENT_DATE, join_date) FROM students;`,
                },
              ],
            },
          ],
        },
        {
          id: 'sql-grouping-having',
          title: '6. Grouping & Filtering Groups (GROUP BY & HAVING)',
          description:
            'Aggregate rows across single or multiple columns with GROUP BY, filter groups with HAVING, and compare WHERE vs HAVING.',
          tags: ['GROUP BY', 'HAVING', 'WHERE vs HAVING'],
          concepts: [
            {
              id: 'sql-group-by',
              title: 'GROUP BY (Single & Multiple Columns)',
              summary:
                'Combine rows sharing column values into summary groups using COUNT(), SUM(), AVG(), MIN(), and MAX().',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['GROUP BY', 'Aggregates'],
              blocks: [
                {
                  type: 'heading',
                  text: 'GROUP BY (Single Column)',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- Syntax
SELECT col_name, AGG_FUNCTION(col_name)
FROM tb_name
GROUP BY col_name;

-- Example 1: Count students in each city
SELECT city, COUNT(*) AS total_students
FROM students
GROUP BY city;

-- Example 2: Find average marks in each city
SELECT city, AVG(marks) AS avg_marks
FROM students
GROUP BY city;`,
                },
                {
                  type: 'heading',
                  text: 'GROUP BY (Multiple Columns)',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- Syntax
SELECT col1, col2, AGG_FUN(col3)
FROM tb_name
GROUP BY col1, col2;

-- Example 1: Count students for each city and gender combination
SELECT city, gender, COUNT(*) AS total_students
FROM students
GROUP BY city, gender;

-- Example 2: Average marks for each city and gender combination
SELECT city, gender, AVG(marks) AS average_marks
FROM students
GROUP BY city, gender;`,
                },
              ],
            },
            {
              id: 'sql-having-and-where-comparison',
              title: 'HAVING Clause & WHERE vs HAVING',
              summary:
                'Filter aggregated groups after GROUP BY using HAVING, and understand key differences between WHERE and HAVING.',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['HAVING', 'WHERE vs HAVING'],
              blocks: [
                {
                  type: 'paragraph',
                  text: '`HAVING` is used to filter groups **after** applying `GROUP BY`, usually based on aggregate function conditions.',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- Syntax
SELECT col_name, AGG_FUN(col_name)
FROM tab_name
GROUP BY col_name
HAVING condition;

-- Example 1: Cities having more than 2 students
SELECT city, COUNT(*) AS total_students
FROM students
GROUP BY city
HAVING COUNT(*) > 2;

-- Example 2: Cities where average marks > 80
SELECT city, AVG(marks) AS average_marks
FROM students
GROUP BY city
HAVING AVG(marks) > 80;

-- Multiple Cols + HAVING
SELECT city, gender, COUNT(*) AS total_students
FROM students
GROUP BY city, gender
HAVING COUNT(*) > 2;`,
                },
                {
                  type: 'table',
                  title: 'WHERE vs HAVING',
                  headers: ['WHERE', 'HAVING'],
                  rows: [
                    ['Filters individual rows.', 'Filters groups.'],
                    ['Applied before `GROUP BY`.', 'Applied after `GROUP BY`.'],
                    [
                      'Generally used with normal conditions.',
                      'Commonly used with aggregate functions.',
                    ],
                    [
                      'Cannot directly use aggregate functions in its condition.',
                      'Can use aggregate functions in its condition.',
                    ],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'sql-joins-subqueries',
          title: '7. SQL Joins & Subqueries',
          description:
            'Combine related tables with all 5 Join types (with Venn diagram) and write Single-Row, Multi-Row, EXISTS & NOT EXISTS subqueries.',
          tags: ['INNER JOIN', 'LEFT JOIN', 'SELF JOIN', 'Subqueries', 'EXISTS'],
          concepts: [
            {
              id: 'sql-joins',
              title: 'Types of Joins (Venn Diagram & Queries)',
              summary:
                'INNER, LEFT, RIGHT, FULL OUTER, and SELF joins explained visually with Venn diagrams, syntax, and examples.',
              difficulty: 'Intermediate',
              estimatedMinutes: 8,
              tags: ['Joins', 'Venn Diagram', 'INNER/LEFT/RIGHT/FULL/SELF'],
              blocks: [
                {
                  type: 'image',
                  title: 'SQL Joins Visual Guide',
                  src: '/images/sql/sql-joins.svg',
                  alt: 'Venn diagrams showing INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN, and SELF JOIN',
                },
                {
                  type: 'table',
                  title: 'Types of Joins',
                  headers: ['JOIN Type', 'Purpose'],
                  rows: [
                    ['`INNER JOIN`', 'Only matching rows from both tables.'],
                    [
                      '`LEFT JOIN`',
                      'All rows from the left table + matching rows from the right.',
                    ],
                    [
                      '`RIGHT JOIN`',
                      'All rows from the right table + matching rows from the left.',
                    ],
                    ['`FULL OUTER JOIN`', 'All rows from both tables.'],
                    ['`SELF JOIN`', 'A table joined with itself.'],
                  ],
                },
                {
                  type: 'code',
                  language: 'sql',
                  filename: 'sql_joins.sql',
                  code: `-- 1. INNER JOIN
SELECT s.name, d.dept_name
FROM students s
INNER JOIN departments d
ON s.dept_id = d.dept_id;

-- 2. LEFT JOIN (LEFT OUTER JOIN)
SELECT e.emp_id, e.emp_name, d.dept_name
FROM Employees e
LEFT JOIN Departments d
ON e.dept_id = d.dept_id;

-- 3. RIGHT JOIN (RIGHT OUTER JOIN)
SELECT s.student_id, s.name, d.dept_name
FROM students s
RIGHT JOIN departments d
ON s.dept_id = d.dept_id;

-- 4. FULL OUTER JOIN
SELECT s.student_id, s.name, e.course
FROM students s
FULL OUTER JOIN enrollments e
ON s.student_id = e.student_id;

-- 5. SELF JOIN (Employees and their Managers)
SELECT e.emp_name AS employee, m.emp_name AS manager
FROM Employees e
LEFT JOIN Employees m
ON e.manager_id = m.emp_id;`,
                },
              ],
            },
            {
              id: 'sql-subqueries',
              title: 'SQL Subqueries (Single-Row, Multi-Row & EXISTS)',
              summary:
                'Nested queries: Single-Row (=, >, <), Multi-Row (IN, ANY, ALL), and correlated EXISTS / NOT EXISTS operators.',
              difficulty: 'Intermediate',
              estimatedMinutes: 7,
              tags: ['Subqueries', 'Single-Row', 'Multi-Row', 'EXISTS'],
              blocks: [
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'How Subqueries Execute',
                  text: 'A **Subquery** is a query written inside another SQL query. The **inner query executes first**, and its result is used by the **outer query**.',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- General Subquery Syntax
SELECT cols FROM tb_name
WHERE col_name operator (
    SELECT col_name FROM tb_name
    WHERE condition
);`,
                },
                {
                  type: 'heading',
                  text: 'a. Single-Row Subquery',
                },
                {
                  type: 'paragraph',
                  text: 'Returns **exactly one row (one value)**. Operators: `=`, `>`, `<`, `>=`, `<=`.',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- Example 1: Students scoring above average
SELECT name, marks FROM students
WHERE marks > (
    SELECT AVG(marks) FROM students
);

-- Example 2: Student with the highest marks
SELECT name, marks
FROM students
WHERE marks = (
    SELECT MAX(marks) FROM students
);`,
                },
                {
                  type: 'heading',
                  text: 'b. Multi-Row Subquery',
                },
                {
                  type: 'paragraph',
                  text: 'Returns **multiple rows (values)**. Operators: `IN`, `ANY`, `ALL`.',
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- Students in departments located in Hyderabad
SELECT name, dept_id
FROM students
WHERE dept_id IN (
    SELECT dept_id
    FROM departments
    WHERE location = 'Hyderabad'
);`,
                },
                {
                  type: 'heading',
                  text: 'c. SQL Subqueries with EXISTS & NOT EXISTS',
                },
                {
                  type: 'list',
                  items: [
                    '**EXISTS**: Checks whether the subquery returns at least one row (`TRUE` if a matching row exists). Commonly used with correlated subqueries.',
                    '**NOT EXISTS**: Checks whether the subquery returns no rows (`TRUE` when no matching row exists).',
                  ],
                },
                {
                  type: 'code',
                  language: 'sql',
                  code: `-- A. EXISTS: Departments that have at least one student
SELECT d.dept_name FROM departments d
WHERE EXISTS (
    SELECT 1 FROM students s
    WHERE s.dept_id = d.dept_id
);

-- B. NOT EXISTS: Departments that have no students
SELECT d.dept_name FROM departments d
WHERE NOT EXISTS (
    SELECT 1 FROM students s
    WHERE s.dept_id = d.dept_id
);`,
                },
              ],
            },
          ],
        },
      ],
    },
﻿    {
      id: 'python-programming',
      title: 'Python Programming Language',
      description:
        'Introduction, Input/Output, Comments, Data Types, Variables, Expressions, Operators, Strings, Control Structures, Functions, Modules/Packages, Data Structures, File Handling, Exceptions, Comprehensions, OOP, and Additional Concepts.',
      tags: ['Python', 'Data Structures', 'OOP', 'Functions', 'File Handling', 'Modules'],
      concepts: [],
      subTopics: [
        {
          id: 'py-intro-io-comments',
          title: '1. Introduction, I/O & Comments',
          description:
            'Introduction to Python, How Python Works, Features, pip & python -m, Running a Program, Input, Output, and Comments.',
          tags: ['Introduction', 'PVM', 'pip', 'Input/Output', 'Comments'],
          concepts: [
            {
              id: 'py-intro-and-how-it-works',
              title: 'Introduction to Python, Features, pip, PVM & Running Programs',
              summary:
                'Creator Guido van Rossum, how Python bytecode executes in PVM, core features, pip, python -m, stable versions, and steps S1–S4 to run hello.py.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Guido van Rossum', 'PVM', 'pip', 'Features', 'hello.py'],
              blocks: [
                { type: 'heading', text: 'Introduction to Python' },
                {
                  type: 'list',
                  items: [
                    'Python was created by **Guido van Rossum**.',
                    'Python is a high-level, interpreted, object-oriented, general-purpose programming language used for developing software, websites, data analysis, artificial intelligence, and many other applications.',
                  ],
                },
                { type: 'heading', text: 'How Python Works' },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Execution Pipeline',
                  text: '`Python Code (.py) → Interpreter → Bytecode (.pyc) → PVM → Execution → Output`',
                },
                { type: 'heading', text: 'Features of Python' },
                {
                  type: 'list',
                  items: [
                    '**Easy to Learn & Read**: Simple, English-like syntax.',
                    '**Interpreted**: Executes code using an interpreter.',
                    '**High-Level**: Hides complex hardware details.',
                    '**Object-Oriented**: Supports classes and objects.',
                    '**Dynamically Typed**: No need to declare variable types explicitly.',
                    '**Portable**: Runs on different operating systems.',
                    '**Large Library**: Provides many built-in modules.',
                    '**Free & Open Source**: Free to use and modify.',
                    '**Extensible**: Can work with C and C++.',
                  ],
                },
                { type: 'heading', text: 'What is pip?' },
                {
                  type: 'paragraph',
                  text: '`pip` (Pip Installs Packages) is used to install and manage external Python packages/libraries. **Ex**: `pip install numpy`',
                },
                { type: 'heading', text: 'What is python -m?' },
                {
                  type: 'paragraph',
                  text: '`python -m` runs a module as a script using the current Python interpreter. **Ex**: `python -m pip install pandas`',
                },
                { type: 'heading', text: 'What is the Stable Python Version?' },
                {
                  type: 'list',
                  items: [
                    '**Python 3.x** is the standard version used.',
                    'The latest stable release is **Python 3.14.5**.',
                  ],
                },
                { type: 'heading', text: 'What is PVM?' },
                {
                  type: 'paragraph',
                  text: '**PVM (Python Virtual Machine)** is a component that executes Python bytecode and converts it into machine instructions to produce output.',
                },
                { type: 'heading', text: 'How to create and run a Python program' },
                {
                  type: 'list',
                  items: [
                    '**Step 1 — Create a Python file**: Open any editor (VS Code, IDLE, or Notepad) and create `hello.py`.',
                    '**Step 2 — Write Python code**: Add `print("Hello World")`.',
                    '**Step 3 — Save the file**: Save the file as `hello.py`.',
                    '**Step 4 — Run the program**: Open a terminal or command prompt and run `python hello.py` or `python3 hello.py`.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  filename: 'hello.py',
                  code: `print("Hello World")

# Run: python hello.py  (or)  python3 hello.py
# Output:
# Hello World`,
                },
              ],
            },
            {
              id: 'py-input-output-comments',
              title: 'Input, Output & Python Comments',
              summary:
                'Taking user input via input(), formatted output via print() and .nf precision, and Single-line vs Multi-line comments.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['input()', 'print()', '.nf', 'Comments'],
              blocks: [
                { type: 'heading', text: 'Input' },
                {
                  type: 'paragraph',
                  text: 'Input is used to take data from the user using `input()`.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
variable = input("message")
variable = data_type(input("message")) # for numerical datatypes

# Example:
name = input("Enter your name: ")
print(name)`,
                },
                { type: 'heading', text: 'Output' },
                {
                  type: 'paragraph',
                  text: 'Output displays results using the `print()` function. Format specifiers like `:.nf` limit floating-point numbers to `n` decimal places.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
print(f"{value:.2f}")

# Example:
name = "Sai"
score = 92.456
print(name)
print(f"Score: {score:.2f}")
# Output:
# Sai
# Score: 92.46`,
                },
                { type: 'heading', text: 'Python Comments' },
                {
                  type: 'paragraph',
                  text: 'Comments are used to explain code and are ignored by the interpreter.',
                },
                { type: 'heading', text: 'Single-line Comment' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
# comment

# Example:
# Print message
print("Hello")`,
                },
                { type: 'heading', text: 'Multi-line Comment' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
"""
comment
"""

# Example:
'''
This is
a multi-line
comment
'''
print("Hello")`,
                },
              ],
            },
          ],
        },
        {
          id: 'py-datatypes-variables-operators',
          title: '2. Data Types, Variables, Operators & Math',
          description:
            'Python Datatypes, Variables & Naming Rules, Expressions & Types, all 6 Operator groups, and Built-in Mathematical Functions.',
          tags: ['Datatypes', 'Variables', 'Expressions', 'Operators', 'Math Functions'],
          concepts: [
            {
              id: 'py-datatypes-variables-expressions',
              title: 'Python Datatypes, Variables & Expressions',
              summary:
                'Data Types hierarchy, Variable syntax & 6 naming rules, and the 4 types of Python Expressions.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Datatypes', 'Variables', 'Expressions'],
              blocks: [
                { type: 'heading', text: 'Python Datatypes' },
                {
                  type: 'image',
                  src: '/images/python/python-datatypes.svg',
                  alt: 'Python Data Types diagram showing Numeric (Integer, Complex Number, Float), Dictionary, Boolean, Set, and Sequence Type (Strings, List, Tuple)',
                  title: 'Python Data Types',
                  caption: 'Python built-in data types: Numeric, Dictionary, Boolean, Set, and Sequence Type.',
                },
                { type: 'heading', text: 'Variables in Python' },
                {
                  type: 'paragraph',
                  text: 'A **variable** is a name used to store data in memory.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
variable_name = value`,
                },
                {
                  type: 'list',
                  title: 'Rules for naming variables',
                  items: [
                    'Must start with a letter or `_`',
                    'Cannot start with a number',
                    'Can contain letters, numbers, and `_`',
                    'No spaces allowed & special symbols (except `_`)',
                    'Cannot use Python keywords',
                    'Variable names are case-sensitive',
                  ],
                },
                { type: 'heading', text: 'Expressions in Python' },
                {
                  type: 'paragraph',
                  text: 'An **expression** is a combination of values, variables, operators, and function calls that produces a result.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
# expression -> value + operator + value

# Example:
x = 10 + 5`,
                },
                {
                  type: 'list',
                  title: 'Types of expressions',
                  items: [
                    '**Arithmetic Expression** — Ex: `10 + 5`',
                    '**Relational Expression** — Ex: `10 > 5`',
                    '**Logical Expression** — Ex: `True and False`',
                    '**Assignment Expression** — Ex: `x = 10`',
                  ],
                },
              ],
            },
            {
              id: 'py-operators-and-math-functions',
              title: 'Operators in Python & Built-in Mathematical Functions',
              summary:
                'Arithmetic, Comparison, Logical, Bitwise, Membership, and Assignment operator tables plus built-in mathematical functions.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Operators', 'Arithmetic', 'Comparison', 'Logical', 'Bitwise', 'Math Functions'],
              blocks: [
                {
                  type: 'table',
                  title: 'Arithmetic Operators',
                  headers: ['Operator', 'Meaning'],
                  rows: [
                    ['`+`', 'Addition'],
                    ['`-`', 'Subtraction'],
                    ['`*`', 'Multiplication'],
                    ['`/`', 'Division (float result)'],
                    ['`%`', 'Remainder'],
                    ['`**`', 'Exponentiation'],
                    ['`//`', 'Floor division'],
                  ],
                },
                {
                  type: 'table',
                  title: 'Comparison Operators',
                  headers: ['Operator', 'Meaning'],
                  rows: [
                    ['`==`', 'Equal'],
                    ['`!=`', 'Not equal'],
                    ['`>`', 'Greater than'],
                    ['`<`', 'Less than'],
                    ['`>=`', 'Greater than or equal'],
                    ['`<=`', 'Less than or equal'],
                  ],
                },
                {
                  type: 'table',
                  title: 'Logical Operators',
                  headers: ['Operator', 'Meaning'],
                  rows: [
                    ['`and`', 'Both conditions True'],
                    ['`or`', 'At least one condition True'],
                    ['`not`', 'Reverses the result'],
                  ],
                },
                {
                  type: 'table',
                  title: 'Bitwise Operators',
                  headers: ['Operator', 'Meaning'],
                  rows: [
                    ['`&`', 'Bitwise AND'],
                    ['`|`', 'Bitwise OR'],
                    ['`^`', 'Bitwise XOR'],
                    ['`~`', 'Bitwise NOT'],
                    ['`<<`', 'Bitwise Left Shift'],
                    ['`>>`', 'Bitwise Right Shift'],
                  ],
                },
                {
                  type: 'table',
                  title: 'Membership Operators',
                  headers: ['Operator', 'Meaning'],
                  rows: [
                    ['`in`', 'Value exists in sequence'],
                    ['`not in`', 'Value does not exist in sequence'],
                  ],
                },
                {
                  type: 'table',
                  title: 'Assignment Operators',
                  headers: ['Operator', 'Meaning'],
                  rows: [
                    ['`=`', 'Assign value'],
                    ['`+=`', 'Add and assign'],
                    ['`-=`', 'Subtract and assign'],
                    ['`*=`', 'Multiply and assign'],
                    ['`/=`', 'Divide and assign'],
                    ['`%=`', 'Modulus and assign'],
                    ['`//=`', 'Floor divide and assign'],
                    ['`**=`', 'Power and assign'],
                  ],
                },
                {
                  type: 'table',
                  title: 'Python Built-in Mathematical Functions',
                  headers: ['Function', 'Syntax', 'Example', 'Output'],
                  rows: [
                    ['`abs()`', '`abs(number)`', '`abs(-10)`', '`10`'],
                    ['`round()`', '`round(number)`', '`round(4.6)`', '`5`'],
                    ['`pow()`', '`pow(a, b)`', '`pow(2, 3)`', '`8`'],
                    ['`max()`', '`max(values)`', '`max(10, 20, 5)`', '`20`'],
                    ['`min()`', '`min(values)`', '`min(10, 20, 5)`', '`5`'],
                    ['`sum()`', '`sum(iterable)`', '`sum([1, 2, 3])`', '`6`'],
                    ['`divmod()`', '`divmod(a, b)`', '`divmod(10, 3)`', '`(3, 1)`'],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'py-strings',
          title: '3. Strings & String Methods',
          description:
            'Strings in Python, String Characteristics, all 6 String Operations separately, and all 5 String Method categories.',
          tags: ['Strings', 'Slicing', 'Indexing', 'String Methods'],
          concepts: [
            {
              id: 'py-string-basics-operations',
              title: 'Strings & String Operations',
              summary:
                'String quotes and characteristics, followed by Concatenation, Repetition, Indexing, Slicing, Membership, and Comparison.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Strings', 'Concatenation', 'Repetition', 'Indexing', 'Slicing', 'Membership', 'Comparison'],
              blocks: [
                { type: 'heading', text: 'Strings in Python' },
                {
                  type: 'paragraph',
                  text: 'A **string** is a sequence of characters enclosed in single (`\' \'`), double (`" "`) or triple quotes (`\'\'\' \'\'\'`).',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `name = "Python"
city = 'Hyderabad'
message = """Hello Welcome"""`,
                },
                {
                  type: 'list',
                  title: 'String Characteristics',
                  items: [
                    '**Ordered**: Maintains the sequence of characters.',
                    '**Immutable**: Cannot be modified after creation.',
                    '**Indexing and Slicing**: Supports accessing individual characters and extracting parts of a string.',
                    '**Duplicates**: Allows duplicate characters.',
                  ],
                },
                { type: 'heading', text: 'Concatenation (+)' },
                { type: 'paragraph', text: 'Joins two or more strings.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `a = "Hello"
b = "Python"
print(a + " " + b)
# Output:
# Hello Python`,
                },
                { type: 'heading', text: 'Repetition (*)' },
                { type: 'paragraph', text: 'Repeats a string multiple times.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `print("Hi" * 3)
# Output:
# HiHiHi`,
                },
                { type: 'heading', text: 'Indexing' },
                { type: 'paragraph', text: 'Accesses individual characters using their index.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `text = "Python"
print(text[0])
print(text[-1])
# Output:
# P
# n`,
                },
                { type: 'heading', text: 'Slicing' },
                { type: 'paragraph', text: 'Extracts a part of a string. **Syntax**: `string[start:stop:step]`' },
                {
                  type: 'code',
                  language: 'python',
                  code: `text = "Python"
print(text[0:4])
print(text[2:])
# Output:
# Pyth
# thon`,
                },
                { type: 'heading', text: 'Membership (in, not in)' },
                { type: 'paragraph', text: 'Checks whether a character or substring exists in a string.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `text = "Python"
print("th" in text)
print("Java" not in text)
# Output:
# True
# True`,
                },
                { type: 'heading', text: 'Comparison' },
                { type: 'paragraph', text: 'Compares strings lexicographically based on Unicode values.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `print("apple" == "apple")
print("abc" > "abd")
# Output:
# True
# False`,
                },
              ],
            },
            {
              id: 'py-string-methods',
              title: 'String Methods in Python',
              summary:
                'Case Conversion, Boolean Checking, Search, Modification, and Formatting methods with individual programs and outputs.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['lower()', 'isdigit()', 'find()', 'replace()', 'split()', 'center()'],
              blocks: [
                { type: 'heading', text: 'Case Conversion Methods' },
                {
                  type: 'paragraph',
                  text: 'These methods change the case of characters in a string.',
                },
                {
                  type: 'list',
                  items: [
                    '`lower()`',
                    '`upper()`',
                    '`capitalize()`',
                    '`title()`',
                    '`casefold()`',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Common Program
text = "hello python"
print(text.lower())
print(text.upper())
print(text.capitalize())
print(text.title())
print(text.casefold())
# Output:
# hello python
# HELLO PYTHON
# Hello python
# Hello Python
# hello python`,
                },
                { type: 'heading', text: 'Checking Methods (Boolean)' },
                {
                  type: 'paragraph',
                  text: 'These methods check string conditions and return `True` or `False`.',
                },
                {
                  type: 'list',
                  items: [
                    '`isdecimal()`',
                    '`isdigit()`',
                    '`isalnum()`',
                    '`isalpha()`',
                    '`islower()`',
                    '`isupper()`',
                    '`isspace()`',
                    '`istitle()`',
                    '`startswith()`',
                    '`endswith()`',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Common Program
text = "Python"
print("123".isdecimal())
print("123".isdigit())
print("abc123".isalnum())
print("Python".isalpha())
print("hello".islower())
print("HELLO".isupper())
print(" ".isspace())
print("Hello World".istitle())
print(text.startswith("Py"))
print(text.endswith("on"))
# Output:
# True (for all 10 statements)`,
                },
                { type: 'heading', text: 'Search Methods' },
                {
                  type: 'paragraph',
                  text: 'These methods search for a substring or count its occurrences.',
                },
                {
                  type: 'list',
                  items: [
                    '`find()`',
                    '`index()`',
                    '`count()`',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Common Program
text = "banana"
print(text.find("na"))
print(text.index("na"))
print(text.count("a"))
# Output:
# 2
# 2
# 3`,
                },
                { type: 'heading', text: 'Modification Methods' },
                {
                  type: 'paragraph',
                  text: 'These methods return modified strings or split and combine strings. They do not modify the original string.',
                },
                {
                  type: 'list',
                  items: [
                    '`replace()`',
                    '`split()`',
                    '`join()`',
                    '`strip()`',
                    '`lstrip()`',
                    '`rstrip()`',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Common Program
text = "Hello Python"
print(text.replace("Python", "World"))
print(text.split())
print("-".join(["Hello", "Python"]))
print(" hi ".strip())
print(" hi".lstrip())
print("hi ".rstrip())
# Output:
# Hello World
# ['Hello', 'Python']
# Hello-Python
# hi
# hi
# hi`,
                },
                { type: 'heading', text: 'Formatting Methods' },
                {
                  type: 'paragraph',
                  text: 'These methods adjust the alignment of a string within a specified width.',
                },
                {
                  type: 'list',
                  items: [
                    '`center()`',
                    '`ljust()`',
                    '`rjust()`',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `text = "Hi"
print(text.center(6))
print(text.ljust(5))
print(text.rjust(5))
# Output:
#   Hi  
# Hi   
#    Hi`,
                },
                {
                  type: 'list',
                  title: 'Note',
                  items: [
                    '`center()` – Aligns the string in the center.',
                    '`ljust()` – Aligns the string to the left.',
                    '`rjust()` – Aligns the string to the right.',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'py-control-structures',
          title: '4. Control Structures',
          description:
            'Selection statements (if, if-else, if-elif-else, Nested if), Iteration (for, while), and Jump Statements (break, continue, pass).',
          tags: ['Control Structures', 'if-elif-else', 'for', 'while', 'break', 'continue', 'pass'],
          concepts: [
            {
              id: 'py-selection-statements',
              title: 'Selection (Decision Making)',
              summary:
                'Overview of control structures with syntax, examples, and outputs for if, if-else, if-elif-else, and nested if statements.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['if', 'if-else', 'if-elif-else', 'Nested if'],
              blocks: [
                {
                  type: 'paragraph',
                  text: 'Control structures determine the flow of program execution.',
                },
                {
                  type: 'list',
                  title: 'Types of Control Structures',
                  items: [
                    '**Selection** – Decision-making.',
                    '**Iteration** – Looping.',
                    '**Jump Statements** – Transfer of control.',
                  ],
                },
                { type: 'heading', text: 'a. if Statement' },
                { type: 'paragraph', text: 'Executes a block of code when the condition is True.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax
if condition:
    statements

# Example
age = 20
if age >= 18:
    print("Eligible to vote")
# Output:
# Eligible to vote`,
                },
                { type: 'heading', text: 'b. if-else Statement' },
                { type: 'paragraph', text: 'Executes one block when the condition is True and another block when it is False.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax
if condition:
    statements
else:
    statements

# Example
num = 7
if num % 2 == 0:
    print("Even")
else:
    print("Odd")
# Output:
# Odd`,
                },
                { type: 'heading', text: 'c. if-elif-else Statement' },
                { type: 'paragraph', text: 'Used to check multiple conditions and execute the first block whose condition is True.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax
if condition1:
    statements
elif condition2:
    statements
else:
    statements

# Example
marks = 75
if marks >= 90:
    print("Grade A")
elif marks >= 60:
    print("Grade B")
else:
    print("Grade C")
# Output:
# Grade B`,
                },
                { type: 'heading', text: 'd. Nested if Statement' },
                { type: 'paragraph', text: 'An if statement placed inside another if statement is called a nested if.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax
if condition1:
    if condition2:
        statements
    else:
        statements

# Example
age = 22
has_id = True
if age >= 18:
    if has_id:
        print("Allowed")
    else:
        print("ID required")
else:
    print("Not eligible")
# Output:
# Allowed`,
                },
              ],
            },
            {
              id: 'py-iteration-and-jump',
              title: 'Iteration (Loops) & Jump Statements',
              summary:
                'How for and while loops repeat execution, how break, continue, and pass alter control flow, and a comparison table of jump statements.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['for', 'while', 'break', 'continue', 'pass'],
              blocks: [
                { type: 'heading', text: 'Iteration (Looping)' },
                {
                  type: 'list',
                  items: [
                    '**for loop**: Used to iterate over a sequence or iterable. Commonly used when the number of iterations is known.',
                    '**while loop**: Used to repeat statements as long as a condition is True. Commonly used when the number of iterations is not known in advance.',
                  ],
                },
                { type: 'heading', text: 'a. for Loop' },
                { type: 'paragraph', text: 'Executes a block of code for each element in a sequence or iterable.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax
for variable in sequence:
    statements

# Example
for i in range(1, 6):
    print(i)
# Output:
# 1
# 2
# 3
# 4
# 5`,
                },
                { type: 'heading', text: 'b. while Loop' },
                { type: 'paragraph', text: 'Executes a block of code repeatedly as long as the given condition is True.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax
# Initialization
while condition:
    statements
    # Increment / Decrement

# Example
i = 1
while i <= 5:
    print(i)
    i += 1
# Output:
# 1
# 2
# 3
# 4
# 5`,
                },
                { type: 'heading', text: 'Jump Statements' },
                { type: 'paragraph', text: 'Jump statements are used to change the normal flow of loop execution.' },
                { type: 'heading', text: 'a. break Statement' },
                { type: 'paragraph', text: 'Immediately terminates the loop and transfers control to the statement after the loop.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `for i in range(1, 6):
    if i == 3:
        break
    print(i)
# Output:
# 1
# 2`,
                },
                { type: 'heading', text: 'b. continue Statement' },
                { type: 'paragraph', text: 'Skips the remaining statements in the current iteration and moves to the next iteration.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `for i in range(1, 6):
    if i == 3:
        continue
    print(i)
# Output:
# 1
# 2
# 4
# 5`,
                },
                { type: 'heading', text: 'c. pass Statement' },
                { type: 'paragraph', text: 'Does nothing and is used as a placeholder when a statement is syntactically required.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `for i in range(1, 6):
    if i == 3:
        pass
    print(i)
# Output:
# 1
# 2
# 3
# 4
# 5`,
                },
                {
                  type: 'table',
                  title: 'Difference Between Jump Statements',
                  headers: ['Statement', 'Function'],
                  rows: [
                    ['`break`', 'Terminates the loop immediately.'],
                    ['`continue`', 'Skips the current iteration.'],
                    ['`pass`', 'Does nothing; acts as a placeholder.'],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'py-functions',
          title: '5. Functions, Scope, Lambda & Recursion',
          description:
            'Functions, Built-in vs User-defined, 5 Argument Types, Scope & Lifetime, Lambda Functions, Docstrings, and Recursive Functions.',
          tags: ['Functions', 'Arguments', 'Scope', 'Lambda', 'Docstrings', 'Recursion'],
          concepts: [
            {
              id: 'py-functions-and-arguments',
              title: 'Functions in Python & Types of Arguments',
              summary:
                'Built-in vs user-defined functions, syntax, advantages, and argument types (Positional, Keyword, Default, *args, and **kwargs).',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['def', 'Positional', 'Keyword', 'Default', '*args', '**kwargs'],
              blocks: [
                { type: 'heading', text: 'Functions in Python' },
                { type: 'paragraph', text: 'A **function** is a reusable block of code that performs a specific task.' },
                {
                  type: 'list',
                  title: 'Advantages of Functions',
                  items: [
                    'Avoids code repetition.',
                    'Improves readability.',
                    'Increases code reusability.',
                    'Makes code easier to maintain.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Important Points',
                  items: [
                    'Defined using the `def` keyword.',
                    'Executes only when called.',
                    'Can accept parameters and return values.',
                  ],
                },
                { type: 'heading', text: 'Types of Functions' },
                { type: 'heading', text: 'a. Built-in Functions' },
                {
                  type: 'paragraph',
                  text: 'Predefined functions available in Python. Examples: `print()`, `len()`, `sum()`, `max()`, `min()`.',
                },
                { type: 'heading', text: 'b. User-defined Functions' },
                {
                  type: 'paragraph',
                  text: 'Functions created by the programmer using the `def` keyword.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Function Syntax
def function_name(parameters):
    statements
    return value

# Example
def add(a, b):
    result = a + b
    return result

# Function call
x = add(10, 20)
print(x)
# Output:
# 30`,
                },
                { type: 'heading', text: 'Types of Function Arguments' },
                { type: 'heading', text: 'a. Positional Arguments' },
                { type: 'paragraph', text: 'Arguments are passed to parameters based on their position or order.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `def add(a, b):
    print(a + b)

add(10, 20)
# Output:
# 30`,
                },
                { type: 'heading', text: 'b. Keyword Arguments' },
                { type: 'paragraph', text: 'Arguments are passed using parameter names. Their order does not matter.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `def student(name, age):
    print(name, age)

student(age=20, name="Sai")
# Output:
# Sai 20`,
                },
                { type: 'heading', text: 'c. Default Arguments' },
                { type: 'paragraph', text: 'Parameters are assigned default values, which are used when no argument is passed during the function call.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `def greet(name="Guest"):
    print("Hello", name)

greet()
greet("Sai")
# Output:
# Hello Guest
# Hello Sai`,
                },
                { type: 'heading', text: 'd. Variable-Length Positional Arguments (*args)' },
                { type: 'paragraph', text: 'Allows a function to accept multiple positional arguments. The arguments are stored as a tuple.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `def add(*args):
    print(args)

add(10, 20, 30)
# Output:
# (10, 20, 30)`,
                },
                { type: 'heading', text: 'e. Variable-Length Keyword Arguments (**kwargs)' },
                { type: 'paragraph', text: 'Allows a function to accept multiple keyword arguments. The arguments are stored as a dictionary.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `def student(**kwargs):
    print(kwargs)

student(name="Sai", age=20)
# Output:
# {'name': 'Sai', 'age': 20}`,
                },
                {
                  type: 'table',
                  title: 'Difference Between *args and **kwargs',
                  headers: ['*args', '**kwargs'],
                  rows: [
                    ['Accepts multiple positional arguments.', 'Accepts multiple keyword arguments.'],
                    ['Stores arguments as a tuple.', 'Stores arguments as a dictionary.'],
                  ],
                },
              ],
            },
            {
              id: 'py-scope-lifetime',
              title: 'Scope and Lifetime of Variables',
              summary:
                'Separate examples for Local Scope, Global Scope, Variable Lifetime, and modifying global variables with global.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['Scope', 'Local', 'Global', 'Lifetime', 'global'],
              blocks: [
                { type: 'heading', text: 'Scope and Lifetime of Variables in Python' },
                { type: 'paragraph', text: '**Scope** defines where a variable can be accessed in a program.' },
                { type: 'heading', text: 'a. Local Scope' },
                { type: 'paragraph', text: 'A variable declared inside a function is called a **local variable**. It can be accessed only within that function.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `def test():
    x = 10
    print(x)

test()
# Output:
# 10`,
                },
                { type: 'heading', text: 'b. Global Scope' },
                { type: 'paragraph', text: 'A variable declared outside a function is called a **global variable**. It can be accessed throughout the program.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `x = 100

def test():
    print(x)

test()
print(x)
# Output:
# 100
# 100`,
                },
                { type: 'heading', text: 'Lifetime of Variables & global Keyword' },
                {
                  type: 'list',
                  items: [
                    '**Lifetime** is the period during which a variable exists in memory.',
                    '**Local Variable**: Exists during the execution of the function.',
                    '**Global Variable**: Generally exists until the program terminates.',
                    '**Note**: The `global` keyword allows a function to modify a global variable.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `x = 10

def test():
    global x
    x = 20

test()
print(x)
# Output:
# 20`,
                },
              ],
            },
            {
              id: 'py-lambda-docstrings-recursion',
              title: 'Lambda Functions, Docstrings & Recursive Functions',
              summary:
                'Anonymous lambda functions with examples, documentation strings (__doc__), and recursive functions with factorial.',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['Lambda', 'Docstrings', 'Recursion', 'Factorial'],
              blocks: [
                { type: 'heading', text: 'Lambda (Anonymous) Functions in Python' },
                { type: 'paragraph', text: 'A **lambda function** is a small anonymous function without a name, used for simple operations.' },
                {
                  type: 'list',
                  title: 'Important Points',
                  items: [
                    'Defined using the `lambda` keyword.',
                    'Can accept multiple arguments.',
                    'Contains only one expression.',
                    'Automatically returns the result of the expression.',
                    'Commonly used for short operations.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax
lambda arguments: expression

# Example 1: Square
square = lambda x: x * x
print(square(5))
# Output:
# 25

# Example 2: Addition
add = lambda a, b: a + b
print(add(10, 20))
# Output:
# 30`,
                },
                { type: 'heading', text: 'Documentation Strings (Docstrings) in Python' },
                {
                  type: 'list',
                  items: [
                    'A docstring is a string used to describe the purpose of a function, class, or module.',
                    'Written using triple double quotes (`""" """`) or triple single quotes (`\'\'\' \'\'\'`).',
                    'Used to document code and accessed using the `__doc__` attribute.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax
def function_name():
    """Description"""
    statements

# Example
def add(a, b):
    """Returns sum of two numbers"""
    return a + b

print(add.__doc__)
# Output:
# Returns sum of two numbers`,
                },
                { type: 'heading', text: 'Recursive Functions in Python' },
                {
                  type: 'list',
                  items: [
                    'A recursive function is a function that calls itself until a base condition is met.',
                    'Must have a base condition to stop recursion.',
                    'Each recursive call solves a smaller part of the problem.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax
def function_name():
    if base_condition:
        return value
    return function_name()

# Example: Factorial
def factorial(n):
    if n == 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
# Output:
# 120`,
                },
                {
                  type: 'formula',
                  label: 'Factorial Calculation',
                  expression: '5! = 5 × 4 × 3 × 2 × 1 = 120',
                  explanation: 'Note: The base condition stops further recursive function calls.',
                },
              ],
            },
          ],
        },
        {
          id: 'py-modules-packages-functional',
          title: '6. Modules, Packages, Namespaces & Functional',
          description:
            'Module basics, Math/Random/DateTime/OS modules, dir(), Packages, Namespaces, locals/globals/reload, and map/filter/reduce.',
          tags: ['Modules', 'Packages', 'Namespaces', 'locals', 'globals', 'map', 'filter', 'reduce'],
          concepts: [
            {
              id: 'py-modules-builtin',
              title: 'Modules in Python (Math, Random, DateTime, OS & dir())',
              summary:
                'Module basics and practical programs using Math, Random, DateTime, OS, and dir().',
              difficulty: 'Beginner',
              estimatedMinutes: 7,
              tags: ['math', 'random', 'datetime', 'os', 'dir()'],
              blocks: [
                { type: 'heading', text: 'Module' },
                {
                  type: 'paragraph',
                  text: 'A **module** is a Python file containing functions, variables, or classes that can be reused.',
                },
                {
                  type: 'list',
                  items: [
                    'File with `.py` extension.',
                    'Improves code reusability.',
                    'Imported using `import`.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
import module_name
from module_name import function_name

# Example:
import math
print(math.sqrt(25))
# Output:
# 5.0`,
                },
                { type: 'heading', text: 'Types of Modules' },
                {
                  type: 'list',
                  items: [
                    '**Built-in Modules**: Predefined modules provided by Python. Examples: `math`, `random`, `datetime`.',
                    '**User-defined Modules**: Custom `.py` modules created by the programmer.',
                  ],
                },
                { type: 'heading', text: 'Math Module (import math)' },
                {
                  type: 'list',
                  title: 'Common Math Functions',
                  items: [
                    '`sqrt(x)` – Square root',
                    '`pow(x, y)` – Power (`x` raised to `y`)',
                    '`factorial(x)` – Factorial',
                    '`ceil(x)` – Round up to the nearest integer',
                    '`floor(x)` – Round down to the nearest integer',
                    '`exp(x)` – `e` raised to the power of `x`',
                    '`log(x)` – Natural logarithm',
                    '`log10(x)` – Base-10 logarithm',
                    '`degrees(x)` – Convert radians to degrees',
                    '`radians(x)` – Convert degrees to radians',
                    '`fabs(x)` – Absolute value (float)',
                    '`sin(x)`, `cos(x)`, `tan(x)` – Trigonometric functions (radians)',
                    '`gcd(a, b)` – Greatest Common Divisor',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `import math

print(math.sqrt(25))
print(math.pow(2, 3))
print(math.factorial(5))
print(math.ceil(4.2))
print(math.floor(4.8))
print(math.exp(2))
print(math.log(5))
print(math.log10(100))
print(math.degrees(3.14))
print(math.radians(180))
print(math.fabs(-5))
print(math.sin(0))
print(math.cos(0))
print(math.tan(0))
print(math.gcd(20, 100))
# Output:
# 5.0
# 8.0
# 120
# 5
# 4
# 7.38905609893065
# 1.6094379124341003
# 2.0
# 179.90874767107852
# 3.141592653589793
# 5.0
# 0.0
# 1.0
# 0.0
# 20
# Note: Trigonometric functions accept angles in radians, not degrees.`,
                },
                { type: 'heading', text: 'Random Module (import random)' },
                {
                  type: 'list',
                  items: [
                    '`random()` – Random float between 0 and 1',
                    '`randint(a, b)` – Random integer between a and b (inclusive)',
                    '`randrange()` – Random number from a range',
                    '`choice()` – Selects a random item',
                    '`shuffle()` – Shuffles a list',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `import random

print(random.random())
print(random.randint(1, 10))
print(random.randrange(1, 20, 2))
print(random.choice([1, 2, 3]))

my_list = [1, 2, 3, 4]
random.shuffle(my_list)
print(my_list)
# Output: Values will vary because they are randomly generated.`,
                },
                { type: 'heading', text: 'DateTime Module (from datetime import *)' },
                {
                  type: 'list',
                  items: [
                    '`now()` – Returns the current date and time',
                    '`today()` – Returns the current date',
                    '`strftime()` – Converts a date/time object into a formatted string',
                    '`strptime()` – Parses a formatted string into a date/time object',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `from datetime import *

now = datetime.now()
print(now)
print(date.today())
print(now.strftime("%d-%m-%Y"))
print(datetime.strptime("24-11-2026", "%d-%m-%Y"))
# Output:
# Current date and time
# Current date
# 03-12-2026
# 2026-11-24 00:00:00`,
                },
                { type: 'heading', text: 'OS Module (import os)' },
                {
                  type: 'list',
                  title: 'Functions',
                  items: [
                    '`getcwd()` – Gets current working directory',
                    '`mkdir()` – Creates a folder',
                    '`listdir()` – Lists files and folders',
                    '`remove()` – Deletes a file',
                    '`rename()` – Renames a file',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `import os

print(os.getcwd())
os.mkdir("test")
print(os.listdir())
os.rename("a.txt", "b.txt")
os.remove("b.txt")
# Output: Depends on the current directory and files available.`,
                },
                { type: 'heading', text: 'dir() Function' },
                {
                  type: 'paragraph',
                  text: '`dir()` is used to display all available functions, methods, and attributes in a module.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
dir(module_name)

# Example:
import math
print(dir(math))`,
                },
              ],
            },
            {
              id: 'py-packages-namespaces-locals',
              title: 'Packages, Namespaces, locals(), globals() & reload()',
              summary:
                'Python package organization (mypackage/), Built-in/Global/Local namespaces, locals(), globals(), and importlib.reload().',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['Packages', 'Namespaces', 'locals()', 'globals()', 'reload()'],
              blocks: [
                { type: 'heading', text: 'Packages in Python' },
                {
                  type: 'paragraph',
                  text: 'A **package** is a collection of related Python modules organized in folders.',
                },
                {
                  type: 'list',
                  items: [
                    'Contains multiple modules.',
                    'Usually contains `__init__.py`.',
                    'Improves code reusability and organization.',
                  ],
                },
                { type: 'heading', text: 'Types of Packages' },
                {
                  type: 'list',
                  items: [
                    '**Built-in / Third-party Packages**: Prebuilt packages such as `numpy` and `pandas`.',
                    '**User-defined Packages**: Package folders created by the programmer.',
                  ],
                },
                { type: 'heading', text: 'Package Structure' },
                {
                  type: 'code',
                  language: 'text',
                  code: `mypackage/
    __init__.py
    add.py
    subtract.py`,
                },
                { type: 'heading', text: 'Importing Packages' },
                {
                  type: 'list',
                  items: [
                    '**Import Complete Module**: `import mypackage.add`',
                    '**Import Specific Function**: `from mypackage.add import add`',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# add.py
def add(a, b):
    return a + b

# main.py
from mypackage.add import add
print(add(10, 20))
# Output:
# 30`,
                },
                { type: 'heading', text: 'Namespaces in Python' },
                {
                  type: 'paragraph',
                  text: 'A **namespace** is a collection of names (variables, functions, classes) and their corresponding objects in Python.',
                },
                {
                  type: 'list',
                  items: ['Helps avoid naming conflicts by keeping names separate.'],
                },
                { type: 'heading', text: 'a. Built-in Namespace' },
                {
                  type: 'paragraph',
                  text: 'The built-in namespace contains predefined names that are available everywhere in Python without importing any module.',
                },
                {
                  type: 'paragraph',
                  text: '**Examples**: `print()`, `len()`, `sum()`, `max()`, `min()`, `type()`, `range()`, `input()`.',
                },
                { type: 'heading', text: 'b. Global Namespace' },
                {
                  type: 'paragraph',
                  text: 'The global namespace contains names (variables, functions, and classes) defined at the main program level, outside functions. These names can be accessed throughout the module.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `x = 100

def display():
    print(x)

display()`,
                },
                { type: 'heading', text: 'c. Local Namespace' },
                {
                  type: 'paragraph',
                  text: 'The local namespace contains names (variables and objects) created inside a function. These names can be accessed only within that function.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `def display():
    x = 100
    print(x)

display()`,
                },
                { type: 'heading', text: 'locals(), globals() and reload() in Python' },
                { type: 'heading', text: 'locals()' },
                {
                  type: 'list',
                  items: [
                    'Returns a dictionary of local variables in the current scope.',
                    '**Purpose**: To access or view local variables.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
locals()

# Example:
def test():
    a = 18
    b = 28
    print(locals())

test()`,
                },
                { type: 'heading', text: 'globals()' },
                {
                  type: 'list',
                  items: [
                    'Returns a dictionary of global variables in the program.',
                    '**Purpose**: To access or view global variables.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
globals()

# Example:
x = 100
y = 200
print(globals())`,
                },
                { type: 'heading', text: 'reload()' },
                {
                  type: 'list',
                  items: [
                    'Reloads an already imported module without restarting the program.',
                    '**Purpose**: To update module changes during execution.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
import importlib
importlib.reload(module_name)

# Example:
import math
import importlib

importlib.reload(math)`,
                },
              ],
            },
            {
              id: 'py-functional-programming',
              title: 'Functional Programming: map(), filter() & reduce()',
              summary:
                'Purpose, syntax, examples, and outputs for Python functional utilities map(), filter(), and reduce().',
              difficulty: 'Intermediate',
              estimatedMinutes: 4,
              tags: ['map()', 'filter()', 'reduce()', 'Functional Programming'],
              blocks: [
                { type: 'heading', text: 'Functional Programming in Python' },
                {
                  type: 'paragraph',
                  text: 'Functional programming is a programming approach that uses functions to process data.',
                },
                {
                  type: 'list',
                  title: 'Key Functions',
                  items: [
                    '`map()` – Transforms every item in an iterable using a function.',
                    '`filter()` – Selects items from an iterable that satisfy a condition.',
                    '`reduce()` – Combines elements of an iterable into a single cumulative value.',
                  ],
                },
                { type: 'heading', text: 'map()' },
                {
                  type: 'list',
                  items: [
                    'Applies a function to each element of an iterable.',
                    '**Purpose**: To transform elements.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
map(function, iterable)

# Example:
nums = [1, 2, 3, 4]
result = list(map(lambda x: x * 2, nums))
print(result)
# Output:
# [2, 4, 6, 8]`,
                },
                { type: 'heading', text: 'filter()' },
                {
                  type: 'list',
                  items: [
                    'Selects elements based on a condition.',
                    '**Purpose**: To filter elements.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
filter(function, iterable)

# Example:
nums = [1, 2, 3, 4, 5, 6]
result = list(filter(lambda x: x % 2 == 0, nums))
print(result)
# Output:
# [2, 4, 6]`,
                },
                { type: 'heading', text: 'reduce()' },
                {
                  type: 'list',
                  items: [
                    'Combines multiple elements into a single result.',
                    '**Purpose**: To reduce elements into one value.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
from functools import reduce
reduce(function, iterable)

# Example:
from functools import reduce

nums = [1, 2, 3, 4]
result = reduce(lambda x, y: x + y, nums)
print(result)
# Output:
# 10`,
                },
              ],
            },
          ],
        },
        {
          id: 'py-data-structures',
          title: '7. Data Structures (List, Tuple, Set, Dictionary)',
          description:
            'Separate full sections for Lists, Tuples, Sets, Dictionaries, and the 4-way Difference Table.',
          tags: ['List', 'Tuple', 'Set', 'Dictionary'],
          concepts: [
            {
              id: 'py-lists',
              title: 'Lists in Python (Operations, Functions & Methods)',
              summary:
                'List properties, operations (concatenation, repetition, membership, indexing, slicing, updating), 8 built-in functions, and 11 list methods.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['List', 'List Operations', 'List Methods'],
              blocks: [
                { type: 'heading', text: 'Lists in Python' },
                { type: 'paragraph', text: 'A **list** is an ordered, mutable (changeable) collection of elements enclosed in square brackets `[ ]`.' },
                {
                  type: 'list',
                  title: 'Properties',
                  items: [
                    'Ordered',
                    'Mutable (can modify elements)',
                    'Allows duplicate values',
                    'Can store different data types',
                    'Indexed (starts from `0`)',
                  ],
                },
                { type: 'heading', text: 'List Operations in Python' },
                { type: 'heading', text: 'Concatenation (+)' },
                { type: 'paragraph', text: 'Combines two lists.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `a = [1, 2]
b = [3, 4]
print(a + b)
# Output:
# [1, 2, 3, 4]`,
                },
                { type: 'heading', text: 'Repetition (*)' },
                { type: 'paragraph', text: 'Repeats list elements.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `a = [1, 2]
print(a * 3)
# Output:
# [1, 2, 1, 2, 1, 2]`,
                },
                { type: 'heading', text: 'Membership (in, not in)' },
                { type: 'paragraph', text: 'Checks whether an element exists in a list.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `a = [10, 20, 30]
print(20 in a)
# Output:
# True`,
                },
                { type: 'heading', text: 'Indexing' },
                { type: 'paragraph', text: 'Accesses an element using its index position.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `a = [10, 20, 30]
print(a[1])
# Output:
# 20`,
                },
                { type: 'heading', text: 'Slicing' },
                { type: 'paragraph', text: 'Accesses a range of elements.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `a = [10, 20, 30, 40, 50]
print(a[1:4])
# Output:
# [20, 30, 40]`,
                },
                { type: 'heading', text: 'Updating Elements' },
                { type: 'paragraph', text: 'Changes an existing element using its index.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `a = [10, 20, 30]
a[1] = 100
print(a)
# Output:
# [10, 100, 30]`,
                },
                { type: 'heading', text: 'List Built-in Functions' },
                {
                  type: 'list',
                  items: [
                    '`len()` – Returns the number of elements.',
                    '`max()` – Returns the largest element.',
                    '`min()` – Returns the smallest element.',
                    '`sum()` – Returns the total sum.',
                    '`sorted()` – Returns a new sorted list.',
                    '`list()` – Converts an iterable into a list.',
                    '`any()` – Returns True if at least one element is true.',
                    '`all()` – Returns True if all elements are true.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `a = [10, 20, 30, 40, 50]

print(len(a))                 # 5
print(max(a))                 # 50
print(min(a))                 # 10
print(sum(a))                 # 150
print(sorted([30, 10, 20]))   # [10, 20, 30]
print(list("abc"))            # ['a', 'b', 'c']
print(any([0, 0, 1]))         # True
print(all([1, 2, 3]))         # True`,
                },
                { type: 'heading', text: 'List Methods' },
                {
                  type: 'list',
                  items: [
                    '`append(x)` – Adds an element at the end.',
                    '`insert(i, x)` – Inserts an element at a specific index.',
                    '`extend()` – Adds multiple elements.',
                    '`remove(x)` – Removes the specified value.',
                    '`pop()` – Removes an element by index (default: last element).',
                    '`clear()` – Removes all elements.',
                    '`index(x)` – Returns the index of an element.',
                    '`count(x)` – Counts occurrences of an element.',
                    '`sort()` – Sorts the list.',
                    '`reverse()` – Reverses the list.',
                    '`copy()` – Creates a copy of the list.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `a = [10, 20, 30]
a.append(40)
a.insert(1, 15)
a.extend([50, 60])
print(a)             # [10, 15, 20, 30, 40, 50, 60]

a.remove(15)
print(a)             # [10, 20, 30, 40, 50, 60]

print(a.pop())       # 60
print(a.index(20))   # 1
print(a.count(10))   # 1

a.sort()
print(a)             # [10, 20, 30, 40, 50]

a.reverse()
print(a)             # [50, 40, 30, 20, 10]

b = a.copy()
print(b)             # [50, 40, 30, 20, 10]

a.clear()
print(a)             # []`,
                },
              ],
            },
            {
              id: 'py-tuples',
              title: 'Tuples in Python (Operations, Functions & Methods)',
              summary:
                'Tuple properties, syntax, 5 tuple operations, 8 built-in functions, and tuple methods count() and index().',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Tuple', 'Immutable', 'count()', 'index()'],
              blocks: [
                { type: 'heading', text: 'Tuple in Python' },
                { type: 'paragraph', text: 'A **tuple** is an ordered, immutable collection of elements enclosed in parentheses `( )`.' },
                {
                  type: 'list',
                  title: 'Properties',
                  items: [
                    'Ordered',
                    'Immutable (cannot modify elements)',
                    'Allows duplicate values',
                    'Supports different data types',
                    'Indexed (starts from `0`)',
                    'Generally faster than lists for iteration and access',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax: tuple_name = (elements)
nums = (10, 20, 30, 40)
print(nums)  # Output: (10, 20, 30, 40)`,
                },
                { type: 'heading', text: 'Tuple Operations' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# 1. Concatenation (+)
a = (1, 2)
b = (3, 4)
print(a + b)           # (1, 2, 3, 4)

# 2. Repetition (*)
a = (1, 2)
print(a * 3)           # (1, 2, 1, 2, 1, 2)

# 3. Membership (in, not in)
a = (10, 20, 30)
print(20 in a)         # True

# 4. Indexing
print(a[1])            # 20

# 5. Slicing
a = (10, 20, 30, 40, 50)
print(a[1:4])          # (20, 30, 40)`,
                },
                { type: 'heading', text: 'Tuple Built-in Functions' },
                {
                  type: 'list',
                  items: [
                    '`len()` – Returns the number of elements.',
                    '`max()` – Returns the largest element.',
                    '`min()` – Returns the smallest element.',
                    '`sum()` – Returns the sum of elements.',
                    '`sorted()` – Returns a sorted list.',
                    '`tuple()` – Converts an iterable into a tuple.',
                    '`any()` – Returns True if any element is true.',
                    '`all()` – Returns True if all elements are true.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Common Program
t = (10, 20, 30, 40, 50)
print(len(t))                 # 5
print(max(t))                 # 50
print(min(t))                 # 10
print(sum(t))                 # 150
print(sorted((3, 1, 2)))      # [1, 2, 3]
print(tuple([1, 2, 3]))       # (1, 2, 3)
print(any((0, 0, 1)))         # True
print(all((1, 2, 3)))         # True`,
                },
                { type: 'heading', text: 'Tuple Methods' },
                {
                  type: 'paragraph',
                  text: 'Tuples have only two built-in methods:',
                },
                {
                  type: 'list',
                  items: [
                    '`count()` – Counts occurrences of an element.',
                    '`index()` – Returns the index of an element.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Common Program
t = (10, 20, 10, 30)
print(t.count(10))
print(t.index(20))
# Output:
# 2
# 1`,
                },
              ],
            },
            {
              id: 'py-sets',
              title: 'Sets in Python (Functions & Methods)',
              summary:
                'Set properties, creating an empty set, 8 built-in functions, and all 13 set built-in methods with examples.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Set', 'Unique', 'union', 'intersection', 'difference'],
              blocks: [
                { type: 'heading', text: 'Set in Python' },
                { type: 'paragraph', text: 'A **set** is an unordered, mutable collection of unique elements enclosed in curly braces `{ }`.' },
                {
                  type: 'list',
                  title: 'Properties',
                  items: [
                    'Unordered',
                    'Does not allow duplicate values',
                    'Mutable (elements can be added or removed)',
                    'Does not support indexing or slicing',
                    'Allows different data types (if elements are hashable)',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax & Example:
numbers = {10, 20, 30, 40}
print(numbers)  # {10, 20, 30, 40}

# Empty Set:
s = set()
print(s)        # set()`,
                },
                { type: 'heading', text: 'Set Built-in Functions' },
                {
                  type: 'code',
                  language: 'python',
                  code: `s = {10, 20, 30, 40}
print(len(s))                  # 4
print(max(s))                  # 40
print(min(s))                  # 10
print(sum(s))                  # 100
print(sorted({3, 1, 2}))       # [1, 2, 3]
print(set([1, 2, 2, 3]))       # {1, 2, 3}
print(any({0, 1}))             # True
print(all({1, 2, 3}))          # True`,
                },
                { type: 'heading', text: 'Set Built-in Methods' },
                {
                  type: 'list',
                  items: [
                    '`add(x)` – Adds one element.',
                    '`update()` – Adds multiple elements.',
                    '`remove(x)` – Removes an element; raises an error if absent.',
                    '`discard(x)` – Removes an element; no error if absent.',
                    '`pop()` – Removes an arbitrary element.',
                    '`clear()` – Removes all elements.',
                    '`copy()` – Creates a copy of the set.',
                    '`union()` – Combines two sets.',
                    '`intersection()` – Returns common elements.',
                    '`difference()` – Returns elements in the first set only.',
                    '`symmetric_difference()` – Returns non-common elements.',
                    '`issubset()` – Checks whether a set is a subset.',
                    '`issuperset()` – Checks whether a set is a superset.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `s = {10, 20, 30}
s.add(40)
s.update([50, 60])
print(s)            # {10, 20, 30, 40, 50, 60}

s.remove(20)
print(s)            # {10, 30, 40, 50, 60}

s.discard(100)
print(s)            # {10, 30, 40, 50, 60}

print(s.pop())      # An arbitrary element
s2 = s.copy()
print(s2)           # Remaining elements after pop()

a = {1, 2, 3, 4}
b = {3, 4, 5, 6}
print(a.union(b))                 # {1, 2, 3, 4, 5, 6}
print(a.intersection(b))          # {3, 4}
print(a.difference(b))            # {1, 2}
print(a.symmetric_difference(b))  # {1, 2, 5, 6}
print({1, 2}.issubset(a))         # True
print(a.issuperset({1, 2}))       # True

s.clear()
print(s)            # set()
# Note: Set elements are unordered, so their display order and the element removed by pop() may vary.`,
                },
              ],
            },
            {
              id: 'py-dictionaries-and-comparison',
              title: 'Dictionaries in Python & Comparison Table',
              summary:
                'Dictionary key-value pairs, syntax, 5 operations, built-in functions, 10 methods, and List vs Tuple vs Set vs Dictionary comparison.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Dictionary', 'keys()', 'values()', 'items()', 'Comparison'],
              blocks: [
                { type: 'heading', text: 'Dictionaries in Python' },
                { type: 'paragraph', text: 'A **dictionary** is a mutable collection of key-value pairs enclosed in `{}`.' },
                {
                  type: 'list',
                  title: 'Important Points',
                  items: [
                    'Stores data as `key : value` pairs.',
                    'Mutable (can modify values).',
                    'Keys must be unique.',
                    'Allows different data types.',
                    'Access values using keys.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `student = {
    "name": "Sai",
    "age": 20,
    "marks": 95
}
print(student)  # {'name': 'Sai', 'age': 20, 'marks': 95}`,
                },
                { type: 'heading', text: 'Dictionary Operations' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# 1. Accessing Elements ([])
student = {"name": "Sai", "age": 20}
print(student["name"])     # Sai

# 2. Adding Elements
student = {"name": "Sai"}
student["age"] = 20
print(student)             # {'name': 'Sai', 'age': 20}

# 3. Updating Elements
student = {"age": 20}
student["age"] = 21
print(student)             # {'age': 21}

# 4. Deleting Elements (del)
student = {"name": "Sai", "age": 20}
del student["age"]
print(student)             # {'name': 'Sai'}

# 5. Membership (in, not in)
student = {"name": "Sai", "age": 20}
print("name" in student)   # True`,
                },
                {
                  type: 'table',
                  title: 'Dictionary Built-in Functions',
                  headers: ['Function', 'Purpose'],
                  rows: [
                    ['`len()`', 'Returns the number of key-value pairs'],
                    ['`max()`', 'Returns the largest key'],
                    ['`min()`', 'Returns the smallest key'],
                    ['`sorted()`', 'Returns sorted keys as a list'],
                    ['`dict()`', 'Creates a dictionary'],
                    ['`any()`', 'Returns True if any key is true'],
                    ['`all()`', 'Returns True if all keys are true'],
                    ['`sum()`', 'Returns the sum of keys (numeric keys only)'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `student = {"a": 10, "b": 20, "c": 30}
print(len(student))              # 3
print(max(student))              # c
print(min(student))              # a
print(sorted(student))           # ['a', 'b', 'c']
print(dict(name="Sai", age=20))  # {'name': 'Sai', 'age': 20}
print(any(student))              # True
print(all(student))              # True
print(sum({1: 10, 2: 20}))       # 3`,
                },
                {
                  type: 'table',
                  title: 'Dictionary Built-in Methods',
                  headers: ['Method', 'Purpose'],
                  rows: [
                    ['`keys()`', 'Returns all keys'],
                    ['`values()`', 'Returns all values'],
                    ['`items()`', 'Returns key-value pairs'],
                    ['`get(key)`', 'Returns the value of a key'],
                    ['`update()`', 'Updates the dictionary'],
                    ['`pop(key)`', 'Removes the specified key'],
                    ['`popitem()`', 'Removes the last inserted item'],
                    ['`clear()`', 'Removes all items'],
                    ['`copy()`', 'Creates a dictionary copy'],
                    ['`setdefault()`', 'Returns value; inserts key if absent'],
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `d = {"name": "Sai", "age": 20}
print(d.keys())      # dict_keys(['name', 'age'])
print(d.values())    # dict_values(['Sai', 20])
print(d.items())     # dict_items([('name', 'Sai'), ('age', 20)])
print(d.get("name")) # Sai

d.update({"age": 21})
print(d)             # {'name': 'Sai', 'age': 21}

d.pop("age")
print(d)             # {'name': 'Sai'}

d.popitem()
print(d)             # {}

d = {"name": "Sai", "age": 20}
print(d.copy())      # {'name': 'Sai', 'age': 20}

d.setdefault("city", "Hyd")
print(d)             # {'name': 'Sai', 'age': 20, 'city': 'Hyd'}

d.clear()
print(d)             # {}`,
                },
                {
                  type: 'table',
                  title: 'Difference Between List, Tuple, Set and Dictionary',
                  headers: ['Feature', 'List', 'Tuple', 'Set', 'Dictionary'],
                  rows: [
                    ['**Syntax**', '`[]`', '`()`', '`{}`', '`{key:value}`'],
                    ['**Ordered**', 'Yes', 'Yes', 'No', 'Yes'],
                    ['**Mutable**', 'Yes', 'No', 'Yes', 'Yes'],
                    ['**Duplicates Allowed**', 'Yes', 'Yes', 'No', 'Keys: No, Values: Yes'],
                    ['**Access Method**', 'Index', 'Index', 'No index', 'Key'],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'py-files-os-exceptions',
          title: '8. File Handling, OS Directories & Exceptions',
          description:
            'Files Concept, Opening & Closing, Reading & Writing, Read/Write Methods, tell()/seek(), Renaming & Deleting, Directory Methods, and Exception Handling.',
          tags: ['File Handling', 'tell/seek', 'OS Directory', 'Exception Handling'],
          concepts: [
            {
              id: 'py-file-handling',
              title: 'Files Concept, Modes, Read/Write Methods & File Positions',
              summary:
                'File modes, opening and closing files with open() and with, reading and writing, 9 file methods, and tell() / seek() pointer control.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Files', 'open()', 'with', 'read()', 'write()', 'tell()', 'seek()'],
              blocks: [
                { type: 'heading', text: 'Files Concept in Python' },
                {
                  type: 'paragraph',
                  text: 'A **file** is used to store data permanently on storage devices so that data is available even after the program ends.',
                },
                {
                  type: 'list',
                  title: 'Important Points',
                  items: [
                    'Used for permanent data storage.',
                    'Python provides built-in file handling support.',
                    'Must open a file before using it.',
                    'Should close the file after use.',
                    'Supports read and write operations.',
                  ],
                },
                { type: 'heading', text: 'File Handling Flow' },
                {
                  type: 'paragraph',
                  text: '`Open File → Read / Write → Close File`',
                },
                { type: 'heading', text: 'Syntax' },
                {
                  type: 'code',
                  language: 'python',
                  code: `file_object = open("filename", "mode")`,
                },
                {
                  type: 'table',
                  title: 'File Modes',
                  headers: ['Mode', 'Purpose'],
                  rows: [
                    ['`"r"`', 'Read file'],
                    ['`"w"`', 'Write file (overwrites existing content)'],
                    ['`"a"`', 'Append data'],
                    ['`"x"`', 'Create a new file'],
                    ['`"r+"`', 'Read + Write'],
                    ['`"w+"`', 'Write + Read (overwrites existing content)'],
                    ['`"a+"`', 'Append + Read'],
                  ],
                },
                { type: 'heading', text: 'Opening and Closing Files in Python' },
                { type: 'heading', text: 'Opening a File' },
                {
                  type: 'paragraph',
                  text: '`open()` is used to open a file.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
file_object = open("filename", "mode")

# Example:
f = open("sample.txt", "r")`,
                },
                {
                  type: 'list',
                  items: [
                    '`"sample.txt"` – File name',
                    '`"r"` – Read mode',
                  ],
                },
                { type: 'heading', text: 'Closing a File' },
                {
                  type: 'paragraph',
                  text: '`close()` is used to close the file and release resources.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
file_object.close()

# Example:
f = open("sample.txt", "r")
print(f.read())
f.close()`,
                },
                { type: 'heading', text: 'Using with (Recommended)' },
                {
                  type: 'paragraph',
                  text: 'Automatically closes the file after execution. No need to use `f.close()`.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `with open("sample.txt", "r") as f:
    print(f.read())`,
                },
                { type: 'heading', text: 'Reading and Writing Files in Python' },
                { type: 'heading', text: 'Writing to a File' },
                {
                  type: 'paragraph',
                  text: 'Used to store data in a file.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
file_object.write(data)

# Example:
f = open("sample.txt", "w")
f.write("Hello Python")
f.close()`,
                },
                { type: 'heading', text: 'Reading from a File' },
                {
                  type: 'paragraph',
                  text: 'Used to retrieve data from a file.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
file_object.read()

# Example:
f = open("sample.txt", "r")
print(f.read())
f.close()
# Output:
# Hello Python`,
                },
                {
                  type: 'table',
                  title: 'File Read and Write Methods in Python',
                  headers: ['Method', 'Purpose', 'Example'],
                  rows: [
                    ['`read()`', 'Reads the complete file', '`f.read()`'],
                    ['`read(n)`', 'Reads n characters', '`f.read(5)`'],
                    ['`readline()`', 'Reads one line', '`f.readline()`'],
                    ['`readlines()`', 'Reads all lines as a list', '`f.readlines()`'],
                    ['`write()`', 'Writes data to a file', '`f.write("Hello")`'],
                    ['`writelines()`', 'Writes multiple lines', '`f.writelines(["A\\n","B\\n"])`'],
                    ['`seek()`', 'Moves the file pointer', '`f.seek(0)`'],
                    ['`tell()`', 'Returns current pointer position', '`f.tell()`'],
                    ['`close()`', 'Closes the file', '`f.close()`'],
                  ],
                },
                { type: 'heading', text: 'Example Program (File Read & Write Methods)' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Sample Files:
# file1.txt:
# Hello Python
# Welcome to File Handling

f = open("file1.txt", "r+")
print(f.read())       # Reads complete file
f.seek(0)
print(f.read(5))      # Reads 5 characters
f.seek(0)
print(f.readline())   # Reads one line
f.seek(0)
print(f.readlines())  # Reads all lines as list
print(f.tell())       # Current pointer position
f.seek(0)
f.write("Hello World")# Writes data
f.close()             # Closes file`,
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Using file2.txt (Apple / Banana / Cherry)
f = open("file2.txt", "r")
print(f.readlines())
f.close()
# Output:
# ['Apple\\n', 'Banana\\n', 'Cherry\\n']

# Writing Multiple Lines
f = open("file2.txt", "w")
f.writelines(["Apple\\n", "Banana\\n", "Cherry\\n"])
f.close()`,
                },
                { type: 'heading', text: 'File Positions in Python' },
                {
                  type: 'paragraph',
                  text: 'File position means the current location of the file pointer (cursor) in a file.',
                },
                {
                  type: 'list',
                  title: 'Position Methods',
                  items: [
                    '`tell()` – Returns the current byte/character position of the file pointer.',
                    '`seek()` – Moves the file pointer to a specified position.',
                  ],
                },
                { type: 'heading', text: 'tell()' },
                {
                  type: 'paragraph',
                  text: 'Returns the current file pointer position.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
file_object.tell()

# Example Program (sample.txt: Hello Python / Welcome to File Handling):
f = open("sample.txt", "r")
print(f.tell())
f.close()
# Output:
# 0`,
                },
                { type: 'heading', text: 'seek()' },
                {
                  type: 'paragraph',
                  text: 'Moves the file pointer to a specified position.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
file_object.seek(position)

# Example Program:
f = open("sample.txt", "r")
f.seek(5)
print(f.read())
f.close()
# Output:
#  Python
# Welcome to File Handling
# Note: tell() returns the current pointer position, while seek() changes the pointer position. File positions start from 0.`,
                },
              ],
            },
            {
              id: 'py-os-and-exceptions',
              title: 'Renaming/Deleting Files, Directory Methods & Exception Handling',
              summary:
                'Renaming and deleting files with os.rename() and os.remove(), 8 OS directory methods, and Python exception handling with try, except, else, and finally.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['os.rename', 'os.remove', 'Directory Methods', 'try', 'except', 'else', 'finally'],
              blocks: [
                { type: 'heading', text: 'Renaming and Deleting Files in Python (import os)' },
                {
                  type: 'code',
                  language: 'python',
                  code: `import os

# Renaming a file (Before: sample.txt -> After: data.txt)
os.rename("sample.txt", "data.txt")

# Deleting a file permanently
os.remove("data.txt")`,
                },
                {
                  type: 'table',
                  title: 'Directory Methods in Python (os Module)',
                  headers: ['Method', 'Purpose', 'Example'],
                  rows: [
                    ['`getcwd()`', 'Returns current working directory', '`os.getcwd()`'],
                    ['`mkdir()`', 'Creates a new directory', '`os.mkdir("test")`'],
                    ['`makedirs()`', 'Creates multiple nested directories', '`os.makedirs("A/B/C")`'],
                    ['`chdir()`', 'Changes current directory', '`os.chdir("test")`'],
                    ['`listdir()`', 'Lists files and directories', '`os.listdir()`'],
                    ['`rmdir()`', 'Removes an empty directory', '`os.rmdir("test")`'],
                    ['`removedirs()`', 'Removes nested empty directories', '`os.removedirs("A/B/C")`'],
                    ['`rename()`', 'Renames a directory', '`os.rename("old", "new")`'],
                  ],
                },
                { type: 'heading', text: 'Exception Handling in Python' },
                {
                  type: 'table',
                  title: 'Exception Handling Keywords',
                  headers: ['Keyword', 'Purpose'],
                  rows: [
                    ['`try`', 'Contains code that may cause an error'],
                    ['`except`', 'Handles the exception'],
                    ['`else`', 'Runs if no exception occurs'],
                    ['`finally`', 'Always runs (cleanup code)'],
                  ],
                },
                { type: 'heading', text: 'Basic Structure & Simple Example' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax
try:
    pass  # Code that may raise an exception
except SomeException:
    pass  # Code that runs if an exception occurs

# Simple Example
try:
    x = 10 / 0
except ZeroDivisionError:
    print("You cannot divide by zero!")
# Output:
# You cannot divide by zero!`,
                },
                { type: 'heading', text: 'Handling Multiple Exceptions' },
                {
                  type: 'code',
                  language: 'python',
                  code: `try:
    num = int(input("Enter a number: "))
    result = 10 / num
except ValueError:
    print("Invalid input! Please enter a number.")
except ZeroDivisionError:
    print("Cannot divide by zero.")
# Example input "abc" -> Invalid input! Please enter a number.`,
                },
                { type: 'heading', text: 'Using else and finally' },
                {
                  type: 'code',
                  language: 'python',
                  code: `try:
    num = int(input("Enter a number: "))
    result = 10 / num
except ZeroDivisionError:
    print("Cannot divide by zero.")
else:
    print("Result:", result)
finally:
    print("Execution completed.")
# Example input 2 ->
# Result: 5.0
# Execution completed.`,
                },
              ],
            },
          ],
        },
        {
          id: 'py-comprehensions-ternary-packing',
          title: '9. Ternary, Comprehensions & Packing/Unpacking',
          description:
            'Conditional Expressions (Ternary & Nested Ternary), List/Set/Dictionary Comprehensions, and Sequence Packing & Unpacking.',
          tags: ['Ternary', 'List Comprehension', 'Set Comprehension', 'Dict Comprehension', 'Packing'],
          concepts: [
            {
              id: 'py-ternary-comprehensions-packing',
              title: 'Conditional Expressions, Comprehensions & Sequence Packing/Unpacking',
              summary:
                'Basic and nested ternary conditional expressions, list/set/dictionary comprehensions, and sequence packing and unpacking.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Ternary', 'Comprehensions', 'Packing', 'Unpacking'],
              blocks: [
                { type: 'heading', text: 'Conditional Expressions in Python' },
                { type: 'paragraph', text: 'In Python, conditional expressions (also called the **ternary operator**) allow you to write an if-else condition in a single line.' },
                { type: 'heading', text: 'Basic Syntax & Example' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
value_if_true if condition else value_if_false

# Basic Example:
age = 20
result = "Adult" if age >= 18 else "Minor"
print(result)
# Output:
# Adult`,
                },
                { type: 'heading', text: 'Nested Conditional Expression' },
                {
                  type: 'paragraph',
                  text: 'Used to check multiple conditions in a single line.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax:
value1 if condition1 else value2 if condition2 else value3

# Example:
marks = 85
grade = "A" if marks >= 90 else "B" if marks >= 75 else "C"
print(grade)
# Output:
# B

# Equivalent if-elif-else:
if marks >= 90:
    grade = "A"
elif marks >= 75:
    grade = "B"
else:
    grade = "C"`,
                },
                { type: 'heading', text: 'Comprehensions in Python' },
                { type: 'paragraph', text: 'Comprehensions in Python are a short way to create collections like lists, sets, dictionaries, and generator expressions.' },
                { type: 'heading', text: 'a. List Comprehension' },
                { type: 'paragraph', text: 'Used to create a list in a single line.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax: [expression for item in iterable]
numbers = [1, 2, 3, 4, 5]
square = [x*x for x in numbers]
print(square)  # Output: [1, 4, 9, 16, 25]

# With Condition: [expression for item in iterable if condition]
even = [x for x in numbers if x % 2 == 0]
print(even)    # Output: [2, 4]`,
                },
                { type: 'heading', text: 'b. Set Comprehension' },
                { type: 'paragraph', text: 'Used to create a set in a single line.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax: {expression for item in iterable}
nums = [1, 2, 2, 3, 4, 4]
unique = {x for x in nums}
print(unique)  # Output: {1, 2, 3, 4}`,
                },
                { type: 'heading', text: 'c. Dictionary Comprehension' },
                { type: 'paragraph', text: 'Used to create a dictionary in a single line.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax: {key: value for item in iterable}
square = {x: x*x for x in range(1, 6)}
print(square)  # Output: {1: 1, 2: 4, 3: 9, 4: 16, 5: 25}`,
                },
                { type: 'heading', text: 'Packing and Unpacking of Sequences in Python' },
                { type: 'paragraph', text: 'A sequence can be a list, tuple, string, etc.' },
                { type: 'heading', text: 'Packing' },
                { type: 'paragraph', text: 'Packing means putting multiple values into a single variable.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax: variable = value1, value2, value3
data = 10, 20, 30
print(data)
print(type(data))
# Output:
# (10, 20, 30)
# <class 'tuple'>`,
                },
                { type: 'heading', text: 'Unpacking' },
                { type: 'paragraph', text: 'Unpacking means extracting values from a sequence into separate variables.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax: var1, var2, var3 = sequence
a, b, c = (10, 20, 30)
print(a)
print(b)
print(c)
# Output:
# 10
# 20
# 30`,
                },
              ],
            },
          ],
        },
        {
          id: 'py-oop',
          title: '10. Object-Oriented Programming (OOP)',
          description:
            'OOP fundamentals (class, object, __init__, self, instance/class variables), encapsulation, getters/setters, all 5 inheritance types, polymorphism, abstraction, and shallow vs deep copy.',
          tags: ['OOP', 'Class', 'Object', 'Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction'],
          concepts: [
            {
              id: 'py-oop-core-concepts',
              title: 'OOP Introduction & Core Concepts',
              summary:
                'OOP basics with syntax and examples for Class, Object, Constructor (__init__), self, Instance Variables, and Class Variables.',
              difficulty: 'Beginner',
              estimatedMinutes: 6,
              tags: ['Class', 'Object', 'Constructor', 'self', 'Instance Variables', 'Class Variables'],
              blocks: [
                { type: 'heading', text: 'Object-Oriented Programming (OOP)' },
                {
                  type: 'list',
                  items: [
                    'Object-Oriented Programming (OOP) is a programming approach that organizes code using objects and classes.',
                    '**Class**: Blueprint or template (e.g., Class = Car design).',
                    '**Object**: Real instance created from a class (e.g., Objects = BMW, Audi, Tesla).',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Basic Syntax
class ClassName:
    def __init__(self, data):
        self.data = data

    def method(self):
        print(self.data)

obj = ClassName(value)
obj.method()

# Example
class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def display(self):
        print("Name:", self.name)
        print("Age:", self.age)

s1 = Student("Sai", 20)
s1.display()
# Output:
# Name: Sai
# Age: 20`,
                },
                { type: 'heading', text: 'Class' },
                { type: 'paragraph', text: 'A class is a blueprint for creating objects.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Car:
    pass`,
                },
                { type: 'heading', text: 'Object' },
                { type: 'paragraph', text: 'An object is an instance of a class.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `c1 = Car()`,
                },
                { type: 'heading', text: 'Constructor (__init__())' },
                { type: 'paragraph', text: 'Runs automatically when an object is created.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Test:
    def __init__(self):
        print("Constructor called")

obj = Test()
# Output:
# Constructor called`,
                },
                { type: 'heading', text: 'Self Keyword' },
                { type: 'paragraph', text: '`self` refers to the current object of the class.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Demo:
    def show(self):
        print("Hello")

d = Demo()
d.show()
# Output:
# Hello`,
                },
                { type: 'heading', text: 'Instance Variables' },
                { type: 'paragraph', text: 'Instance variables belong to individual objects.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Student:
    def __init__(self, name):
        self.name = name

s = Student("Sai")
print(s.name)
# Output:
# Sai`,
                },
                { type: 'heading', text: 'Class Variables' },
                { type: 'paragraph', text: 'Class variables are shared among all objects of a class.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Student:
    college = "ABC College"

s1 = Student()
s2 = Student()
print(s1.college)
print(s2.college)
# Output:
# ABC College
# ABC College`,
                },
              ],
            },
            {
              id: 'py-encapsulation-access-getters',
              title: 'Encapsulation, Access Specifiers & Getters/Setters',
              summary:
                'Encapsulation principles, Public, Protected (_), and Private (__) access specifiers, name mangling, and Getters & Setters.',
              difficulty: 'Intermediate',
              estimatedMinutes: 6,
              tags: ['Encapsulation', 'Public', 'Protected', 'Private', 'Getters', 'Setters'],
              blocks: [
                { type: 'heading', text: 'Encapsulation in Python' },
                { type: 'paragraph', text: 'Encapsulation means wrapping data (variables) and methods (functions) together into a single unit (class) and controlling access to data.' },
                {
                  type: 'list',
                  title: 'Purpose',
                  items: [
                    'Data security.',
                    'Prevent accidental modification.',
                    'Better code organization.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Student:
    def __init__(self):
        self.name = "Sai"

    def display(self):
        print(self.name)

s = Student()
s.display()
# Output: Sai
# Explanation: name – Data (variable); display() – Method (function); Both in single class – Encapsulation.`,
                },
                { type: 'heading', text: 'a. Public Members' },
                { type: 'paragraph', text: 'Accessible from anywhere (inside and outside the class).' },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Test:
    def __init__(self):
        self.name = "Python"

obj = Test()
print(obj.name)  # Output: Python`,
                },
                { type: 'heading', text: 'b. Protected Members (_variable)' },
                { type: 'paragraph', text: 'A single underscore (`_`) indicates a protected member. It can be accessed within the class and its child classes.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Test:
    def __init__(self):
        self._age = 20

class Child(Test):
    def show(self):
        print(self._age)

obj = Child()
obj.show()  # Output: 20`,
                },
                { type: 'heading', text: 'c. Private Members (__variable)' },
                { type: 'paragraph', text: 'A double underscore (`__`) makes attributes harder to access directly from outside the class.' },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Name Mangling Note',
                  text: 'Python uses naming conventions rather than strict access restrictions. Protected members (`_var`) can still be accessed from outside, and private members (`__var`) use name mangling (`_ClassName__var`).',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Bank:
    def __init__(self):
        self.__balance = 1000

obj = Bank()
print(obj.__balance)  # Output: AttributeError`,
                },
                { type: 'heading', text: 'Getters and Setters in Python' },
                {
                  type: 'list',
                  items: [
                    '**Getters**: Used to access (read) private data.',
                    '**Setters**: Used to modify (write/update) private data. Mainly used with encapsulation to control access to variables.',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Student:
    def __init__(self):
        self.__marks = 0

    # Getter
    def getMarks(self):
        return self.__marks

    # Setter
    def setMarks(self, value):
        self.__marks = value

s = Student()
s.setMarks(85)
print(s.getMarks())  # Output: 85`,
                },
              ],
            },
            {
              id: 'py-inheritance',
              title: 'Inheritance & Types of Inheritance',
              summary:
                'Inheritance overview and examples for Single, Multiple, Multilevel, Hierarchical, and Hybrid inheritance.',
              difficulty: 'Intermediate',
              estimatedMinutes: 7,
              tags: ['Inheritance', 'Single', 'Multiple', 'Multilevel', 'Hierarchical', 'Hybrid'],
              blocks: [
                { type: 'heading', text: 'Inheritance in Python' },
                { type: 'paragraph', text: 'Inheritance is an OOP concept where one class (child/subclass) acquires properties and methods of another class (parent/superclass).' },
                {
                  type: 'list',
                  title: 'Benefits of Inheritance',
                  items: [
                    'Code reusability',
                    'Reduces duplicate code',
                    'Easier maintenance',
                  ],
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Parent:
    def show(self):
        print("I am Parent")

class Child(Parent):
    def display(self):
        print("I am Child")

obj = Child()
obj.show()
obj.display()
# Output:
# I am Parent
# I am Child`,
                },
                {
                  type: 'image',
                  src: '/images/python/python-inheritance.svg',
                  alt: 'Five types of inheritance in Python: Single, Multilevel, Multiple, Hierarchical, and Hybrid',
                  title: 'Types of Inheritance in Python',
                  caption: 'Single, Multilevel, Multiple, Hierarchical, and Hybrid inheritance diagrams.',
                },
                { type: 'heading', text: 'a. Single Inheritance' },
                { type: 'paragraph', text: 'One child class inherits from one parent class.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Animal:
    def sound(self):
        print("Animal sound")

class Dog(Animal):
    def bark(self):
        print("Dog barks")

d = Dog()
d.sound()
d.bark()
# Output:
# Animal sound
# Dog barks`,
                },
                { type: 'heading', text: 'b. Multiple Inheritance' },
                { type: 'paragraph', text: 'One child class inherits from multiple parent classes.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Father:
    def skills1(self):
        print("Driving")

class Mother:
    def skills2(self):
        print("Cooking")

class Child(Father, Mother):
    pass

c = Child()
c.skills1()
c.skills2()
# Output:
# Driving
# Cooking`,
                },
                { type: 'heading', text: 'c. Multilevel Inheritance' },
                { type: 'paragraph', text: 'A child class becomes the parent class for another class.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Grandparent:
    def house(self):
        print("Grandparent house")

class Parent(Grandparent):
    def car(self):
        print("Parent car")

class Child(Parent):
    def bike(self):
        print("Child bike")

c = Child()
c.house()
c.car()
c.bike()
# Output:
# Grandparent house
# Parent car
# Child bike`,
                },
                { type: 'heading', text: 'd. Hierarchical Inheritance' },
                { type: 'paragraph', text: 'Multiple child classes inherit from one parent class.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Parent:
    def property(self):
        print("Parent property")

class Son(Parent):
    pass

class Daughter(Parent):
    pass

s = Son()
d = Daughter()
s.property()
d.property()
# Output:
# Parent property
# Parent property`,
                },
                { type: 'heading', text: 'e. Hybrid Inheritance' },
                { type: 'paragraph', text: 'Combination of two or more types of inheritance.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `class A:
    def show(self):
        print("A")

class B(A):
    pass

class C(A):
    pass

class D(B, C):
    pass

obj = D()
obj.show()
# Output:
# A`,
                },
              ],
            },
            {
              id: 'py-polymorphism-abstraction-copy',
              title: 'Polymorphism, Abstraction & Shallow vs Deep Copy',
              summary:
                'Method overriding and indirect overloading, Abstraction with ABC, Shallow vs Deep Copy, and comparison table.',
              difficulty: 'Intermediate',
              estimatedMinutes: 6,
              tags: ['Polymorphism', 'Overriding', 'Overloading', 'Abstraction', 'Shallow Copy', 'Deep Copy'],
              blocks: [
                { type: 'heading', text: 'Polymorphism in Python' },
                { type: 'paragraph', text: '**Polymorphism** means "many forms." The same method, operator, or function name can behave differently depending on the object or data (`Human – speak() – talks`, `Dog – speak() – barks`).' },
                { type: 'heading', text: 'a. Method Overriding' },
                { type: 'paragraph', text: 'When a child class provides its own implementation of a method already defined in the parent class.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Animal:
    def sound(self):
        print("Animal sound")

class Dog(Animal):
    def sound(self):
        print("Dog barks")

d = Dog()
d.sound()  # Output: Dog barks`,
                },
                { type: 'heading', text: 'b. Method Overloading (Indirect in Python)' },
                { type: 'paragraph', text: 'Python does not support traditional method overloading directly. It can be achieved using default arguments or `*args`.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `class Calculator:
    def add(self, a, b=0):
        print(a + b)

obj = Calculator()
obj.add(10)      # Output: 10
obj.add(10, 20)  # Output: 30`,
                },
                { type: 'heading', text: 'Abstraction in Python' },
                { type: 'paragraph', text: 'Abstraction means **hiding implementation details and showing only essential features** to the user.' },
                {
                  type: 'list',
                  title: 'Real-life Examples',
                  items: [
                    '**ATM** – You use `withdraw()`, but you do not see the internal banking logic.',
                    '**Car** – You drive the car without knowing the engine\'s internal working.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Purpose',
                  items: [
                    'Hide complexity',
                    'Improve security',
                    'Reduce code dependency',
                    'Make code easier to maintain',
                  ],
                },
                { type: 'heading', text: 'How Abstraction Is Implemented in Python' },
                {
                  type: 'paragraph',
                  text: 'Python uses the **ABC (Abstract Base Class)** module (`from abc import ABC, abstractmethod`) to implement abstraction.',
                },
                {
                  type: 'code',
                  language: 'python',
                  code: `from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Circle(Shape):
    def area(self):
        print("Area of Circle")

class Rectangle(Shape):
    def area(self):
        print("Area of Rectangle")

c = Circle()
r = Rectangle()
c.area()  # Output: Area of Circle
r.area()  # Output: Area of Rectangle`,
                },
                { type: 'heading', text: 'Shallow Copy and Deep Copy in Python' },
                {
                  type: 'paragraph',
                  text: 'Copying an object creates another object with the same values. Python provides two types of copying:',
                },
                { type: 'heading', text: 'a. Shallow Copy' },
                { type: 'paragraph', text: 'A **shallow copy** creates a new object, but nested objects still share the same memory reference. If nested data changes, both objects may be affected.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `import copy

list1 = [1, 2, [3, 4]]
list2 = copy.copy(list1)
list2[2][0] = 100

print(list1)  # Output: [1, 2, [100, 4]]
print(list2)  # Output: [1, 2, [100, 4]]`,
                },
                { type: 'heading', text: 'b. Deep Copy' },
                { type: 'paragraph', text: 'A **deep copy** creates a completely independent copy, including nested objects. Changes in one object do not affect the other.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `import copy

list1 = [1, 2, [3, 4]]
list2 = copy.deepcopy(list1)
list2[2][0] = 100

print(list1)  # Output: [1, 2, [3, 4]]
print(list2)  # Output: [1, 2, [100, 4]]`,
                },
                {
                  type: 'table',
                  title: 'Difference Between Shallow Copy and Deep Copy',
                  headers: ['Shallow Copy', 'Deep Copy'],
                  rows: [
                    ['Creates a new outer object.', 'Creates a new outer object and copies nested objects.'],
                    ['Nested objects share references.', 'Nested objects have independent copies.'],
                    ['Changes to nested objects affect both copies.', 'Changes to nested objects do not affect the original.'],
                    ['Uses `copy.copy()`', 'Uses `copy.deepcopy()`'],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'py-additional-concepts',
          title: '11. Additional Python Concepts',
          description:
            'Separate structured sections for ZIP, Enumerate, Iterators, Generators, Decorators, *args/**kwargs, and Context Managers.',
          tags: ['zip', 'enumerate', 'Iterators', 'Generators', 'Decorators', '*args/**kwargs', 'Context Managers'],
          concepts: [
            {
              id: 'py-zip-enumerate-iter-gen',
              title: 'zip(), enumerate(), Iterators & Generators',
              summary:
                'Syntax, examples, outputs, and key points for zip(), enumerate(), Iterators (iter/next), and Generators (yield).',
              difficulty: 'Intermediate',
              estimatedMinutes: 6,
              tags: ['zip()', 'enumerate()', 'Iterators', 'Generators'],
              blocks: [
                { type: 'heading', text: 'The zip() Function' },
                { type: 'paragraph', text: 'The `zip()` function combines elements from two or more iterables based on their positions.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax: zip(iterable1, iterable2, ...)
names = ["Ram", "Sam", "John"]
marks = [80, 90, 85]

result = list(zip(names, marks))
print(result)
# Output:
# [('Ram', 80), ('Sam', 90), ('John', 85)]`,
                },
                {
                  type: 'list',
                  title: 'Important Points',
                  items: [
                    'Combines elements based on their index.',
                    'Returns a zip iterator.',
                    'Stops when the shortest iterable is exhausted.',
                    'Can combine multiple iterables.',
                  ],
                },
                { type: 'heading', text: 'The enumerate() Function' },
                { type: 'paragraph', text: 'The `enumerate()` function returns both the index and value of each element in an iterable. Default index starts from `0` and can be changed using `start`.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax: enumerate(iterable, start=0)
fruits = ["Apple", "Banana", "Mango"]

for index, value in enumerate(fruits):
    print(index, value)
# Output:
# 0 Apple
# 1 Banana
# 2 Mango`,
                },
                { type: 'heading', text: 'Iterators' },
                { type: 'paragraph', text: 'An iterator accesses elements one at a time using `iter()` and `next()`. It remembers its current position and raises `StopIteration` when all elements are exhausted.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `numbers = [10, 20, 30]
itr = iter(numbers)

print(next(itr))  # 10
print(next(itr))  # 20
print(next(itr))  # 30`,
                },
                { type: 'heading', text: 'Generators' },
                { type: 'paragraph', text: 'A generator is a special type of iterator that produces values one at a time using `yield` without storing all values in memory at once.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax: def generator_function(): yield value
def numbers():
    yield 10
    yield 20
    yield 30

gen = numbers()
print(next(gen))  # 10
print(next(gen))  # 20
print(next(gen))  # 30`,
                },
              ],
            },
            {
              id: 'py-decorators-args-context',
              title: 'Decorators, *args & **kwargs & Context Managers',
              summary:
                'Decorators (@), *args and **kwargs with comparison table, and Context Managers using with.',
              difficulty: 'Intermediate',
              estimatedMinutes: 5,
              tags: ['Decorators', '*args', '**kwargs', 'Context Managers'],
              blocks: [
                { type: 'heading', text: 'Decorators' },
                { type: 'paragraph', text: 'A **decorator** adds extra functionality to an existing function without modifying its original code using `@`. Commonly used for logging, authentication, and timing.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# Syntax: @decorator_name
def decorator(func):
    def wrapper():
        print("Before function")
        func()
        print("After function")
    return wrapper

@decorator
def greet():
    print("Hello")

greet()
# Output:
# Before function
# Hello
# After function`,
                },
                { type: 'heading', text: '*args and **kwargs' },
                {
                  type: 'code',
                  language: 'python',
                  code: `# *args — accepts multiple positional arguments
def add(*args):
    print(args)

add(10, 20, 30)  # Output: (10, 20, 30)

# **kwargs — accepts multiple keyword arguments
def details(**kwargs):
    print(kwargs)

details(name="Ram", age=22)  # Output: {'name': 'Ram', 'age': 22}`,
                },
                {
                  type: 'table',
                  title: 'Difference Between *args and **kwargs',
                  headers: ['*args', '**kwargs'],
                  rows: [
                    ['Accepts positional arguments.', 'Accepts keyword arguments.'],
                    ['Stores arguments as a tuple.', 'Stores arguments as a dictionary.'],
                  ],
                },
                { type: 'heading', text: 'Context Managers' },
                { type: 'paragraph', text: 'A **context manager** manages resources such as files using the `with` statement, automatically closing the file after the block and reducing manual cleanup.' },
                {
                  type: 'code',
                  language: 'python',
                  code: `with open("data.txt", "w") as file:
    file.write("Hello Python")`,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
