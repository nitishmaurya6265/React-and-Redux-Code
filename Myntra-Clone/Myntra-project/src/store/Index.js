import {configureStore, createSlice} from "@reduxjs/toolkit"
import ItemSlice from "./ItemSlice";
import BagSlice from "./BagSlice";

 const MyntraStore=configureStore({
    reducer:{
        items:ItemSlice.reducer
        ,bag: BagSlice.reducer
    }
})

export default  MyntraStore;

