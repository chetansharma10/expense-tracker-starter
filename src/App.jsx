// Import useState hook for managing application state.
import { useState } from "react";
// Import application stylesheet.
import "./App.css";
// Import Summary component for displaying totals.
import Summary from "./components/Summary";
// Import TransactionForm component for adding transactions.
import TransactionForm from "./components/TransactionForm";
// Import TransactionList component for filtering and listing transactions.
import TransactionList from "./components/TransactionList";
// Import SpendingChart component for visualizing spending by category.
import SpendingChart from "./components/SpendingChart";

// Initial seed transactions displayed on first load.
const INITIAL_TRANSACTIONS = [
  // Sample salary income entry.
  { id: 1, description: "Salary", amount: 5000, type: "income", category: "salary", date: "2025-01-01" },
  // Sample rent expense entry.
  { id: 2, description: "Rent", amount: 1200, type: "expense", category: "housing", date: "2025-01-02" },
  // Sample groceries expense entry.
  { id: 3, description: "Groceries", amount: 150, type: "expense", category: "food", date: "2025-01-03" },
  // Sample freelance work expense entry.
  { id: 4, description: "Freelance Work", amount: 800, type: "expense", category: "salary", date: "2025-01-05" },
  // Sample electric bill expense entry.
  { id: 5, description: "Electric Bill", amount: 95, type: "expense", category: "utilities", date: "2025-01-06" },
  // Sample dinner out expense entry.
  { id: 6, description: "Dinner Out", amount: 65, type: "expense", category: "food", date: "2025-01-07" },
  // Sample gas expense entry.
  { id: 7, description: "Gas", amount: 45, type: "expense", category: "transport", date: "2025-01-08" },
  // Sample Netflix expense entry.
  { id: 8, description: "Netflix", amount: 15, type: "expense", category: "entertainment", date: "2025-01-10" },
];

/**
 * Root application component managing transaction state, summary totals, and active filters.
 */
// Define the root App component.
function App() {
  // State holding the list of all transactions.
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  // State holding the active type filter ("all", "income", or "expense").
  const [filterType, setFilterType] = useState("all");
  // State holding the active category filter ("all" or a category name).
  const [filterCategory, setFilterCategory] = useState("all");

  // Calculate total income by summing all income transactions.
  const totalIncome = transactions
    // Keep only income transactions.
    .filter((t) => t.type === "income")
    // Sum the numeric amounts starting from 0.
    .reduce((sum, t) => sum + Number(t.amount), 0);

  // Calculate total expenses by summing all expense transactions.
  const totalExpenses = transactions
    // Keep only expense transactions.
    .filter((t) => t.type === "expense")
    // Sum the numeric amounts starting from 0.
    .reduce((sum, t) => sum + Number(t.amount), 0);

  // Calculate net balance by subtracting expenses from income.
  const balance = totalIncome - totalExpenses;

  // Filter transactions based on active type and category filters.
  const filteredTransactions = transactions.filter((t) => {
    // Exclude transactions that do not match the selected type filter.
    if (filterType !== "all" && t.type !== filterType) return false;
    // Exclude transactions that do not match the selected category filter.
    if (filterCategory !== "all" && t.category !== filterCategory) return false;
    // Keep transactions that pass both filters.
    return true;
  });

  // Append a newly created transaction to state.
  const handleAddTransaction = (newTransaction) => {
    // Update transactions using the previous state array.
    setTransactions((prev) => [...prev, newTransaction]);
  };

  // Remove a transaction by its ID from state.
  const handleDeleteTransaction = (id) => {
    // Filter out the transaction matching the given ID.
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // Render the main application layout.
  return (
    // Root app container.
    <div className="app-shell">
      <header className="app-header">
        {/* Main application title */}
        <h1 className="app-title">Finance Tracker</h1>
        {/* Application subtitle */}
        <p className="app-subtitle">Track your income, spending, and net cashflow</p>
      </header>

      <main className="app-main">
        {/* Summary cards showing income, expenses, and balance */}
        <Summary
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
          balance={balance}
        />

        <div className="workspace-grid">
          {/* Form for adding new transactions */}
          <TransactionForm onAddTransaction={handleAddTransaction} />

          {/* Pie chart showing spending breakdown by category */}
          <SpendingChart transactions={transactions} />
        </div>

        {/* Filterable table of transactions */}
        <TransactionList
          transactions={filteredTransactions}
          filterType={filterType}
          filterCategory={filterCategory}
          onFilterTypeChange={setFilterType}
          onFilterCategoryChange={setFilterCategory}
          onDeleteTransaction={handleDeleteTransaction}
        />
      </main>
    </div>
  );
}

// Export App as the default export.
export default App;
