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

// 11) Student to-do page: filter quizzes and assignments by subject
const todoTypeFilter = document.getElementById("todoTypeFilter");
const todoSubjectFilter = document.getElementById("todoSubjectFilter");
function filterTodoItems() {
  if (!todoTypeFilter || !todoSubjectFilter) {
    return;
  }
  const todoCards = document.querySelectorAll(".todo-card");
  const emptyTodo = document.getElementById("emptyTodo");
  let visibleCount = 0;

  todoCards.forEach(function (card) {
    const typeMatches = todoTypeFilter.value === "all" ||
      card.dataset.todoType === todoTypeFilter.value;
    const subjectMatches = todoSubjectFilter.value === "all" ||
      card.dataset.todoSubject === todoSubjectFilter.value;
    const isVisible = typeMatches && subjectMatches;

    card.hidden = !isVisible;
    if (isVisible) {
      visibleCount += 1;
    }
  });

  emptyTodo.hidden = visibleCount > 0;
}

if (todoTypeFilter && todoSubjectFilter) {
  todoTypeFilter.addEventListener("change", filterTodoItems);
  todoSubjectFilter.addEventListener("change", filterTodoItems);
  filterTodoItems();
}

const studentSubjectContent = {
  physics: {
    courseName: "Intro to Physics",
    quizTitle: "Quiz 1",
    quizQuestion1Title: "Question 1 · Choose one (2 points)",
    quizQuestion1Prompt: "What is the unit of force?",
    quizChoices: [
      { value: "joule", text: "Joule" },
      { value: "newton", text: "Newton" },
      { value: "watt", text: "Watt" }
    ],
    quizQuestion2Title: "Question 2 · Written (5 points)",
    quizQuestion2Prompt: "Explain Newton's second law.",
    taskTitle: "Task 1 · Lab report",
    taskDue: "Due Nov 30, 23:59 · Max score 20",
    taskInstructions: "Describe the experiment and attach your report as one file.",
    taskSubmitted: "Submitted",
    taskLate: true,
    taskFileStatus: "report.pdf"
  },
  algebra: {
    courseName: "Algebra Basics",
    quizTitle: "Algebra Quiz 1",
    quizQuestion1Title: "Question 1 · Choose one (2 points)",
    quizQuestion1Prompt: "Solve: 2x + 3 = 11.",
    quizChoices: [
      { value: "three", text: "x = 3" },
      { value: "four", text: "x = 4" },
      { value: "seven", text: "x = 7" }
    ],
    quizQuestion2Title: "Question 2 · Written (8 points)",
    quizQuestion2Prompt: "Show how to solve 3(x - 2) = 12.",
    taskTitle: "Practice set · Equations",
    taskDue: "Due Dec 18, 23:59 · Max score 20",
    taskInstructions: "Solve the assigned linear equations and show the steps used to isolate each variable.",
    taskSubmitted: "Not submitted",
    taskLate: false,
    taskFileStatus: "No file submitted"
  },
  english: {
    courseName: "English Grammar",
    quizTitle: "Grammar Quiz 1",
    quizQuestion1Title: "Question 1 · Choose one (2 points)",
    quizQuestion1Prompt: "Choose the correct past tense of 'go'.",
    quizChoices: [
      { value: "goed", text: "goed" },
      { value: "went", text: "went" },
      { value: "gone", text: "gone" }
    ],
    quizQuestion2Title: "Question 2 · Written (8 points)",
    quizQuestion2Prompt: "Use the past perfect to complete: 'They ___ before the rain started.'",
    taskTitle: "Short writing assignment",
    taskDue: "Due Dec 22, 23:59 · Max score 20",
    taskInstructions: "Write a short paragraph about a recent trip. Use the past tense consistently.",
    taskSubmitted: "Not submitted",
    taskLate: false,
    taskFileStatus: "No file submitted"
  }
};

