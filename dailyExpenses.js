const expenses = require("./expenses.json");

function dailyExpense(expenses, date) {
    return expenses
    .filter(expense => expense.date === date)
    .reduce((total, expense) => {
        total[expense.category] = (total[expense.category] || 0) + expense.amount
        return total;
    }, {});
}

console.log(dailyExpense(expenses, "2026-07-28"));