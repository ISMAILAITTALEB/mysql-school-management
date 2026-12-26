# MySQL School Management System

A MySQL database project: students, teachers, courses, enrollments and grades — with a Python CLI to manage it.

## Database design

| Table | Description |
|---|---|
| `students` | Student info, unique email |
| `teachers` | Teacher info and subject |
| `courses` | Courses, each taught by one teacher |
| `enrollments` | Many-to-many: students ↔ courses |
| `grades` | Grades from 0 to 20 per student/course |

## Quick start (Docker)

```bash
docker compose up -d          # MySQL on 3306, Adminer on http://localhost:8080
pip install -r requirements.txt
python app.py init            # create tables + seed data
python app.py students
python app.py averages
python app.py add-student "Ali" "Rami" "ali@example.com"
```

Adminer login: server `mysql`, user `root`, password `root`, database `school_management`.

## Files

- `schema.sql` — database and table creation (keys, foreign keys, checks)
- `seed.sql` — sample students, teachers, courses, enrollments, grades
- `queries.sql` — JOIN, GROUP BY, AVG and subquery examples
- `app.py` — Python CLI using `mysql-connector-python`
- `docker-compose.yml` — MySQL 8 + Adminer

## Example queries

Average grade per student, students per course, top student in each course — see `queries.sql`.
