import React from 'react';
import styles from './Input.module.css'
export default function Input({onChangehandler , onChandler, onClickhandler}) {
  return (
    <div>
      <input type="text" placeholder='Enter Weight in Kg' 
      onChange={onChangehandler}
      />
      <input type="text" placeholder='Enter height in Meter' onChange={onChandler} />
      <button
      onClick={onClickhandler}
      >Calculate</button>
      <button type="reset">Reset</button>
    </div>
  );
}
