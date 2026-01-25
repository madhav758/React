import React, { useState, useEffect } from 'react';

// This is your utility function that mimics an API call
export const fakeFetch = (url) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (url === 'https://example.com/api/users/status') {
                resolve({
                    status: 200,
                    message: 'Success',
                    data: {
                        users: [
                            { name: 'Raju', status: 'Online' },
                            { name: 'Pankaj', status: 'Offline' },
                            { name: 'Sakshi', status: 'Offline' },
                            { name: 'Kishore', status: 'Offline' },
                        ],
                    },
                });
            } else {
                reject({
                    status: 404,
                    message: 'No users Found',
                });
            }
        }, 2000); // 2-second delay
    });
};

function Question() {
    const[user,setUser]=useState([]);
    // You'll likely want to use useEffect here to call fakeFetch
    useEffect(() => {
        fakeFetch('https://example.com/api/users/status')
            .then(resp => setUser(resp.data.users))
            .catch(error => console.error(error));
    }, []);

    return (
        <div>
            {
            user.map((item)=>{return(
            <div>
                <p style={item.status === 'Online' ? {color:'green'} : {color:'red'}}> {item.name}-{item.status} </p>
            </div>
                )} )
            }
        </div>
    );
}

export default Question;