const courseStorageKey = "learnhubCourseContent";
const defaultCourseContent = {
  physics: {
    subjectLabel: "Physics",
    courseName: "Intro to Physics",
    teacher: "Dr. Sara Ali",
    description: "Learn the foundations of motion, forces, and how the physical world works.",
    weeklySession: "Sun & Tue · 6:00 PM",
    startDate: "2026-09-01",
    endDate: "2027-01-31",
    assessments: [
      { id: "physics-lab-report", type: "assignment", title: "Lab report · Motion and forces", description: "Describe the experiment and attach your report as one file.", dueDate: "2026-11-30", points: 20, submitted: true, late: true, fileName: "report.pdf" },
      { id: "physics-quiz1", type: "quiz", title: "Quiz 1 · Newton's laws", description: "Answer questions about force, mass, and acceleration.", dueDate: "2026-12-18", points: 7 },
      { id: "physics-quiz2", type: "quiz", title: "Quiz 2 · Forces in motion", description: "Check your understanding of balanced and unbalanced forces.", dueDate: "2027-01-10", points: 5 }
    ],
    materials: [
      { id: "physics-motion-video", type: "video", title: "1. Motion basics", url: "https://www.khanacademy.org/science/physics/one-dimensional-motion" },
      { id: "physics-lecture-notes", type: "pdf", title: "2. Lecture notes", url: "https://openstax.org/books/college-physics-2e/pages/2-introduction" },
      { id: "physics-forces-video", type: "video", title: "3. Forces", url: "https://www.khanacademy.org/science/physics/forces-newtons-laws" }
    ],
    lectures: [
      {
        id: "physics-lecture-motion",
        title: "Lecture 1 · Motion basics",
        dateTime: "2026-12-16T18:00",
        description: "Introduction to position, distance, and speed.",
        mainVideoUrl: "https://www.khanacademy.org/science/physics/one-dimensional-motion",
        pdfUrl: "https://openstax.org/books/college-physics-2e/pages/2-introduction",
        quizId: "physics-quiz1"
      },
      {
        id: "physics-lecture-forces",
        title: "Lecture 2 · Forces",
        dateTime: "2026-12-20T18:00",
        description: "How balanced and unbalanced forces affect movement.",
        mainVideoUrl: "https://www.khanacademy.org/science/physics/forces-newtons-laws",
        pdfUrl: "https://openstax.org/books/college-physics-2e/pages/5-newtons-laws-of-motion",
        quizId: "physics-quiz2"
      }
    ]
  },
  algebra: {
    subjectLabel: "Math",
    courseName: "Algebra Basics",
    teacher: "Mr. Omar Hassan",
    description: "Build confidence with linear equations, expressions, and problem solving.",
    weeklySession: "Mon & Wed · 5:00 PM",
    startDate: "2026-09-02",
    endDate: "2027-01-31",
    assessments: [
      { id: "algebra-practice", type: "assignment", title: "Practice set · Equations", description: "Solve the assigned linear equations and show the steps used to isolate each variable.", dueDate: "2026-12-18", points: 20 },
      { id: "algebra-quiz1", type: "quiz", title: "Algebra Quiz 1 · Linear equations", description: "Solve linear equations and show your working.", dueDate: "2026-12-20", points: 10 }
    ],
    materials: [
      { id: "algebra-video", type: "video", title: "Linear equations video", url: "https://www.khanacademy.org/math/algebra" },
      { id: "algebra-notes", type: "pdf", title: "Algebra course notes", url: "https://openstax.org/books/college-algebra-2e/pages/1-introduction" }
    ],
    lectures: [
      {
        id: "algebra-lecture-linear",
        title: "Lecture 1 · Linear equations",
        dateTime: "2026-12-16T17:00",
        description: "Solving equations using inverse operations.",
        mainVideoUrl: "https://www.khanacademy.org/math/algebra",
        pdfUrl: "https://openstax.org/books/college-algebra-2e/pages/1-introduction",
        quizId: "algebra-quiz1"
      }
    ]
  },
  english: {
    subjectLabel: "English",
    courseName: "English Grammar",
    teacher: "Ms. Nour Adel",
    description: "Practice grammar, verb tenses, and clear written communication.",
    weeklySession: "Thu · 7:00 PM",
    startDate: "2026-10-01",
    endDate: "2027-02-01",
    assessments: [
      { id: "english-quiz1", type: "quiz", title: "Grammar Quiz 1 · Verb tenses", description: "Review verb tenses and choose the correct forms.", dueDate: "2026-12-19", points: 10 },
      { id: "english-writing", type: "assignment", title: "Short writing assignment", description: "Write a short paragraph about a recent trip. Use the past tense consistently.", dueDate: "2026-12-22", points: 20 }
    ],
    materials: [
      { id: "english-grammar-video", type: "video", title: "Grammar review video", url: "https://www.khanacademy.org/humanities/grammar" }
    ],
    lectures: [
      {
        id: "english-lecture-tenses",
        title: "Lecture 1 · Verb tenses",
        dateTime: "2026-12-17T19:00",
        description: "Review present, past, and future verb forms.",
        mainVideoUrl: "https://www.khanacademy.org/humanities/grammar",
        pdfUrl: "https://openstax.org/books/writing-guide/pages/1-unit-introduction",
        quizId: "english-quiz1"
      }
    ]
  }
};

function showCourseStorageMessage(message) {
  document.querySelectorAll(".course-storage-message").forEach(function (element) {
    element.textContent = message;
    element.hidden = false;
  });
}

function loadCourseContent() {
  try {
    const savedContent = localStorage.getItem(courseStorageKey);
    if (!savedContent) {
      return JSON.parse(JSON.stringify(defaultCourseContent));
    }

    const parsedContent = JSON.parse(savedContent);
    if (!parsedContent || typeof parsedContent !== "object" || Array.isArray(parsedContent)) {
      throw new Error("Saved course content has an invalid format.");
    }

    const content = JSON.parse(JSON.stringify(defaultCourseContent));
    Object.keys(defaultCourseContent).forEach(function (subjectKey) {
      const savedCourse = parsedContent[subjectKey];
      if (!savedCourse) {
        return;
      }
      if (typeof savedCourse !== "object" || Array.isArray(savedCourse)) {
        throw new Error("Saved course content has an invalid format.");
      }

      ["assessments", "materials", "lectures"].forEach(function (listName) {
        if (savedCourse[listName] !== undefined && !Array.isArray(savedCourse[listName])) {
          throw new Error("Saved course content has an invalid " + listName + " list.");
        }
      });

      content[subjectKey] = {
        ...content[subjectKey],
        ...savedCourse,
        assessments: savedCourse.assessments || content[subjectKey].assessments,
        materials: savedCourse.materials || content[subjectKey].materials,
        lectures: savedCourse.lectures || content[subjectKey].lectures
      };

      const defaultLectures = defaultCourseContent[subjectKey].lectures;
      content[subjectKey].lectures = content[subjectKey].lectures.map(function (lecture) {
        if (!lecture || typeof lecture !== "object" || Array.isArray(lecture)) {
          throw new Error("Saved course content has an invalid lecture.");
        }

        const defaultLecture = defaultLectures.find(function (entry) {
          return entry.id === lecture.id;
        }) || {};
        const hasOwn = function (key) {
          return Object.prototype.hasOwnProperty.call(lecture, key);
        };

        return {
          ...defaultLecture,
          ...lecture,
          mainVideoUrl: hasOwn("mainVideoUrl")
            ? lecture.mainVideoUrl
            : (lecture.link || defaultLecture.mainVideoUrl || ""),
          pdfUrl: hasOwn("pdfUrl") ? lecture.pdfUrl : (defaultLecture.pdfUrl || ""),
          quizId: hasOwn("quizId") ? lecture.quizId : (defaultLecture.quizId || "")
        };
      });
    });

    return content;
  } catch (error) {
    showCourseStorageMessage("Unable to read course content from this browser: " + error.message);
    return null;
  }
}

