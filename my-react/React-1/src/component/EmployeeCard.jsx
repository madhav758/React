// Build an EmployeeCard component in React to display name, designation and work experience of a person. Pass name, designation and work experience as props.
// The colour of “Designation:” should be green.
// The colour of “Experience:” should be blue.

export default function(){
    let name = "Mr. Madhav";
    let designation = "New York";
    let workexp= 4;
    return(
        <div>
            <h2>Name : {name}</h2>
            <h2 style={{color: "green"}}>Designaton: {designation}</h2>
            <h2 style={{color: "blue"}}>Work experience: {workexp}</h2>
        </div>
    )
}

// Build a React component to display a list of stationery items with a header. The items and header should be passed as props. Header should be “Stationery Items”.

// Data:

// const items = ['pen', 'pencil', 'ruler', 'eras