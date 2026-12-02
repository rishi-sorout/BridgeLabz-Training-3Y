$(document).ready(function () {
  let notificationsEnabled = false;

  function showMessage(message) {
    // Insert feedback into the DOM and make it visible.
    $("#status").text(message).stop(true, true).fadeIn(150).delay(1800).fadeOut(300);
  }

  $("#subscribe").on("click", function () {
    notificationsEnabled = true;
    $("#notification-status").text("Enabled");
    showMessage("You have successfully subscribed to notifications.");
  });

  $("#unsubscribe").on("click", function () {
    notificationsEnabled = false;
    $("#notification-status").text("Disabled");
    showMessage("You have unsubscribed from notifications.");
  });

  function removeTopic() {
    // Detach this click handler with .off() before removing the selected topic.
    $(this).off("click", removeTopic);
    $(this).closest("li").remove();
    showMessage("Subscription topic removed.");
  }

  // Attach the removal handler to existing and newly created topic buttons.
  $(".remove-topic").on("click", removeTopic);

  $("#add-topic").on("click", function () {
    const topic = $("#new-topic").val().trim();
    if (!topic) {
      showMessage("Please enter a topic name.");
      return;
    }

    const $item = $("<li>").append(document.createTextNode(topic + " "));
    const $removeButton = $('<button type="button" class="remove-topic">Remove</button>');
    $item.append($("<span>").addClass("topic-actions").append($removeButton));
    $("#topic-list").append($item);

    // .on() attaches the same behavior to the newly added button.
    $removeButton.on("click", removeTopic);
    $("#new-topic").val("");
    showMessage("New subscription topic added.");
  });

  // Keep the state variable meaningful for this example's notification toggle.
  $("#notification-status").attr("aria-label", notificationsEnabled ? "Notifications enabled" : "Notifications disabled");
});
