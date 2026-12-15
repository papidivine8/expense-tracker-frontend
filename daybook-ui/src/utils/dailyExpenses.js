export function dailyExpense(expenses, date) {
    return expenses
    .filter(expense => expense.date === date)
    .reduce((total, expense) => {
        total[expense.category] = (total[expense.category] || 0) + expense.amount
        return total;
    }, {});
}

export function dailyTotal(expenses, date) {
    return expenses
    .filter(expense => expense.date === date)
    .reduce((total, expense) => total + (Number(expense.amount) || 0), 0);
}
