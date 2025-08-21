import { createStore } from "redux";

const INTVAL = {
  counter: 0,
  privacy: false,
};
const counterReducer = (store = INTVAL, action) => {
  let neval = store;
  if (action.type === "INCREMENT") {
    neval = { ...store, counter: store.counter + 1 };
  } else if (action.type === "DECREMENT") {
    neval = { ...store, counter: store.counter - 1 };
  } else if (action.type === "ADD") {
    neval = { ...store, counter: store.counter + Number(action.payload.num) };
  } else if (action.type === "SUBSTRACT") {
    neval = { ...store, counter: store.counter - Number(action.payload.num) };
  } else if (action.type === "PRIVACY") {
    return { ...store, privacy: !store.privacy };
  }

  return neval;
};

const reduxStore = createStore(counterReducer);

export default reduxStore;
