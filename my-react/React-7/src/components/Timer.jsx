import { useState } from "react";
import { useEffect } from "react";
function Timer(){
    const[count,setCount]=useState(0);
    useEffect(()=>{
        let id = setInterval(()=>{
            setCount(count+1)
        },1000)
        return ()=>clearInterval(id)// cleanup fucntion 
    },[count])//we want the useEffect to rerender when ever the count changes so we use it as the dependency array.
    return(
        <div>
            <h1>{count} second</h1>
        </div>
    )
}
export default Timer;