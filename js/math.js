let salary = 0;
  let expenses = []; 

  function setSalary() {
    salary = Number(document.getElementById("salaryInput").value);
    updateRemaining();
  }

  function addExpense() {
    let name = document.getElementById("expenseName").value;
    let amount = Number(document.getElementById("expenseAmount").value);

    if (name === "" || amount <= 0) {
      return;
    }

    expenses.push({ name: name, amount: amount });

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";

    showExpenses();
    updateRemaining();
  }

  function deleteExpense(index) {
    expenses.splice(index, 1);
    showExpenses();
    updateRemaining();
  }

  function showExpenses() {
    let list = document.getElementById("expenseList");
    list.innerHTML = "";

    for (let i = 0; i < expenses.length; i++) {
      let expense = expenses[i];

      let div = document.createElement("div");
      div.className = "expense";
      div.innerHTML = `
        <span>${expense.name} - ${expense.amount} شيكل</span>
        <button class="delete-btn" onclick="deleteExpense(${i})">✕</button>
      `;

      list.appendChild(div);
    }
  }

  function updateRemaining() {
    let total = 0;
    for (let i = 0; i < expenses.length; i++) {
      total += expenses[i].amount;
    }

    let remaining = salary - total;
    document.getElementById("remainingText").textContent = remaining;
  }