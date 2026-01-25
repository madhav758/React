import React from "react";
import Counter from "./components/Counter";
export default class App extends React.Component{
  //for making a variable 
  constructor(){
    super();
    this.state={
      count:0,
    }

  }
  decrease(){
    this.setState({count:this.state.count-1})
  }
  componentWillUnmount(){
    console.log("im deleted!")
  }
  componentDidMount(){
    console.log("hello");
  }
  render(){
    return(
      <div>
        <button onClick={()=> this.setState({count:this.state.count+1})}>Increase</button>
        <Counter count={this.state.count}/>
        <button onClick={this.decrease.bind(this)}>Decrease</button>
      </div>
    )
  }
}