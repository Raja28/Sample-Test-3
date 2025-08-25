const express = require("express")
const app = express()
const cors = require("cors")
PORT = process.env.PORT
app.use(cors)

const todoRoute = require("./routes/todoRoutes")

app.use("/", todoRoute)

app.listen(PORT, () => {
    console.log("Server running on port", PORT)
})