$(function () {
  const API_URL = "http://localhost:3003/tasks";

  function loadTasks() {
    const filter = $("#filter").val();
    const params = {};

    // Translate the selected option into JSON Server query parameters.
    if (filter === "completed") {
      params.completed = true;
    } else if (filter !== "all") {
      params.priority = filter;
    }

    $("#tasks").text("Loading tasks...");

    $.ajax({ url: API_URL, method: "GET", data: params, dataType: "json" })
      .done(renderTasks)
      .fail(function () { $("#tasks").text("Unable to load tasks."); });
  }

  function renderTasks(tasks) {
    const $list = $("#tasks").empty();

    if (!tasks.length) {
      $list.text("No tasks match this filter.");
      return;
    }

    tasks.forEach(function (task) {
      const $row = $("<article>", { class: "task" });
      const $checkbox = $("<input>", {
        type: "checkbox",
        checked: task.completed,
        "aria-label": "Mark " + task.title + " completed"
      });

      $checkbox.on("change", function () {
        updateTask(task, this.checked, $row);
      });

      const $title = $("<span>").text(" " + task.title);
      if (task.completed) $title.addClass("completed");
      $("<span>", { class: "priority" }).text(" [" + task.priority + "]").appendTo($row);
      $row.prepend($checkbox, $title);
      $list.append($row);
    });
  }

  // PATCH updates only the completed field for the selected task.
  function updateTask(task, completed, $row) {
    $.ajax({
      url: API_URL + "/" + task.id,
      method: "PATCH",
      contentType: "application/json",
      data: JSON.stringify({ completed: completed })
    })
    .done(function () {
      task.completed = completed;
      $row.find("span").first().toggleClass("completed", completed);
      $("#message").text("Task status updated.");
    })
    .fail(function () {
      $row.find("input[type=checkbox]").prop("checked", task.completed);
      $("#message").text("Could not update task. Please try again.");
    });
  }

  $("#filter").on("change", loadTasks);
  loadTasks();
});