
import Input from "./Components/Input";
import Todoitems from "./Components/Todoitems";
import Welcome from "./Components/Welcome";
// import { useState } from "react";
import TodoItemContextProvider  from "./store/Todoitem-store";


export default function App() {
  // const [todoitems, settodoitems] = useState([]);

  
  return (
    
    <TodoItemContextProvider>
      <center>
        <h1>TODO APP</h1>
        <Input></Input>
        <Welcome></Welcome>
        <Todoitems></Todoitems>
      </center>
      </TodoItemContextProvider>

  );
}
