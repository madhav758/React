import React, { useState } from 'react'

function PropDrilling() {
    const [count, setCount] = useState(0);
    return (
        <div>
            <Count count={count} setCount={setCount} />
            {/* <Button count={count} setCount={setCount} /> */}
        </div>
    )
}

export default PropDrilling

function Count({ count, setCount }) { //setCount added so it can be passed in the button 
    return (
        <div>
            <h1>count:{count}</h1>
            <Button count={count} setCount={setCount} />
        </div>
    )
}

function Button({ count, setCount }) {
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