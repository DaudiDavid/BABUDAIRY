let milkLogs = JSON.parse(localStorage.getItem("milkLogs")) || [];
const milkform = document.getElementById("milk-form");
const tablebody = document.getElementById("milk-table-body");

function renderTable() {
  tablebody.innerHTML = "";
  milkLogs.forEach(function (log, index) {
    const row = `
      <tr>
        <td>${log.date}</td>
        <td>${log.cow}</td>
        <td>${log.am} L</td>
        <td>${log.pm} L</td>
        <td>${log.home} L</td>
        <td><strong>${log.forsale.toFixed(1)} L</strong></td>
        <td><button type="button" onclick="deleteMilkLog(${index})">Delete</button></td>
      </tr>
    `;
    tablebody.innerHTML += row;
  });
}

function deleteMilkLog(index) {
  if (confirm("Delete this milk entry?")) {
    milkLogs.splice(index, 1);
    localStorage.setItem("milkLogs", JSON.stringify(milkLogs));
    renderTable();
  }
}

milkform.addEventListener("submit", function (e) {
  e.preventDefault();
  const date = document.getElementById("milk-date").value;
  const cow = document.getElementById("cow-name").value;
  const am = parseFloat(document.getElementById("am-liters").value);
  const pm = parseFloat(document.getElementById("pm-liters").value);
  const home = parseFloat(document.getElementById("home-liters").value);
  const forsale = (am + pm) - home;

  milkLogs.push({ date, cow, am, pm, home, forsale });
  localStorage.setItem("milkLogs", JSON.stringify(milkLogs));

  renderTable();
  milkform.reset();
});

renderTable();

let customers = JSON.parse(localStorage.getItem("customers")) || [];
let sales = JSON.parse(localStorage.getItem("sales")) || [];
let payments = JSON.parse(localStorage.getItem("payments")) || [];
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const customerForm = document.getElementById("customer-form");
const deliveryForm = document.getElementById("delivery-form");
const customerSelect = document.getElementById("del-customer");
const payCustomerSelect = document.getElementById("pay-customer");
const customerTableBody = document.getElementById("customer-table-body");
const salesTableBody = document.getElementById("delivery-table-body");
const deleteSelectedBtn = document.getElementById("delete-selected-cust");

function renderCustomers() {
  customerSelect.innerHTML = `<option value="">-- Select Duka or Customer --</option>`;
  payCustomerSelect.innerHTML = `<option value="">-- Select Buyer Paying --</option>`;
  customerTableBody.innerHTML = "";

  customers.forEach(function (c, index) {
    customerSelect.innerHTML += `
      <option value="${index}">${c.name} (${c.type} - KES ${c.price}/L)</option>
    `;
    payCustomerSelect.innerHTML += `
      <option value="${c.name}">${c.name}</option>
    `;
    customerTableBody.innerHTML += `
      <tr>
        <td>${c.name}</td>
        <td>${c.phone}</td>
        <td>${c.type}</td>
        <td>KES ${c.price}</td>
        <td><button type="button" onclick="deleteCustomer(${index})">Delete</button></td>
      </tr>
    `;
  });

  renderBalances();
}

function deleteCustomer(index) {
  if (confirm("Remove " + customers[index].name + " permanently?")) {
    customers.splice(index, 1);
    localStorage.setItem("customers", JSON.stringify(customers));
    renderCustomers();
  }
}

deleteSelectedBtn.addEventListener("click", function () {
  const selectedIndex = customerSelect.value;
  if (selectedIndex === "") {
    alert("First choose the customer you want to delete from the dropdown.");
    return;
  }
  deleteCustomer(parseInt(selectedIndex));
});

customerForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("cust-name").value.trim();
  const phone = document.getElementById("cust-phone").value.trim();
  const type = document.getElementById("cust-type").value;
  const price = parseFloat(document.getElementById("cust-price").value);

  const isDuplicate = customers.some(function (c) {
    return c.phone === phone || c.name.toLowerCase() === name.toLowerCase();
  });

  if (isDuplicate) {
    alert("This customer or phone number is already registered!");
    return;
  }

  customers.push({ name, phone, type, price });
  localStorage.setItem("customers", JSON.stringify(customers));

  renderCustomers();
  customerForm.reset();
});

function renderSalesTable() {
  salesTableBody.innerHTML = "";

  sales.forEach(function (sale, index) {
    salesTableBody.innerHTML += `
      <tr>
        <td>${sale.date}</td>
        <td>${sale.buyer}</td>
        <td>${sale.session}</td>
        <td>${sale.liters} L</td>
        <td>KES ${sale.price}</td>
        <td><strong>KES ${sale.total.toFixed(0)}</strong></td>
        <td><button type="button" onclick="deleteSale(${index})">Delete</button></td>
      </tr>
    `;
  });

  renderBalances();
  updateFarmSummary();
}

