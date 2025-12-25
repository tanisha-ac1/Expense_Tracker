let budget = localStorage.getItem("budget") || 0;
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

document.getElementById("totalBudget").textContent = budget;

function setBudget() {
  budget = document.getElementById("budget").value;
  localStorage.setItem("budget", budget);
  document.getElementById("totalBudget").textContent = budget;
  updateSummary();
}

function addExpense() {
  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;

  if (title === "" || amount === "") {
    alert("Please fill all fields");
    return;
  }

  expenses.push({ title, amount: Number(amount) });
  localStorage.setItem("expenses", JSON.stringify(expenses));

  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";

  renderExpenses();
}

function renderExpenses() {
  const list = document.getElementById("expenseList");
  list.innerHTML = "";

  let totalSpent = 0;

  expenses.forEach(exp => {
    totalSpent += exp.amount;

    const li = document.createElement("li");
    li.innerHTML = `${exp.title} <span>₹${exp.amount}</span>`;
    list.appendChild(li);
  });

  document.getElementById("totalSpent").textContent = totalSpent;
  document.getElementById("remaining").textContent = budget - totalSpent;
}

function updateSummary() {
  renderExpenses();
}

renderExpenses();
