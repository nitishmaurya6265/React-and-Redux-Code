import { createContext } from "react";

export const fooditemContext = createContext({
  fooditem: [],
  addnewitems: () => {},
  deleteitem: () => {},
});
