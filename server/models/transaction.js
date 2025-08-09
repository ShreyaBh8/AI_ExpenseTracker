const mongoose=require('mongoose')

const transactionSchema = new mongoose.Schema({
    email:{
        type: String,
        required:true
    }, 
    icon:{
        type:String
    },
    category:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        required:true,
        min:0
    },
    incomeOrExpense: {
        type: String,
        enum: ["Income", "Expense"]
    },
    date: {
        type: Date,
        required: true
    }

}, { timestamps: true })

const Transaction= new mongoose.model("Transaction", transactionSchema)
module.exports = Transaction