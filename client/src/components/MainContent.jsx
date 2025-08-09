import { FaCoins } from "react-icons/fa";
import { FaMoneyBillTrendUp } from "react-icons/fa6";
import { FaMoneyBillTransfer } from "react-icons/fa6";
import axios from "axios";
import { useState, useEffect } from "react";
import { MdOutlineEdit } from "react-icons/md";
import {HiMiniArrowTrendingUp,HiMiniArrowTrendingDown,} from "react-icons/hi2";
import {TransacPieChart,TransExpenseChart,TransRingChart,} from "./TransactionPieChart";
import { NavLink } from "react-router-dom";
import { FaCheck } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";
import moment from "moment";
import { useUser } from "@clerk/clerk-react";

export const MainContent = () => {
  const { user } = useUser();
  const email = user?.primaryEmailAddress?.emailAddress;
  const [transactionData, setTransactionData] = useState([]);
  const [aiInsights, setAiInsights] = useState("");
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [totalBalance, setTotalBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [edit, setEdit] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [budget, setBudget] = useState(() => {
    const savedBudget = localStorage.getItem("defaultBudget");
    return savedBudget ? Number(savedBudget) : 5000;
  });
  const [confirmedBudget, setConfirmedBudget] = useState(() => {
    const savedBudget = localStorage.getItem("defaultBudget");
    return savedBudget ? Number(savedBudget) : 5000;
  });

  const months = ["January", "February", "March", "April", "May", "June", "July","August", "September", "October", "November", "December"];

  const fetchTransactionData = async () => {
    try {
      setLoading(true);
      const URL = `${import.meta.env.VITE_APP_BACKEND_URL}/api/auth/getTransactionData`;
      const res = await axios.post(URL, { email });
      if (res.data.success) {
        setTransactionData(res?.data?.data);
        setLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchTransactionData();
  }, []);

  useEffect(() => {
    let income = 0;
    let expense = 0;

    transactionData.forEach((tr) => {
      if (tr.incomeOrExpense === "Income") {
        income += tr.amount;
      } else {
        expense += tr.amount;
      }
    });
    setTotalIncome(income);
    setTotalExpense(expense);
    const balance = income - expense;
    setTotalBalance(balance > 0 ? balance : 0);
  }, [transactionData]);

  //data withs n no, of days
  const getNDaysData = () => {
  return transactionData.slice(0,7)
  };

  // monthly expense
  const getCurrentMonthExpense = (IorE) => {
  const currMonth =currentMonth;
  const currYear = new Date().getFullYear();
  
  return transactionData?.filter(({ date, incomeOrExpense }) => {
    if (!date) return false;
    const transactionDate = new Date(date); 
    return (
      incomeOrExpense === IorE &&
      transactionDate.getMonth() === currMonth &&
      transactionDate.getFullYear() === currYear
    );
  });
};

  const monthlyExpenses = getCurrentMonthExpense("Expense").reduce((sum, { amount }) => sum + amount,0);
  
  // new month ai insights
  //category wise expenses
  const byCategory = getCurrentMonthExpense("Expense").reduce((acc, curr) => {
    const category = curr.category;
    const amount = curr.amount;

    if (!acc[category]) {
      acc[category] = 0;
    }
    acc[category] += amount;
    return acc;
  }, {});
    
  //category wise Income
  const byCategoryInc = getCurrentMonthExpense("Income").reduce((acc, curr) => {
    const category = curr.category;
    const amount = curr.amount;

    if (!acc[category]) {
      acc[category] = 0;
    }
    acc[category] += amount;
    return acc;
  }, {});
  
let currentMonthIndex = new Date().getMonth();
useEffect(() => {
  if(transactionData.length>0 && currentMonthIndex!==currentMonth){
      aiRes()
      setBudget(5000);
      setConfirmedBudget(5000);
      localStorage.setItem("defaultBudget", 5000);
      setCurrentMonth(currentMonthIndex)
  }  
}, [transactionData]);

const sendMonthlyReportEmail = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/auth/sendEmailMonthly`,
        {
          to: email,
          userName: user?.fullName || "User",
          totalIncome: totalIncome,
          totalExpenses: totalExpense,
          balance: totalBalance,
          expensesByCategory: byCategory,
          aiInsights: aiInsights,
        }
      );
    } catch (error) {
      console.error("Failed to send budget alert email", error);
    }
};

useEffect(() => {
  if (aiInsights.length > 0) {
    sendMonthlyReportEmail();
  }
}, [aiInsights]);

const aiRes = async () => {
  const URL = import.meta.env.VITE_AI_URL;
  const payload = {
    contents: [
      {
        parts: [
          {
            text: `Analyze this financial data and provide exactly 3 concise, actionable insights, focus on spending patterns, highlight huge expenses in this month and provide practical advice in JSON format only.Keep it friendly and conversational.
            Avoid any markdown formatting, do not include backticks. 

            Respond with a clean JSON array only, like:
            ["Insight 1", "Insight 2", "Insight 3"]

            Details for this month:
            - Total Income: ${totalIncome}
            - Total Expenses: ${totalExpense}
            - Balance: ${totalBalance}
            - Expense Categories: ${Object.entries(byCategory).map(([category,amount])=>`${category}:${amount}`).join(", ")}
            - Income Categories: ${Object.entries(byCategoryInc).map(([category,amount])=>`${category}:${amount}`).join(", ")}
            `
          }
        ]
      }
    ]
  };
  
  try {
    const response = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (data) {
      let text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response received";
      setAiInsights(JSON.parse(text));
    }
  } catch (error) {
    console.error("Error fetching AI content:", error);
  }
};

  const handleBudgetChange = (e) => {
    const value = Number(e.target.value);
    setBudget(value);
  };
  const handleCheck = () => {
    if (budget > 0) {
      setConfirmedBudget(budget);
      localStorage.setItem("defaultBudget", budget);
    } else {
      setConfirmedBudget(5000);
      localStorage.setItem("defaultBudget", 5000);
    }
    setEdit(false);
  };
  const handleCross = () => {
    setEdit(false);
    setBudget(localStorage.getItem("defaultBudget", budget));
  };
  const progressPercent =
    Math.round((monthlyExpenses / confirmedBudget) * 10000) / 100;
    
  // sending budget alert
  const sendBudgetAlertEmail = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/auth/sendEmail`,
        {
          to: email,
          userName: user?.fullName || "User",
          data: {
            percentageUsed: `${progressPercent}%`,
            budgetAmount: confirmedBudget,
            totalExpenses: monthlyExpenses,
          },
        }
      );
    } catch (error) {
      console.error("Failed to send budget alert email", error);
    }
  };
  useEffect(() => {
    if (progressPercent >= 80) {
      sendBudgetAlertEmail();
    }
  }, [progressPercent, email, confirmedBudget, monthlyExpenses]);

  return (
    <div className="mainContent">
      <div className="topContent">
        <div className="details" style={{ backgroundColor: "#d4d5f980" }}>
          <div className="detailsLogo" style={{ background: "#8541fc" }}>
            <FaCoins />
          </div>
          <div>
            <p>Total Balance</p>
            <h2>Rs. {totalBalance}</h2>
          </div>
        </div>
        <div className="details" style={{ backgroundColor: "#f6cefb80" }}>
          <div className="detailsLogo" style={{ background: "#ff5855" }}>
            <FaMoneyBillTrendUp />
          </div>
          <div>
            <p>Total Income</p>
            <h2>Rs. {totalIncome}</h2>
          </div>
        </div>
        <div className="details">
          <div className="detailsLogo" style={{ background: "#ff2630" }}>
            <FaMoneyBillTransfer />
          </div>
          <div>
            <p>Total Expenses</p>
            <h2>Rs. {totalExpense}</h2>
          </div>
        </div>
      </div>

      {/* monthly budget */}
      <div className="monthlyBudget">
        <h3>
          Monthly Budget{" "}
          <span style={{ color: "#15936f" }}>
            {months[new Date().getMonth()]}
          </span>
        </h3>
        <div className="setBudget">
          {edit ? (
            <div className="budgetInp">
              <input
                type="number"
                name="budget"
                value={budget}
                onChange={handleBudgetChange}
              />
              <FaCheck color="green" onClick={handleCheck} />
              <RxCross2 color="red" onClick={handleCross} />
            </div>
          ) : (
            <p>
              ₹{monthlyExpenses} of ₹{confirmedBudget} spent{" "}
              <MdOutlineEdit size={20} onClick={() => setEdit(!edit)} />
            </p>
          )}
        </div>
        <div className="progressBar">
          <div
            className="progress"
            style={{
              width: `${progressPercent}%`,
              background:
                progressPercent >= 80? "linear-gradient(90deg, #ff6b6b, #c0392b)": "linear-gradient(90deg, #fcd34d, #f59e0b)",
            }}
          ></div>
        </div>
        <span>{progressPercent}% used</span>
      </div>

      <div className="recentTransactions">
        <div className="transacPieChart">
          <div className="heading">
            <h3 style={{ marginBottom: "30px" }}>Financial Overview</h3>
          </div>
          <TransacPieChart
            totalIncome={totalIncome}
            totalBalance={totalBalance}
            totalExpense={totalExpense}
          />
        </div>
        <div className="transactionList">
          <div className="heading">
            <h3>Latest Transaction</h3>
          </div>
          <div className="list">
            {loading && <div>Loading...</div>}
            {getNDaysData().map((transaction) => {
              return (
                <div className="transaction">
                  <div className="transDetails">
                    <div className="icon">{transaction.icon}</div>
                    <div>
                      <h4 className="name">{transaction.category}</h4>
                      <div className="date">
                        {moment(transaction.date).format("Do MMM YYYY")}
                      </div>
                    </div>
                  </div>
                  <div
                    className="value"
                    style={{
                      background:
                        transaction.incomeOrExpense === "Income"? "#bbffbb": "#f18e8e61",
                      color:
                        transaction.incomeOrExpense === "Income"? "green": "#fa0000",
                    }}
                  >
                    {transaction.incomeOrExpense === "Income" ? (
                      <>+₹{transaction.amount} <HiMiniArrowTrendingUp />
                      </>
                    ) : (
                      <>
                        -₹{transaction.amount}
                        <HiMiniArrowTrendingDown />
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* expenses last 7 days */}
      <div className=" expenses">
        <h3>Last Inserted Data</h3>
        <div className="recentTransactions" style={{marginLeft:'0'}}>
          <div className="transacPieChart" style={{width:'550px',padding:'10px',background:'#e7f0f1a3'}}>
            <div className="heading">
              <h3>Expenses</h3>
              <NavLink to="/dashboard/expense" className="seeAll">
                See All
              </NavLink>
            </div>
            
            <TransExpenseChart expense={getNDaysData().filter(({ incomeOrExpense }) => incomeOrExpense === "Expense")}/>
          </div>
          <div style={{borderLeft:'1px solid #a99c9c'}}></div>
          <div className="transacPieChart" style={{width:'550px',padding:'10px',background:'#e7f0f1a3'}}>
            <div className="heading">
              <h3>Income</h3>
              <NavLink to="/dashboard/expense" className="seeAll">
                See All
              </NavLink>
            </div>
            <TransRingChart income={getNDaysData().filter(({ incomeOrExpense }) => incomeOrExpense === "Income")}/>
          </div>
        </div>
      </div>
    </div>
  );
};
