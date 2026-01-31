const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    usuario: String,
    contrasena: String
});

module.exports = mongoose.model('User', UserSchema);
