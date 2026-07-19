const asyncHandler = require('express-async-handler')

const Note = require('../model/noteModel')
const User =require('../model/userModel')

const getNotes = asyncHandler(async(req, res) => {
    const notes = await Note.find( { user: req.user.id })

    res.status(200).json(notes)
})

const setNote = asyncHandler(async (req, res) => {
    if(!req.body.text) {
        res.status(400)
        throw new Error('Add text field')
    }

    const note = await Note.create({
        title: req.body.title,
        text: req.body.text,
        user: req.user.id,
    })

    res.status(200).json(note)
})

const updateNote = asyncHandler(async (req, res) => {
    const note = await Note.findById(req.params.id)

    if(!Note) {
        res.status(400)
        throw new Error('Note not found')
    }

    if(!req.user) {
        res.status(401)
        throw new Error('User not found')
    }

    if(note.user.toString() != req.user.id) {
        res.status(401)
        throw new Error('User not authorized')
    }

    const updatedNote = await Note.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    })

    res.status(200).json(updatedNote)
})

const deleteNote = asyncHandler(async (req, res) => {
    const note = await Note.findById(req.params.id)

    if(!Note) {
        res.status(400)
        throw new Error('Note not found')
    }

    if(!req.user) {
        res.status(401)
        throw new Error('User not found')
    }

    if(note.user.toString() != req.user.id) {
        res.status(401)
        throw new Error('User not authorized')
    }


    await note.deleteOne()

    res.status(200).json({ id: req.params.id })
})

module.exports = {
    getNotes,
    setNote,
    updateNote,
    deleteNote,
}
