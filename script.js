// Same data as seed.sql — front-end demo of the MySQL database
const teachers = [{"id": 1, "name": "Sara Benali", "email": "sara.benali@school.ma", "subject": "Web Development"}, {"id": 2, "name": "Youssef Amrani", "email": "youssef.amrani@school.ma", "subject": "Databases"}, {"id": 3, "name": "Nadia El Fassi", "email": "nadia.elfassi@school.ma", "subject": "Python"}, {"id": 4, "name": "Karim Tazi", "email": "karim.tazi@school.ma", "subject": "JavaScript"}, {"id": 5, "name": "Lamia Idrissi", "email": "lamia.idrissi@school.ma", "subject": "PHP & Laravel"}, {"id": 6, "name": "Othmane Berrada", "email": "othmane.berrada@school.ma", "subject": "Networks"}, {"id": 7, "name": "Houda Alaoui", "email": "houda.alaoui@school.ma", "subject": "UI/UX Design"}, {"id": 8, "name": "Reda Mansouri", "email": "reda.mansouri@school.ma", "subject": "DevOps"}];
const students = [{"id": 1, "name": "Ismail Ait taleb", "email": "ismail.aittaleb@example.com"}, {"id": 2, "name": "Yasmine El Amrani", "email": "yasmine.elamrani@example.com"}, {"id": 3, "name": "Omar Benali", "email": "omar.benali@example.com"}, {"id": 4, "name": "Sara Haddad", "email": "sara.haddad@example.com"}, {"id": 5, "name": "Mehdi Rami", "email": "mehdi.rami@example.com"}, {"id": 6, "name": "Khadija Bennani", "email": "khadija.bennani@example.com"}, {"id": 7, "name": "Youssef El Fassi", "email": "youssef.elfassi@example.com"}, {"id": 8, "name": "Fatima Idrissi", "email": "fatima.idrissi@example.com"}, {"id": 9, "name": "Hamza Tazi", "email": "hamza.tazi@example.com"}, {"id": 10, "name": "Salma Alaoui", "email": "salma.alaoui@example.com"}, {"id": 11, "name": "Adam Berrada", "email": "adam.berrada@example.com"}, {"id": 12, "name": "Nour Chraibi", "email": "nour.chraibi@example.com"}, {"id": 13, "name": "Rayan El Khattabi", "email": "rayan.elkhattabi@example.com"}, {"id": 14, "name": "Imane Mansouri", "email": "imane.mansouri@example.com"}, {"id": 15, "name": "Soufiane Ouazzani", "email": "soufiane.ouazzani@example.com"}, {"id": 16, "name": "Meryem Benjelloun", "email": "meryem.benjelloun@example.com"}, {"id": 17, "name": "Bilal El Amrani", "email": "bilal.elamrani@example.com"}, {"id": 18, "name": "Hiba Haddad", "email": "hiba.haddad@example.com"}, {"id": 19, "name": "Anas Benali", "email": "anas.benali@example.com"}, {"id": 20, "name": "Zineb Rami", "email": "zineb.rami@example.com"}, {"id": 21, "name": "Karim Tazi", "email": "karim.tazi@example.com"}, {"id": 22, "name": "Lina Alaoui", "email": "lina.alaoui@example.com"}, {"id": 23, "name": "Tariq Idrissi", "email": "tariq.idrissi@example.com"}, {"id": 24, "name": "Aya Bennani", "email": "aya.bennani@example.com"}, {"id": 25, "name": "Ilyas El Fassi", "email": "ilyas.elfassi@example.com"}, {"id": 26, "name": "Rania Mansouri", "email": "rania.mansouri@example.com"}, {"id": 27, "name": "Walid Chraibi", "email": "walid.chraibi@example.com"}, {"id": 28, "name": "Sanae Berrada", "email": "sanae.berrada@example.com"}, {"id": 29, "name": "Hicham Ouazzani", "email": "hicham.ouazzani@example.com"}, {"id": 30, "name": "Dounia Benjelloun", "email": "dounia.benjelloun@example.com"}];
const courses = [{"id": 1, "name": "Full Stack Development", "code": "WEB101", "teacher_id": 1}, {"id": 2, "name": "MySQL Databases", "code": "DB201", "teacher_id": 2}, {"id": 3, "name": "Python Programming", "code": "PY101", "teacher_id": 3}, {"id": 4, "name": "JavaScript & React", "code": "JS301", "teacher_id": 4}, {"id": 5, "name": "PHP & Laravel", "code": "PHP201", "teacher_id": 5}, {"id": 6, "name": "Computer Networks", "code": "NET101", "teacher_id": 6}, {"id": 7, "name": "UI/UX Design", "code": "UX101", "teacher_id": 7}, {"id": 8, "name": "DevOps & Deployment", "code": "DEV301", "teacher_id": 8}];
const enrollments = [[1, 4], [1, 6], [1, 3], [1, 1], [1, 2], [2, 6], [2, 2], [2, 8], [2, 4], [2, 5], [3, 5], [3, 6], [3, 8], [3, 4], [3, 7], [4, 3], [4, 6], [4, 2], [5, 8], [5, 5], [5, 3], [5, 7], [6, 5], [6, 7], [6, 6], [6, 3], [6, 1], [7, 3], [7, 5], [7, 1], [7, 8], [7, 2], [8, 6], [8, 4], [8, 1], [9, 4], [9, 1], [9, 2], [9, 5], [10, 3], [10, 2], [10, 6], [10, 4], [10, 7], [11, 4], [11, 6], [11, 3], [11, 8], [11, 7], [12, 4], [12, 5], [12, 2], [12, 1], [12, 7], [13, 4], [13, 3], [13, 6], [13, 8], [13, 2], [14, 7], [14, 2], [14, 1], [14, 6], [15, 2], [15, 1], [15, 4], [16, 4], [16, 5], [16, 8], [17, 8], [17, 7], [17, 5], [18, 2], [18, 7], [18, 8], [19, 1], [19, 2], [19, 4], [19, 8], [20, 8], [20, 2], [20, 7], [20, 3], [21, 1], [21, 8], [21, 5], [21, 4], [22, 3], [22, 1], [22, 5], [23, 4], [23, 5], [23, 7], [23, 1], [23, 6], [24, 6], [24, 2], [24, 3], [24, 4], [24, 7], [25, 2], [25, 1], [25, 5], [25, 8], [26, 6], [26, 3], [26, 2], [27, 1], [27, 6], [27, 5], [27, 3], [27, 8], [28, 5], [28, 8], [28, 2], [28, 3], [29, 2], [29, 6], [29, 4], [30, 5], [30, 2], [30, 6]];
const grades = [{"student_id": 1, "course_id": 4, "grade": 17.5}, {"student_id": 1, "course_id": 6, "grade": 17.5}, {"student_id": 1, "course_id": 3, "grade": 16.25}, {"student_id": 1, "course_id": 1, "grade": 17.5}, {"student_id": 1, "course_id": 2, "grade": 18}, {"student_id": 2, "course_id": 6, "grade": 18.0}, {"student_id": 2, "course_id": 2, "grade": 15.5}, {"student_id": 2, "course_id": 8, "grade": 9.5}, {"student_id": 2, "course_id": 4, "grade": 9.5}, {"student_id": 2, "course_id": 5, "grade": 16.5}, {"student_id": 3, "course_id": 5, "grade": 12.0}, {"student_id": 3, "course_id": 6, "grade": 19.5}, {"student_id": 3, "course_id": 8, "grade": 9.5}, {"student_id": 3, "course_id": 4, "grade": 13.5}, {"student_id": 3, "course_id": 7, "grade": 16.5}, {"student_id": 4, "course_id": 3, "grade": 17.0}, {"student_id": 4, "course_id": 6, "grade": 13.0}, {"student_id": 4, "course_id": 2, "grade": 8.5}, {"student_id": 5, "course_id": 8, "grade": 18.0}, {"student_id": 5, "course_id": 5, "grade": 8.0}, {"student_id": 5, "course_id": 3, "grade": 16.5}, {"student_id": 5, "course_id": 7, "grade": 16.0}, {"student_id": 6, "course_id": 5, "grade": 11.5}, {"student_id": 6, "course_id": 7, "grade": 10.0}, {"student_id": 6, "course_id": 6, "grade": 8.0}, {"student_id": 6, "course_id": 3, "grade": 16.5}, {"student_id": 6, "course_id": 1, "grade": 16.5}, {"student_id": 7, "course_id": 3, "grade": 10.0}, {"student_id": 7, "course_id": 5, "grade": 17.0}, {"student_id": 7, "course_id": 1, "grade": 14.0}, {"student_id": 7, "course_id": 8, "grade": 17.0}, {"student_id": 7, "course_id": 2, "grade": 14.0}, {"student_id": 8, "course_id": 6, "grade": 9.5}, {"student_id": 8, "course_id": 4, "grade": 12.0}, {"student_id": 8, "course_id": 1, "grade": 19.5}, {"student_id": 9, "course_id": 4, "grade": 19.0}, {"student_id": 9, "course_id": 1, "grade": 9.0}, {"student_id": 9, "course_id": 2, "grade": 13.5}, {"student_id": 9, "course_id": 5, "grade": 9.0}, {"student_id": 10, "course_id": 3, "grade": 11.0}, {"student_id": 10, "course_id": 2, "grade": 18.0}, {"student_id": 10, "course_id": 6, "grade": 13.0}, {"student_id": 10, "course_id": 4, "grade": 10.5}, {"student_id": 10, "course_id": 7, "grade": 14.0}, {"student_id": 11, "course_id": 4, "grade": 13.0}, {"student_id": 11, "course_id": 6, "grade": 14.0}, {"student_id": 11, "course_id": 3, "grade": 9.5}, {"student_id": 11, "course_id": 8, "grade": 10.5}, {"student_id": 11, "course_id": 7, "grade": 12.0}, {"student_id": 12, "course_id": 4, "grade": 16.0}, {"student_id": 12, "course_id": 5, "grade": 8.5}, {"student_id": 12, "course_id": 2, "grade": 9.0}, {"student_id": 12, "course_id": 1, "grade": 8.5}, {"student_id": 12, "course_id": 7, "grade": 12.0}, {"student_id": 13, "course_id": 4, "grade": 14.0}, {"student_id": 13, "course_id": 3, "grade": 16.5}, {"student_id": 13, "course_id": 6, "grade": 18.0}, {"student_id": 13, "course_id": 8, "grade": 14.5}, {"student_id": 13, "course_id": 2, "grade": 11.0}, {"student_id": 14, "course_id": 7, "grade": 15.5}, {"student_id": 14, "course_id": 2, "grade": 12.0}, {"student_id": 14, "course_id": 1, "grade": 12.5}, {"student_id": 14, "course_id": 6, "grade": 18.0}, {"student_id": 15, "course_id": 2, "grade": 16.5}, {"student_id": 15, "course_id": 1, "grade": 17.0}, {"student_id": 15, "course_id": 4, "grade": 9.5}, {"student_id": 16, "course_id": 4, "grade": 9.5}, {"student_id": 16, "course_id": 5, "grade": 10.0}, {"student_id": 16, "course_id": 8, "grade": 13.5}, {"student_id": 17, "course_id": 8, "grade": 9.0}, {"student_id": 17, "course_id": 7, "grade": 15.5}, {"student_id": 17, "course_id": 5, "grade": 14.0}, {"student_id": 18, "course_id": 2, "grade": 10.0}, {"student_id": 18, "course_id": 7, "grade": 13.5}, {"student_id": 18, "course_id": 8, "grade": 10.5}, {"student_id": 19, "course_id": 1, "grade": 19.5}, {"student_id": 19, "course_id": 2, "grade": 11.0}, {"student_id": 19, "course_id": 4, "grade": 17.0}, {"student_id": 19, "course_id": 8, "grade": 13.0}, {"student_id": 20, "course_id": 8, "grade": 10.5}, {"student_id": 20, "course_id": 2, "grade": 8.5}, {"student_id": 20, "course_id": 7, "grade": 16.5}, {"student_id": 20, "course_id": 3, "grade": 8.5}, {"student_id": 21, "course_id": 1, "grade": 14.0}, {"student_id": 21, "course_id": 8, "grade": 18.0}, {"student_id": 21, "course_id": 5, "grade": 10.0}, {"student_id": 21, "course_id": 4, "grade": 19.0}, {"student_id": 22, "course_id": 3, "grade": 9.0}, {"student_id": 22, "course_id": 1, "grade": 18.0}, {"student_id": 22, "course_id": 5, "grade": 12.5}, {"student_id": 23, "course_id": 4, "grade": 13.0}, {"student_id": 23, "course_id": 5, "grade": 14.5}, {"student_id": 23, "course_id": 7, "grade": 14.0}, {"student_id": 23, "course_id": 1, "grade": 18.5}, {"student_id": 23, "course_id": 6, "grade": 10.5}, {"student_id": 24, "course_id": 6, "grade": 15.5}, {"student_id": 24, "course_id": 2, "grade": 11.5}, {"student_id": 24, "course_id": 3, "grade": 11.5}, {"student_id": 24, "course_id": 4, "grade": 16.5}, {"student_id": 24, "course_id": 7, "grade": 9.0}, {"student_id": 25, "course_id": 2, "grade": 14.0}, {"student_id": 25, "course_id": 1, "grade": 9.5}, {"student_id": 25, "course_id": 5, "grade": 12.0}, {"student_id": 25, "course_id": 8, "grade": 9.0}, {"student_id": 26, "course_id": 6, "grade": 13.0}, {"student_id": 26, "course_id": 3, "grade": 14.0}, {"student_id": 26, "course_id": 2, "grade": 11.5}, {"student_id": 27, "course_id": 1, "grade": 19.0}, {"student_id": 27, "course_id": 6, "grade": 9.5}, {"student_id": 27, "course_id": 5, "grade": 9.5}, {"student_id": 27, "course_id": 3, "grade": 9.0}, {"student_id": 27, "course_id": 8, "grade": 14.5}, {"student_id": 28, "course_id": 5, "grade": 10.5}, {"student_id": 28, "course_id": 8, "grade": 15.5}, {"student_id": 28, "course_id": 2, "grade": 11.0}, {"student_id": 28, "course_id": 3, "grade": 13.5}, {"student_id": 29, "course_id": 2, "grade": 17.5}, {"student_id": 29, "course_id": 6, "grade": 8.5}, {"student_id": 29, "course_id": 4, "grade": 12.0}, {"student_id": 30, "course_id": 5, "grade": 13.0}, {"student_id": 30, "course_id": 2, "grade": 16.0}, {"student_id": 30, "course_id": 6, "grade": 14.5}];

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
        <td><button class="view-btn" onclick="openStudentProfile(${s.id})">View profile</button></td>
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


