// Same data as seed.sql — front-end demo of the MySQL database
const teachers = [
  { id: 1, name: "Sara Benali", subject: "Web Development" },
  { id: 2, name: "Youssef Amrani", subject: "Databases" },
  { id: 3, name: "Nadia El Fassi", subject: "Python" },
];
const students = [
  { id: 1, name: "Ismail Ait taleb", email: "ismail@example.com" },
  { id: 2, name: "Yasmine El Amrani", email: "yasmine@example.com" },
  { id: 3, name: "Omar Benali", email: "omar@example.com" },
  { id: 4, name: "Sara Haddad", email: "sara@example.com" },
];
const courses = [
  { id: 1, name: "Full Stack Development", code: "WEB101", teacher_id: 1 },
  { id: 2, name: "MySQL Databases", code: "DB201", teacher_id: 2 },
  { id: 3, name: "Python Programming", code: "PY101", teacher_id: 3 },
];
const enrollments = [[1,1],[1,2],[1,3],[2,1],[2,2],[3,2],[4,1],[4,3]];
const grades = [
  { student_id: 1, course_id: 1, grade: 17.5 }, { student_id: 1, course_id: 2, grade: 18 },
  { student_id: 1, course_id: 3, grade: 16.25 }, { student_id: 2, course_id: 1, grade: 15 },
  { student_id: 2, course_id: 2, grade: 14.5 }, { student_id: 3, course_id: 2, grade: 12.75 },
  { student_id: 4, course_id: 1, grade: 19 }, { student_id: 4, course_id: 3, grade: 17 },
];

const $ = (id) => document.getElementById(id);
const initials = (name) => name.split(" ").map((w) => w[0]).slice(0, 2).join("");
const average = (id) => {
  const g = grades.filter((x) => x.student_id === id);
  return g.length ? g.reduce((s, x) => s + x.grade, 0) / g.length : 0;
};
const courseCount = (id) => enrollments.filter(([s]) => s === id).length;

$("stats").innerHTML = [
  ["Students", students.length, "Table: students"],
  ["Teachers", teachers.length, "Table: teachers"],
  ["Courses", courses.length, "Table: courses"],
  ["Enrollments", enrollments.length, "Table: enrollments"],
].map(([label, value, sub]) =>
  `<div class="stat"><small>${label}</small><strong>${value}</strong><div class="sub">${sub}</div></div>`
).join("");

function renderStudents(query = "") {
  $("studentRows").innerHTML = students
    .filter((s) => s.name.toLowerCase().includes(query.toLowerCase()))
    .map((s) => {
      const avg = average(s.id);
      return `<tr>
        <td><div class="student"><span class="avatar">${initials(s.name)}</span>${s.name}</div></td>
        <td>${s.email}</td><td>${courseCount(s.id)}</td>
        <td><b>${avg.toFixed(2)}/20</b></td>
        <td><span class="badge ${avg >= 10 ? "pass" : "fail"}">${avg >= 10 ? "Passed" : "Failed"}</span></td>
      </tr>`;
    }).join("");
}
$("search").addEventListener("input", (e) => renderStudents(e.target.value));
renderStudents();

$("courseGrid").innerHTML = courses.map((c) => {
  const teacher = teachers.find((t) => t.id === c.teacher_id);
  const count = enrollments.filter(([, course]) => course === c.id).length;
  return `<div class="course"><span class="code">${c.code}</span><h3>${c.name}</h3>
    <p>Teacher: ${teacher.name} · ${teacher.subject}</p>
    <div class="count"><b>${count}</b> students enrolled</div></div>`;
}).join("");

$("ranking").innerHTML = [...students]
  .sort((a, b) => average(b.id) - average(a.id))
  .map((s) => `<li><span class="avatar" style="background:var(--accent)">${initials(s.name)}</span>
    <b>${s.name}</b><span class="avg">${average(s.id).toFixed(2)}/20</span></li>`)
  .join("");
