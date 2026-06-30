import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import Container from "./components/Container";
import "./App.css";
import { useState } from "react";

function App() {
  const initialTodoItems = [
    {
      name: "Buy Milk",
      dueDate: "4/10/2023",
    },
    {
      name: "Go to College",
      dueDate: "4/10/2023",
    },
    {
      name: "Like this video",
      dueDate: "right now",
    },
  ];

  const [todoItems, setTodoItems] = useState(initialTodoItems);
  const handleNewItem = (itemName, itemDueDate) => {
    console.log(`New Item Added ${itemName} Date:${itemDueDate}`);
  };
  return (
    <Container>
      <center className="todo-container">
        <AppName />
        <AddTodo onNewItem={handleNewItem} />
        <TodoItems todoItems={todoItems}></TodoItems>
      </center>
    </Container>
  );
}

export default App;
