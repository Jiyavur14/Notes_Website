function Notes({
  notes,
  setNotes,
  deleteNotes,
  activeNoteid,
  SetactiveNoteid,
}) {
  return (
    <div className="notes">
      {activeNoteid && (
        <div className="overlay" onClick={() => SetactiveNoteid(null)}></div>
      )}

      {notes.map((note) => {
        return (
          <div
            className={`note ${activeNoteid === note.id ? "active" : ""}`}
            key={note.id}
            onClick={(e) => {
              e.stopPropagation();
              SetactiveNoteid(note.id);
            }}
          >
            <div className="head">
              <input type="text"
                value={note.title}
                placeholder="Title..."
                onClick={(e)=>{e.stopPropagation()}}
                onChange={(e)=>{
                const updated = notes.map((n)=>{
                  if
                  (n.id === note.id)
                  {
                    return{
                      ...n,
                      title:e.target.value
                    }
                  }
                  return n;
                })
                setNotes(updated);
                }}
              />
              <i
                className="fa-solid fa-trash"
                onClick={(e) => {
                  e.stopPropagation(); // 🔥 must
                  deleteNotes(note.id);
                }}
              ></i>
            </div>

            <div className="bodyy">
              <textarea
                placeholder="Enter text"
                value={note.text}
                onChange={(e) => {
                  const updatednotes = notes.map((n) => {
                    if (n.id === note.id) {
                      return {
                        ...n,
                        text: e.target.value,
                      };
                    }
                    return n;
                  });
                  setNotes(updatednotes);
                }}
              ></textarea>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Notes;