// ---- Profile cards ----
const modal = $("profileModal");
const closeProfile = () => { modal.hidden = true; };
modal.addEventListener("click", (e) => { if (e.target === modal) closeProfile(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeProfile(); });

function showProfile(html) {
  $("profileCard").innerHTML = `<button class="profile-close" onclick="closeProfile()" aria-label="Close">✕</button>` + html;
  modal.hidden = false;
}

// Student profile card
function openStudentProfile(id) {
  const s = students.find((x) => x.id === id);
  const avg = average(id);
  const rank = [...students].sort((a, b) => average(b.id) - average(a.id)).findIndex((x) => x.id === id) + 1;
  const rows = enrollments.filter(([sid]) => sid === id).map(([, cid]) => {
    const c = courses.find((x) => x.id === cid);
    const t = teachers.find((x) => x.id === c.teacher_id);
    const g = grades.find((x) => x.student_id === id && x.course_id === cid);
    return `<li><span><span class="code">${c.code}</span> ${c.name}<br><small style="color:var(--muted)">Teacher: ${t.name}</small></span><span class="grade">${g ? g.grade.toFixed(2) : "—"}/20</span></li>`;
  }).join("");
  showProfile(`
    <div class="profile-head">
      <span class="avatar">${initials(s.name)}</span>
      <h2>${s.name}</h2>
      <div class="role">Student</div>
      <div class="email">${s.email}</div>
    </div>
    <div class="profile-stats">
      <div><b>${avg.toFixed(2)}/20</b><small>Average</small></div>
      <div><b>#${rank}</b><small>Rank</small></div>
      <div><b>${avg >= 10 ? "Passed" : "Failed"}</b><small>Result</small></div>
    </div>
    <h3 class="section">Courses &amp; grades (${courseCount(id)})</h3>
    <ul class="profile-list">${rows}</ul>`);
}

// Teacher profile cards
const teacherCourses = (id) => courses.filter((c) => c.teacher_id === id);
const teacherStudents = (id) => new Set(enrollments.filter(([, cid]) => teacherCourses(id).some((c) => c.id === cid)).map(([sid]) => sid)).size;

$("teacherGrid").innerHTML = teachers.map((t) => `
  <div class="teacher-card" onclick="openTeacherProfile(${t.id})">
    <span class="avatar">${initials(t.name)}</span>
    <h3>${t.name}</h3>
    <div class="subject">${t.subject}</div>
    <div class="email">${t.email}</div>
    <div class="meta">
      <span><b>${teacherCourses(t.id).length}</b>Courses</span>
      <span><b>${teacherStudents(t.id)}</b>Students</span>
    </div>
  </div>`).join("");

// Teacher profile card (full)
function openTeacherProfile(id) {
  const t = teachers.find((x) => x.id === id);
  const myCourses = teacherCourses(id);
  const myGrades = grades.filter((g) => myCourses.some((c) => c.id === g.course_id));
  const avg = myGrades.length ? myGrades.reduce((sum, g) => sum + g.grade, 0) / myGrades.length : 0;
  const rows = myCourses.map((c) => {
    const count = enrollments.filter(([, cid]) => cid === c.id).length;
    const cg = grades.filter((g) => g.course_id === c.id);
    const cavg = cg.length ? (cg.reduce((sum, g) => sum + g.grade, 0) / cg.length).toFixed(2) : "—";
    return `<li><span><span class="code">${c.code}</span> ${c.name}<br><small style="color:var(--muted)">${count} students enrolled</small></span><span class="grade">${cavg}/20</span></li>`;
  }).join("");
  showProfile(`
    <div class="profile-head">
      <span class="avatar">${initials(t.name)}</span>
      <h2>${t.name}</h2>
      <div class="role">Teacher · ${t.subject}</div>
      <div class="email">${t.email}</div>
    </div>
    <div class="profile-stats">
      <div><b>${myCourses.length}</b><small>Courses</small></div>
      <div><b>${teacherStudents(id)}</b><small>Students</small></div>
      <div><b>${avg.toFixed(2)}/20</b><small>Class average</small></div>
    </div>
    <h3 class="section">Courses taught</h3>
    <ul class="profile-list">${rows}</ul>`);
}
