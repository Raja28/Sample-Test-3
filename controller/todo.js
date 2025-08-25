

let db = []

exports.getAllTodo = async (req, res) => {
    try {

        if (db.length() === 0) {
            return res.status(404).json({
                success: false,
                message: "No todo found"
            })
        }

        res.status(200).json({
            success: true,
            message: "fetched todos",
            todo: db
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}

exports.addTodo = async (req, res) => {
    try {
        const { todo } = req.body
        if (Object.keys(todo) !== 1) {
            return res.status(400).json({
                success: false,
                message: "Invalid data"
            })
        }

        db.push(todo)

        return res.status(200).json({
            success: true,
            message: "Todo add successfuly",
            todo: todo
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}

exports.deleteTodo = async (req, res) => {
    try {
        const { id } = req.body

        if (!id) {
            return res.status(404).json({
                success: false,
                message: "todo id required"
            })
        }

        // const todo = db.filter(todo => todo.id === id)
        const index = db.indexOf(todo => todo.id == id)

        if (!index) {
            return res.status(404).json({
                success: false,
                message: "todo not available"
            })
        }

        const todo = db.filter(todo => todo.id !== id)
        db = [...todo]

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}