import React, { useContext, useState } from 'react'
import { CountContext } from './Context';


function PropDrilling2() {
    const [count, setCount] = useState(0);
    return (
        <div>
            <CountContext.Provider value={count}>
                <Count setCount={setCount} />
                {/* <Button count={count} setCount={setCount} /> */}

            </CountContext.Provider>
        </div>
    )
}

export default PropDrilling2


//this function is having to hold the count even tho it isnt ising it it holds it only so that it can pass it other components. 
function Count({ setCount }) { //setCount added so it can be passed in the button 
    return (
        <div>
            <CountRenderer />
            <Button setCount={setCount} />
        </div>
    )
}
function CountRenderer() {
    let count = useContext(CountContext)
    return (
        <h1>count:{count}</h1>
    )
}

function Button({ setCount }) {
    let count = useContext(CountContext)
    function handleInc() {
        setCount(count - 1)
    }
    function handleDec() {
        setCount(count + 1)
    }
    return (
        <div>
            <button onClick={handleInc}>Inc</button>
            <button onClick={handleDec}>Dec</button>
        </div>
    )
}