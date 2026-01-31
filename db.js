const mongoose = require('mongoose');

// Conexión a la base de datos MongoDB //
mongoose.connect('mongodb://localhost:27017/loginDB',)
    .then (() => {
        console.log('conectado a MongoDB');
    })
    .catch (() => {
        console.log('error en la conexion');
    });
