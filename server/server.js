require('dotenv').config();
const express=require('express')
const cors=require('cors')
const connectDb=require('./db/conn')
const authRoutes=require('./routes/authroutes')
const app=express()

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true, 
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
}))
app.use(express.json())
app.use("/api/auth",authRoutes)

const PORT = process.env.PORT || 3000;
connectDb().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running at port: ${PORT}`);
    });
});
