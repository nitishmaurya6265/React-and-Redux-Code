import { createContext, useReducer } from "react";

export const ProductsContext=createContext({
    item:[],
    search:()=>{},
    addServer:()=>{}
})
const itemReducer=(currval,action)=>{
    let newvall=currval;
    if(action.type==='ADD'){
    newvall=action.payload.products
    }
    else if(action.type==='SEARCH'){
        newvall=currval.filter((item)=>item.title===action.payload.searchitems)
    }

    return newvall

}
const Container=({children})=>{
    const [item ,dispatchitem]=useReducer(itemReducer,[])

    const search=(searchitems)=>{
       
        dispatchitem({
            type:'SEARCH',
            payload:{searchitems}
        })
    }
    const addServer=(products)=>{
        dispatchitem({
            type:'ADD',
            payload:{products}
        })

    }

return (
    <ProductsContext.Provider  value={{item,search,addServer}}>
        {children}
    </ProductsContext.Provider>
)
}

export default Container

// const p=[
//     {
//         id:Date.now(),
//         title:'Iphone',
//         discription:"This is a iphone and it have 128 GB storage and octacore"
//         ,price:40000
//     }
//     , {
//         id:Date.now(),
//         title:"Sumsumag",
//         discription:"This is a Sumsung brand phone i love this brand and it have 128 GB storage and octacore"
//         ,price:40044
//         ,image:'../public/vit.svg'
//     }
// ]

