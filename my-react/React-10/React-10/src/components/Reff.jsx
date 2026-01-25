import { useEffect, useRef } from "react";

function Reff() {

    let salary = 2000000;
    let spanEl = useRef();

    useEffect(() => {
        setTimeout(() => {
            console.log(spanEl.current, "spanElement");
            spanEl.current.innerHTML = "200";
        }, 3000)
    }, [])
    return (
        <div>
            <h1>Salary is: <span ref={spanEl}>{salary}</span></h1>
        </div>
    )
}
export default Reff;





// import { useEffect } from "react";

// function Reff() {

//     let salary = 2000000;


//     useEffect(() => {
//         setTimeout(() => {
//             document.getElementById('salary').innerHTML = "200";//Q : cn we directly change DOM. we shouldnt do it directly, it works tho 
//             // using DOM here ruins the concept of virtual DOM that we have in react
//             //So we use useRef()
//         }, 3000)
//     }, [])
//     return (
//         <div>
//             <h1>Salary is: <span id="salary">{salary}</span></h1>
//         </div>
//     )
// }
// export default Reff;