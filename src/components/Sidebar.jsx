function Sidebar({ addNote, saveNotes, setShowLogin, logout }) {
  return (
    <div className="sidebar">
      <div className="headd">
        <h1>Easy Notes</h1>
        <button
          onClick={() => {
            console.log("Clicked!");
            setShowLogin(true);
          }}
        >
          <i className="fa-solid fa-user"></i>
        </button>
      </div>
      <button onClick={addNote}>New Note</button>
      <button onClick={saveNotes}>Save Changes</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Sidebar;
