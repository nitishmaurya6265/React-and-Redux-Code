
import Fooditem1 from "./Fooditem1";

const Fooditemss = ({items}) => {
  const clickHandl=(item)=>{
        console.log(item)
    }
  return (

  
    <>
    {
        (items.map((item)=>(<Fooditem1 key={item} item={item} clickHandl={()=>clickHandl(item)}></Fooditem1>)))
    }
    
    
    </>
  );
};

export default Fooditemss;
