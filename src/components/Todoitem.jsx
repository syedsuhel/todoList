import React from "react";

const TodoItem = ({text, completed, onDelete, onToggle}) => {
    const handleDelete=(e)=>{
        e.stopPropagation();
        onDelete();
    }
    
    return(
        <div className="d-flex align-items-center justify-content-between ">
        <label onClick={onToggle} style={{textDecoration:completed ? "line-through":"none",cursor:"pointer"}}>{text}</label>
        <div onClick={handleDelete} style={{cursor:"pointer"}}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-x-lg" viewBox="0 0 16 16">
                <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
            </svg>
        </div>
    </div>
    )
}

export default TodoItem