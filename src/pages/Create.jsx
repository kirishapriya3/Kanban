import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Create({notes,setNotes}) {
    const[title,setTitle] = useState("");
    const[description,setDescription] = useState("");
    const[status,setStatus]=useState("");
    const[priority,setPriority] = useState("");
    const navigate = useNavigate();

    const saveNote = () => {
        if(!title.trim() || !description.trim() || !status) return;

        const existingNotes =
        JSON.parse(localStorage.getItem("notes")) || [];

        const newNote = {
            id:Date.now(),
            title,
            description,
           status:status.toLowerCase(),
           priority:priority.trim() || undefined,
        };
        const updatedNotes = [...existingNotes,newNote];
        localStorage.setItem("notes", JSON.stringify(updatedNotes));
        setNotes(updatedNotes);
        navigate("/");
    };

  return (
    <div className=''>
        <h1 className=' text-5xl font-bold  px-50 py-10 text-red-900 bg-orange-50'>Kanban Board</h1>
       
        <div className='flex-col justify-center gap-4 p-8 '>
        <div className=' justify-center gap-4 p-4  '>
            <input type="text" placeholder='Title' value={title}
            onChange={e => setTitle(e.target.value)}
            className='p-4 mb-4  text-red-700 rounded mr-3 bg-orange-200' required/>
            <input type="text" placeholder='Description' value={description}
            onChange={e => setDescription(e.target.value)}
            className='p-4 mb-4  text-red-700 rounded mr-3 bg-orange-200'required/>
            
             <select value={status} 
             onChange={(e) => setStatus(e.target.value)}
             className='p-4 mb-4  text-red-700 rounded mr-5 cursor-pointer bg-orange-200'>
                <option value="" disabled hidden>Select Status</option>
                <option value="todo">Todo</option>
                <option value="inprogress">In Progress</option>
                <option value="completed">Completed</option>
             </select>
             <input type="text" placeholder='Priority(optional)' value={priority}
             onChange={e => setPriority(e.target.value)}
             className='p-4 mb-4  text-red-700 rounded mr-3 bg-orange-200'/>
            <button 
            onClick={saveNote}
            className='cursor-pointer border px-6 py-2 ml-6 rounded bg-blue-500 text-white'>Save</button>
        </div>
    </div>
    </div>
  );
}

export default Create