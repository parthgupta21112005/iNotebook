import { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) => {
    const notesInitial = [
        {
            "_id": "69f8d3de32dfec8a362eb2b7",
            "user": "69f2edb48aea42cd00a89ab2",
            "title": "My New Note",
            "description": "Please wake up and see notes",
            "tag": "Youtube",
            "date": "2026-05-04T17:14:06.358Z",
            "__v": 0
        },
        {
            "_id": "69f8d3f532dfec8a362eb2b8",
            "user": "69f2edb48aea42cd00a89ab2",
            "title": "My lifestyle",
            "description": "Hello i am parth",
            "tag": "Youtube",
            "date": "2026-05-04T17:14:29.900Z",
            "__v": 0
        }
    ]
    const [notes, setnotes] = useState(notesInitial)
    return (
        <NoteContext.Provider value={{notes, setnotes}}>
            {props.children}
        </NoteContext.Provider>
    )
}
export default NoteState;