function saveCourseContent(content) {
  try {
    localStorage.setItem(courseStorageKey, JSON.stringify(content));
    return true;
  } catch (error) {
    showCourseStorageMessage("Unable to save course content in this browser: " + error.message);
    return false;
  }
}

function formatCourseDate(value) {
  if (!value) {
    return "Date not set";
  }

  const dateValue = value.length === 10 ? value + "T00:00:00" : value;
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  if (value.length === 10) {
    return date.toLocaleDateString();
  }
  return date.toLocaleString();
}

function isSafeCourseUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch (error) {
    return false;
  }
}

function createCourseItemId(prefix) {
  return prefix + "-" + Date.now();
}

// 12) Student quiz page: show quiz questions for the selected subject
const studentQuizForm = document.getElementById("quizForm");
if (studentQuizForm) {
  const searchParams = new URLSearchParams(window.location.search);
  const requestedSubject = searchParams.get("subject");
  const subjectKey = studentSubjectContent[requestedSubject] ? requestedSubject : "physics";
  const subject = studentSubjectContent[subjectKey];
  const savedContent = loadCourseContent();
  const assessmentId = searchParams.get("assessment");
  const assessment = savedContent && assessmentId
    ? savedContent[subjectKey].assessments.find(function (item) {
      return item.id === assessmentId && item.type === "quiz";
    })
    : null;
  const quizTitle = assessment ? assessment.title : subject.quizTitle;

  document.title = quizTitle + " | LearnHub";
  document.getElementById("quizTopbarTitle").textContent = quizTitle + " · " + subject.courseName;
  document.getElementById("quizQuestion1Title").textContent = subject.quizQuestion1Title;
  document.getElementById("quizQuestion1Prompt").textContent = subject.quizQuestion1Prompt;
  document.getElementById("quizQuestion2Title").textContent = subject.quizQuestion2Title;
  document.getElementById("quizQuestion2Prompt").textContent = subject.quizQuestion2Prompt;
  document.getElementById("quizInstructions").textContent = assessment
    ? assessment.description + " Due " + formatCourseDate(assessment.dueDate) + " · Max score " + assessment.points + " points."
    : "One attempt only.";
  document.querySelectorAll('input[name="q1"]').forEach(function (choice, index) {
    choice.value = subject.quizChoices[index].value;
    document.getElementById("quizChoice" + (index + 1)).textContent = subject.quizChoices[index].text;
  });
  studentQuizForm.action = "subject-grades.html?subject=" + subjectKey;
}

// 13) Student task page: show assignment details for the selected subject
const studentTaskForm = document.getElementById("taskForm");
if (studentTaskForm) {
  const searchParams = new URLSearchParams(window.location.search);
  const requestedSubject = searchParams.get("subject");
  const subjectKey = studentSubjectContent[requestedSubject] ? requestedSubject : "physics";
  const subject = studentSubjectContent[subjectKey];
  const savedContent = loadCourseContent();
  const assessmentId = searchParams.get("assessment");
  const assessment = savedContent && assessmentId
    ? savedContent[subjectKey].assessments.find(function (item) {
      return item.id === assessmentId && item.type === "assignment";
    })
    : null;
  const taskSubmittedStatus = document.getElementById("taskSubmittedStatus");
  const taskLateStatus = document.getElementById("taskLateStatus");
  const taskTitle = assessment ? assessment.title : subject.taskTitle;
  const taskDue = assessment
    ? "Due " + formatCourseDate(assessment.dueDate) + " · Max score " + assessment.points
    : subject.taskDue;
  const taskInstructions = assessment ? assessment.description : subject.taskInstructions;
  const taskSubmitted = assessment && assessment.submitted ? "Submitted" : subject.taskSubmitted;
  const taskLate = assessment ? Boolean(assessment.late) : subject.taskLate;
  const taskFileStatus = assessment && assessment.fileName ? assessment.fileName : subject.taskFileStatus;

  document.title = taskTitle + " | LearnHub";
  document.getElementById("taskCourseTitle").textContent = subject.courseName;
  document.getElementById("taskTitle").textContent = taskTitle;
  document.getElementById("taskDue").textContent = taskDue;
  document.getElementById("taskInstructions").textContent = taskInstructions;
  taskSubmittedStatus.textContent = taskSubmitted;
  taskSubmittedStatus.className = taskSubmitted === "Submitted" ? "tag" : "tag tag-gray";
  taskLateStatus.hidden = !taskLate;
  document.getElementById("taskFileStatus").textContent = taskFileStatus;
  studentTaskForm.action = "subject-grades.html?subject=" + subjectKey;
}

