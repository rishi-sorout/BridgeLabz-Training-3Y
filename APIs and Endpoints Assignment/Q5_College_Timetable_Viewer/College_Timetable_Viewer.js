const TIMETABLE_API = "http://localhost:3005/timetable";
const daySelect = document.getElementById("day");
const classesContainer = document.getElementById("classes");

async function loadTimetable() {
  const selectedDay = daySelect.value;
  classesContainer.textContent = "Loading timetable...";

  try {
    // Encode the selected weekday as the day query parameter.
    const response = await fetch(TIMETABLE_API + "?day=" + encodeURIComponent(selectedDay));
    if (!response.ok) throw new Error("Timetable request failed.");

    const classes = await response.json();
    renderClasses(classes);
  } catch (error) {
    classesContainer.textContent = "Unable to load timetable. Check JSON Server.";
  }
}

function renderClasses(classes) {
  classesContainer.replaceChildren();

  if (classes.length === 0) {
    classesContainer.textContent = "No classes today.";
    return;
  }

  // Create a semantic article for every class returned by the API.
  classes.forEach(function (classInfo) {
    const card = document.createElement("article");
    card.className = "class-card";

    const subject = document.createElement("h2");
    subject.textContent = classInfo.subject;
    const faculty = document.createElement("p");
    faculty.textContent = "Faculty: " + classInfo.faculty;
    const time = document.createElement("p");
    time.textContent = "Time: " + classInfo.time;

    card.append(subject, faculty, time);
    classesContainer.appendChild(card);
  });
}

daySelect.addEventListener("change", loadTimetable);
loadTimetable();