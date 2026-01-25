import React, { useMemo, useState } from "react";
function UseMemoo() {
    const [count, setCount] = useState(0);
    const [inp, setInp] = useState(0);
    function handleClick() {
        setCount(count + 1);
    }
    function handleInp(e) {
        setInp(e.target.value)
    }

    let memoCount = useMemo(() => {
        let ans = 0;
        for (let i = 1; i <= inp; i++) {
            console.log("loop ran");
            ans += i;
        }
        return ans;
    }, [inp])


    return (
        <div>

            <button onClick={handleClick}>inc -{count}</button>
            <br />
            <input onChange={handleInp} type="number" value={inp} />
            <h1>Sum: {memoCount}</h1>
        </div>
    )
}
export default UseMemoo;

// this is a bad practice cuz even wehn i press the button that has nothung to do with the loop the loop runs 
//task 1 => btn => click => count(state)=> inc +1
//task 2 => inp => number type=> 1-num(sum) => ans variable 