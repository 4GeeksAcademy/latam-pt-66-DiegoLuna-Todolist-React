import React, { useState } from "react";

const Home = () => {

    const [inputValue, setInputValue] = useState("");

    const [todos, setTodos] = useState([]);

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && inputValue.trim() !== "") {
            setTodos([...todos, inputValue.trim()]);
            setInputValue("");
        }
    };

    const handleDelete = (currentIndex) => {
        setTodos(todos.filter((todo, index) => index !== currentIndex));
    };

    return (
        <div className="container mt-5 text-center">
            <h1 className="todo-header">Todos</h1>
            <div className="todo-card shadow-sm mx-auto">
                <ul className="list-group list-group-flush text-start">
                    
                    <li className="list-group-item p-0">
                        <input
                            type="text"
                            className="form-control border-0 px-4 py-3"
                            placeholder="What needs to be done?"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                    </li>
                    
                    {todos.map((todo, index) => (
                        <li key={index} className="list-group-item d-flex justify-content-between align-items-center todo-item px-4 py-2">
                            {todo}
                            <i
                                className="fas fa-times text-danger delete-icon"
                                onClick={() => handleDelete(index)}
                            ></i>
                        </li>
                    ))}
                    
                    <li className="list-group-item todo-footer text-muted small px-3 py-2">
                        {todos.length === 0 
                            ? "There are not to do, add to do" 
                            : `${todos.length} item${todos.length !== 1 ? 's' : ''} left`}
                    </li>
                    
                </ul>
            </div>
        </div>
    );
};

export default Home;