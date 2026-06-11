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

      if(err){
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
 userId,
 amount,
 categoryId,
 notes,
 transactionDate
} = req.body;

  db.run(
    `
    INSERT INTO transactions
(
 userId,
 amount,
 categoryId,
 notes,
 transactionDate
)
    VALUES
    (?,?,?,?,?)
    `,
    [
 userId,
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
router.get("/transactions/:userId", (req, res) => {

  const userId = req.params.userId;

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
    WHERE t.userId = ?

ORDER BY t.transactionDate DESC
    `,
    [userId],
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
router.get("/dashboard/:userId", (req, res) => {
  const userId = req.params.userId;
  db.all(
    `
    SELECT
      c.type,
      SUM(t.amount) as total
    FROM transactions t
    INNER JOIN categories c
      ON t.categoryId = c.id
    WHERE t.userId = ?

GROUP BY c.type
    `,
    [userId],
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
/*
==================================
REGISTER
==================================
*/
router.post("/register", (req, res) => {

  const { name, email, password } = req.body;

  db.run(
    `
    INSERT INTO users
    (
      name,
      email,
      password
    )
    VALUES
    (?,?,?)
    `,
    [name, email, password],
    function(err){

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        success:true
      });

    }
  );

});

/*
==================================
LOGIN
==================================
*/
router.post("/login", (req, res) => {

  const { email, password } = req.body;

  db.get(
    `
    SELECT *
    FROM users
    WHERE email = ?
    AND password = ?
    `,
    [email,password],
    (err,row)=>{

      if(err){
        return res.status(500).json(err);
      }

      if(!row){
        return res.status(401).json({
          success:false,
          message:"Invalid Credentials"
        });
      }

      res.json({
        success:true,
        userId:row.id,
        name:row.name
      });

    }
  );

});
module.exports = router;