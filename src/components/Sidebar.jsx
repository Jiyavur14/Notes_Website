
function Sidebar({addNote, saveNotes}) {
  return (
    <div className="sidebar">
      <h1>Easy Notes</h1>
      <button onClick={addNote}>New Note</button>
      <button onClick={saveNotes}>Save Changes</button>
    </div>
  );
}

export default Sidebar;
