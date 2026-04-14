import { useState } from "react";

function ToDoInput({handleAddTodos, todoValue, setTodoValue}){

    return(
        <header>
            <input value = {todoValue} onChange = {(e) => {
                setTodoValue(e.target.value)
            }}placeholder="Enter to do..."></input>
            <button onClick={() => {
                handleAddTodos(todoValue)
                setTodoValue('')
            }}>Add</button>
        </header>
    );
}

export default ToDoInput


