// import { useState } from "react";
// import { useEffect } from "react";

// function CallApi(){

//     const[todos,setTodos]=useState([]);
//     const API = "http://jsonplaceholder.typicode.com/todos"
//     useEffect(()=>{
//         fetch(API)
//         .then((data)=> {return data.json()})
//         .then((resp)=>{setTodos(resp)})
//         .catch((err)=>{console.log(err,"catch")})
//     },[])
//     return(
//         <div>
//             <h1>Api Calling</h1>
//             {
//                 todos.map((item)=>{
//                     return(
//                         <div>
//                             <p>{item.title} - {item.id}</p>
//                         </div>
//                     )

//                 })
//             }
//         </div>
//     )
// }
// export default CallApi;

//USING ASYNC AWAIT

// import { useState } from "react";
// import { useEffect } from "react";

// function CallApi(){

//     const[todos,setTodos]=useState([]);
//     const API = "http://jsonplaceholder.typicode.com/todos"
//     useEffect(()=>{
//         async function ApiCalling(){
//             let resp = await fetch(API);
//             let data =await resp.json();
//             setTodos(data);
//         }
//         ApiCalling()
//     },[])
//     return(
//         <div>
//             <h1>Api Calling</h1>
//             {
//                 todos.map((item)=>{
//                     return(
//                         <div>
//                             <p>{item.title} - {item.id}</p>
//                         </div>
//                     )

//                 })
//             }
//         </div>
//     )
// }
// export default CallApi;

//USING AXIOS WITH PROMISE 

// import { useState } from "react";
// import { useEffect } from "react";
// import axios from "axios";


// function CallApi(){

//     const[todos,setTodos]=useState([]);
//     const API = "http://jsonplaceholder.typicode.com/todos"
//     useEffect(()=>{
//        axios.get(API)
//        .then((resp)=>{setTodos(resp.data)})
//        .catch((err)=>{console.log(err,"catch")})
//     },[])
//     return(
//         <div>
//             <h1>Api Calling</h1>
//             {
//                 todos.map((item)=>{
//                     return(
//                         <div>
//                             <p>{item.title} - {item.id}</p>
//                         </div>
//                     )

//                 })
//             }
//         </div>
//     )
// }
// export default CallApi;


// --------------------------------------------------------

// Using Axios with asyn await 

import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";


function CallApi(){

    const[todos,setTodos]=useState([]);
    const API = "http://jsonplaceholder.typicode.com/todos"
    useEffect(()=>{
       async function ApiCalling(){
        let resp = await axios.get(API);
        setTodos(resp.data);
       }
       ApiCalling()
    },[])
    return(
        <div>
            <h1>Api Calling</h1>
            {
                todos.map((item)=>{
                    return(
                        <div>
                            <p>{item.title} - {item.id}</p>
                        </div>
                    )

                })
            }
        </div>
    )
}
export default CallApi;