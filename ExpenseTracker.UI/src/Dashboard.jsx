import { useEffect, useState } from "react";
import {
  getDashboard,
  getTransactions,
  getCategories,
  addTransaction,
  deleteTransaction,
} from "./api";

function Dashboard() {
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpense: 0,
    savings: 0,
  });

  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);

  const [form, setForm] = useState({
    amount: "",
    categoryId: "",
    notes: "",
    transactionDate: "",
  });

  const loadData = async () => {
    const dashboardData = await getDashboard();
    const transactionData = await getTransactions();
    const categoryData = await getCategories();

    setSummary(dashboardData);
    setTransactions(transactionData);
    setCategories(categoryData);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addTransaction(form);

    setForm({
      amount: "",
      categoryId: "",
      notes: "",
      transactionDate: "",
    });

    loadData();
  };

  const handleDelete = async (id) => {
    await deleteTransaction(id);
    loadData();
  };

  return (
    <div className="container">
      <h1 className="title">Expense Tracker</h1>

      <div className="cards">
        <div className="card">
          <h3>Total Income</h3>
          <p className="income">
            ₹{summary.totalIncome?.toLocaleString()}
          </p>
        </div>

        <div className="card">
          <h3>Total Expense</h3>
          <p className="expense">
            ₹{summary.totalExpense?.toLocaleString()}
          </p>
        </div>

        <div className="card">
          <h3>Savings</h3>
          <p>₹{summary.savings?.toLocaleString()}</p>
        </div>
      </div>

      <div className="form-card">
        <h2>Add Transaction</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div>
              <label>Category</label>

              <select
                value={form.categoryId}
                onChange={(e) =>
                  setForm({
                    ...form,
                    categoryId: e.target.value,
                  })
                }
              >
                <option value="">Select Category</option>

                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} ({cat.type})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Amount</label>

              <input
                type="number"
                value={form.amount}
                onChange={(e) =>
                  setForm({
                    ...form,
                    amount: e.target.value,
                  })
                }
              />
            </div>

            <div>
              <label>Date</label>

              <input
                type="date"
                value={form.transactionDate}
                onChange={(e) =>
                  setForm({
                    ...form,
                    transactionDate: e.target.value,
                  })
                }
              />
            </div>

            <div>
              <label>Notes</label>

              <input
                value={form.notes}
                onChange={(e) =>
                  setForm({
                    ...form,
                    notes: e.target.value,
                  })
                }
              />
            </div>
          </div>

          <button type="submit">
            Add Transaction
          </button>
        </form>
      </div>

      <div className="table-card">
        <h2>Transactions</h2>

        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Notes</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((item) => (
              <tr key={item.id}>
                <td>{item.transactionDate}</td>
                <td>{item.category}</td>
                <td>{item.type}</td>

                <td
                  className={
                    item.type === "Income"
                      ? "income"
                      : "expense"
                  }
                >
                  ₹{item.amount}
                </td>

                <td>{item.notes}</td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() =>
                      handleDelete(item.id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;