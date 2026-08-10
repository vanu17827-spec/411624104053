import {useState,useEffect} from "react";
import axios from "axios";
import "./app.css";

function App(){

const [message,setMessage]=useState("");
const [notes,setNotes]=useState([]);
const [editId,setEditId]=useState(null);

useEffect(()=>{
    fetchNotes();
},[]);

const fetchNotes=async()=>{
    const res=await axios.get("http://localhost:5000/notes");
    setNotes(res.data);
}

const submit=async()=>{

    if(editId){

        await axios.put(
            `http://localhost:5000/notes/${editId}`,
            {message}
        );

        setEditId(null);

    }else{

        await axios.post(
            "http://localhost:5000/notes",
            {message}
        );

    }

    setMessage("");
    fetchNotes();
}

const edit=(note)=>{
    setMessage(note.message);
    setEditId(note._id);
}

const del=async(id)=>{
    await axios.delete(`http://localhost:5000/notes/${id}`);
    fetchNotes();
}

return(

<div className="container">

<h2>Notes App</h2>

<input
type="text"
placeholder="Enter Note"
value={message}
onChange={(e)=>setMessage(e.target.value)}
/>

<button onClick={submit}>
{editId?"Update":"Submit"}
</button>

{
notes.map(note=>(

<div className="card" key={note._id}>

<p>{note.message}</p>

<button onClick={()=>edit(note)}>
Edit
</button>

<button onClick={()=>del(note._id)}>
Delete
</button>

</div>

))
}

</div>

)

}

export default App;