import './App.css'
import expenses from './data/expenses.json';
import { dailyTotal } from './utils/dailyExpenses';

function Header() {
  return (
    <header>
      <span>Daybook</span>
      <span>Personal Expense Tracker</span>
    </header>
  )
}

function PageHeading() {
  return (
    <section>
      <p>Saturday, December 12, 2026</p>
      <h1>Spending Overview</h1>
      <button>Add Expense</button>
    </section>
  )
}

function DailyExpenses({ expenses, date }) {
  const expenseDate = expenses.filter(expense => expense.date === date)
  return (
    <ul>
      {expenseDate.map((expense) => (
        <li key={expense.id}>
          {expense.title}
          {expense.category}
          {expense.amount}
        </li>
      ))}
    </ul>
  )
}

function App() {
  const selectedDate = "2026-12-12"
  const total = dailyTotal(expenses, selectedDate)

  return (
    <>
    <Header />
    <main>
      <PageHeading />
      <p>
        Total Spending for {selectedDate}: {total}
      </p>
      <DailyExpenses expenses={expenses} date={selectedDate}/>o
    </main>
    </>
  )
}

export default App
