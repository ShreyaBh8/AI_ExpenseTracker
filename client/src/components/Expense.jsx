import {AreaChart,Area,XAxis,YAxis,CartesianGrid,Legend,ResponsiveContainer} from "recharts";
import { HiMiniArrowTrendingDown } from "react-icons/hi2";
import { RiDownloadLine } from "react-icons/ri";
import { useOutletContext } from 'react-router-dom';
import { useEffect, useState } from "react";
import EmojiPicker from 'emoji-picker-react';
import axios from "axios";
import { useUser } from "@clerk/clerk-react";
import moment from 'moment';
import * as XLSX from 'xlsx';
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaEdit } from "react-icons/fa";

export const Expense = () => {
  const { user } = useUser();
  const email = user?.primaryEmailAddress?.emailAddress;
  const { transaction } = useOutletContext();
  const [ExpenseData,setExpenseData]=useState([]);
  const [graphData,setGraphdata]=useState([])
  const [emojiPicker,setEmojiPicker]=useState(false)
  const [popUp,setPopUp]=useState(false)
  const [popUp2,setPopUp2]=useState(false)
  const [inputVal,setInputVal]=useState("")
  const [deleteEdit,setDeleteEdit]=useState("")
  const [masterData,setMasterData]=useState([])
  const [formData,setFormData]=useState({email:email,icon:"🧑‍💻",category:"",amount:"",date:"",incomeOrExpense:"Expense"})

  useEffect(()=>{
    const expenseOnly=transaction.filter((tr) => tr.incomeOrExpense === "Expense")
    setExpenseData(expenseOnly)
    setGraphdata(expenseOnly)
    setMasterData(expenseOnly)
  },[transaction])
  const searchData = ExpenseData.filter((temp) => temp.category.toLowerCase().includes(inputVal.toLowerCase()))
  const data = graphData.sort((a,b)=>new Date(a.date)- new Date(b.date)).map((inc) => ({
        date:moment(inc.date).format('Do MMM YYYY'),
        amount: inc.amount,
    }))

  const onEmojiCLick = (emojiData) => {
    setFormData((prev) => ({ ...prev, icon: emojiData.emoji }));
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit=async(e)=>{
    e.preventDefault()
    let res;
    try {
      console.log(formData);
      if(popUp){
        const URL = `${import.meta.env.VITE_APP_BACKEND_URL}/api/auth/addTransaction`;
        res = await axios.post(URL, formData);
      }
      else if(popUp2){
        const URL = `${import.meta.env.VITE_APP_BACKEND_URL}/api/auth/editTransaction`;
        res = await axios.post(URL, {_id:deleteEdit,updatedData: formData});
      }
      if (res.data.success){
        setExpenseData((prev) => {
          const updated = [...prev, res.data.data];
          return updated.sort((a, b) => new Date(b.date) - new Date(a.date));
        });
        setMasterData((prev) => {
          const updated = [...prev, res.data.data];
          return updated.sort((a, b) => new Date(b.date) - new Date(a.date));
        });
        setGraphdata((prev) => [...prev, res.data.data])
        setFormData({email:email,icon:"🧑‍💻",category:"",amount:"",date:"",incomeOrExpense:"Expense"})
        setPopUp(false)
        setPopUp2(false)
        setDeleteEdit("")
      } 
    } catch (error) {
      console.log(error);
    }
  }
     const handleXlsx = () => {
      const formattedData = incomeData.map((tr,index) => ({
        No: index+1,
        Category: tr.category,
        Amount: tr.amount,
        Date: moment(tr.date).format("YYYY-MM-DD"),
        Type: tr.incomeOrExpense,
      }));
    
      const worksheet = XLSX.utils.json_to_sheet(formattedData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Income Data");
    
      XLSX.writeFile(workbook, "income_data.xlsx");
    };
    const handleData=(value)=>{
      let filtered;
      if(value=="All"){
        filtered=masterData.filter((tr)=>tr.incomeOrExpense==="Expense").sort((a, b) => new Date(b.date) - new Date(a.date))
      }
      else if (value == "12m") {
        filtered = masterData.filter((tr) =>moment(tr.date).isAfter(moment().subtract(12, 'months')));
      }
      else if(value=="3m"){
        filtered = masterData.filter((tr) =>moment(tr.date).isAfter(moment().subtract(3, 'months')));
      }
      else{
        filtered = masterData.filter((tr) =>moment(tr.date).isAfter(moment().subtract(Number(value), 'days')));
      }
      setExpenseData(filtered)
      setGraphdata(filtered)
    }
  const handleDeleteEdit=(id)=>{
    deleteEdit==""?setDeleteEdit(id):setDeleteEdit("")
  }
  const handleDelete=async()=>{
    try {
      const URL = `${import.meta.env.VITE_APP_BACKEND_URL}/api/auth/deleteTransaction`;
      const res = await axios.post(URL, { id:deleteEdit });
      if (res.data.success){
        const filtered= masterData.filter((tr) => tr._id !== deleteEdit);
        setMasterData(filtered)
        setExpenseData(filtered)
        setGraphdata(filtered)
        setDeleteEdit("")
      }
    } catch (error) {
      console.log(error);
    }
  }
  const handleEdit=()=>{
    setPopUp2(!popUp2)
  }
  return (
    <div className="Incomes">
      <div className="incomeGraph">
        <div className="GraphTitle">
          <div className="Heading">
            <h2>Expense Overview</h2>
            <p>
              Track your spending habits and improve your financial management
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <select
              name="data"
              className="daysdata"
              onClick={(e) => handleData(e.target.value)}
            >
              <option value="All">All</option>
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="3m">Last 3 months</option>
              <option value="12m">This year</option>
            </select>
            <button onClick={() => setPopUp(!popUp)}>
              <a href="#popup1">+ Add Expense</a>
            </button>
          </div>
          {/* pop up */}
          {(popUp || popUp2) && (
            <div id="popup1" class="overlay">
              <div class="popup">
                <h2 style={{ marginBottom: "30px" }}>
                  {popUp2 ? "Edit Expense" : "Add Expense"}
                </h2>
                <a class="close" href="#" onClick={() => setPopUp(false)}>
                  &times;
                </a>
                <div class="content">
                  <form onSubmit={handleSubmit}>
                    <div>
                      <input
                        type="text"
                        name="icon"
                        className="formIcon"
                        value={formData.icon}
                        readOnly
                      />
                      <span onClick={() => setEmojiPicker(!emojiPicker)}>
                        Change Icon
                      </span>
                      {emojiPicker && (
                        <div className="emojiPicker">
                          <EmojiPicker
                            onEmojiClick={onEmojiCLick}
                            style={{ height: "365px", width: "295px" }}
                            className="customEmojiPicker"
                          />
                        </div>
                      )}
                    </div>
                    <div>
                      Expense Category{" "}
                      <input
                        type="text"
                        name="category"
                        placeholder="Food, Groceries etc."
                        value={formData.category}
                        onChange={handleChange}
                        autoComplete="off"
                        required
                      />
                    </div>
                    <div>
                      Amount{" "}
                      <input
                        type="text"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        autoComplete="off"
                        required
                      />
                    </div>
                    <div>
                      Date{" "}
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        autoComplete="off"
                        required
                      />
                    </div>
                    <button>{popUp2 ? "Edit" : "Add"}</button>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
        {/* line graph */}
        <div style={{ width: "100%", height: 220 }}>
          <ResponsiveContainer>
            <AreaChart data={data} margin={{ top: 10, right: 30 }}>
              <defs>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF4D4F" stopOpacity={0.8} />{" "}
                  <stop offset="95%" stopColor="#FF4D4F" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fontSize: "12px" }} />
              <YAxis tick={{ fontSize: "13px" }} />
              <Legend />
              <Area
                type="linear"
                dataKey="amount"
                stroke="#FF4D4F"
                fill="url(#colorExpense)"
                strokeWidth={3}
                dot
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="incomeList">
       
          <div className="Heading">
            <input
              className="search"
              type="search"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Search..."
            />
            <div style={{ display: "flex", gap: "7px" }}>
              {deleteEdit && (
                <>
                  <button style={{ background: "none" }} onClick={handleDelete}>
                    <RiDeleteBin6Line color="red" size={20} />
                  </button>
                  <button style={{ background: "none" }} onClick={handleEdit}>
                    <a href="#popup1">
                      <FaEdit color="purple" size={20} />
                    </a>
                  </button>
                </>
              )}
              <button onClick={handleXlsx}>
                <RiDownloadLine /> DownLoad
              </button>
            </div>
        </div>
        <div className="incomedata">
          {searchData.map((transaction) => {
            return (
              <div className="transaction" style={{ margin: "10px" }} onClick={()=>handleDeleteEdit(transaction._id)}>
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
                  style={{ background: "#f18e8e61", color: "#fa0000" }}
                >
                  -₹{transaction.amount} <HiMiniArrowTrendingDown />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
