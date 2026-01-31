// Importamos express //
const express = require('express');
const mongoose = require('mongoose');

// Conectar a la base de datos //
require('./db');

// Importamos el modelo //
const User = require('./User');

// Creamos la aplicación //
const app = express();

// Permitir recibir datos JSON //
app.use(express.json());

// Puerto donde escucha el servidor //
const PORT = 3000;

// Ruta de prueba //
app.get('/', (req, res) => {
    res.send('API funcionando correctamente');
});

/*
 GET - obtener todos los usuarios
*/
app.get('/usuarios', async (req, res) => {
    try {
        const usuarios = await User.find();
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener usuarios' });
    }
});

/*
 POST - REGISTRO
*/
app.post('/registro', async (req, res) => {
    const { usuario, contrasena } = req.body;

    const nuevo = new User({
        usuario,
        contrasena
    });

    await nuevo.save();

    res.json({ mensaje: 'Usuario registrado correctamente' });
});

/*
 POST - LOGIN
*/
app.post('/login', async (req, res) => {
    const { usuario, contrasena } = req.body;

    const user = await User.findOne({ usuario, contrasena });

    if (user) {
        res.json({ mensaje: 'Autenticación satisfactoria' });
    } else {
        res.status(401).json({ mensaje: 'Error en la autenticación' });
    }
});

/*
 PUT - ACTUALIZAR USUARIO POR ID
*/
app.put('/usuarios/:id', async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, req.body);
        res.json({ mensaje: 'Usuario actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar usuario' });
    }
});

/*
 DELETE - ELIMINAR USUARIO POR ID
*/
app.delete('/usuarios/:id', async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ mensaje: 'Usuario eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar usuario' });
    }
});

// Iniciar servidor //
app.listen(PORT, () => {
    console.log('Servidor activo en puerto ' + PORT);
});
