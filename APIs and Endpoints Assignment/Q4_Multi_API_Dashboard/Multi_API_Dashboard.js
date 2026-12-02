const API_BASE = "http://localhost:3004";

function showDashboard(users, orders, products) {
  const dashboard = document.getElementById("dashboard");
  dashboard.replaceChildren();

  // Render the three returned collection lengths as dashboard metrics.
  const metrics = [
    ["Total Users", users.length],
    ["Total Orders", orders.length],
    ["Total Products", products.length]
  ];

  metrics.forEach(function (metric) {
    const card = document.createElement("article");
    card.className = "card";
    const heading = document.createElement("h2");
    heading.textContent = metric[0];
    const value = document.createElement("div");
    value.className = "value";
    value.textContent = metric[1];
    card.append(heading, value);
    dashboard.appendChild(card);
  });
}

async function loadDashboard() {
  // Skeleton cards remain visible until all requests have settled successfully.
  try {
    const responses = await Promise.all([
      fetch(API_BASE + "/users"),
      fetch(API_BASE + "/orders"),
      fetch(API_BASE + "/products")
    ]);

    // Treat a non-2xx HTTP response as an API failure.
    if (responses.some(response => !response.ok)) {
      throw new Error("At least one endpoint returned an error.");
    }

    const [users, orders, products] = await Promise.all(
      responses.map(response => response.json())
    );
    showDashboard(users, orders, products);
  } catch (error) {
    document.getElementById("warning").textContent = "Some data could not be loaded.";
    // Render a usable dashboard state even when one API fails.
    showDashboard([], [], []);
  }
}

loadDashboard();