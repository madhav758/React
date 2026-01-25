// Q2: Create a React component that fetches a user’s data from an API endpoint using useEffect hook and displays the data (name, image, likes, comments) on the screen using the useState hook. Pass heading (”User Profile”) and width and height for image as props to the component.

import { useEffect , useState} from "react"

export const fakeFetch2 = (url) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (url === 'https://example.com/api/user') {
        resolve({
          status: 200,
          message: 'Success',
          data: {
            name: 'Saroj',
            image:
              'https://cdn.pixabay.com/photo/2016/07/11/15/43/woman-1509956_1280.jpg',
            likes: 500,
            comments: 10,
          },
        })
      } else {
        reject({
          status: 404,
          message: 'user data not found.',
        })
      }
    }, 2000)
  })
}

function Homework2({heading,width , height}){
    const[user,setUser]=useState([]);
    useEffect(()=>{
        fakeFetch2('https://example.com/api/user')
        .then((resp)=>{setUser(resp.data)})
        .catch((err)=>{console.log(err,"catch")})

    },[])
    return(
        <div>
            <h2>{heading}</h2>
            <img 
                src={user.image} 
                alt={user.name} 
                style={{width: width, height: height}}/>

            <p>Name: {user.name} , Likes: {user.likes} , Comments: {user.comments}</p>
        </div>
    )
}
export default Homework2;