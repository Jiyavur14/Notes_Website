import { useState } from "react";
import Sidebar from "./components/sideBar";
import Notes from "./components/Notes";
import "./App.css";

function App() {
  const [notes, setNotes] = useState(()=>{
    const saved = localStorage.getItem("notes");

    return saved ? JSON.parse(saved) : [{id:1,text:""}];
  });

  const addNote = () => {
    const newNote = {
      id: Date.now(),
      text: "",
    };

    const updatednotes = [...notes, newNote];
    setNotes(updatednotes);
  };

  const saveNotes = () =>{
     console.log("Saving notes:", notes);
    localStorage.setItem("notes",JSON.stringify(notes))
  }

  const deleteNotes = (id) =>{
    setNotes((prevNotes)=>{
      return prevNotes.filter((note) => note.id !== id)
    });
  };

  const [activeNoteid, SetactiveNoteid] = useState(null);

  return (
    <div className="container">
      <Sidebar addNote={addNote} saveNotes={saveNotes}/>
      <Notes notes={notes} setNotes={setNotes} deleteNotes={deleteNotes} SetactiveNoteid={SetactiveNoteid}/>
    </div>
  );
}

export default App;
