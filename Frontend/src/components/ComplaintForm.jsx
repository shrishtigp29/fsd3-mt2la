import {useState} from 'react';
const initial={studentName:'',rollNumber:'',email:'',category:'Classroom',location:'',description:''};
export default function ComplaintForm({onSubmit}) { const [form,setForm]=useState(initial); const change=e=>setForm({...form,[e.target.name]:e.target.value}); return <form className="panel" onSubmit={async e=>{e.preventDefault();await onSubmit(form);setForm(initial);}}>
<h2>Submit a complaint</h2><div className="formgrid">
{[['studentName','Student Name','text'],['rollNumber','Roll Number','text'],['email','Email','email'],['location','Location','text']].map(([name,label,type])=><label key={name}>{label}<input required name={name} type={type} value={form[name]} onChange={change}/></label>)}
<label>Category<select name="category" value={form.category} onChange={change}>{['Classroom','Laboratory','Library','Washroom','Electricity','Internet','Other'].map(x=><option key={x}>{x}</option>)}</select></label>
<label className="wide">Description<textarea required minLength="5" name="description" value={form.description} onChange={change}/></label></div><button className="primary">Submit Complaint</button></form>; }