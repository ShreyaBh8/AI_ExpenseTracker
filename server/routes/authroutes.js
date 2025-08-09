const express = require('express');
const { Resend } = require('resend');
const resend = new Resend(process.env.RESEND_API_KEY);
const Transaction = require('../models/transaction');
const router = express.Router();
const getBudgetAlertEmailHtml=require('../emails/budgetAlert');
const  getMonthlyReportEmailHtml=require('../emails/monthlyReport')

//add income
router.post('/addTransaction',async(req,res)=>{
    try {
        const {email, icon, category, amount,date, incomeOrExpense}=req.body
        if(amount<0){
            return res.status(400).json({message: "Amount cannot be less than 0!",success: false});
        }
        const newTransaction = new Transaction({
            email, icon, category, amount,date, incomeOrExpense
        });
        await newTransaction.save();
        return res.status(201).json({message: "Transaction added successfully",data: newTransaction,success: true});

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
})
//fetch incomes by email
router.post("/getTransactionData",async(req,res)=>{
    try {
        const {email}=req.body
        const transactionData = await Transaction.find({email}).sort({ date: -1 }) .lean();

        return res.status(200).json({
            data: transactionData,
            success: true
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({error:"Internal server error"})
    }
})

router.post('/sendEmail', async (req, res) => {
  const { to, userName, data } = req.body;
  const html = getBudgetAlertEmailHtml({userName,percentageUsed: data.percentageUsed,budgetAmount: data.budgetAmount,totalExpenses: data.totalExpenses,});

  try {
    const { data: emailData, error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>',
      to: [to],
      subject: '🚨 Budget Alert',
      html,
    });

    res.status(200).json({ message: "Email sent!", data: emailData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal error" });
  }
});
router.post('/sendEmailMonthly', async (req, res) => {
  const { to,userName,totalIncome ,totalExpenses,balance,expensesByCategory,aiInsights } = req.body;
  const html = getMonthlyReportEmailHtml({userName ,totalIncome ,totalExpenses,balance,expensesByCategory,aiInsights});

  try {
    const { data: emailData, error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>',
      to: [to],
      subject: '📊 Monthly Report',
      html,
    });
    res.status(200).json({ message: "Email sent!", data: emailData });
  } catch (err) {
    res.status(500).json({ message: "Internal error" });
  }
});

router.post('/deleteTransaction',async(req,res)=>{
  const{id}=req.body
  try {
   await Transaction.deleteOne({_id:id})
    res.json({ success: true});
   }
  catch (error) {
    res.status(500).json({ message: "Internal error" });
  }
})
router.post('/editTransaction',async(req,res)=>{
  const{_id,updatedData}=req.body
  try {
   if(updatedData.amount<0){
      return res.status(400).json({message: "Amount cannot be less than 0!",success: false});
    }
    const updated=await Transaction.findByIdAndUpdate(_id,updatedData,{new:true})
    res.json({ success: true,data:updated});
  }
  catch (error) {
    res.status(500).json({ message: "Internal error" });
  }
})

module.exports = router;
