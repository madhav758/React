import Homework from "./components/Homework";
import Homework2 from "./components/Homework2";
import Question from "./components/Question";
import Timer from "./components/Timer";


function App(){

  return(
    <div>
      {/* <Timer/>
      <Question/>
      <Homework/> */}
      <Homework2
      heading="User Profile"
      width="200px"
      height="250px"/>
    </div>
  )
}
export default App;