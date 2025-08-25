
const express = require("express")
const { getAllTodo, addTodo, deleteTodo } = require("../controller/todo")
const route = express.Router()

route.get("/todos", getAllTodo),
route.post("/todos", addTodo),
route.delete("/todos", deleteTodo)

module.exports = route