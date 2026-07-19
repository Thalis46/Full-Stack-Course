const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Add name']
    },
    username: {
        type: String,
        required: [true, 'Add username'],
        unique: true,
    },
    password: {
        type: String,
        required: [true, 'Add password'],
    },
}, 
{
    timestamps: true,
}
)

module.exports = mongoose.model('User', userSchema)
