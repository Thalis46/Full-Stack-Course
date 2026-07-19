import {useState} from 'react'
import { useDispatch } from 'react-redux'
import {createNote} from '../features/notes/noteSlice'

function NoteForm() {
    const [title, setTtitle] = useState('')
    const [text, setText] = useState('')

    const dispatch = useDispatch()

    const onSubmit = e => {
        e.preventDefault()

        dispatch(createNote({title, text}))
        setTtitle('')
        setText('')
    }

  return (
    <section className='form'>
        <form onSubmit={onSubmit}>
            <div className="form-group">
                <label htmlFor='text'>Add New Note</label>
                <input 
                    type='text'
                    name='title'
                    id='title'
                    placeholder='Title For The Note'
                    value={title}
                    onChange={(e) => setTtitle(e.target.value) }/>
                <input 
                    type='text' 
                    name='text' 
                    id='text'
                    placeholder='Write A New Note'
                    value={text} 
                    onChange={(e) => setText(e.target.value)} />
            </div>
            <div className="form-grouo">
                <button className='btn btn-block'>
                    Add Note
                </button>
            </div>
        </form>
    </section>
  )
}

export default NoteForm
