const API_URL = "http://localhost:3002/employees";
const employeesContainer = document.getElementById("employees");
const message = document.getElementById("message");

function renderEmployees(employees) {
  employeesContainer.replaceChildren();

  employees.forEach(function (employee) {
    const row = document.createElement("article");
    row.className = "employee";
    row.dataset.id = employee.id;

    const name = document.createElement("strong");
    name.textContent = employee.name;

    const status = document.createElement("span");
    status.className = "status " + employee.status;
    status.textContent = employee.status.toUpperCase();

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = employee.status === "active" ? "Deactivate" : "Activate";
    button.addEventListener("click", function () {
      toggleStatus(employee, status, button);
    });

    row.append(name, status, button);
    employeesContainer.appendChild(row);
  });
}

// Fetch the employee list using the XMLHttpRequest API.
function loadEmployees() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", API_URL);
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      renderEmployees(JSON.parse(xhr.responseText));
    } else {
      employeesContainer.textContent = "Could not load employees.";
    }
  };
  xhr.onerror = function () {
    employeesContainer.textContent = "Network error while loading employees.";
  };
  xhr.send();
}

function toggleStatus(employee, statusElement, button) {
  const oldStatus = employee.status;
  const newStatus = oldStatus === "active" ? "inactive" : "active";

  // Update the UI optimistically so the status changes immediately.
  employee.status = newStatus;
  updateStatusUI(statusElement, button, newStatus);
  message.textContent = "";

  const xhr = new XMLHttpRequest();
  xhr.open("PATCH", API_URL + "/" + employee.id);
  xhr.setRequestHeader("Content-Type", "application/json");

  xhr.onload = function () {
    if (xhr.status < 200 || xhr.status >= 300) {
      // Revert the optimistic update if the server rejects the PATCH.
      employee.status = oldStatus;
      updateStatusUI(statusElement, button, oldStatus);
      message.textContent = "Could not update " + employee.name + ". Status was reverted.";
    }
  };

  xhr.onerror = function () {
    employee.status = oldStatus;
    updateStatusUI(statusElement, button, oldStatus);
    message.textContent = "Network error. Status was reverted.";
  };

  xhr.send(JSON.stringify({ status: newStatus }));
}

function updateStatusUI(statusElement, button, status) {
  statusElement.textContent = status.toUpperCase();
  statusElement.className = "status " + status;
  button.textContent = status === "active" ? "Deactivate" : "Activate";
}

loadEmployees();