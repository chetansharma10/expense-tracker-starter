import { CATEGORIES } from "../constants/categories";

/**
 * Displays filter controls and the table of transactions.
 */
function TransactionList({
  transactions,
  filterType,
  filterCategory,
  onFilterTypeChange,
  onFilterCategoryChange,
  onDeleteTransaction,
}) {
  const formatAmount = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(amount);

  return (
    <section className="surface-card">
      <div className="ledger-header">
        <h2 className="section-heading">Transactions</h2>
        <div className="ledger-filters">
          <select
            className="field-select"
            aria-label="Filter by type"
            value={filterType}
            onChange={(e) => onFilterTypeChange(e.target.value)}
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            className="field-select"
            aria-label="Filter by category"
            value={filterCategory}
            onChange={(e) => onFilterCategoryChange(e.target.value)}
          >
            <option value="all">All categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          No transactions match the selected filters.
        </div>
      ) : (
        <div className="table-scroll">
          <table className="ledger-table">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Description</th>
                <th scope="col">Category</th>
                <th scope="col">Amount</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id}>
                  <td className="cell-date">{t.date}</td>
                  <td className="cell-desc">{t.description}</td>
                  <td>
                    <span className="category-pill">{t.category}</span>
                  </td>
                  <td
                    className={`cell-amount ${
                      t.type === "income" ? "value-income" : "value-expense"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}
                    {formatAmount(t.amount)}
                  </td>
                  <td className="cell-actions">
                    <button
                      type="button"
                      className="btn-remove"
                      onClick={() => onDeleteTransaction(t.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default TransactionList;
