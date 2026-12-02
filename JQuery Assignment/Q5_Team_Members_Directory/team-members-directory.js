$(document).ready(function () {
  // A manager click highlights only employees whose data-manager-id matches.
  $(".manager").on("click", function () {
    const managerId = $(this).data("manager");
    $(".employee").removeClass("report-highlight");
    $(`[data-manager-id="${managerId}"]`).addClass("report-highlight");
  });

  // .next() is used to display the contact paragraph immediately after the employee name.
  $(".employee").hover(
    function () { $(this).next(".contact").show(); $(this).find(".contact").show(); },
    function () { $(this).next(".contact").hide(); $(this).find(".contact").hide(); }
  );

  // .children() selects the direct team container; its children are department members.
  $(".department-title").on("click", function () {
    $(this).parent().children(".team").children(".employee").css("background", "#e8f7ed");
  });

  // Select a random employee and highlight its siblings in the same team.
  $("#random-employee").on("click", function () {
    const $employees = $(".employee");
    const $chosen = $employees.eq(Math.floor(Math.random() * $employees.length));
    $(".employee").removeClass("random-highlight");
    $chosen.siblings(".employee").addClass("random-highlight");
    $chosen.addClass("random-highlight");
  });

  // Traverse to each department parent, then find all employees to collapse/expand.
  $("#collapse-team").on("click", function () {
    $(".team").each(function () { $(this).parent().find(".employee").slideUp(250); });
  });
  $("#expand-team").on("click", function () {
    $(".team").each(function () { $(this).parent().find(".employee").slideDown(250); });
  });
});
