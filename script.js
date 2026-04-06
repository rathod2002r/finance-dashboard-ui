// basic data
let transactions = [
  { date: "2026-04-01", amount: 5000, category: "Salary", type: "income" },
  { date: "2026-04-02", amount: 400, category: "Food", type: "expense" },
  { date: "2026-04-03", amount: 800, category: "Travel", type: "expense" }
];

// role toggle
document.getElementById("role").addEventListener("change", function () {
  const role = this.value;
  const section = document.getElementById("adminSection");

  if (role === "admin") {
    section.classList.remove("hidden");
  } else {
    section.classList.add("hidden");
  }
});

// add transaction
function addTransaction() {
  const date = document.getElementById("date").value;
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const type = document.getElementById("type").value;

  if (!date || !amount || !category) {
    alert("Please fill all fields");
    return;
  }

  transactions.push({
    date: date,
    amount: Number(amount),
    category: category,
    type: type
  });

  updateUI();
}

// render table
function renderTable() {
  const search = document.getElementById("search").value.toLowerCase();
  const table = document.getElementById("tableBody");

  table.innerHTML = "";

  transactions
    .filter(t => t.category.toLowerCase().includes(search))
    .forEach(t => {
      const row = `
        <tr>
          <td>${t.date}</td>
          <td>₹${t.amount}</td>
          <td>${t.category}</td>
          <td>${t.type}</td>
        </tr>
      `;
      table.innerHTML += row;
    });
}

// update cards + insights
function updateUI() {
  let income = 0;
  let expense = 0;

  // calculate totals
  transactions.forEach(t => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  document.getElementById("income").innerText = "₹" + income;
  document.getElementById("expense").innerText = "₹" + expense;
  document.getElementById("balance").innerText = "₹" + (income - expense);

  // 🔥 Dynamic insight (simple logic)
  let categoryMap = {};

  transactions.forEach(t => {
    if (t.type === "expense") {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    }
  });

  let maxCategory = "";
  let maxAmount = 0;

  for (let cat in categoryMap) {
    if (categoryMap[cat] > maxAmount) {
      maxAmount = categoryMap[cat];
      maxCategory = cat;
    }
  }

  document.getElementById("insightText").innerText =
    maxCategory
      ? maxCategory + " is the highest spending category."
      : "No expense data available.";

  renderTable();
}

// initial load
updateUI();

// charts
new Chart(document.getElementById("lineChart"), {
  type: "line",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [{
      label: "Balance Trend",
      data: [2000, 3000, 2500, 4000]
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});

new Chart(document.getElementById("pieChart"), {
  type: "pie",
  data: {
    labels: ["Food", "Travel", "Other"],
    datasets: [{
      data: [400, 800, 300]
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});

// dark mode toggle
function toggleTheme() {
  document.body.classList.toggle("dark");

  const btn = document.getElementById("themeBtn");

  if (document.body.classList.contains("dark")) {
    btn.innerText = "☀ Light";
  } else {
    btn.innerText = "🌙 Dark";
  }
}