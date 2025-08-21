import { createSlice} from "@reduxjs/toolkit"


const BagSlice=createSlice({
    name:'bag',
    initialState:[],
    reducers:{
        addtobag:(state,action)=>{
                 state.push(action.payload)
        }
        ,
        removefrombag:(state,action)=>{
            return state.filter(itemId=>itemId!==action.payload)
   }
    }
})


export const   BagActions=BagSlice.actions
export default BagSlice;