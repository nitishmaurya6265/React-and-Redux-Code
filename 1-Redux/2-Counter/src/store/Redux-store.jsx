import { configureStore} from "@reduxjs/toolkit";

import counterSlice from "./Counter";


import privacySlice from "./Privacy";


// const counterReducer = (store = INTVAL, action) => {
//   let neval = store;
//   if (action.type === "INCREMENT") {
//     neval = { ...store, counter: store.counter + 1 };
//   } else if (action.type === "DECREMENT") {
//     neval = { ...store, counter: store.counter - 1 };
//   } else if (action.type === "ADD") {
//     neval = { ...store, counter: store.counter + Number(action.payload.num) };
//   } else if (action.type === "SUBSTRACT") {
//     neval = { ...store, counter: store.counter - Number(action.payload.num) };
//   } else if (action.type === "PRIVACY") {
//     return { ...store, privacy: !store.privacy };
//   }

//   return neval;
// };

const reduxStore = configureStore({reducer:{counter:counterSlice.reducer
,privacy:privacySlice.reducer}});


export default reduxStore;
