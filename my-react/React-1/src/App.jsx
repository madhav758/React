//component is a function that exports or return a jsx

import Cat from "./component/Cat";
import EmployeeCard from "./component/EmployeeCard";
import Props from "./component/propss";
import Sam from "./component/Sam";
import Stationary from "./component/Stationary";

function App(){
  return(
    <div>
      <h1><EmployeeCard/></h1>
      <h3><Sam/></h3>
      <h3><Cat/></h3>
      <h3><Stationary items= {["pen","eraser"]}/></h3>
    </div>
  )
}
export default App;