// 14) Student subject grades page: show quiz and assignment results
const subjectGradeDetails = document.getElementById("subjectGradeDetails");
if (subjectGradeDetails) {
  const subjectGrades = [
    {
      key: "physics",
      label: "Physics",
      course: "Intro to Physics",
      overall: "86%",
      items: [
        { type: "Quiz", title: "Quiz 1 · Newton's laws", score: "6 / 7", status: "Graded", feedback: "Good answer, add the formula next time." },
        { type: "Assignment", title: "Task 1 · Lab report", score: "- / 20", status: "Waiting for teacher", feedback: "Your report has been submitted." }
      ]
    },
    {
      key: "algebra",
      label: "Math",
      course: "Algebra Basics",
      overall: "90%",
      items: [
        { type: "Quiz", title: "Algebra Quiz 1 · Linear equations", score: "9 / 10", status: "Graded", feedback: "Excellent work. Review the final step in question 4." },
        { type: "Assignment", title: "Practice set · Equations", score: "18 / 20", status: "Graded", feedback: "Clear working throughout." }
      ]
    },
    {
      key: "english",
      label: "English",
      course: "English Grammar",
      overall: "83%",
      items: [
        { type: "Quiz", title: "Grammar Quiz 1 · Verb tenses", score: "8 / 10", status: "Graded", feedback: "Review past perfect tense." },
        { type: "Assignment", title: "Short writing assignment", score: "17 / 20", status: "Graded", feedback: "Good paragraph structure and clear writing." }
      ]
    }
  ];
  const requestedSubject = new URLSearchParams(window.location.search).get("subject");
  const subject = subjectGrades.find(function (item) {
    return item.key === requestedSubject;
  });

  if (subject) {
    const subjectGradesNotFound = document.getElementById("subjectGradesNotFound");
    const results = document.getElementById("subjectResults");

    subjectGradeDetails.hidden = false;
    subjectGradesNotFound.hidden = true;
    document.title = subject.course + " grades | LearnHub";
    document.getElementById("subjectGradeLabel").textContent = subject.label;
    document.getElementById("subjectGradeTitle").textContent = subject.course;
    document.getElementById("subjectGradeValue").textContent = subject.overall;

    subject.items.forEach(function (grade) {
      const card = document.createElement("article");
      card.className = "subject-result-card";

      const main = document.createElement("div");
      main.className = "subject-result-main";

      const type = document.createElement("span");
      type.className = grade.type === "Quiz" ? "tag" : "tag tag-blue";
      type.textContent = grade.type;

      const title = document.createElement("h2");
      title.textContent = grade.title;

      const feedback = document.createElement("p");
      feedback.className = "muted";
      feedback.textContent = grade.feedback;

      const meta = document.createElement("div");
      meta.className = "subject-result-meta";

      const status = document.createElement("span");
      status.className = grade.status === "Graded" ? "tag" : "tag tag-gray";
      status.textContent = grade.status;

      const score = document.createElement("strong");
      score.className = "score";
      score.textContent = grade.score;

      main.append(type, title, feedback);
      meta.append(status, score);
      card.append(main, meta);
      results.append(card);
    });
  } else {
    document.getElementById("subjectGradesNotFound").hidden = false;
  }
}

function createCourseElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  if (text) {
    element.textContent = text;
  }
  return element;
}

function getEmbeddableVideoUrl(value) {
  if (!isSafeCourseUrl(value)) {
    return "";
  }

  const url = new URL(value);
  const host = url.hostname.replace(/^www\./, "");

  if (host === "youtu.be") {
    const id = url.pathname.slice(1).split("/")[0];
    return id ? "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) : "";
  }

  if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
    const pathMatch = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/);
    const id = url.searchParams.get("v") || (pathMatch ? pathMatch[1] : "");
    return id ? "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) : "";
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const pathMatch = url.pathname.match(/\/(\d+)/);
    return pathMatch ? "https://player.vimeo.com/video/" + pathMatch[1] : "";
  }

  if (host === "drive.google.com") {
    const pathMatch = url.pathname.match(/\/file\/d\/([^/]+)/);
    return pathMatch ? "https://drive.google.com/file/d/" + pathMatch[1] + "/preview" : "";
  }

  return "";
}

function createLectureAvailability(lecture, course) {
  const list = createCourseElement("span", "lecture-availability");
  [
    ["Video", isSafeCourseUrl(lecture.mainVideoUrl || lecture.link)],
    ["PDF", isSafeCourseUrl(lecture.pdfUrl)],
    ["Quiz", Boolean(findLectureQuiz(course, lecture))]
  ].forEach(function (entry) {
    list.append(createCourseElement(
      "span",
      "lecture-availability-item " + (entry[1] ? "is-available" : "is-missing"),
      (entry[1] ? "✓ " : "— ") + entry[0]
    ));
  });
  return list;
}

function createStudentLectureCard(courseKey, course, lecture) {
  const card = createCourseElement("a", "lecture-card");
  card.href = "lecture.html?" + new URLSearchParams({
    subject: courseKey,
    lecture: lecture.id
  }).toString();

  const head = createCourseElement("div", "lecture-card-head");
  head.append(createCourseElement("h3", "", lecture.title));
  head.append(createCourseElement("span", "lecture-date", formatCourseDate(lecture.dateTime)));
  card.append(head);

  if (lecture.description) {
    card.append(createCourseElement("p", "lecture-description", lecture.description));
  }

  card.append(createLectureAvailability(lecture, course));
  card.append(createCourseElement("span", "lecture-open", "Open lecture →"));
  return card;
}

function findLectureQuiz(course, lecture) {
  if (!lecture.quizId) {
    return null;
  }

  return course.assessments.find(function (assessment) {
    return assessment.type === "quiz" && assessment.id === lecture.quizId;
  }) || null;
}

function createStudentAssessmentItem(courseKey, assessment) {
  const item = createCourseElement("article", "course-content-item");
  const type = assessment.type === "assignment" ? "Assignment" : "Quiz";
  item.append(createCourseElement("span", assessment.type === "assignment" ? "tag tag-blue" : "tag", type));
  item.append(createCourseElement("h3", "", assessment.title));
  item.append(createCourseElement("p", "", assessment.description));
  item.append(createCourseElement("p", "muted", "Due " + formatCourseDate(assessment.dueDate) + " · " + assessment.points + " points"));

  const params = new URLSearchParams({
    subject: courseKey,
    assessment: assessment.id
  });
  const route = assessment.type === "assignment" ? "task.html" : "quiz.html";
  const link = createCourseElement("a", "resource-link", assessment.type === "assignment" ? "Open assignment" : "Open quiz");
  link.href = route + "?" + params.toString();
  item.append(link);
  return item;
}

