const mongoose = require('mongoose');
const { Pool } = require('pg');

const connectDb = async () => {
    try {
        console.log('🔄 Connecting to Postgres...');
        
        // HARDCODED CREDENTIALS - FOR TESTING ONLY
        const pool = new Pool({
            user: "marvel",
            password: "marvel123",
            host: "postgres", 
            port: 5432,
            database: "marvel"
        }); 
        
        const res = await pool.query('SELECT NOW()');
        console.log(`✅ POSTGRES CONNECTED! Timestamp: ${res.rows[0].now}`);

        console.log('🔄 Connecting to MONGO...');
        
        // HARDCODED CREDENTIALS - FOR TESTING ONLY
        await mongoose.connect("mongodb://marvel:marvel123@mongo:27017/marvel?authSource=admin");
        
        console.log('✅ MONGO CONNECTED!');

    } catch (error) {
        console.log(`❌ Database Error: ${error}`);
    }
}

module.exports = connectDb;