import React, {useContext} from 'react'
import NoteContext from '../context/notes/noteContext';

export const Noteitem = (props) => {
    const context = useContext(NoteContext);
    const { deletenote } = context;
    const { note, updateNote } = props;
    return (
        <div className='col-md-3'>
            <div className="card my-3">
                <div className="card-body">
                    <div className="d-flex align-items-center">
                        <h5 className="card-title">{note.title}</h5>
                        <i className="fa-solid fa-anchor-circle-xmark mx-2" style={{ "color": "rgb(188, 48, 26)" }} onClick={()=>{deletenote(note._id); props.showAlert("Deleted successfully","success");}}></i>
                        <i className="fa-solid fa-pen-to-square mx-2" style={{ "color": "rgb(32, 41, 172)" }} onClick={()=>{updateNote(note)}}></i>

                    </div>
                    <p className="card-text">{note.description}</p>
                </div>
            </div>
        </div>
    )
}
export default Noteitem;
