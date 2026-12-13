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
      window.location.href = "home.html";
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

// 9) Grading page: filter submissions by course and work type
const gradingCourseFilter = document.getElementById("gradingCourseFilter");
const gradingTypeFilter = document.getElementById("gradingTypeFilter");
if (gradingCourseFilter && gradingTypeFilter) {
  const submissionCards = document.querySelectorAll(".submission-card");
  const emptySubmissions = document.getElementById("emptySubmissions");
  const requestedCourse = new URLSearchParams(window.location.search).get("course");
  const courseExists = Array.from(gradingCourseFilter.options).some(function (option) {
    return option.value === requestedCourse;
  });

  if (courseExists) {
    gradingCourseFilter.value = requestedCourse;
  }

  function filterSubmissions() {
    let visibleCount = 0;

    submissionCards.forEach(function (card) {
      const courseMatches = gradingCourseFilter.value === "all" ||
        card.dataset.submissionCourse === gradingCourseFilter.value;
      const typeMatches = gradingTypeFilter.value === "all" ||
        card.dataset.submissionType === gradingTypeFilter.value;
      const isVisible = courseMatches && typeMatches;

      card.hidden = !isVisible;
      if (isVisible) {
        visibleCount += 1;
      }
    });

    emptySubmissions.hidden = visibleCount > 0;
  }

  gradingCourseFilter.addEventListener("change", filterSubmissions);
  gradingTypeFilter.addEventListener("change", filterSubmissions);
  filterSubmissions();
}

// 10) Submission page: show the selected student's quiz or assignment
const submissionDetails = document.getElementById("submissionDetails");
if (submissionDetails) {
  const submissions = [
    {
      id: "physics-quiz-ahmed",
      type: "quiz",
      student: "Ahmed Khalil",
      email: "ahmed.khalil@example.com",
      course: "Intro to Physics",
      title: "Quiz 1 · Question 2",
      submitted: "Dec 12, 2026",
      status: "Pending",
      maxScore: 5,
      question: "State Newton's second law of motion and explain each part of the formula.",
      answer: "Force equals mass times acceleration. This means that an object's acceleration depends on the force applied and its mass."
    },
    {
      id: "physics-assignment-mona",
      type: "assignment",
      student: "Mona Samir",
      email: "mona.samir@example.com",
      course: "Intro to Physics",
      title: "Lab report · Motion and forces",
      submitted: "Dec 11, 2026",
      status: "Pending",
      maxScore: 20,
      fileName: "motion-and-forces-lab.pdf",
      instructions: "Record the results of the motion experiment and explain how force affected the object's movement.",
      answer: "The object moved faster when more force was applied. The results in my table show a steady increase in acceleration as the applied force increased."
    },
    {
      id: "physics-assignment-youssef",
      type: "assignment",
      student: "Youssef Tarek",
      email: "youssef.tarek@example.com",
      course: "Intro to Physics",
      title: "Motion analysis worksheet",
      submitted: "Dec 10, 2026",
      status: "Late",
      maxScore: 10,
      fileName: "motion-analysis.pdf",
      instructions: "Use the distance and time values to calculate the object's average speed.",
      answer: "Average speed is total distance divided by total time. For the final interval, I calculated 12 meters per second."
    },
    {
      id: "algebra-quiz-layla",
      type: "quiz",
      student: "Layla Mahmoud",
      email: "layla.mahmoud@example.com",
      course: "Algebra Basics",
      title: "Algebra quiz · Linear equations",
      submitted: "Dec 13, 2026",
      status: "Pending",
      maxScore: 5,
      question: "Solve 3x + 4 = 19 and show your steps.",
      answer: "3x = 15 after subtracting 4 from both sides. Then x = 5 after dividing both sides by 3."
    },
    {
      id: "algebra-assignment-karim",
      type: "assignment",
      student: "Karim Nabil",
      email: "karim.nabil@example.com",
      course: "Algebra Basics",
      title: "Practice set · Equations",
      submitted: "Dec 13, 2026",
      status: "Pending",
      maxScore: 15,
      fileName: "equations-practice.pdf",
      instructions: "Solve the assigned linear equations and show the steps used to isolate the variable.",
      answer: "I solved each equation by combining like terms first, then using inverse operations to isolate the variable."
    },
    {
      id: "english-quiz-nour",
      type: "quiz",
      student: "Nour Hassan",
      email: "nour.hassan@example.com",
      course: "English Grammar",
      title: "Grammar quiz · Verb tenses",
      submitted: "Dec 14, 2026",
      status: "Pending",
      maxScore: 10,
      question: "Choose the correct verb tense: 'She ___ her homework before dinner.'",
      answer: "She had finished her homework before dinner."
    }
  ];
  const submissionId = new URLSearchParams(window.location.search).get("id");
  const submission = submissions.find(function (item) {
    return item.id === submissionId;
  });

  if (submission) {
    const submissionNotFound = document.getElementById("submissionNotFound");
    const submissionType = document.getElementById("submissionType");
    const submissionStatus = document.getElementById("submissionStatus");

    submissionDetails.hidden = false;
    submissionNotFound.hidden = true;
    document.title = submission.title + " | LearnHub";
    submissionType.textContent = submission.type === "quiz" ? "Quiz" : "Assignment";
    submissionType.className = submission.type === "quiz" ? "tag" : "tag tag-blue";
    submissionStatus.textContent = submission.status;
    submissionStatus.className = "tag tag-warn";
    document.getElementById("submissionTitle").textContent = submission.title;
    document.getElementById("submissionStudent").textContent = submission.student + " · " + submission.course;
    document.getElementById("submissionCourse").textContent = submission.course;
    document.getElementById("submissionDate").textContent = submission.submitted;
    document.getElementById("submissionEmail").textContent = submission.email;
    document.getElementById("submissionMaxScore").textContent = " / " + submission.maxScore + " points";
    document.getElementById("submissionScore").max = submission.maxScore;

    const quizWork = document.getElementById("quizWork");
    const assignmentWork = document.getElementById("assignmentWork");
    quizWork.hidden = submission.type !== "quiz";
    assignmentWork.hidden = submission.type !== "assignment";

    if (submission.type === "quiz") {
      document.getElementById("quizQuestion").textContent = submission.question;
      document.getElementById("quizAnswer").textContent = submission.answer;
    } else {
      document.getElementById("assignmentInstructions").textContent = submission.instructions;
      document.getElementById("assignmentFile").textContent = submission.fileName;
      document.getElementById("assignmentAnswer").textContent = submission.answer;
    }
  } else {
    document.getElementById("submissionNotFound").hidden = false;
  }
}
