import React, { useState } from 'react';
import './App.css'
import Input from './Components/Input';
import Button from './Components/Button';
export default function App() {
  let button =[
    'C',
    '1'
    ,'2',
    '+'
    ,'3'
    ,'4'
    ,'-'
    ,'5'
    ,'6'
    ,'*'
    ,'7'
    ,'8'
    ,'/'
    ,'='
    ,'9'
    ,'0'
    ,'.'
  ]
  const [display,setdisplay]=useState('')

  const clickhandler=(event)=>{
    let val=(event.target.innerHTML)
    if(val=== 'C'){
      setdisplay('')
    }
    else if(val === '='){
      let result=eval(display)
      setdisplay(result)

    }
    else{
      let dis=display+val;
      setdisplay(dis)
    }
    
    
  }

  return (
    <div className='Container'>
      <h1>Calculator</h1>
      <Input 
      btn={display}

      ></Input>
      <Button button={button}
      clickhandler={clickhandler}
      
      ></Button>

    </div>
  );
}
