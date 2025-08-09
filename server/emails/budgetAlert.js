const getBudgetAlertEmailHtml=({ userName, percentageUsed, budgetAmount, totalExpenses })=>{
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
          padding: 7px 15px;
          border-radius: 6px;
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
          background-color:rgb(73, 218, 175);
          color: #ffffff;
          padding: 12px 24px;
          font-size: 16px;
          border-radius: 6px;
          text-decoration: none;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="title">Budget Alert🚨</div>
        <p class="text">Hello <strong>${userName}</strong>,</p>
        <p class="text">You’ve used <strong>${percentageUsed}</strong> of your monthly budget!</p>

        <div class="card">
          <div class="label">Budget Amount</div>
          <div class="value">₹ ${budgetAmount}</div>
        </div>
        <div class="card">
          <div class="label">Spent So Far</div>
          <div class="value">₹ ${totalExpenses}</div>
        </div>
        <div class="card">
          <div class="label">Remaining</div>
          <div class="value">₹ ${budgetAmount - totalExpenses}</div>
        </div>
        <a href="http://localhost:5173/dashboard/main" class="button">Review Your Budget</a>
      </div>
    </body>
  </html>
  `;
}

module.exports = getBudgetAlertEmailHtml;
