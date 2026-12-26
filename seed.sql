USE school_management;

INSERT INTO teachers (first_name, last_name, email, subject) VALUES
('Sara', 'Benali', 'sara.benali@school.ma', 'Web Development'),
('Youssef', 'Amrani', 'youssef.amrani@school.ma', 'Databases'),
('Nadia', 'El Fassi', 'nadia.elfassi@school.ma', 'Python');

INSERT INTO students (first_name, last_name, email, birth_date) VALUES
('Ismail', 'Ait taleb', 'ismail@example.com', '2004-05-12'),
('Yasmine', 'El Amrani', 'yasmine@example.com', '2005-02-20'),
('Omar', 'Benali', 'omar@example.com', '2004-09-03'),
('Sara', 'Haddad', 'sara@example.com', '2005-11-15');

INSERT INTO courses (name, code, teacher_id) VALUES
('Full Stack Development', 'WEB101', 1),
('MySQL Databases', 'DB201', 2),
('Python Programming', 'PY101', 3);

INSERT INTO enrollments (student_id, course_id) VALUES
(1, 1), (1, 2), (1, 3), (2, 1), (2, 2), (3, 2), (4, 1), (4, 3);

INSERT INTO grades (student_id, course_id, grade) VALUES
(1, 1, 17.50), (1, 2, 18.00), (1, 3, 16.25),
(2, 1, 15.00), (2, 2, 14.50),
(3, 2, 12.75),
(4, 1, 19.00), (4, 3, 17.00);
