import React, { useContext } from 'react';
import { TodoItemContext } from '../store/Todoitem-store';
export default function Welcome() {
  const {todoitems}=useContext(TodoItemContext)

  return (
    
     todoitems.length===0 && <h1>Enjoy your life</h1>
    
  );
}

