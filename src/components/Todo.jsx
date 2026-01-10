import React, { useState } from "react";
import TodoItem from "./Todoitem";

const Todo = () => {
    const [task, setTask] = useState("")
    const [todos, setTodos] = useState([]);

    const handleInput = (e) => {
        setTask(e.target.value)
    }

    const addTask = () => {
        if (task.trim() === "")
            return;
        setTodos([...todos, { text: task, completed: false }]);
        setTask("")
    }

    const deleteTask = (index) => {
        const updatedTodos = todos.filter((_, i) => i !== index);
        setTodos(updatedTodos)
    }

    const toggleComplete = (index) => {
        const updatedTodos = [...todos];
        updatedTodos[index].completed = !updatedTodos[index].completed;
        setTodos(updatedTodos)
    }


    return (
        <>

            <div>
                <h1 className="fw-bolder text-light ">Todo List</h1>
                <div className="d-flex gap-2">

                    <input type="text" placeholder="Add Your Task " value={task} onChange={handleInput} />

                    <button className="bg-primary text-white" onClick={addTask}>Add Task</button>
                </div>
                <p className="text-warning" >Fill Task Details</p>
                <div className="bg-white shadow-lg p-3 mt-3  ">
                    <fieldset>
                        <legend className="fs-6 text-danger-emphasis">
                            List Of Tasks
                        </legend>

                        {todos.map((todo, index) => (
                            <TodoItem
                                key={index}
                                text={todo.test}
                                completed={todo.completed}
                                onDelete={() => deleteTask(index)}
                                onToggle={() => toggleComplete(index)}
                            />
                        ))}

                    </fieldset>
                </div>
            </div>
        </>
    );
};

export default Todo;