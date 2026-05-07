import { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) => {
    const host = "http://localhost:5000"
    const notesInitial = []
    async function post(request) {
        try {
            const response = await fetch(request);
            const result = await response.json();
            return result;
        } catch (error) {
            console.error("Error:", error);
        }
    }
    const [notes, setnotes] = useState(notesInitial)


    //Get all note
    const getnotes = async () => {
        // Api call
        const request3 = new Request(`${host}/api/notes/fetchallnotes`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "auth-token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjlmMmVkYjQ4YWVhNDJjZDAwYTg5YWIyIn0sImlhdCI6MTc3NzU1MDg3Mn0.rKbmvIDQns796r8DxkRJTCNcP393oNTNGrV-pYcIZh4"
            }
        });
        try {
            const response = await fetch(request3);
            const result = await response.json();
            setnotes(result)
        } catch (error) {
            console.error("Error:", error);
        }

    }
    //Add a note
    const addnote = async (title, description, tag) => {
        // Api call
        const request2 = new Request(`${host}/api/notes/addnote`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "auth-token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjlmMmVkYjQ4YWVhNDJjZDAwYTg5YWIyIn0sImlhdCI6MTc3NzU1MDg3Mn0.rKbmvIDQns796r8DxkRJTCNcP393oNTNGrV-pYcIZh4"
            },
            body: JSON.stringify({title, description, tag}),
        });
        post(request2);

        // Rough method
        const note = post(request2);
        setnotes(notes.concat(note))
    }

    //delete a note
    const deletenote = async (id) => {
        // API call
        const request4 = new Request(`${host}/api/notes/deletenote/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "auth-token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjlmMmVkYjQ4YWVhNDJjZDAwYTg5YWIyIn0sImlhdCI6MTc3NzU1MDg3Mn0.rKbmvIDQns796r8DxkRJTCNcP393oNTNGrV-pYcIZh4"
            }
        });
        post(request4);
        const newNotes = notes.filter((note) => { return note._id !== id })
        setnotes(newNotes)

    }

    //Edit a note
    const editnote = async (id, title, description, tag) => {
        const request1 = new Request(`${host}/api/notes/updatenote/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "auth-token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjlmMmVkYjQ4YWVhNDJjZDAwYTg5YWIyIn0sImlhdCI6MTc3NzU1MDg3Mn0.rKbmvIDQns796r8DxkRJTCNcP393oNTNGrV-pYcIZh4"
            },
            body: JSON.stringify({title, description, tag}),
        });
        post(request1);
        let newNotes=JSON.parse(JSON.stringify(notes))
        for (let index = 0; index < newNotes.length; index++) {
            const element = newNotes[index];
            if (element._id === id) {
                newNotes[index].title = title;
                newNotes[index].description = description;
                newNotes[index].tag = tag;
                break;
            }

        }
        setnotes(newNotes);
    }


    return (
        <NoteContext.Provider value={{ notes, addnote, deletenote, editnote, getnotes }}>
            {props.children}
        </NoteContext.Provider>
    )
}
export default NoteState;