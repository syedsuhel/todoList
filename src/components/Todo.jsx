import React from "react";
import TodoItem from "./Todoitem";
const Todo = () => {
    return (
        <>

            <div className="">
                <h1 className="fw-bolder text-light ">Todo List</h1>
                <div className="d-flex gap-2">
                    <div>
                        <input type="text" name="" id="" placeholder="Add Your Task " />
                    </div>
                    <button className="bg-primary text-white">Add Task</button>
                </div>
                <p className="text-warning" >Fill Task Details</p>
                <div className="bg-white shadow-lg p-3  ">
                    <fieldset className="">
                        <legend className="fs-6 text-danger-emphasis"> List Of Tasks</legend>
                        {/* {list start here} */}
                        <TodoItem/>
                        {/* {list end here} */}
                    </fieldset>
                </div>
            </div>
        </>
    )
};

export default Todo