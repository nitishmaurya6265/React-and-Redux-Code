import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'
import Appname from './Components/Appname';
import Items from './Components/Items';
import Nullmessage from './Components/Nullmessage';
import Container from './Components/Container';
import Input from './Components/Input';
export default function App() {


  let [fooditems, setfooditems]=useState(['Milk','Green vegitable','Chawal','Dal','Roti'])
  let [text, settext]=useState('Food item being entered')

  const onkeyDownHendelar=(event)=>{
    if(event.key ==='Enter'){
      let newfood=event.target.value
      let fooditem=[...fooditems ,newfood]
      setfooditems(fooditem)
    }

    console.log(event.target.value)
    settext(event.target.value)
    
  
}
// Method 2  var foodmessage=fooditems.length==0 ?   <p>I am still hungry</p>:null
  return (
    <>
    <Container>
     <Appname fooditems={fooditems}></Appname>
     <Input onkeyDownHendelar={onkeyDownHendelar} ></Input>
     <p>{text }</p>
     <Nullmessage fooditems={fooditems}></Nullmessage>
     <Items items={fooditems}></Items>
      
      {/* Method 1 if {fooditems.length==0 ?   <p>I am still hungry</p>:null} */}

      {/* {foodmessage} */}
    {/* Method 3 */}
   
     
    </Container>

    <Container>
      <p>
        All of the above food are good for the health and well being
      </p>
    </Container>
    </>
  );
}
