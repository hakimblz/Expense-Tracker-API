import pool from "../config/db.js";

export const getDetailedMonthlyReport = async (req, res) => {
  try {
    const { month, year } = req.params;
    const userId = req.user.id;

    // Vérifier si le rapport existe
    const [reportRows] = await pool.query(
      "SELECT * FROM reports WHERE user_id = ? AND month = ? AND year = ?",
      [userId, month, year]
    );

    if (reportRows.length === 0) {
      return res.status(404).json({ message: "Report not found" });
    }

    const report = reportRows[0];

    // Récupérer le budget lié
    const [budgetRows] = await pool.query(
      "SELECT * FROM budgets WHERE user_id = ? AND month = ? AND year = ?",
      [userId, month, year]
    );

    // Récupérer les dépenses liées
    const [expenseRows] = await pool.query(
      "SELECT * FROM expenses WHERE user_id = ? AND MONTH(date) = ? AND YEAR(date) = ?",
      [userId, month, year]
    );

    // Construire la réponse finale
    const detailedReport = {
      ...report,
      budget: budgetRows,
      expenses: expenseRows,
    };

    res.status(200).json(detailedReport);
  } catch (error) {
    console.error("Error generating report:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
