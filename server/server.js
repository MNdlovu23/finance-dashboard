require("dotenv").config()
const express = require("express")
const cors = require("cors")
const errorHandler = require("./middleware/errorHandler")
const transactionRoutes = require("./routes/transactions")

const app = express()

//Middleware
app.use(cors())
app.use(express.json())

//Routes 
app.use("/api/transactions", transactionRoutes)

//Health Check 
app.get("/api/health", (req, res) => {
    res.json({status: "ok"})
})

app.use(errorHandler)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)

})

