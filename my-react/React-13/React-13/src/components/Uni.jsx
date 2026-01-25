import React from 'react'

function Parent() {
    let data = "hi there im a parent"
    function handleClick(datafromChild) {
        console.log(datafromChild, "datafromChild");

    }
    return (
        <div>
            <Child handleClick={handleClick} data={data} />
        </div>
    )
}


function Child({ handleClick, data }) {
    let datafromChild = "this is Child"
    return (
        <div>
            <h1 onClick={() => handleClick(datafromChild)}>Child: {data}</h1>
        </div>
    )
}

export default Parent