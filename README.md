# MySQL School Management System

A MySQL database project: students, teachers, courses, enrollments and grades — with a Python CLI and a web front-end to manage it.

## Database design

| Table | Description |
|---|---|
| `students` | Student info, unique email |
| `teachers` | Teacher info and subject |
| `courses` | Courses, each taught by one teacher |
| `enrollments` | Many-to-many: students ↔ courses |
| `grades` | Grades from 0 to 20 per student/course |

## Quick start

Install MySQL 8 on your computer, then:

```bash
pip install -r requirements.txt
python app.py init            # create tables + seed data
python app.py students
python app.py averages
python app.py add-student "Ali" "Rami" "ali@example.com"
```

Connection settings come from environment variables (`MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE`) and default to `127.0.0.1:3306`, user `root`, password `root`.

## Files

- `schema.sql` — database and table creation (keys, foreign keys, checks)
- `seed.sql` — sample data: 30 students, 8 teachers, 8 courses, 122 enrollments, 122 grades
- `queries.sql` — JOIN, GROUP BY, AVG and subquery examples
- `app.py` — Python CLI using `mysql-connector-python`
- `index.html` / `style.css` / `script.js` — web front-end dashboard with student & teacher profile cards

Live demo: https://ismailaittaleb.github.io/mysql-school-management/

## Example queries

Average grade per student, students per course, top student in each course — see `queries.sql`.
