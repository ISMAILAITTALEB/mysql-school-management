USE school_management;

-- 1. All students with their courses
SELECT s.first_name, s.last_name, c.name AS course
FROM students s
JOIN enrollments e ON e.student_id = s.id
JOIN courses c ON c.id = e.course_id
ORDER BY s.last_name, c.name;

-- 2. Average grade per student (best first)
SELECT s.first_name, s.last_name, ROUND(AVG(g.grade), 2) AS average_grade
FROM students s
JOIN grades g ON g.student_id = s.id
GROUP BY s.id
ORDER BY average_grade DESC;

-- 3. Number of students per course
SELECT c.name, COUNT(e.student_id) AS students_count
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id
GROUP BY c.id
ORDER BY students_count DESC;

-- 4. Courses with their teacher
SELECT c.code, c.name, CONCAT(t.first_name, ' ', t.last_name) AS teacher
FROM courses c
LEFT JOIN teachers t ON t.id = c.teacher_id;

-- 5. Top student in each course
SELECT c.name AS course, s.first_name, s.last_name, g.grade
FROM grades g
JOIN students s ON s.id = g.student_id
JOIN courses c ON c.id = g.course_id
WHERE g.grade = (SELECT MAX(grade) FROM grades WHERE course_id = g.course_id);
