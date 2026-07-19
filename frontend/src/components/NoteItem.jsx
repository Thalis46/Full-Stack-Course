import { useDispatch } from "react-redux"
import { deleteNote } from '../features/notes/noteSlice'

function NoteItem({note, onOpen}) {
  const dispatch = useDispatch()

  return (

    <div className="note" onClick={() => onOpen(note)}>
        <div>
            {new Date(note.createdAt).toLocaleString('en-FI')}
        </div>
        <h1>{note.title}</h1>
        <h4>{note.text}</h4>
        <button onClick={() => dispatch(deleteNote(note._id))} 
        className="close">X</button>
    </div>
  )
}

export default NoteItem
