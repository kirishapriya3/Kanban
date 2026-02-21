import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';
import { FaEdit, FaTrash } from "react-icons/fa"
import DraggableCard from './DraggableCard';

function Home({ notes, setNotes }) {
    const navigate = useNavigate();
    const [selectedNote, setSelectedNote] = useState(null);
    const [draggedNote, setDraggedNote] = useState(null);
    const [dragOverStatus, setDragOverStatus] = useState(null);

    const handleDragStart = (note, e) => {
        setDraggedNote(note);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e, status) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        setDragOverStatus(status);
    };

    const handleDragLeave = () => {
        setDragOverStatus(null);
    };

    const handleDrop = (e, newStatus) => {
        e.preventDefault();
        setDragOverStatus(null);
        
        if (draggedNote) {
            const updatedNotes = notes.map(note => 
                note.id === draggedNote.id 
                    ? { ...note, status: newStatus }
                    : note
            );
            setNotes(updatedNotes);
            localStorage.setItem("notes", JSON.stringify(updatedNotes));
            setDraggedNote(null);
        }
    };

    const handleDragEnd = () => {
        setDraggedNote(null);
        setDragOverStatus(null);
    };

    const deleteNote = (id) => {
      const updatedNotes = notes.filter(note => note.id !== id);
      setNotes(updatedNotes);
      localStorage.setItem("notes", JSON.stringify(updatedNotes));
    };

    const updateNote = () => {
      if (!selectedNote.title.trim() || !selectedNote.description.trim()) {
        alert("Title and description are required.");
        return;
      }
      const updatedNotes = notes.map(note =>
        note.id === selectedNote.id ? selectedNote : note
      );
      setNotes(updatedNotes);
      localStorage.setItem("notes", JSON.stringify(updatedNotes));
      setSelectedNote(null);
    };

    const openModal = (note) => {
      setSelectedNote(note);
    };

  return (
    <div className="font-family:Arial ">
      <div className='flex justify-around items-center bg-orange-50 text-red-900'>
        <h1 className='text-5xl font-bold py-10'>Kanban Board</h1>
        <button className='text-4xl py-12 flex gap-2 items-center cursor-pointer '
          onClick={() => navigate("/create")}
        ><FaPlus />Create</button>
      </div>

      <div className='flex flex-col md:flex-row justify-around gap-4 mt-10'>
        {/* To Do  */}
        <div 
          className={`w-full md:w-1/3 p-4 rounded min-h-[400px] transition-colors duration-200 ${dragOverStatus === "todo" ? 'bg-orange-200 border-2 border-orange-400' : 'bg-orange-100'}`}
          onDragOver={(e) => handleDragOver(e, "todo")}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, "todo")}
          style={{ minHeight: '400px', position: 'relative' }}
        >
          <h2 className='text-3xl font-semibold mb-6 text-center text-pink-900'>To Do</h2>
          {notes.filter(note => note.status === "todo").length === 0 ? (
            <p className='text-lg text-gray-600 text-center mt-10'>No tasks to display</p>
          ) : (
            notes.filter(note => note.status === "todo").map(note => (
              <div key={note.id} className="mb-3">
                <div
                  draggable
                  onDragStart={(e) => handleDragStart(note, e)}
                  onDragEnd={handleDragEnd}
                  className="bg-white p-4 rounded shadow cursor-move hover:shadow-md transition-shadow"
                  onClick={() => openModal(note)}  
                >
                  <div className="max-w-[75%] text-red-700">
                    <h3 className="font-bold text-lg">{note.title}</h3>
                    <p className="text-gray-600 break-words">{note.description}</p>
                    {note.priority && <span className="text-xs bg-red-200 px-2 py-1 rounded">{note.priority}</span>}
                  </div>
                </div>
                <div className="flex gap-4 text-lg justify-end mt-2">
                  <button className="text-blue-500 cursor-pointer hover:text-blue-700" onClick={() => openModal(note)}>
                    <FaEdit />
                  </button>
                  <button className="text-gray-500 cursor-pointer hover:text-red-500" onClick={() => deleteNote(note.id)}>
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* In Progress Column */}
        <div 
          className={`w-full md:w-1/3 p-4 rounded min-h-[400px] transition-colors duration-200 ${dragOverStatus === "inprogress" ? 'bg-orange-200 border-2 border-orange-400' : 'bg-orange-100'}`}
          onDragOver={(e) => handleDragOver(e, "inprogress")}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, "inprogress")}
          style={{ minHeight: '400px', position: 'relative' }}
        >
          <h2 className='text-3xl font-semibold mb-6 text-center text-pink-900'>In Progress</h2>
          {notes.filter(note => note.status === "inprogress").length === 0 ? (
            <p className='text-lg text-gray-600 text-center mt-10'>No tasks to display</p>
          ) : (
            notes.filter(note => note.status === "inprogress").map(note => (
              <div key={note.id} className="mb-3">
                <div
                  draggable
                  onDragStart={(e) => handleDragStart(note, e)}
                  onDragEnd={handleDragEnd}
                  className="bg-white p-4 rounded shadow cursor-move hover:shadow-md transition-shadow"
                  onClick={() => openModal(note)}
                >
                  <div className="max-w-[75%] text-red-700">
                    <h3 className="font-bold text-lg">{note.title}</h3>
                    <p className="text-gray-600 break-words">{note.description}</p>
                    {note.priority && <span className="text-xs bg-red-200 px-2 py-1 rounded">{note.priority}</span>}
                  </div>
                </div>
                <div className="flex gap-4 text-lg justify-end mt-2">
                  <button className="text-blue-500 cursor-pointer hover:text-blue-700" onClick={() => openModal(note)}>
                    <FaEdit />
                  </button>
                  <button className="text-gray-500 cursor-pointer hover:text-red-500" onClick={() => deleteNote(note.id)}>
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Completed Column */}
        <div 
          className={`w-full md:w-1/3 p-4 rounded min-h-[400px] transition-colors duration-200 ${dragOverStatus === "completed" ? 'bg-orange-200 border-2 border-orange-400' : 'bg-orange-100'}`}
          onDragOver={(e) => handleDragOver(e, "completed")}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, "completed")}
          style={{ minHeight: '400px', position: 'relative' }}
        >
          <h2 className='text-3xl font-semibold mb-6 text-center text-pink-900'>Completed</h2>
          {notes.filter(note => note.status === "completed").length === 0 ? (
            <p className='text-lg text-gray-600 text-center mt-10'>No tasks to display</p>
          ) : (
            notes.filter(note => note.status === "completed").map(note => (
              <div key={note.id} className="mb-3">
                <div
                  draggable
                  onDragStart={(e) => handleDragStart(note, e)}
                  onDragEnd={handleDragEnd}
                  className="bg-white p-4 rounded shadow cursor-move hover:shadow-md transition-shadow"
                  onClick={() => openModal(note)}
                >
                  <div className="max-w-[75%] text-red-700">
                    <h3 className="font-bold text-lg">{note.title}</h3>
                    <p className="text-gray-600 break-words">{note.description}</p>
                    {note.priority && <span className="text-xs bg-red-200 px-2 py-1 rounded">{note.priority}</span>}
                  </div>
                </div>
                <div className="flex gap-4 text-lg justify-end mt-2">
                  <button className="text-blue-500 cursor-pointer hover:text-blue-700" onClick={() => openModal(note)}>
                    <FaEdit />
                  </button>
                  <button className="text-gray-500 cursor-pointer hover:text-red-500" onClick={() => deleteNote(note.id)}>
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {selectedNote && (
        <div className='fixed inset-0 bg-blue-100 bg-opacity-50 flex justify-center items-center'>
          <div className='bg-blue-300 p-6 rounded w-96 shadow-lg'>
            <h2 className='text-2xl font-bold mb-4 text-blue-800'>Task Details</h2>
            <input type="text" 
              className='w-full  p-2 mb-3 font-semibold rounded bg-blue-100 text-blue-800'
              value={selectedNote.title}
              onChange={(e) => setSelectedNote({ ...selectedNote, title: e.target.value })}
              placeholder="Title"
            />
            <textarea className='w-full  p-2 mb-3 rounded bg-blue-100 text-blue-800'
              value={selectedNote.description}
              onChange={(e) => setSelectedNote({ ...selectedNote, description: e.target.value })}
              placeholder="Description"
            />
            <select className='w-full  p-2 mb-4 rounded bg-blue-100 text-blue-800'
              value={selectedNote.status}
              onChange={(e) => setSelectedNote({ ...selectedNote, status: e.target.value })}
            >
              <option value="todo">Todo</option>
              <option value="inprogress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <input type="text" 
              className='w-full  p-2 mb-4 rounded bg-blue-100 text-blue-800'
              value={selectedNote.priority || ''}
              onChange={(e) => setSelectedNote({ ...selectedNote, priority: e.target.value })}
              placeholder="Priority (optional)"
            />
            <div className='flex justify-between'>
              <button onClick={updateNote} className='bg-blue-500 text-white px-4 py-2 rounded cursor-pointer'>Save</button>
              <button onClick={() => setSelectedNote(null)} className='bg-gray-500 text-white px-4 py-2 rounded cursor-pointer'>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;