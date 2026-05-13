const express = require("express");

const app = express();
const PORT = 8080;

// Middleware para leer JSON
app.use(express.json());

// Base de datos falsa en memoria
let usuarios = [
  {
    id: 1,
    nombre: "Marco",
    correo: "marco@gmail.com"
  }
];

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    mensaje: "Microservicio de usuarios funcionando"
  });
});

// Obtener todos los usuarios
app.get("/usuarios", (req, res) => {
  res.json(usuarios);
});

// Obtener usuario por ID
app.get("/usuarios/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({
      mensaje: "Usuario no encontrado"
    });
  }

  res.json(usuario);
});

// Crear usuario
app.post("/usuarios", (req, res) => {
  const { nombre, correo } = req.body;

  if (!nombre || !correo) {
    return res.status(400).json({
      mensaje: "Nombre y correo son obligatorios"
    });
  }

  const nuevoUsuario = {
    id: usuarios.length + 1,
    nombre,
    correo
  };

  usuarios.push(nuevoUsuario);

  res.status(201).json({
    mensaje: "Usuario creado",
    usuario: nuevoUsuario
  });
});

// Actualizar usuario
app.put("/usuarios/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { nombre, correo } = req.body;

  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({
      mensaje: "Usuario no encontrado"
    });
  }

  usuario.nombre = nombre || usuario.nombre;
  usuario.correo = correo || usuario.correo;

  res.json({
    mensaje: "Usuario actualizado",
    usuario
  });
});

// Eliminar usuario
app.delete("/usuarios/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const usuarioIndex = usuarios.findIndex(u => u.id === id);

  if (usuarioIndex === -1) {
    return res.status(404).json({
      mensaje: "Usuario no encontrado"
    });
  }

  usuarios.splice(usuarioIndex, 1);

  res.json({
    mensaje: "Usuario eliminado"
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutandose en puerto ${PORT}`);
});