function deleteSale(index) {
  if (confirm("Delete this sale entry?")) {
    sales.splice(index, 1);
    localStorage.setItem("sales", JSON.stringify(sales));
    renderSalesTable();
  }
}

deliveryForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const date = document.getElementById("del-date").value;
  const customerIndex = document.getElementById("del-customer").value;
  const liters = parseFloat(document.getElementById("del-liters").value);

  const selectedCustomer = customers[customerIndex];
  const total = liters * selectedCustomer.price;

  sales.push({
    date: date,
    buyer: selectedCustomer.name,
    session: selectedCustomer.type,
    liters: liters,
    price: selectedCustomer.price,
    total: total
  });

  localStorage.setItem("sales", JSON.stringify(sales));
  renderSalesTable();
  deliveryForm.reset();
});

const paymentForm = document.getElementById("payment-form");
const balanceTableBody = document.getElementById("balance-table-body");
const paymentTableBody = document.getElementById("payment-table-body");

function renderBalances() {
  balanceTableBody.innerHTML = "";

  customers.forEach(function (c) {
    const custSales = sales.filter(s => s.buyer === c.name);
    const totalLiters = custSales.reduce((sum, s) => sum + s.liters, 0);
    const totalBilled = custSales.reduce((sum, s) => sum + s.total, 0);

    const custPayments = payments.filter(p => p.buyer === c.name);
    const totalPaid = custPayments.reduce((sum, p) => sum + p.amount, 0);

    const balance = totalBilled - totalPaid;
    const status = balance > 0 ? "Pending Balance" : "Cleared";

    balanceTableBody.innerHTML += `
      <tr>
        <td><strong>${c.name}</strong></td>
        <td>${totalLiters.toFixed(1)} L</td>
        <td>KES ${totalBilled.toFixed(0)}</td>
        <td>KES ${totalPaid.toFixed(0)}</td>
        <td><strong>KES ${balance.toFixed(0)}</strong></td>
        <td>${status}</td>
      </tr>
    `;
  });
}

function renderPaymentsTable() {
  paymentTableBody.innerHTML = "";

  payments.forEach(function (pay, index) {
    paymentTableBody.innerHTML += `
      <tr>
        <td>${pay.date}</td>
        <td>${pay.buyer}</td>
        <td>${pay.method}</td>
        <td>${pay.ref || "-"}</td>
        <td><strong>KES ${pay.amount.toFixed(0)}</strong></td>
        <td><button type="button" onclick="deletePayment(${index})">Delete</button></td>
      </tr>
    `;
  });

  renderBalances();
}

function deletePayment(index) {
  if (confirm("Delete this payment record?")) {
    payments.splice(index, 1);
    localStorage.setItem("payments", JSON.stringify(payments));
    renderPaymentsTable();
  }
}

paymentForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const date = document.getElementById("pay-date").value;
  const buyer = document.getElementById("pay-customer").value;
  const amount = parseFloat(document.getElementById("pay-amount").value);
  const method = document.getElementById("pay-method").value;
  const ref = document.getElementById("pay-ref").value.trim();

  payments.push({ date, buyer, amount, method, ref });
  localStorage.setItem("payments", JSON.stringify(payments));

  renderPaymentsTable();
  paymentForm.reset();
});

const expenseForm = document.getElementById("expense-form");
const expenseTableBody = document.getElementById("expense-table-body");

function renderExpensesTable() {
  expenseTableBody.innerHTML = "";

  expenses.forEach(function (exp, index) {
    expenseTableBody.innerHTML += `
      <tr>
        <td>${exp.date}</td>
        <td>${exp.category}</td>
        <td>${exp.note}</td>
        <td><strong>KES ${exp.cost.toFixed(0)}</strong></td>
        <td><button type="button" onclick="deleteExpense(${index})">Delete</button></td>
      </tr>
    `;
  });

  updateFarmSummary();
}

function deleteExpense(index) {
  if (confirm("Delete this expense/health record?")) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    renderExpensesTable();
  }
}

expenseForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const date = document.getElementById("exp-date").value;
  const category = document.getElementById("exp-category").value;
  const note = document.getElementById("exp-note").value.trim();
  const cost = parseFloat(document.getElementById("exp-cost").value) || 0;

  expenses.push({ date, category, note, cost });
  localStorage.setItem("expenses", JSON.stringify(expenses));

  renderExpensesTable();
  expenseForm.reset();
});

function updateFarmSummary() {
  const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.cost, 0);
  const netProfit = totalRevenue - totalExpenses;

  document.getElementById("stat-revenue").textContent = "KES " + totalRevenue.toFixed(0);
  document.getElementById("stat-expenses").textContent = "KES " + totalExpenses.toFixed(0);
  document.getElementById("stat-profit").textContent = "KES " + netProfit.toFixed(0);
}

renderCustomers();
renderSalesTable();
renderPaymentsTable();
renderExpensesTable();
updateFarmSummary();
