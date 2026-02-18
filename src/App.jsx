import './index.css'
import {BrowserRouter, Routes,Route} from "react-router-dom";
import Home from "./pages/Home"
import Create from './pages/Create';
import { useEffect, useState } from 'react';

export default function App() {
    const [notes,setNotes] = useState([]); 
    
    useEffect(() => {
      const storedNotes = JSON.parse(localStorage.getItem("notes")) || [];
      setNotes(storedNotes);
    },[]);

  return (
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<Home notes={notes} setNotes={setNotes}/>} />
    <Route path="/Create" element={<Create notes={notes} setNotes={setNotes}/>}/>
   </Routes>
   </BrowserRouter>
  )
}

