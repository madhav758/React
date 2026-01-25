import React from "react";
export default class Counter extends React.Component{
    componentDidUpdate(prevProp,prevState){
        if(this.props.count !==prevProp.count){
            console.log("i m updated!")
        }
    }


    render(){
            return(
                    <div>
                        <h1>Count: {this.props.count}</h1>
                    </div>
                )
            }
        }







// import { useEffect ,useState} from "react";

// function Counter(){
//     const [count,setCount]=useState(0);

//     useEffect(()=>{
//         if(count===0){
//             console.log("component did mount");
//         }
//         else if(count>0 && count<=5){
//             console.log("component did update");
//         }
//         else if(count>5){
//             return ()={console.log("Component well unmount")}
//         }
//     },[count])
//     return(
//         <div>
//             <h1>Count: {count}</h1>
//             <button onClick={()=>setCount(count+1)}>inc</button>
//         </div>
//     )
// }
// export default Counter;