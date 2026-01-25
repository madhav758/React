function EmployeeDetail(){
    const employee = [
        {name: 'Julia Clarke', level: 3, dept: 'Ops', designation: 'Manager', salary: 26900},
        {name: 'Kathy Jones', level: 4, dept: 'Tech', designation: 'President', salary: 42500}]
    return(
        <>
        <h1>Employee Details</h1>
        <ul>
            {employee.map((emp)=>(
                <li>Name: {emp.name} , Departmant : {emp.dept}</li>    
            ))}
        </ul>
        </>
    )
}
export default EmployeeDetail;
