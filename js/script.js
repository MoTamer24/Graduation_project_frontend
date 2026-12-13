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
