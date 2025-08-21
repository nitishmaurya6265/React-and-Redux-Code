import React from 'react';
import styles from './Input.module.css'
export default function Input({btn}) {
  return (
    <>
     <input type="text" className={styles['display'] } value={btn}
     
  
     />
     
    </>
  );
}
