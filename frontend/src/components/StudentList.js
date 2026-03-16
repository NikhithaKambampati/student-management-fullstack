import React,{useState,useEffect} from "react";
import axios from "axios";

function StudentList(){

const [students,setStudents] = useState([]);

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [course,setCourse] = useState("");

const [editId,setEditId] = useState(null);

useEffect(()=>{
fetchStudents();
},[]);

const fetchStudents = ()=>{
axios.get("http://localhost:8083/students")
.then(res=>{
setStudents(res.data);
});
};

const handleSubmit = (e)=>{
e.preventDefault();

const student = {name,email,course};

if(editId===null){

axios.post("http://localhost:8083/students",student)
.then(()=>fetchStudents());

}else{

axios.put(`http://localhost:8083/students/${editId}`,student)
.then(()=>{
fetchStudents();
setEditId(null);
});

}

setName("");
setEmail("");
setCourse("");

};

const deleteStudent = (id)=>{

axios.delete(`http://localhost:8083/students/${id}`)
.then(()=>fetchStudents());

};

const editStudent = (student)=>{

setName(student.name);
setEmail(student.email);
setCourse(student.course);
setEditId(student.id);

};

return(

<div className="container">

<h1>Student Management System</h1>

<form className="form" onSubmit={handleSubmit}>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
placeholder="Course"
value={course}
onChange={(e)=>setCourse(e.target.value)}
/>

<button type="submit">

{editId===null ? "Add" : "Update"}

</button>

</form>

<table>

<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>Course</th>
<th>Actions</th>
</tr>
</thead>

<tbody>

{students.map(student=>(

<tr key={student.id}>

<td>{student.id}</td>
<td>{student.name}</td>
<td>{student.email}</td>
<td>{student.course}</td>

<td>

<button
className="edit"
onClick={()=>editStudent(student)}>
Update
</button>

<button
className="delete"
onClick={()=>deleteStudent(student.id)}>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

);
}

export default StudentList;