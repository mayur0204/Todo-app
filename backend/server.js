const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let todos = [];

app.get('/api/todos', (req, res) => {
    res.json(todos);
});

app.post('/api/todos', (req, res) => {
    const newTodo = {
        id: Date.now(),
        text: req.body.text
    };
    todos.push(newTodo);
    res.json(newTodo);
});

app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});
