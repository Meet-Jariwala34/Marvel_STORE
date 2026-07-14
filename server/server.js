require('dotenv').config();
const app = require('./app');
const connectDb = require('./configs/db');

const PORT = process.env.PORT;

connectDb();

app.listen(PORT, ()=>{
    console.log(`The Server is listing on port ${PORT} ... 🛫`);
})
