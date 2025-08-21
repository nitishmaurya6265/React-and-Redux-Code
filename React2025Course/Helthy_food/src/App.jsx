

import Heading from "./component/Heading";
import Fooditemss from "./component/Fooditemss";
import ErrorMessage from "./component/ErrorMessage";
import Container from "./component/Container";
import Display from "./component/Display";
import {useState} from "react";

function App() {

    // let fooditems = ["dal", "Roti", "Ghee"];

    let [fooditems, setfooditem]=useState([]);


      const keyDown=(event)=>{
        if(event.key==='Enter'){
          const newFooditem=event.target.value;
          setfooditem([...fooditems,newFooditem])
          console.log(newFooditem);
        }

    }


  return (
    <>
   <Container>
      <Heading></Heading>
      <Display handleOnKeyDown={keyDown}></Display>
      <Fooditemss items={fooditems}></Fooditemss>
      <ErrorMessage items={fooditems}></ErrorMessage>
     </Container>
    </>
  );
}

export default App;
