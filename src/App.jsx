
import { useEffect, useState } from 'react';
import './App.css'
import ToDoInput from './components/ToDoInput'
import ToDoList from './components/ToDoList'

function App() {


      const [todos, setTodos] = useState(() => {
        const savedTodos = localStorage.getItem("todos");
        return savedTodos ? JSON.parse(savedTodos) : []
      });
      const[todoValue,setTodoValue] = useState();

      useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);

      function handleAddTodos(newTodo){

        const newTodoList = [...todos,newTodo]
        setTodos(newTodoList)
        
      }

      function handleDeleteTodo(index){
        const newTodoList = todos.filter((todo,todoIndex) => {return todoIndex !== index})
        setTodos(newTodoList)
      }

      function handleEditTodo(index){
        const valueToBeEdited = todos[index]//capturing the value of the todo to edit it by accesing it using the index value.
        setTodoValue(valueToBeEdited)
        handleDeleteTodo(index)
      }

  return (
    <>
      <ToDoInput handleAddTodos={handleAddTodos} todoValue={todoValue} setTodoValue={setTodoValue}></ToDoInput>
      <ToDoList todos={todos} handleDeleteTodo={handleDeleteTodo} handleEditTodo={handleEditTodo}></ToDoList>
    </>
  )
}

export default App
