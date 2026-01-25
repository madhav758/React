
// Given a student object with student name and the marks for english, maths and computers. if the total marks of a student is >= 225, the grade is A, >=180 the k grade is B,>=150 the grade is C, otherwise the grade is D. Build a React Component that takes the student object as props and uses it to show all the students details, total marks and grade on the DOM
// const student = [
// name: 'John Doe', english: 90, maths: 80, computers: 70,
function StudentGrade(){
    const student = {
                        name: 'John Doe',
                        english: 90, 
                        maths: 80,
                        computers: 70
                    };
    const totalMarks= student.english + student.maths+ student.computers;
    let grade = 'D';
    if (totalMarks >= 225) {
        grade = 'A';
    } else if (totalMarks >= 180) {
        grade = 'B';
    } else if (totalMarks >= 150) {
        grade = 'C';
    }
    return(
        <div>

            <h1>GRADE : {grade}</h1>
        </div>
    )
}
export default StudentGrade; 