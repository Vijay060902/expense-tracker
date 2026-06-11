import { useEffect, useState } from "react";
import {
  getDashboard,
  getTransactions,
  getCategories,
  addTransaction,
  deleteTransaction,
} from "./api";

function Dashboard() {
  const userId = localStorage.getItem("userId");
  const userName = localStorage.getItem("userName");

  const [showMenu, setShowMenu] = useState(false);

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
  try {

    const categoryData =
      await getCategories();

    setCategories(categoryData);

  } catch(error){
    console.error("Category Error", error);
  }

  try {

    const dashboardData =
      await getDashboard(userId);

    setSummary(dashboardData);

  } catch(error){
    console.error("Dashboard Error", error);
  }

  try {

    const transactionData =
      await getTransactions(userId);

    setTransactions(transactionData);

  } catch(error){
    console.error("Transaction Error", error);
  }
};

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.amount ||
      !form.categoryId ||
      !form.transactionDate
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      await addTransaction({
        ...form,
        userId,
      });

      setForm({
        amount: "",
        categoryId: "",
        notes: "",
        transactionDate: "",
      });

      loadData();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTransaction(id);
      loadData();
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");

    window.location.reload();
  };

  return (
    <div className="container">
      {/* HEADER */}

      <div className="header">
        <h1 className="title">
          Expense Tracker
        </h1>

        <div className="user-section">
          <button
            className="user-btn"
            onClick={() =>
              setShowMenu(!showMenu)
            }
          >
            👤 {userName}
          </button>

          {showMenu && (
            <div className="dropdown">
              <div className="dropdown-user">
                {userName}
              </div>

              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* SUMMARY CARDS */}

      <div className="cards">
        <div className="card">
          <h3>Total Income</h3>

          <p className="income">
            ₹
            {Number(
              summary.totalIncome || 0
            ).toLocaleString()}
          </p>
        </div>

        <div className="card">
          <h3>Total Expense</h3>

          <p className="expense">
            ₹
            {Number(
              summary.totalExpense || 0
            ).toLocaleString()}
          </p>
        </div>

        <div className="card">
          <h3>Savings</h3>

          <p>
            ₹
            {Number(
              summary.savings || 0
            ).toLocaleString()}
          </p>
        </div>
      </div>

      {/* ADD TRANSACTION */}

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
                <option value="">
                  Select Category
                </option>

                {categories.map((cat) => (
                  <option
                    key={cat.id}
                    value={cat.id}
                  >
                    {cat.name} ({cat.type})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Amount</label>

              <input
                type="number"
                placeholder="Enter Amount"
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
                    transactionDate:
                      e.target.value,
                  })
                }
              />
            </div>

            <div>
              <label>Notes</label>

              <input
                type="text"
                placeholder="Description"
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

      {/* TRANSACTION TABLE */}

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
            {transactions.length > 0 ? (
              transactions.map((item) => (
                <tr key={item.id}>
                  <td>
                    {item.transactionDate}
                  </td>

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
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  style={{
                    textAlign: "center",
                    padding: "20px",
                  }}
                >
                  No Transactions Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;