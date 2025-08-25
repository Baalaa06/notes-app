import React,{useState,useRef} from "react";

function withLogger(WrappedComponent)
{
    return function EnhancedComponent(props)
    {
        const logAction=(message)=>{
            console.log(message);
        };
        return <WrappedComponent {...props} logAction={logAction}/>

    };
}

function NotesApp({logAction})
{
    const[notes,setNotes]=useState([]);
    const[editind,setEditind]=useState(null);
    const noteInputRef=useRef();

    const handleAddNote=()=>{
        const newNote=noteInputRef.current.value.trim();
        if(!newNote)
            return;
        
        if(editind!==null)
        {
            const updatedNotes=notes.map((note, index) => 
                index === editind ? newNote : note
            );
            setNotes(updatedNotes);
            setEditind(null);
            logAction(`Note updated: ${newNote}`);
        }
        else{
            setNotes([...notes, newNote]);
            logAction(`Note added: ${newNote}`);
        }

        noteInputRef.current.value="";
        noteInputRef.current.focus();
        setEditind(null);
    };

    const handleEditNote=(index)=>{
        noteInputRef.current.value = notes[index];
        noteInputRef.current.focus();
        setEditind(index);
        logAction(`Editing note at index ${index}`);

    };

    const handledelete=(index)=>{
        const updatedNotes = [...notes];
        updatedNotes.splice(editind, 1);
        setNotes(updatedNotes); 
        logAction(`Note deleted at index ${index}`);
    }

return (
    <div
        style={{
            backgroundColor: "lightBlue",
            textAlign: "center",
            height: 320,
            width: 400,
            margin: "40px auto",
            borderRadius: 12,
            boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
            padding: 24,
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
        }}
    >
        <h1 style={{ color: "#333", marginBottom: 16 }}>Notes App</h1>
        <div style={{ marginBottom: 16 }}>
            <input
                type="text"
                ref={noteInputRef}
                placeholder="Enter a note"
                style={{
                    padding: "8px 12px",
                    borderRadius: 6,
                    border: "1px solid #aaa",
                    marginRight: 8,
                    width: 180
                }}
            />
            <button
                onClick={handleAddNote}
                style={{
                    padding: "8px 16px",
                    borderRadius: 6,
                    border: "none",
                    background: "#1976d2",
                    color: "#fff",
                    cursor: "pointer"
                }}
            >
                {editind !== null ? 'Update Note' : 'Add Note'}
            </button>
        </div>
        <ul
            style={{
                backgroundColor: "lightPink",
                borderRadius: 8,
                padding: 12,
                width: "100%",
                listStyle: "none",
                margin: 0
            }}
        >
            {notes.map((note, index) => (
                <li
                    key={index}
                    style={{
                        marginBottom: 8,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between"
                    }}
                >
                    <span style={{ flex: 1, textAlign: "left" }}>{note}</span>
                    <button
                        onClick={() => handleEditNote(index)}
                        style={{
                            marginLeft: 8,
                            padding: "4px 8px",
                            borderRadius: 4,
                            border: "none",
                            background: "#ffb300",
                            color: "#222",
                            cursor: "pointer"
                        }}
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => handledelete(index)}
                        style={{
                            marginLeft: 4,
                            padding: "4px 8px",
                            borderRadius: 4,
                            border: "none",
                            background: "#e53935",
                            color: "#fff",
                            cursor: "pointer"
                        }}
                    >
                        Delete
                    </button>
                </li>
            ))}
        </ul>
    </div>
);
}

export default withLogger(NotesApp);