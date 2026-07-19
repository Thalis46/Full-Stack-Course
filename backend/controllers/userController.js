const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const asyncHandler = require('express-async-handler')
const User = require('../model/userModel')

const registerUser = asyncHandler(async (req, res ) => {
    const { name, username, password } = req.body

    if(!name || !username || !password) {
        res.status(400)
        throw new Error('Add all fields')
    }

    const userExists = await User.findOne({username})

    if(userExists) {
        res.status(400)
        throw new Error('Username already in use')
    }

    const salt = await bcrypt.genSalt(10)
    const hashed = await bcrypt.hash(password, salt)

    const user = await User.create({
        name,
        username,
        password: hashed
    })

    if(user) {
        res.status(201).json({
            _id: user.id,
            name: user.name,
            username: user.username,
            token: generateToken(user._id)
        })
    } else {
        res.status(400)
        throw new Error('Invalid user data')
    }

})

const loginUser = asyncHandler(async (req, res ) => {
    const {username, password} = req.body

    const user = await User.findOne({username})

    if(user && (await bcrypt.compare(password, user.password))) {
        res.json({
            _id: user.id,
            name: user.name,
            username: user.username,
            token: generateToken(user._id)
        })
    } else {
        res.status(400)
        throw new Error('Invalid credentials')
    }

})

const getMe = asyncHandler(async (req, res ) => {

    res.status(200).json(req.user)

})

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    })
}

module.exports = {
    registerUser,
    loginUser,
    getMe
}
