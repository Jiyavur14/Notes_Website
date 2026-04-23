function Notes({notes,setNotes,deleteNotes,setactiveNoteid}) {
  return (
    <div className="notes">
    {notes.map((note) => {
      return(
      <div className="note" key={note.id}>

        <div className="head">
          <p>Note card</p>
          <i className="fa-solid fa-trash" onClick={(id)=>{deleteNotes(note.id)}}></i>
        </div>

        <div className="bodyy">
          <textarea placeholder="Enter text" value={note.text} 
          onChange={(e)=>{
            const updatednotes = notes.map((n)=>{
              if(n.id === note.id){
                return{
                  ...n,text:e.target.value
                }
              }
              return n
            });
          setNotes(updatednotes)
          }}></textarea>
        </div>

      </div>
    );
  })
  }
    </div>
  );
}

export default Notes;
