const students=[
    {
        id: 101,
        name:"Riya",
        marks: 85,
        course:"CSE"
    },
    {
        id:102,
        name:"Rahul",
        marks: 78,
        course: "IT"
    },
    {
        id:103,
        name:"Ananya",
        marks:94,
        course:"CSE"
    },
    {
        id:104,
        name: "Arjun",
        marks: 77,
        course: "ECE"
    },
    {
        id:105,
        name: "Priya",
        marks: 92,
        course: "CSE"
    }
];
console.log(students);
console.table(students);
console.log(students[2].name);

function calculateGrade(marks){
    if(marks>=90){
        return "A+";
    }
    else if(marks>=80){
        return "A";
    }
    else if(marks>=70){
        return "B";
    }
    else if(marks>=60){
        return "C";
    }
    else if(marks>=40){
        return "D";
    }
    else{
        return "F";
    }
}

console.log(calculateGrade(85));
console.log(calculateGrade(94));
console.log(calculateGrade(35));

students.forEach(function(student) {
    console.log(student.name,calculateGrade(student.marks));
});

function TotalMarks(students){
    let total=0;
    students.forEach((student)=>{
        total+=student.marks;
    });
    return total;
}

function AverageMarks(students){
    if (students.length === 0) {
        return 0;
    }
    const total = TotalMarks(students);
    return total / students.length;
}

console.log("Total Marks:",TotalMarks(students));
console.log("Average Marks:",AverageMarks(students));
console.log("Total Students:",students.length);

const marks=students.map((student)=>student.marks);
console.log("Marks Array:",marks);
//existing calculateGrade() function ki help se sabhi students ke grades ka array
const grades=students.map((student)=>calculateGrade(student.marks));
for(let i=0;i<students.length;i++){
    console.log(`${students[i].name}'s Grade:`,grades[i]);
}
const cseStudents=students.filter((student)=>student.course==="CSE");
console.log("CSE Students:",cseStudents);

const result=students.find(student=>student.id===103);
console.log("Student with ID 103:",result);

const totalMarks=students.reduce((total,student)=>{
    return total+student.marks;
},0
);
console.log("Total Marks using reduce:",totalMarks);


//DOM Manipulation
const tablebody = document.getElementById("studentTableBody");
function displayStudents(students){
    tablebody.innerHTML="";
    students.forEach((student)=>{
        const row=document.createElement("tr");
        row.innerHTML=`
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td><button class="edit-btn">Edit</button>
    <button class="delete-btn">Delete</button></td>
        `;
        row.cells[0].textContent=student.id;
        row.cells[1].textContent=student.name;
        row.cells[2].textContent=student.marks;
        row.cells[3].textContent=student.course;
        row.cells[4].textContent=calculateGrade(student.marks);
        const deleteBtn=row.querySelector(".delete-btn");
        deleteBtn.addEventListener("click",()=>{
            deleteStudent(student.id);
        });
        tablebody.appendChild(row);
        const editBtn=row.querySelector(".edit-btn");
        editBtn.addEventListener("click",()=>{
            editStudent(student.id);
        })
    })
}

displayStudents(students);


let editingId=null;
const form = document.getElementById("studentForm");
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    console.log("Form submitted");


const Studentname = document.getElementById("StudentName").value.trim();
if(Studentname === ""){
    alert("Please enter a valid name.");
    return;
}
const studentMarks = Number(document.getElementById("StudentMarks").value);
const course = document.getElementById("StudentCourse").value;
const studentId= Number(document.getElementById("StudentId").value);
if(students.some(student=>student.id===studentId && student.id!==editingId)){
    alert("Student ID already exists. Please enter a unique ID.");
    return;
}
if(!Number.isInteger(studentId) || studentId <=0){
    alert("Please enter a valid positive integer for Student ID.");
    return;
}
if(studentMarks<0 || studentMarks>100){
    alert("Please enter marks between 0 and 100.");
    return;
}

const newStudent={
    id: studentId,
    name: Studentname,
    marks: studentMarks,
    course: course
};

// Add new student to the students array
if(editingId===null){
    students.push(newStudent);
}
else{
    const index=students.findIndex(student=>student.id===editingId);
    if(index!==-1){
        students[index]=newStudent;
    }
    editingId=null;
    form.querySelector("button").textContent="Add Student";
}
filterStudents();
//clear form fields after submission
form.reset();
//clear form fields after submission
form.reset();
});

const exists=students.some(student=>student.id===101 );
console.log(exists);


//find index
const index= students.findIndex(student=>student.id ===102);
console.log("Index of student with ID 102:",index);


//delete id,splice method
function deleteStudent(id){
    const index=students.findIndex(student=>student.id===id);

    if(index!==-1){
        students.splice(index,1);

        if(editingId===id){
            editingId=null;
            form.reset();
            form.querySelector("button").textContent="Add Student";
        }
        filterStudents();
    }
    else{
        alert("Student not found.");
    }
}

function editStudent(id){
    const student=students.find(student=>student.id===id);
    if(student){
        document.getElementById("StudentName").value=student.name;
        document.getElementById("StudentMarks").value=student.marks;
        document.getElementById("StudentCourse").value=student.course;
        document.getElementById("StudentId").value=student.id;
        editingId=id;
        form.querySelector("button").textContent="Update Student";
    }
    else{
        alert("Student not found.");
    }
    
}


//search and filter functionality
const searchInput=document.getElementById("searchStudent");
const courseFilter=document.getElementById("filterCourse");

function filterStudents(){
    const search=searchInput.value.toLowerCase().trim();
    const course=courseFilter.value;

    const filteredStudents=students.filter((student)=>{
        const matchesSearch=
            student.name.toLowerCase().includes(search) ||
            String(student.id).includes(search);

        const matchesCourse=
            course==="All" || student.course===course;

        return matchesSearch && matchesCourse;
    });

    displayStudents(filteredStudents);
    updateStats();
}

searchInput.addEventListener("input",filterStudents);
courseFilter.addEventListener("change",filterStudents);

function updateStats(){
    const marks=students.map(student=>student.marks);

    document.getElementById("totalStudents").textContent=students.length;

    document.getElementById("averageMarks").textContent=AverageMarks(students).toFixed(2);

    document.getElementById("highestMarks").textContent=
        students.length===0 ? 0 : Math.max(...marks);

    document.getElementById("lowestMarks").textContent=
        students.length===0 ? 0 : Math.min(...marks);
}

updateStats();