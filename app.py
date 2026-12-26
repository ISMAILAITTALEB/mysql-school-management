"""School Management — Python + MySQL CLI.

Setup:
    pip install mysql-connector-python
    docker compose up -d        # starts MySQL + Adminer
    python app.py init          # create tables + seed data
    python app.py students
    python app.py averages
    python app.py add-student "Ali" "Rami" "ali@example.com"
"""

import os
import sys
from pathlib import Path

import mysql.connector

CONFIG = {
    "host": os.getenv("MYSQL_HOST", "127.0.0.1"),
    "port": int(os.getenv("MYSQL_PORT", "3306")),
    "user": os.getenv("MYSQL_USER", "root"),
    "password": os.getenv("MYSQL_PASSWORD", "root"),
    "database": os.getenv("MYSQL_DATABASE", "school_management"),
}


def connect(with_database=True):
    config = dict(CONFIG)
    if not with_database:
        config.pop("database")
    return mysql.connector.connect(**config)


def run_sql_file(cursor, filename):
    sql = Path(__file__).with_name(filename).read_text(encoding="utf-8")
    for statement in sql.split(";"):
        statement = statement.strip()
        # skip pure comment blocks
        lines = [l for l in statement.splitlines() if not l.strip().startswith("--")]
        if "".join(lines).strip():
            cursor.execute(statement)


def init_db():
    conn = connect(with_database=False)
    cursor = conn.cursor()
    run_sql_file(cursor, "schema.sql")
    conn.commit()
    cursor.close()
    conn.close()

    conn = connect()
    cursor = conn.cursor()
    run_sql_file(cursor, "seed.sql")
    conn.commit()
    cursor.close()
    conn.close()
    print("Database created and seeded.")


def show_students():
    conn = connect()
    cursor = conn.cursor()
    cursor.execute(
        "SELECT id, first_name, last_name, email FROM students ORDER BY id"
    )
    for row in cursor.fetchall():
        print(f"{row[0]}. {row[1]} {row[2]} <{row[3]}>")
    cursor.close()
    conn.close()


def show_averages():
    conn = connect()
    cursor = conn.cursor()
    cursor.execute(
        """
        SELECT s.first_name, s.last_name, ROUND(AVG(g.grade), 2)
        FROM students s JOIN grades g ON g.student_id = s.id
        GROUP BY s.id ORDER BY 3 DESC
        """
    )
    for first, last, average in cursor.fetchall():
        print(f"{first} {last}: {average}/20")
    cursor.close()
    conn.close()


def add_student(first, last, email):
    conn = connect()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO students (first_name, last_name, email) VALUES (%s, %s, %s)",
        (first, last, email),
    )
    conn.commit()
    print(f"Added student #{cursor.lastrowid}: {first} {last}")
    cursor.close()
    conn.close()


if __name__ == "__main__":
    args = sys.argv[1:]
    if args[:1] == ["init"]:
        init_db()
    elif args[:1] == ["students"]:
        show_students()
    elif args[:1] == ["averages"]:
        show_averages()
    elif args[:1] == ["add-student"] and len(args) == 4:
        add_student(args[1], args[2], args[3])
    else:
        print(__doc__)
