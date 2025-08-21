import React from 'react';
import styles from './Input.module.css'
export default function Input({onkeyDownHendelar}) {

  
  return (
    <>
      <input type="text"
      
      // onChange={(event)=>{
      //   console.log(event.target.value)
      // }}
      onKeyDown={onkeyDownHendelar}

      />
    </>
  );
}
