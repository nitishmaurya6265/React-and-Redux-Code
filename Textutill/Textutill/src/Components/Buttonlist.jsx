import React from 'react';
import Button from './Button';
export default function Buttonlist({button,clickHandler}) {
  return (
    <div>
        {button.map((btn)=>< Button key={btn} clickHandler={clickHandler} buttons={btn}/>)}
      
    </div>
  );
}
