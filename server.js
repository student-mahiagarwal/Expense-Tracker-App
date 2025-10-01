const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const dotenv = require('dotenv')
const colors = require('colors')
const connectDb = require('./config/connectDb')
const userRoutes = require("./routes/userRoutes")
const transectionRoutes = require("./routes/transectionRoutes");

dotenv.config();

//database connect

connectDb();
// rest object
const app = express();

// middlewares
app.use(morgan('dev'));
app.use(express.json());
app.use(cors());

//routes
app.use('/api/v1/user', userRoutes);

app.use('/api/v1/transections', transectionRoutes)

app.use("/", (req, res)=> {
    res.send("hello   asdasdasdasdasdasdasd asd");
})


//port
const PORT = 8080 || process.env.PORT;

//listen server
app.listen(PORT , () => {
    console.log(`server is running on port ${PORT}`);
}); 
