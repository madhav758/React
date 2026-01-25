// Q1: Create a React component that fetches products data from an API endpoint using useEffect hook and display products (name, price, quantity) as a list on the screen using the useState hook.

// b. Add a button, on click of which it displays only the items with more than 20 as quantity.

import {useState, useEffect} from 'react';
export const fakeFetch = (url) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (url === 'https://example.com/api/products') {
        resolve({
          status: 200,
          message: 'Success',
          data: {
            products: [
              { name: 'Color Pencils', price: 50, quantity: 40 },
              { name: 'Sketchpens', price: 110, quantity: 20 },
              { name: 'Erasor', price: 20, quantity: 20 },
              { name: 'Sharpner', price: 22, quantity: 30 },
            ],
          },
        })
      } else {
        reject({
          status: 404,
          message: 'Items list not found.',
        })
      }
    }, 2000)
  })
}

function Homework(){
    const[item,setItem]=useState([]);
    useEffect(()=>{
        fakeFetch('https://example.com/api/products')
        .then((resp)=>{setItem(resp.data.products)})
        .catch((err)=>{console.log(err,"catch")})
    },[])
    function handleClick(){
        const filteredItems = item.filter((x)=> x.quantity>20);
        setItem(filteredItems);
    }
    return(
        <div>
            {
                item.map((things)=>{return(
                        <div>   
                             <h3>{things.name}</h3>
                             <p>Price:{things.price}</p>
                             <p>Quantity:{things.quantity}</p>
                        </div>
                        
                    )
                })
            }
            <button onClick={handleClick}>qntity more than 20</button>
        </div>
    )
}
export default Homework;