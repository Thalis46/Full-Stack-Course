import { useEffect, useState } from "react"
import {useNavigate} from 'react-router-dom'
import {useSelector, useDispatch} from 'react-redux'
import NoteForm from "../components/NoteForm"
import NoteItem from "../components/NoteItem"
import Spinner from '../components/Spinner'
import { getNotes, reset } from "../features/notes/noteSlice"

function Dashboard() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const {user} = useSelector((state) => state.auth)
  const {notes, isLoading, isError, message} = useSelector((state) => state.notes)

  const [selectedNote, setSelectedNote] = useState(null)

  useEffect(() => {

    if(isError) {
      console.log(message)
    }
    
    if(!user) {
      navigate('/')
      return
    }

    dispatch(getNotes())

    return () => {
      dispatch(reset())
    }
  }, [user, navigate, isError, message, dispatch])

  if(isLoading) {
    return <Spinner />
  }

  return (
    <>
      <section className="heading">
        <h1>
          Welcome {user && user.name}!
        </h1>
        <p>Board For Sticky Notes</p>
      </section>

      <section className="content">
        {notes.length > 0 ? (
          <div className="notes">
            {notes.map((note) => (
              <NoteItem key={note._id} note={note} onOpen={setSelectedNote} />
            ))}
          </div>
        ) : (<h3>No notes available</h3>)}
      </section>

      {selectedNote && (
        <div className="modal-overlay" onClick={() => setSelectedNote(null)}>
          <div className="modal note" onClick={(e) => e.stopPropagation()}>
            <div>{new Date(selectedNote.createdAt).toLocaleString('en-FI')}</div>
            <h1>{selectedNote.title}</h1>
            <h4>{selectedNote.text}</h4>
          </div>
        </div>
      )}

      <NoteForm />
    </>
  )
}

export default Dashboard
