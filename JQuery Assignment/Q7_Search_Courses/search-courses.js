$(document).ready(function () {
  const $courses = $(".course");

  // keyup runs after each key press so the list responds as the user types.
  $("#course-search").on("keyup", function () {
    const query = $(this).val().trim().toLowerCase();
    let matchCount = 0;

    $courses.each(function () {
      const $course = $(this);
      const originalText = $course.find("h2").text() + " " + $course.find("p").text();
      const isMatch = originalText.toLowerCase().includes(query);

      // Clear previous highlighting before applying the current search match.
      $course.find("h2, p").each(function () {
        $(this).text($(this).text());
      });

      if (isMatch) {
        matchCount++;
        $course.show();

        // Highlight matching text in the title using safe text nodes.
        if (query) {
          const title = $course.find("h2").text();
          const index = title.toLowerCase().indexOf(query);
          if (index !== -1) {
            const before = title.slice(0, index);
            const matched = title.slice(index, index + query.length);
            const after = title.slice(index + query.length);
            $course.find("h2").empty().append(document.createTextNode(before))
              .append($("<span>").addClass("match").text(matched))
              .append(document.createTextNode(after));
          }
        }
      } else {
        $course.hide();
      }
    });

    $("#count").text(matchCount + (matchCount === 1 ? " course found" : " courses found"));
  });

  // Clearing the input restores every course and removes old highlight markup.
  $("#course-search").on("search", function () {
    if (!$(this).val()) {
      $courses.show();
      $courses.find("h2, p").each(function () { $(this).text($(this).text()); });
      $("#count").text($courses.length + " courses found");
    }
  });
});