function renderStudentTodo(content) {
  const list = document.getElementById("todoList");
  if (!list) {
    return;
  }

  list.replaceChildren();
  const allAssessments = [];
  Object.keys(content).forEach(function (subjectKey) {
    content[subjectKey].assessments.forEach(function (assessment) {
      allAssessments.push({
        subjectKey: subjectKey,
        course: content[subjectKey].courseName,
        assessment: assessment
      });
    });
  });
  allAssessments.sort(function (first, second) {
    return first.assessment.dueDate.localeCompare(second.assessment.dueDate);
  });

  allAssessments.forEach(function (entry) {
    const assessment = entry.assessment;
    const isAssignment = assessment.type === "assignment";
    const isPastDue = !assessment.submitted &&
      assessment.dueDate < new Date().toISOString().slice(0, 10);
    const item = createCourseElement("a", "todo-card");
    const route = isAssignment ? "task.html" : "quiz.html";
    const params = new URLSearchParams({
      subject: entry.subjectKey,
      assessment: assessment.id
    });
    item.href = route + "?" + params.toString();
    item.dataset.todoType = assessment.type;
    item.dataset.todoSubject = entry.subjectKey;

    const main = createCourseElement("span", "todo-card-main");
    const labels = createCourseElement("span", "todo-labels");
    const typeLabel = createCourseElement("span", isAssignment ? "tag tag-blue" : "tag", isAssignment ? "Assignment" : "Quiz");
    const statusText = assessment.submitted ? "Submitted" : (isPastDue ? "Past due" : "Upcoming");
    const statusClass = assessment.submitted ? "tag" : (isPastDue ? "tag tag-warn" : "tag tag-gray");
    const statusLabel = createCourseElement("span", statusClass, statusText);
    labels.append(typeLabel, statusLabel);
    const title = createCourseElement("strong", "", assessment.title);
    const course = createCourseElement("span", "todo-subject", entry.course);
    main.append(labels, title, course);

    const meta = createCourseElement("span", "todo-card-meta");
    const dueDate = createCourseElement("span", "", "Due " + formatCourseDate(assessment.dueDate));
    const arrow = createCourseElement("span", "todo-arrow", "→");
    arrow.setAttribute("aria-hidden", "true");
    meta.append(dueDate, arrow);

    item.append(main, meta);
    list.append(item);
  });

  filterTodoItems();
}

function renderStudentCourse(courseKey, course) {
  document.title = course.courseName + " | LearnHub";
  document.querySelector(".topbar-title").textContent = course.courseName;
  document.getElementById("studentCourseSubject").textContent = course.subjectLabel;
  document.getElementById("studentCourseTitle").textContent = course.courseName;
  document.getElementById("studentCourseTeacher").textContent = course.teacher;
  document.getElementById("studentCourseDescription").textContent = course.description;
  document.getElementById("studentWeeklySession").textContent = course.weeklySession;
  document.getElementById("studentCourseDateRange").textContent =
    formatCourseDate(course.startDate) + " – " + formatCourseDate(course.endDate);

  const lectureList = document.getElementById("studentLectureList");
  lectureList.replaceChildren();
  if (course.lectures.length === 0) {
    lectureList.append(createCourseElement("p", "muted", "No lectures have been added yet."));
  }
  course.lectures.forEach(function (lecture) {
    lectureList.append(createStudentLectureCard(courseKey, course, lecture));
  });

  const assignmentList = document.getElementById("studentAssignmentList");
  assignmentList.replaceChildren();
  const assignments = course.assessments.filter(function (assessment) {
    return assessment.type === "assignment";
  });
  if (assignments.length === 0) {
    assignmentList.append(createCourseElement("p", "muted", "No assignments have been added yet."));
  }
  assignments.forEach(function (assignment) {
    assignmentList.append(createStudentAssessmentItem(courseKey, assignment));
  });

  const linkedQuizIds = new Set(course.lectures.map(function (lecture) {
    return lecture.quizId;
  }).filter(Boolean));
  const unlinkedQuizzes = course.assessments.filter(function (assessment) {
    return assessment.type === "quiz" && !linkedQuizIds.has(assessment.id);
  });
  const unlinkedQuizCard = document.getElementById("studentUnlinkedQuizCard");
  const unlinkedQuizList = document.getElementById("studentUnlinkedQuizList");

  if (unlinkedQuizCard && unlinkedQuizList) {
    unlinkedQuizCard.hidden = unlinkedQuizzes.length === 0;
    unlinkedQuizList.replaceChildren();
    unlinkedQuizzes.forEach(function (quiz) {
      unlinkedQuizList.append(createStudentAssessmentItem(courseKey, quiz));
    });
  }
}

