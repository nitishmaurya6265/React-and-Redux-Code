import React, { useState } from 'react';
import Container from './Components/Container';
import Input from './Components/Input';
export default function App() {

  let [weight,setweight]= useState()
  let [height,setheight]=useState()

  let [bmi,setbmi]=useState()
  let [mess,setmess]=useState()

 let onChangehandler=(event)=>{
      console.log(event.target.value)
      setweight(event.target.value)
  }
  let onChandler=(event)=>{
    console.log(event.target.value)
    setheight(event.target.value)
  }

  
  const onClickhandler=(event)=>{
    var sum =(weight/(height*height))
    setbmi(Math.round(sum))

    if(bmi<18.5){
      setmess('You are Underweight')

    }
    else if(bmi>=18.5 || bmi<=25)
    {
      setmess('You are Normal')
    }
    else{
      setmess('You are Overweight')
    }
  }

  return (
    <>
    <Container>
      <h2>Calculate Your BMI</h2>
      <Input
      onChangehandler={onChangehandler}
      onChandler={onChandler}
      onClickhandler={onClickhandler} 
      >
      
      </Input>
      <h3>Your BMI is:{bmi}<br></br>{mess}</h3>
     
    </Container>

    <h3>{}</h3>
    </>
  );
}
