import {createContext, useContext, useState} from "react";
export const CounterContext=createContext(null);
//const CounterContext= createContext();

export function CounterProvider({children}) {
   const[count, setCount]=useState(0);

    const increment=()=>{
        setCount((prev)=> prev + 1);
    };
    const decrement=()=>{
        setCount((prev)=> prev - 1);
    };
    const reset=()=>{
        setCount(0);
    };
    return(
        <CounterContext.Provider
        value={{count, increment, decrement, reset}}>
            {children}
        </CounterContext.Provider>
    ); 
} 

export function useCounter() {
    const context= useContext(CounterContext);
    if(!context){
        throw new Error("User counter must be needed");
        
    }
    return context;
} 