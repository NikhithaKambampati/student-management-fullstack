import React, { useState } from "react";
import axios from "axios";

function AddStudent({refreshStudents}) {

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [course,setCourse] = useState("");

const handleSubmit = (e) => {

e.preventDefault();

const student = {
name:name,
email:email,
course:course
};

axios.post("http://localhost:8083/students",student)
.then(res=>{
console.log(res.data);

setName("");
setEmail("");
setCourse("");

refreshStudents();   // refresh list
})
.catch(err=>console.log(err));

};

return(

<form onSubmit={handleSubmit} className="form">

<input
type="text"
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="text"
placeholder="Course"
value={course}
onChange={(e)=>setCourse(e.target.value)}
/>

<button type="submit">Add</button>

</form>

);
}

export default AddStudent;