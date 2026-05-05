import React , { useContext } from 'react'
import NoteContext from '../context/notes/noteContext';
import { Noteitem } from './Noteitem';

export const Notes = () => {
    const context = useContext(NoteContext);
    const {notes, setnotes} = context;
    return (
        <div>
            <div className="row my-3">
                <h2>You Notes</h2>
                {notes.map((note) => {
                    return <Noteitem note={note}/>
                })}
            </div>
        </div>
    )
}
