/**
 * Displays the financial overview cards for net balance, total income, and total expenses.
 */
function Summary({ totalIncome, totalExpenses, balance }) {
  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(value);

  return (
    <section aria-label="Financial summary" className="summary-grid">
      <div className="surface-card summary-card--hero">
        <h2 className="summary-label">Net balance</h2>
        <p className={`summary-value ${balance >= 0 ? "value-neutral" : "value-expense"}`}>
          {formatCurrency(balance)}
        </p>
      </div>

      <div className="surface-card">
        <h2 className="summary-label">Income</h2>
        <p className="summary-value value-income">{formatCurrency(totalIncome)}</p>
      </div>

      <div className="surface-card">
        <h2 className="summary-label">Expenses</h2>
        <p className="summary-value value-expense">{formatCurrency(totalExpenses)}</p>
      </div>
    </section>
  );
}

export default Summary;
