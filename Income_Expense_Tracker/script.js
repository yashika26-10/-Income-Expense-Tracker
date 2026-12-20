const form = document.querySelector("#transactionForm");
const description = document.querySelector("#description");
const amount = document.querySelector("#amount");
const type = document.querySelector("#type");
const category = document.querySelector("#category");
const date = document.querySelector("#date");
const list = document.querySelector("#transactionList");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#searchInput");
const filterType = document.querySelector("#filterType");
const submitButton = document.querySelector("#submitButton");
const cancelEditButton = document.querySelector("#cancelEditButton");
const STORAGE_KEY = "pennywise_transactions";

let transactions = loadTransactions();
let editingId = null;

function loadTransactions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.error("Unable to load saved transactions:", error);
    return [];
  }
}
function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}
function money(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(value);
}
function calculateTotals(items) {
  return items.reduce((totals, item) => {
    if (item.type === "income") totals.income += item.amount;
    else totals.expenses += item.amount;
    return totals;
  }, { income: 0, expenses: 0 });
}
function updateSummary() {
  const { income, expenses } = calculateTotals(transactions);
  document.querySelector("#totalIncome").textContent = money(income);
  document.querySelector("#totalExpenses").textContent = money(expenses);
  document.querySelector("#balance").textContent = money(income - expenses);
  document.querySelector("#transactionCount").textContent = transactions.length;
}
function clearErrors() {
  document.querySelectorAll(".error-message").forEach((el) => { el.textContent = ""; });
  document.querySelector("#formAlert").textContent = "";
}
function setError(field, message) {
  document.querySelector(`#${field}Error`).textContent = message;
}
function validateForm() {
  clearErrors();
  let valid = true;
  if (!description.value.trim()) { setError("description", "Please enter a description."); valid = false; }
  const numericAmount = Number(amount.value);
  if (!amount.value || !Number.isFinite(numericAmount) || numericAmount <= 0) {
    setError("amount", "Enter an amount greater than zero."); valid = false;
  }
  if (!category.value) { setError("category", "Please select a category."); valid = false; }
  if (!date.value) { setError("date", "Please choose a date."); valid = false; }
  return valid;
}
function resetForm() {
  form.reset();
  date.value = new Date().toISOString().slice(0, 10);
  editingId = null;
  submitButton.textContent = "＋ Add transaction";
  cancelEditButton.classList.add("hidden");
  document.querySelector("#formTitle").textContent = "Add transaction";
  clearErrors();
}
function handleSubmit(event) {
  event.preventDefault();
  if (!validateForm()) return;
  const record = {
    id: editingId ?? (crypto.randomUUID?.() ?? String(Date.now())),
    description: description.value.trim(),
    amount: Number(amount.value),
    type: type.value,
    category: category.value,
    date: date.value
  };
  if (editingId) {
    transactions = transactions.map((item) => item.id === editingId ? record : item);
  } else {
    transactions.unshift(record);
  }
  saveTransactions();
  resetForm();
  renderApp();
}
function editTransaction(id) {
  const item = transactions.find((transaction) => transaction.id === id);
  if (!item) return;
  editingId = id;
  description.value = item.description;
  amount.value = item.amount;
  type.value = item.type;
  category.value = item.category;
  date.value = item.date;
  submitButton.textContent = "Save changes";
  cancelEditButton.classList.remove("hidden");
  document.querySelector("#formTitle").textContent = "Edit transaction";
  document.querySelector(".form-panel").scrollIntoView({ behavior: "smooth" });
}
function deleteTransaction(id) {
  if (!confirm("Delete this transaction?")) return;
  transactions = transactions.filter((item) => item.id !== id);
  if (editingId === id) resetForm();
  saveTransactions();
  renderApp();
}
function formatDate(value) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
function visibleTransactions() {
  const term = searchInput.value.trim().toLowerCase();
  return transactions.filter((item) => {
    const matchesText = `${item.description} ${item.category}`.toLowerCase().includes(term);
    const matchesType = filterType.value === "all" || item.type === filterType.value;
    return matchesText && matchesType;
  }).sort((a, b) => b.date.localeCompare(a.date));
}
function createTransactionElement(item) {
  const article = document.createElement("article");
  article.className = `transaction-item ${item.type}`;
  const sign = item.type === "income" ? "+" : "−";
  article.innerHTML = `<div class="transaction-symbol" aria-hidden="true">${item.type === "income" ? "↗" : "↘"}</div>
    <div class="transaction-info"><p class="transaction-description"></p><p class="transaction-meta"></p></div>
    <div class="transaction-right"><p class="transaction-amount">${sign}${money(item.amount)}</p>
    <div class="item-actions"><button type="button" data-action="edit" aria-label="Edit transaction">✎</button>
    <button type="button" data-action="delete" aria-label="Delete transaction">×</button></div></div>`;
  article.querySelector(".transaction-description").textContent = item.description;
  article.querySelector(".transaction-meta").textContent = `${item.category} · ${formatDate(item.date)}`;
  article.querySelector('[data-action="edit"]').addEventListener("click", () => editTransaction(item.id));
  article.querySelector('[data-action="delete"]').addEventListener("click", () => deleteTransaction(item.id));
  return article;
}
function renderTransactions() {
  list.querySelectorAll(".transaction-item, .no-results").forEach((node) => node.remove());
  const shown = visibleTransactions();
  emptyState.classList.toggle("hidden", transactions.length > 0);
  if (transactions.length === 0) return;
  if (shown.length === 0) {
    const message = document.createElement("p");
    message.className = "no-results";
    message.textContent = "No transactions match your search or filter.";
    message.style.cssText = "padding:24px;text-align:center;color:var(--muted);font-size:12px";
    list.append(message);
    return;
  }
  shown.forEach((item) => list.append(createTransactionElement(item)));
}
function renderApp() {
  updateSummary();
  renderTransactions();
}
form.addEventListener("submit", handleSubmit);
cancelEditButton.addEventListener("click", resetForm);
searchInput.addEventListener("input", renderTransactions);
filterType.addEventListener("change", renderTransactions);
date.value = new Date().toISOString().slice(0, 10);
renderApp();
