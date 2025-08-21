import React from 'react';

let Datetime=()=> {
    let time=new Date();
    
    let date=new Date();
    
  return (
    <>
     <p>The current time in Bharat Clock is:{time.toLocaleTimeString()} and Date: {date.toLocaleDateString()}</p> 
    </>
  );
}
export default Datetime;
