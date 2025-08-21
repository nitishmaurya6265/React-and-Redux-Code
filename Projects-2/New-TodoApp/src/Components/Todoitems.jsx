import React, { useContext } from 'react';
import Todoitem from './Todoitem';
import {listitemContext} from "../store/Todoitem-store"
export default function Todoitems() {

   const {fooditem}=useContext(listitemContext)
  return (
    <div>

      {
     
        fooditem.map((item)=>(< Todoitem key={item.name} name={item.name} date={item.duedate}/>))
      }
      
    </div>
  );
}
