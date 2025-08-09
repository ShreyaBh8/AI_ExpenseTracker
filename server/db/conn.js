const mongoose = require('mongoose');
const URI = process.env.MONGO_DB_URI;

const connectDb = async () => {
    try {
        await mongoose.connect(URI); 
        console.log('Connection successful!');
    } catch (e) {
        console.error('Database connection failed',e.message);
    }
};

module.exports = connectDb;
