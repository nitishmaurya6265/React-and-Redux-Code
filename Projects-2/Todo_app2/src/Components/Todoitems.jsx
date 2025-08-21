
import React, { useContext } from 'react';
import Todoitem from './Todoitem';
import { TodoItemContext } from '../store/Todoitem-store';
export default function Todoitems({deleteItem}) {
  
  const {todoitems}=useContext(TodoItemContext)
  return (
   <>
   {
    todoitems.map((item,index)=>  <Todoitem key={index}  deleteItem={deleteItem} name={item.name} dueDate={item.dueDate}></Todoitem>)
   }
  
   </>
  );
}
