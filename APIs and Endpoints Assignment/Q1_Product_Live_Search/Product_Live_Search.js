$(function () {
  const API_URL = "http://localhost:3001/products";
  let requestTimer;

  function renderProducts(products) {
    const $results = $("#results").empty();

    if (!products.length) {
      $results.text("No products found");
      return;
    }

    // Build each result with jQuery elements and text() to avoid injecting HTML from the API.
    products.forEach(function (product) {
      const $card = $("<article>", { class: "product" });
      $("<img>", { src: product.image, alt: product.name }).appendTo($card);
      $("<h2>").text(product.name).appendTo($card);
      $("<p>").text("₹" + Number(product.price).toLocaleString("en-IN")).appendTo($card);
      $results.append($card);
    });
  }

  function searchProducts(query) {
    $("#loading").prop("hidden", false);

    // jQuery AJAX sends the search text as the q query parameter.
    $.ajax({
      url: API_URL,
      method: "GET",
      data: { q: query },
      dataType: "json"
    })
    .done(renderProducts)
    .fail(function () {
      $("#results").text("Unable to load products. Check JSON Server.");
    })
    .always(function () {
      $("#loading").prop("hidden", true);
    });
  }

  // Debounce requests slightly so a request is not sent for every keystroke immediately.
  $("#search").on("input", function () {
    clearTimeout(requestTimer);
    const query = $(this).val().trim();
    requestTimer = setTimeout(function () {
      searchProducts(query);
    }, 250);
  });

  searchProducts("");
});