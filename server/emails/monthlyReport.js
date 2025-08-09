const getMonthlyReportEmailHtml = ({
  userName ,
  totalIncome ,
  totalExpenses,
  balance ,
  expensesByCategory ,
  aiInsights,
}) => {
  const expenseCategoryHTML = Object.entries(expensesByCategory)
    .map(
      ([category, amount]) => `
        <div class="card">
          <div class="label">${category} : <span class="value">₹ ${amount}</span></div>
        </div>`
    )

  const aiInsightsHTML =`<ul class="text" style="padding-left: 20px;">
        ${aiInsights.map((insight) => `<li style="margin-bottom:10px;">${insight}</li>`)}
      </ul>`;

  return `
  <html>
    <head>
      <style>
        body {
          background-color: #f6f9fc;
          font-family: Arial, sans-serif;
          padding: 20px 0;
        }
        .container {
          background-color: #ffffff;
          padding: 30px;
          border-radius: 8px;
          max-width: 600px;
          margin: 0 auto;
          box-shadow: 0 0 5px rgba(0,0,0,0.1);
        }
        .title {
          color: #333333;
          font-size: 22px;
          font-weight: bold;
          margin-bottom: 20px;
          text-align: center;
        }
        .text {
          color: #4a4a4a;
          font-size: 16px;
          line-height: 1.5;
          margin-bottom: 12px;
        }
        .card {
          background-color: #f1f5f9;
          padding: 10px 15px;
          border-radius: 8px;
          margin-bottom: 10px;
        }
        .label {
          font-size: 14px;
          color: #888;
        }
        .value {
          font-size: 18px;
          color: #1a1a1a;
          font-weight: bold;
        }
        .button {
          display: inline-block;
          background-color: rgb(73, 218, 175);
          color: #ffffff;
          padding: 12px 24px;
          font-size: 16px;
          border-radius: 6px;
          text-decoration: none;
          text-align: center;
          margin-top: 20px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="title">Monthly Report 📊</div>
        <p class="text">Hi <strong>${userName}</strong>,</p>
        <p class="text">Here’s your spending summary for this month:</p>

        <div class="card">
          <div class="label">Total Income</div>
          <div class="value">₹ ${totalIncome}</div>
        </div>
        <div class="card">
          <div class="label">Total Expenses</div>
          <div class="value">₹ ${totalExpenses}</div>
        </div>
        <div class="card">
          <div class="label">Remaining Balance</div>
          <div class="value">₹ ${balance}</div>
        </div>

        <p class="text"><strong>Expenses by Category:</strong></p>
        ${expenseCategoryHTML}

        <p class="text"><strong>AI Insights:</strong></p>
        ${aiInsightsHTML}

        <a href="http://localhost:5173/dashboard/main" class="button">View Full Report</a>
      </div>
    </body>
  </html>
  `;
};

module.exports = getMonthlyReportEmailHtml;
