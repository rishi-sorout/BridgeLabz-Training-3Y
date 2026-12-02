$(document).ready(function () {
  let postNumber = 5;

  $("#add-post").on("click", function () {
    postNumber++;
    // append() inserts a new post at the end of the post list.
    $("#post-list").append(
      $("<article>").addClass("post").append(
        $("<h2>").text("New Blog Post " + postNumber),
        $("<p>").text("This post was added dynamically using jQuery.")
      )
    );
  });

  $("#prepend-featured").on("click", function () {
    // prepend() places the featured article before all existing posts.
    const $featured = $("<article>").addClass("post featured")
      .append($("<h2>").text("Featured: Building Better Projects"),
              $("<p>").text("A featured article placed at the top of the list."));
    $("#post-list").prepend($featured);
  });

  $("#remove-last").on("click", function () {
    $("#post-list").children(".post").last().remove();
  });

  $("#add-tag").on("click", function () {
    const $firstPost = $("#post-list").children(".post").first();
    // before() and after() place tag elements around the first post.
    $firstPost.before($("<span>").addClass("tag").text("Editor's Pick"));
    $firstPost.after($("<span>").addClass("tag").text("Updated"));
  });

  $("#highlight-keywords").on("click", function () {
    // Search post text dynamically and add a class to posts mentioning JavaScript.
    $(".post").each(function () {
      const hasKeyword = $(this).text().toLowerCase().includes("javascript");
      $(this).toggleClass("featured", hasKeyword);
    });
  });
});
