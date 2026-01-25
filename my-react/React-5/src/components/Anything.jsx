
import { useState } from "react";

function Anything({naam}){
    const[usrname,setusrname]=useState(naam);
    function handleClick(){
        setusrname("Anonymous");
    }
    return (
        <>
        <h1>Name:{usrname}</h1>
        <button onClick={handleClick}>click me </button>
        </>
    )
}
export default Anything;