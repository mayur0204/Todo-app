const API_URL = "http://localhost:5000/api/todos";

function App() {
    const [todos, setTodos] = React.useState([]);
    const [text, setText] = React.useState("");

    React.useEffect(() => {
        fetch(API_URL)
            .then(res => res.json())
            .then(data => setTodos(data))
            .catch(err => console.error("error loading todos:", err));
    }, []);

    const addTodo = () => {
        if (text.trim() === "") return;

        fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text })
        })
        .then(res => res.json())
        .then(newTodo => {
            setTodos([...todos, newTodo]);
            setText("");
        })
        .catch(err => console.error("error adding todo:", err));
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") addTodo();
    };

    return (
        <div className="container">
            <h1>Todo App</h1>

            <div className="input-area">
                <input
                    type="text"
                    id="todo-input"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <button id="add-btn" onClick={addTodo}>Add</button>
            </div>

            <ul id="todo-list">
                {todos.map(todo => (
                    <li key={todo.id} className="todo-item">
                        {todo.text}
                    </li>
                ))}
            </ul>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);