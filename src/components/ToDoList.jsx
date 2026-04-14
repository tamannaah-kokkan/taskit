import ToDoCard from "./ToDoCard";

export default function ToDoList({todos, handleDeleteTodo, handleEditTodo}) {
    
  return <ul>
    {todos.map((todo, todoIndex) => {
        return (
        <ToDoCard handleEditTodo = {handleEditTodo} handleDeleteTodo = {handleDeleteTodo} index = {todoIndex} key={todoIndex}>
            <p>{todo}</p>
        </ToDoCard>)
    })}
  </ul>;
}