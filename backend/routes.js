const express = require("express");
const router = express.Router();
const db = require("./database");

/*
==================================
GET ALL CATEGORIES
==================================
*/
router.get("/categories", (req, res) => {
  db.all(
    "SELECT * FROM categories ORDER BY name",
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(rows);
    }
  );
});

/*
==================================
ADD TRANSACTION
==================================
*/
router.post("/transactions", (req, res) => {
  const {
    amount,
    categoryId,
    notes,
    transactionDate
  } = req.body;

  db.run(
    `
    INSERT INTO transactions
    (
      amount,
      categoryId,
      notes,
      transactionDate
    )
    VALUES
    (?,?,?,?)
    `,
    [
      amount,
      categoryId,
      notes,
      transactionDate
    ],
    function (err) {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        id: this.lastID
      });
    }
  );
});

/*
==================================
GET ALL TRANSACTIONS
==================================
*/
router.get("/transactions", (req, res) => {
  db.all(
    `
    SELECT
      t.id,
      t.amount,
      t.notes,
      t.transactionDate,
      c.name AS category,
      c.type
    FROM transactions t
    INNER JOIN categories c
      ON t.categoryId = c.id
    ORDER BY t.transactionDate DESC
    `,
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(rows);
    }
  );
});

/*
==================================
DELETE TRANSACTION
==================================
*/
router.delete("/transactions/:id", (req, res) => {
  db.run(
    "DELETE FROM transactions WHERE id = ?",
    [req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true
      });
    }
  );
});

/*
==================================
DASHBOARD SUMMARY
==================================
*/
router.get("/dashboard", (req, res) => {
  db.all(
    `
    SELECT
      c.type,
      SUM(t.amount) as total
    FROM transactions t
    INNER JOIN categories c
      ON t.categoryId = c.id
    GROUP BY c.type
    `,
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json(err);
      }

      let income = 0;
      let expense = 0;

      rows.forEach((row) => {
        if (row.type === "Income") {
          income = row.total || 0;
        }

        if (row.type === "Expense") {
          expense = row.total || 0;
        }
      });

      res.json({
        totalIncome: income,
        totalExpense: expense,
        savings: income - expense
      });
    }
  );
});

module.exports = router;