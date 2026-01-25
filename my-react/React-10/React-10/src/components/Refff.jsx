import { useState, useRef } from "react";

function Refff() {

    const [count, setCount] = useState(0);
    const countRef = useRef(0);
    console.log(countRef);

    function handleClick() {
        countRef.current += 1;
    }
    return (
        <div>
            <button onClick={() => { setCount(count + 1) }}>counter :{count} </button>
            <br /><br />
            <button onClick={handleClick}>inc- {countRef.current}</button>
        </div>
    )
}
export default Refff;