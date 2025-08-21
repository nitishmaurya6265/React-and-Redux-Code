import { createContext, useReducer } from "react";

export const listitemContext= createContext({
    fooditem:[],
    additem:()=>{},
    deleteitem:()=>{},

    
})

const listreducer=(currval,action)=>{
    let newval=currval;
    if(action.type ==="ADD"){
       newval= [...currval,{name:action.payload.itemname,duedate:action.payload.itemdate}]
    }
    else if(action.type==="DELETE"){
        newval=currval.filter((item)=>item.name!== action.payload.name)
    }
    

return newval
}


const ContextProvider=({children})=>{

    const [fooditem, dispatchfooditem]=useReducer(listreducer, [])

    const additem=(itemname,itemdate)=>{
        dispatchfooditem({
            type:'ADD',
            payload:
            {
               itemname,itemdate
            }}
        )
    }

    const deleteitem=(name)=>{
        dispatchfooditem({
            type:'DELETE',
            payload:
            {
               name
            }}
        )
    }





    return(
    <listitemContext.Provider value={{fooditem,additem,deleteitem}}>
        {children}
        </listitemContext.Provider>
 
    )
}



export default ContextProvider
