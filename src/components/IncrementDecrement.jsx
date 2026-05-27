import React, {useReducer} from "react";
const initialState = {
    count : 0
};

function reducer(state, action){
    switch(action.type){
        case "INCREMENT":
           return{ 
            count : state.count+1
            };

    case "DECREMENT":
        return{
            count : state.count-1
        };
    case "RESET" :
        return{
            count:0
        };
        default:
            return state;
    }
}

function IncrementDecrement(){
    const[state,dispatch] = useReducer(reducer,initialState);

    return(
        <div style={{textAlign:"center", marginTop:"50px"}}>
            <h1>Reducer Example</h1>
            <h2>Count: $ {state.count}</h2>
            <button onClick={()=>
                dispatch({
                    type:"INCREMENT",
                })
            }>

            INCREMENT
            </button>


            <button onClick={()=>
                dispatch({
                    type: "DECREMENT",
                })
            }>
            DECREMENT
            </button>

            <button onClick={()=>
                dispatch({
                    type: "RESET",
                    

                })
            }>
            RESET
            </button>


            
        </div>
    )
}
export default IncrementDecrement;