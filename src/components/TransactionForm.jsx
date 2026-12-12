import { useState } from "react";
import { CATEGORIES } from "../constants/categories";

/**
 * Form for creating a new income or expense transaction.
 */
function TransactionForm({ onAddTransaction }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("food");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim() || !amount) return;

    onAddTransaction({
      id: Date.now(),
      description: description.trim(),
      amount: Number(amount),
      type,
      category,
      date: new Date().toISOString().split("T")[0],
    });

    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("food");
  };

  return (
    <section className="surface-card">
      <h2 className="section-heading">Add transaction</h2>
      <form onSubmit={handleSubmit} className="tx-form">
        <div className="field-group">
          <label htmlFor="tx-description" className="field-label">
            Description
          </label>
          <input
            id="tx-description"
            type="text"
            className="field-input"
            placeholder="e.g. Trader Joe's groceries"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div className="tx-form-row">
          <div className="field-group">
            <label htmlFor="tx-amount" className="field-label">
              Amount
            </label>
            <input
              id="tx-amount"
              type="number"
              min="0.01"
              step="0.01"
              className="field-input"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className="field-group">
            <label htmlFor="tx-type" className="field-label">
              Type
            </label>
            <select
              id="tx-type"
              className="field-select"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
        </div>

        <div className="field-group">
          <label htmlFor="tx-category" className="field-label">
            Category
          </label>
          <select
            id="tx-category"
            className="field-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn-primary-action">
          Add transaction
        </button>
      </form>
    </section>
  );
}

export default TransactionForm;
