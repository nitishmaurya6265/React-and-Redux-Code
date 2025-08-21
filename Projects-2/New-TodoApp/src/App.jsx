import React from 'react';
import Todoitems from './Components/Todoitems';
import Input from './Components/Input';
import './App.css'
import ContextProvider from './store/Todoitem-store';
import "bootstrap/dist/css/bootstrap.min.css"
export default function App() {
  return (
    <ContextProvider>
    <center>
      <h1>Todo App</h1>
      <Input></Input>
      <Todoitems></Todoitems>
    </center>
    </ContextProvider>
  );
}
