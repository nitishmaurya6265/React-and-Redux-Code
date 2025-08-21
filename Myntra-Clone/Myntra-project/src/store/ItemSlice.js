import { createSlice} from "@reduxjs/toolkit"
import { DEFAULT_ITEM } from "../data/items";

const ItemSlice=createSlice({
    name:'items',
    initialState:DEFAULT_ITEM,
    reducers:{
        addInitinalItem:(state,action)=>{
                return action.payload
        }
    }
})


export const   ItemsActions=ItemSlice.actions
export default ItemSlice;