function renderLectureVideo(mount, lecture) {
  mount.replaceChildren();
  const videoUrl = lecture.mainVideoUrl || lecture.link || "";

  if (!isSafeCourseUrl(videoUrl)) {
    mount.append(createCourseElement(
      "p",
      "muted lecture-video-empty",
      "No main video has been attached to this lecture."
    ));
    return;
  }

  if (/\.(mp4|webm|ogg|ogv|mov)(\?.*)?$/i.test(videoUrl)) {
    const video = document.createElement("video");
    video.controls = true;
    video.preload = "metadata";
    video.src = videoUrl;
    video.setAttribute("playsinline", "");
    mount.append(video);
    return;
  }

  const embedUrl = getEmbeddableVideoUrl(videoUrl);
  if (embedUrl) {
    const frame = document.createElement("iframe");
    frame.src = embedUrl;
    frame.title = lecture.title + " video";
    frame.loading = "lazy";
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    frame.setAttribute("allowfullscreen", "");
    mount.append(frame);
    return;
  }

  const fallback = createCourseElement("a", "lecture-player-fallback");
  fallback.href = videoUrl;
  fallback.target = "_blank";
  fallback.rel = "noopener noreferrer";
  fallback.append(createCourseElement("span", "lecture-play-icon", "▶"));
  const copy = createCourseElement("span", "lecture-play-copy");
  copy.append(
    createCourseElement("strong", "", "Watch the main video"),
    createCourseElement("span", "", "Opens in a new tab")
  );
  fallback.append(copy);
  mount.append(fallback);
}

function renderLecturePage(subjectKey, course, lecture) {
  const courseUrl = "course.html?subject=" + encodeURIComponent(subjectKey);
  document.title = lecture.title + " | LearnHub";
  document.querySelector(".topbar-title").textContent = "Lecture · " + course.courseName;

  document.getElementById("lectureBackLink").href = courseUrl;
  document.getElementById("lectureSubject").textContent = course.subjectLabel;

  const courseLabel = document.getElementById("lectureCourseLabel");
  courseLabel.textContent = course.courseName;
  courseLabel.href = courseUrl;

  document.getElementById("lectureTitle").textContent = lecture.title;
  document.getElementById("lectureMeta").textContent =
    course.courseName + " · " + formatCourseDate(lecture.dateTime) + " · " + course.teacher;
  document.getElementById("lectureDescription").textContent = lecture.description || "";

  renderLectureVideo(document.getElementById("lectureVideoMount"), lecture);

  const materialList = document.getElementById("lectureMaterialList");
  materialList.replaceChildren();
  if (isSafeCourseUrl(lecture.pdfUrl)) {
    const material = createCourseElement("a", "lecture-material");
    material.href = lecture.pdfUrl;
    material.target = "_blank";
    material.rel = "noopener noreferrer";

    const body = createCourseElement("span", "lecture-material-body");
    body.append(
      createCourseElement("strong", "", "PDF notes"),
      createCourseElement("span", "muted", "Open the lecture notes in a new tab.")
    );
    material.append(
      createCourseElement("span", "lecture-material-icon", "PDF"),
      body,
      createCourseElement("span", "lecture-material-arrow", "↗")
    );
    materialList.append(material);
  } else {
    materialList.append(createCourseElement(
      "p",
      "muted",
      "No PDF notes have been added to this lecture."
    ));
  }

  const quizPanel = document.getElementById("lectureQuizPanel");
  quizPanel.replaceChildren();
  const quiz = findLectureQuiz(course, lecture);
  if (quiz) {
    const summary = createCourseElement("div", "lecture-quiz-summary");
    summary.append(createCourseElement("span", "tag", "Quiz"));
    summary.append(createCourseElement("h3", "", quiz.title));
    if (quiz.description) {
      summary.append(createCourseElement("p", "", quiz.description));
    }
    summary.append(createCourseElement(
      "p",
      "muted",
      "Due " + formatCourseDate(quiz.dueDate) + " · " + quiz.points + " points"
    ));

    const link = createCourseElement("a", "btn", "Take quiz");
    link.href = "quiz.html?" + new URLSearchParams({
      subject: subjectKey,
      assessment: quiz.id
    }).toString();
    summary.append(link);
    quizPanel.append(summary);
  } else {
    quizPanel.append(createCourseElement(
      "p",
      "muted",
      "No quiz is attached to this lecture."
    ));
  }

  const pager = document.getElementById("lecturePager");
  pager.replaceChildren();
  const lectureIndex = course.lectures.findIndex(function (entry) {
    return entry.id === lecture.id;
  });

  function createPagerLink(targetLecture, label, extraClass) {
    const link = createCourseElement("a", "lecture-pager-link " + extraClass);
    link.href = "lecture.html?" + new URLSearchParams({
      subject: subjectKey,
      lecture: targetLecture.id
    }).toString();
    link.append(
      createCourseElement("span", "lecture-pager-label", label),
      createCourseElement("strong", "", targetLecture.title)
    );
    return link;
  }

  if (lectureIndex > 0) {
    pager.append(createPagerLink(course.lectures[lectureIndex - 1], "Previous lecture", "is-previous"));
  }
  if (lectureIndex > -1 && lectureIndex < course.lectures.length - 1) {
    pager.append(createPagerLink(course.lectures[lectureIndex + 1], "Next lecture", "is-next"));
  }
}

const studentLecturePage = document.getElementById("lectureDetails");
if (studentLecturePage) {
  const searchParams = new URLSearchParams(window.location.search);
  const requestedSubject = searchParams.get("subject");
  const requestedLecture = searchParams.get("lecture");
  const savedContent = loadCourseContent();
  const course = savedContent && requestedSubject ? savedContent[requestedSubject] : null;
  const lecture = course && requestedLecture
    ? course.lectures.find(function (entry) {
      return entry.id === requestedLecture;
    })
    : null;

  if (course && lecture) {
    renderLecturePage(requestedSubject, course, lecture);
  } else {
    studentLecturePage.hidden = true;
    const notFound = document.getElementById("lectureNotFound");
    notFound.hidden = false;
    if (savedContent && requestedSubject && savedContent[requestedSubject]) {
      document.getElementById("lectureNotFoundLink").href =
        "course.html?subject=" + encodeURIComponent(requestedSubject);
      document.getElementById("lectureNotFoundLink").textContent = "Back to course";
    }
  }
}

