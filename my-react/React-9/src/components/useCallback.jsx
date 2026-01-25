import React, { useCallback, useState, memo } from "react";

function UseCallbackk() {
    const [count, setCount] = useState(0);
    // let a = 1;
    // let a = function () { console.log('hey') }
    let a = useCallback(function () { console.log('hey') }, [])
    return (
        <div>
            <Chotu prop={a} />
            <button onClick={() => { setCount(count + 1) }}>Count: - {count}</button>
        </div>
    )
}
export default UseCallbackk;

//bcuz props were same 
const Chotu = memo(function ({ prop }) {
    return (
        <div>
            <h1>Hello from - {prop()}</h1>
        </div>
    )
})


// function Chotu({ prop }) {
//     return (
//         <div>
//             <h1>Hello from - {prop()}</h1>
//         </div>
//     )
// }
