import pool from "../config/db.js";

// 1. Create Expense
export const createExpense = async (req, res) => {
  try {
    const { amount, category, date, description } = req.body;

    if (!amount || !category) {
      return res.status(400).json({ message: "Amount and category are required" });
    }

    // Vérifier si le budget existe
    const [budget] = await pool.query(
      "SELECT * FROM budgets WHERE user_id = ? AND category = ?",
      [req.user.id, category]
    );

    if (budget.length === 0) {
      return res.status(400).json({ message: "Budget not found" });
    }

    if (amount > budget[0].amount) {
      return res.status(400).json({ message: "Expense exceeds budget limit" });
    }

    // Ajouter la dépense
    await pool.query(
      "INSERT INTO expenses (user_id, amount, category, date, description) VALUES (?, ?, ?, ?, ?)",
      [req.user.id, amount, category, date || new Date(), description]
    );

    res.status(201).json({ message: "Expense created successfully" });
  } catch (error) {
    console.error("Create expense error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// 2. Get Expenses
export const getExpenses = async (req, res) => {
  try {
    const { startDate, endDate, category } = req.query;
    let sql = "SELECT * FROM expenses WHERE user_id = ?";
    let params = [req.user.id];

    if (startDate && endDate) {
      sql += " AND date BETWEEN ? AND ?";
      params.push(startDate, endDate);
    }

    if (category) {
      sql += " AND category = ?";
      params.push(category);
    }

    sql += " ORDER BY date DESC";

    const [expenses] = await pool.query(sql, params);
    res.status(200).json(expenses);
  } catch (error) {
    console.error("Get expenses error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// 3. Update Expense
export const updateExpense = async (req, res) => {
  try {
    const { amount, category, date, description } = req.body;
    const { id } = req.params;

    const [expense] = await pool.query(
      "SELECT * FROM expenses WHERE id = ? AND user_id = ?",
      [id, req.user.id]
    );

    if (expense.length === 0) {
      return res.status(404).json({ message: "Expense not found" });
    }

    await pool.query(
      "UPDATE expenses SET amount = ?, category = ?, date = ?, description = ? WHERE id = ? AND user_id = ?",
      [amount, category, date, description, id, req.user.id]
    );

    res.status(200).json({ message: "Expense updated successfully" });
  } catch (error) {
    console.error("Update expense error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// 4. Delete Expense
export const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      "DELETE FROM expenses WHERE id = ? AND user_id = ?",
      [id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.status(200).json({ message: "Expense deleted successfully" });
  } catch (error) {
    console.error("Delete expense error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// 5. Get Expense Stats
export const getExpenseStats = async (req, res) => {
  try {
    const { month, year } = req.query;

    const [stats] = await pool.query(
      `SELECT category, SUM(amount) AS total, COUNT(*) AS count
       FROM expenses
       WHERE user_id = ? AND MONTH(date) = ? AND YEAR(date) = ?
       GROUP BY category`,
      [req.user.id, month, year]
    );

    res.status(200).json(stats);
  } catch (error) {
    console.error("Get expense stats error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