const todoList = document.getElementById("todoList");
const studentCourseDetailsPage = document.getElementById("studentCourseDetails");
if (todoList || studentCourseDetailsPage) {
  const savedContent = loadCourseContent();

  if (savedContent) {
    if (todoList) {
      renderStudentTodo(savedContent);
    }

    if (studentCourseDetailsPage) {
      const requestedSubject = new URLSearchParams(window.location.search).get("subject");
      if (defaultCourseContent[requestedSubject]) {
        renderStudentCourse(requestedSubject, savedContent[requestedSubject]);
      } else {
        studentCourseDetailsPage.hidden = true;
        document.getElementById("studentCourseNotFound").hidden = false;
      }
    }
  } else if (studentCourseDetailsPage) {
    studentCourseDetailsPage.hidden = true;
  }

}

const courseDetailsForm = document.getElementById("courseDetailsForm");
if (courseDetailsForm) {
  const requestedSubject = new URLSearchParams(window.location.search).get("subject");
  const courseManager = document.getElementById("teacherCourseManager");
  const courseNotFound = document.getElementById("teacherCourseNotFound");

  if (!defaultCourseContent[requestedSubject]) {
    courseManager.hidden = true;
    courseNotFound.hidden = false;
  } else {
    const courseKey = requestedSubject;
    let courseContent = loadCourseContent();
    const initialCourse = courseContent ? courseContent[courseKey] : defaultCourseContent[courseKey];
    document.title = "Manage " + initialCourse.courseName + " | LearnHub";
    document.getElementById("teacherCourseSubject").textContent = initialCourse.subjectLabel;
    document.getElementById("teacherCourseTitle").textContent = initialCourse.courseName;
    document.getElementById("teacherCourseSchedule").textContent = initialCourse.weeklySession;

    function showManagerMessage(message) {
      const element = document.getElementById("courseSaveMessage");
      element.textContent = message;
      element.hidden = false;
    }

    function updateCourseContent(update) {
      if (!courseContent) {
        showManagerMessage("Editing is unavailable because saved course data could not be read.");
        return false;
      }
      const updatedContent = JSON.parse(JSON.stringify(courseContent));
      update(updatedContent[courseKey]);
      if (saveCourseContent(updatedContent)) {
        courseContent = updatedContent;
        showManagerMessage("Changes saved in this browser.");
        renderTeacherCourse();
        return true;
      }
      return false;
    }

    function renderTeacherCourse() {
      const course = courseContent ? courseContent[courseKey] : defaultCourseContent[courseKey];
      document.getElementById("teacherCourseDescriptionPreview").textContent = course.description;
      document.getElementById("teacherCourseDescription").value = course.description;
      document.getElementById("courseStartDate").value = course.startDate;
      document.getElementById("courseEndDate").value = course.endDate;
      document.getElementById("teacherCourseDateRange").textContent =
        formatCourseDate(course.startDate) + " – " + formatCourseDate(course.endDate);

      const assessmentList = document.getElementById("teacherAssessmentList");
      assessmentList.replaceChildren();
      if (course.assessments.length === 0) {
        assessmentList.append(createCourseElement("p", "muted", "No quizzes or assignments have been added."));
      }
      course.assessments.forEach(function (assessment) {
        const item = createCourseElement("article", "teacher-course-content-item");
        const type = assessment.type === "assignment" ? "Assignment" : "Quiz";
        item.append(createCourseElement("span", assessment.type === "assignment" ? "tag tag-blue" : "tag", type));
        item.append(createCourseElement("h3", "", assessment.title));
        item.append(createCourseElement("p", "muted", assessment.description));
        item.append(createCourseElement("p", "course-item-date", "Due " + formatCourseDate(assessment.dueDate) + " · " + assessment.points + " points"));
        const remove = createCourseElement("button", "btn btn-outline btn-small", "Remove");
        remove.type = "button";
        remove.addEventListener("click", function () {
          updateCourseContent(function (course) {
            course.assessments = course.assessments.filter(function (entry) {
              return entry.id !== assessment.id;
            });
            course.lectures.forEach(function (lecture) {
              if (lecture.quizId === assessment.id) {
                lecture.quizId = "";
              }
            });
          });
        });
        item.append(remove);
        assessmentList.append(item);
      });

      const lectureList = document.getElementById("teacherLectureList");
      lectureList.replaceChildren();
      if (course.lectures.length === 0) {
        lectureList.append(createCourseElement("p", "muted", "No lectures have been added."));
      }
      course.lectures.forEach(function (lecture) {
        const item = createCourseElement("article", "lecture-card lecture-card-teacher");
        const head = createCourseElement("div", "lecture-card-head");
        head.append(createCourseElement("h3", "", lecture.title));
        head.append(createCourseElement("span", "lecture-date", formatCourseDate(lecture.dateTime)));
        item.append(head);

        if (lecture.description) {
          item.append(createCourseElement("p", "lecture-description", lecture.description));
        }

        item.append(createLectureAvailability(lecture, course));

        const actions = createCourseElement("div", "lecture-card-actions");
        const preview = createCourseElement("a", "btn btn-outline btn-small", "Preview as student");
        preview.href = "lecture.html?" + new URLSearchParams({
          subject: courseKey,
          lecture: lecture.id
        }).toString();
        const remove = createCourseElement("button", "btn btn-outline btn-small", "Remove lecture");
        remove.type = "button";
        remove.addEventListener("click", function () {
          updateCourseContent(function (course) {
            course.lectures = course.lectures.filter(function (entry) {
              return entry.id !== lecture.id;
            });
          });
        });
        actions.append(preview, remove);
        item.append(actions);
        lectureList.append(item);
      });

      const lectureQuizSelect = document.getElementById("lectureQuiz");
      if (lectureQuizSelect) {
        const selectedQuizId = lectureQuizSelect.value;
        lectureQuizSelect.replaceChildren();

        const noQuiz = createCourseElement("option", "", "No quiz");
        noQuiz.value = "";
        lectureQuizSelect.append(noQuiz);

        course.assessments.filter(function (assessment) {
          return assessment.type === "quiz";
        }).forEach(function (quiz) {
          const option = createCourseElement("option", "", quiz.title);
          option.value = quiz.id;
          lectureQuizSelect.append(option);
        });

        const stillExists = Array.from(lectureQuizSelect.options).some(function (option) {
          return option.value === selectedQuizId;
        });
        if (stillExists) {
          lectureQuizSelect.value = selectedQuizId;
        }
      }
    }

    renderTeacherCourse();

    if (!courseContent) {
      courseManager.querySelectorAll("input, select, textarea, button").forEach(function (control) {
        control.disabled = true;
      });
      showManagerMessage("Editing is unavailable because saved course data could not be read.");
    } else {
      document.getElementById("courseDetailsForm").addEventListener("submit", function (event) {
        event.preventDefault();
        const description = document.getElementById("teacherCourseDescription").value.trim();
        const startDate = document.getElementById("courseStartDate").value;
        const endDate = document.getElementById("courseEndDate").value;
        if (!description) {
          showManagerMessage("Add a course description before saving.");
          return;
        }
        if (endDate < startDate) {
          showManagerMessage("The course end date must be after its start date.");
          return;
        }
        updateCourseContent(function (course) {
          course.description = description;
          course.startDate = startDate;
          course.endDate = endDate;
        });
      });

      document.getElementById("courseAssessmentForm").addEventListener("submit", function (event) {
        event.preventDefault();
        const assessment = {
          id: createCourseItemId(courseKey + "-assessment"),
          type: document.getElementById("assessmentType").value,
          title: document.getElementById("assessmentTitle").value.trim(),
          description: document.getElementById("assessmentDescription").value.trim(),
          dueDate: document.getElementById("assessmentDueDate").value,
          points: Number(document.getElementById("assessmentPoints").value)
        };
        if (!assessment.title || !assessment.description) {
          showManagerMessage("Add a title and description for the quiz or assignment.");
          return;
        }
        if (updateCourseContent(function (course) {
          course.assessments.push(assessment);
        })) {
          this.reset();
          document.getElementById("assessmentPoints").value = 10;
        }
      });

      document.getElementById("courseLectureForm").addEventListener("submit", function (event) {
        event.preventDefault();
        const mainVideoUrl = document.getElementById("lectureVideoUrl").value.trim();
        const pdfUrl = document.getElementById("lecturePdfUrl").value.trim();
        const quizSelect = document.getElementById("lectureQuiz");
        const quizId = quizSelect ? quizSelect.value : "";

        if (mainVideoUrl && !isSafeCourseUrl(mainVideoUrl)) {
          showManagerMessage("Use a video link that begins with http:// or https://.");
          return;
        }
        if (pdfUrl && !isSafeCourseUrl(pdfUrl)) {
          showManagerMessage("Use a PDF link that begins with http:// or https://.");
          return;
        }

        const lecture = {
          id: createCourseItemId(courseKey + "-lecture"),
          title: document.getElementById("lectureTitle").value.trim(),
          dateTime: document.getElementById("lectureDate").value,
          description: document.getElementById("lectureDescription").value.trim(),
          mainVideoUrl: mainVideoUrl,
          pdfUrl: pdfUrl,
          quizId: quizId
        };
        if (!lecture.title || !lecture.description) {
          showManagerMessage("Add a title and description for the lecture.");
          return;
        }
        if (updateCourseContent(function (course) {
          course.lectures.push(lecture);
        })) {
          this.reset();
        }
      });
    }
  }
}

