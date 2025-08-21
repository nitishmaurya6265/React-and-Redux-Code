const redux = require('redux')


const INTVAL={
    counter:0
};
const reducer=(store=INTVAL,action)=>{
    let newval=store
    if(action.type==='INCREMENT'){
        newval={counter:store.counter +1};

    }
    else if(action.type==='DECREMENT'){
        newval={counter:store.counter -1}
    }
    else if(action.type==='ADDITION'){
        newval={counter:store.counter + action.pyload.number}
    }

    return newval

}

const store=redux.createStore(reducer)

const subscriber=()=>{
    const state=store.getState()
    console.log(state)
}

store.subscribe(subscriber)

store.dispatch({type:"INCREMENT"})
store.dispatch({type:"INCREMENT"})
store.dispatch({type:"INCREMENT"})
store.dispatch({type:"DECREMENT"})
store.dispatch({type:"INCREMENT"})
store.dispatch({type:"DECREMENT"})
store.dispatch({type:"ADDITION" ,pyload:{number:35}})