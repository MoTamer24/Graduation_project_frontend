// Each part only runs if its element exists on the current page.

// 1) Role page: highlight the chosen box and go to the next page
const roleForm = document.getElementById("roleForm");
if (roleForm) {
  const radios = document.querySelectorAll('input[name="role"]');

  radios.forEach(function (radio) {
    radio.addEventListener("change", function () {
      document.querySelectorAll(".option").forEach(function (box) {
        box.classList.remove("selected");
      });
      radio.parentElement.classList.add("selected");
    });
  });

  roleForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const role = document.querySelector('input[name="role"]:checked').value;
    if (role === "teacher") {
      window.location.href = "teacher-setup.html";
    } else {
      window.location.href = "index.html";
    }
  });
}

// 2) Quiz page: countdown timer (30 minutes), submits the form when time ends
const timer = document.getElementById("timer");
if (timer) {
  let secondsLeft = 30 * 60;

  const countdown = setInterval(function () {
    secondsLeft = secondsLeft - 1;

    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;
    timer.textContent = "Time left " + minutes + ":" + String(seconds).padStart(2, "0");

    if (secondsLeft <= 0) {
      clearInterval(countdown);
      document.getElementById("quizForm").submit();
    }
  }, 1000);
}

// 3) Task page: show the name of the chosen file
const taskFile = document.getElementById("taskFile");
if (taskFile) {
  taskFile.addEventListener("change", function () {
    document.getElementById("fileName").textContent = taskFile.files[0].name;
  });
}

// 4) Grading page: confirm that the grades were saved
const saveGrades = document.getElementById("saveGrades");
if (saveGrades) {
  saveGrades.addEventListener("click", function () {
    alert("Grades saved");
  });
}

// 5) Teacher dashboard: highlight today's calendar column
const calendarCells = document.querySelectorAll("[data-weekday]");
if (calendarCells.length > 0) {
  const today = new Date().getDay();

  calendarCells.forEach(function (cell) {
    if (Number(cell.dataset.weekday) === today) {
      cell.classList.add("today-column");
    }
  });
}

// 6) Students page: show students from the selected course
const courseFilter = document.getElementById("courseFilter");
if (courseFilter) {
  const studentRows = document.querySelectorAll(".student-record");

  courseFilter.addEventListener("change", function () {
    studentRows.forEach(function (row) {
      row.hidden = courseFilter.value !== "all" && row.dataset.course !== courseFilter.value;
    });
  });
}

// 7) Add course page: require at least one weekly session day
const addCourseForm = document.getElementById("addCourseForm");
if (addCourseForm) {
  addCourseForm.addEventListener("submit", function (event) {
    const selectedDays = document.querySelectorAll('input[name="sessionDay"]:checked');

    if (selectedDays.length === 0) {
      event.preventDefault();
      alert("Choose at least one weekly session day.");
    }
  });
}

// 8) Teacher setup: require at least one subject
const teacherSetupForm = document.getElementById("teacherSetupForm");
if (teacherSetupForm) {
  teacherSetupForm.addEventListener("submit", function (event) {
    const selectedSubjects = document.querySelectorAll('input[name="subjects"]:checked');

    if (selectedSubjects.length === 0) {
      event.preventDefault();
      alert("Choose at least one subject.");
    }
  });
}
