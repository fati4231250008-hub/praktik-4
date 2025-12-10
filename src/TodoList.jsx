import React, { useState } from 'react';
import './TodoList.css';

const TodoList = () => {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [filter, setFilter] = useState('all'); // all, active, completed

    // Add new todo
    const addTodo = () => {
        if (inputValue.trim() === '') {
            alert('Todo tidak boleh kosong!');
            return;
        }

        const newTodo = {
            id: Date.now(),
            text: inputValue.trim(),
            completed: false,
            createdAt: new Date().toLocaleString()
        };

        setTodos(prevTodos => [...prevTodos, newTodo]);
        setInputValue('');
    };

    // Delete todo
    const deleteTodo = (id) => {
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    };

    // Toggle complete status
    const toggleComplete = (id) => {
        setTodos(prevTodos =>
            prevTodos.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    // Filter todos based on current filter
    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true; // 'all'
    });

    // Statistics
    const totalTodos = todos.length;
    const activeTodos = todos.filter(todo => !todo.completed).length;
    const completedTodos = todos.filter(todo => todo.completed).length;

    // Handle Enter key press
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    };

    // Clear all completed todos
    const clearCompleted = () => {
        setTodos(prevTodos => prevTodos.filter(todo => !todo.completed));
    };

    return (
        <div className="todo-container">
            <h2>Todo List App</h2>
            
            {/* Add Todo Section */}
            <div className="add-todo-section">
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Masukkan todo baru..."
                    className="todo-input"
                />
                <button onClick={addTodo} className="add-btn">
                    Tambah
                </button>
            </div>

            {/* Filter Section */}
            <div className="filter-section">
                <button
                    onClick={() => setFilter('all')}
                    className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                >
                    All
                </button>
                <button
                    onClick={() => setFilter('active')}
                    className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                >
                    Active
                </button>
                <button
                    onClick={() => setFilter('completed')}
                    className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                >
                    Completed
                </button>
            </div>

            {/* Statistics */}
            <div className="statistics">
                <div className="stat-item">
                    <span className="stat-label">Total:</span>
                    <span className="stat-value">{totalTodos}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Active:</span>
                    <span className="stat-value">{activeTodos}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Completed:</span>
                    <span className="stat-value">{completedTodos}</span>
                </div>
            </div>

            {/* Clear Completed Button */}
            {completedTodos > 0 && (
                <button onClick={clearCompleted} className="clear-completed-btn">
                    Clear Completed ({completedTodos})
                </button>
            )}

            {/* Todo List */}
            <div className="todo-list">
                {filteredTodos.length === 0 ? (
                    <div className="no-todos">
                        <p>
                            {filter === 'all' 
                                ? 'Belum ada todo. Tambah todo baru!' 
                                : filter === 'active' 
                                ? 'Tidak ada todo aktif' 
                                : 'Tidak ada todo yang selesai'}
                        </p>
                    </div>
                ) : (
                    filteredTodos.map(todo => (
                        <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                            <div className="todo-content">
                                <input
                                    type="checkbox"
                                    checked={todo.completed}
                                    onChange={() => toggleComplete(todo.id)}
                                    className="todo-checkbox"
                                />
                                <span className="todo-text">{todo.text}</span>
                                <small className="todo-date">{todo.createdAt}</small>
                            </div>
                            <button
                                onClick={() => deleteTodo(todo.id)}
                                className="delete-todo-btn"
                            >
                                Hapus
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TodoList;