// 15) Dashboard search: filter courses and teachers by text and subject
function setupSearchFilters(config) {
  const searchInput = document.getElementById(config.searchId);
  const subjectSelect = document.getElementById(config.subjectId);
  const results = document.getElementById(config.resultsId);
  const emptyMessage = document.getElementById(config.emptyId);

  if (!searchInput || !subjectSelect || !results) {
    return;
  }

  const cards = Array.from(results.querySelectorAll(config.cardSelector));

  function applyFilters() {
    const queryTokens = searchInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const subject = subjectSelect.value;
    let visibleCount = 0;

    cards.forEach(function (card) {
      const haystack = (
        (card.dataset.search || card.textContent) + " " + (card.dataset.subject || "")
      ).toLowerCase();
      const matchesQuery = queryTokens.every(function (token) {
        return haystack.includes(token);
      });
      const matchesSubject = subject === "all" || card.dataset.subject === subject;
      const isVisible = matchesQuery && matchesSubject;

      card.hidden = !isVisible;
      if (isVisible) {
        visibleCount += 1;
      }
    });

    if (emptyMessage) {
      emptyMessage.hidden = visibleCount > 0;
    }
  }

  searchInput.addEventListener("input", applyFilters);
  subjectSelect.addEventListener("change", applyFilters);
  applyFilters();
}

setupSearchFilters({
  searchId: "courseSearch",
  subjectId: "courseSubjectFilter",
  resultsId: "courseResults",
  cardSelector: ".card",
  emptyId: "courseSearchEmpty"
});

setupSearchFilters({
  searchId: "teacherSearch",
  subjectId: "teacherSubjectFilter",
  resultsId: "teacherResults",
  cardSelector: ".teacher-row",
  emptyId: "teacherSearchEmpty"
});
