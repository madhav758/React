import { useState } from "react";

function Counter3(){
const[count,setCount]=useState(0);
    function inc3(){
        // setCount(count+1)
        // setCount(count+1)
        // setCount(count+1)
        setCount((count)=>count +1)
        setCount((count)=>count +1)
        setCount((count)=>count +1)
    }
    return(
        <>
        <h1>count:{count}</h1>
        <button onClick={inc3}>Inc by 3  </button>
        </>
    )
}
export default Counter3;