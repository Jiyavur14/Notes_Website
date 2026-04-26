import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Notes from "./components/Notes";
import Login from "./components/Login";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);

  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  const [currentuser, setCurrentuser] = useState(() => {
    return localStorage.getItem("currentuser") || null;
  });

  const [showLogin, setShowLogin] = useState(false);

  const signup = (username, password) => {
    const newuser = { username, password, notes: [] };
    const updatedUser = [...users, newuser];
    setUsers(updatedUser);
    localStorage.setItem("users", JSON.stringify(updatedUser));
  };

  const login = (username, password) => {
    const user = users.find((u) => {
      return u.username === username && u.password === password;
    });

    if (user) {
      setCurrentuser(user.username);
      setNotes(user.notes);

      localStorage.setItem("currentuser", user.username);
    }
  };

  const addNote = () => {
    const newNote = {
      id: Date.now(),
      title: "",
      text: "",
    };

    const updatednotes = [...notes, newNote];
    setNotes(updatednotes);
  };

  const saveNotes = () => {
    const updatedUsers = users.map((u) => {
      if (u.username === currentuser) {
        return {
          ...u,
          notes: notes,
        };
      }

      return u;
    });

    setUsers(updatedUsers);

    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  const deleteNotes = (id) => {
    setNotes((prevNotes) => {
      return prevNotes.filter((note) => note.id !== id);
    });
  };

  const [activeNoteid, SetactiveNoteid] = useState(null);

  const logout = () => {
    setCurrentuser(null);
    setNotes([]);
    localStorage.removeItem("currentuser");
  };
  return (
    <div className="container">
      <Sidebar
        addNote={addNote}
        saveNotes={saveNotes}
        setShowLogin={setShowLogin}
        logout={logout}
      />
      <Notes
        notes={notes}
        setNotes={setNotes}
        deleteNotes={deleteNotes}
        SetactiveNoteid={SetactiveNoteid}
        activeNoteid={activeNoteid}
      />
      {showLogin && (
        <Login login={login} signup={signup} setShowLogin={setShowLogin} />
      )}
    </div>
  );
}

export default App;
