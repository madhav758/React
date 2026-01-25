import { useState } from "react";
import { memo } from "react";


function Memoo({ user }) {
    const [person, setPerson] = useState(user);
    function handleNaam() {
        setPerson(Math.floor(Math.random() * 10))
    }
    return (
        <div>
            <Chotu naam={person} />
            <button onClick={handleNaam}>change name</button>
            <Chotu naam="Shreyansh" />
            <Chotu naam="Madhav" />
            <Chotu naam="Tavi" />
        </div>
    )
}
export default Memoo;

let Chotu = memo(function ({ naam }) {
    return (
        <div>
            <h1>Name: {naam}</h1>
        </div>
    )
})

// function Chotu({ naam }) {
//     return (
//         <div>
//             <h1>Name: {naam}</h1>
//         </div>
//     )
// }



