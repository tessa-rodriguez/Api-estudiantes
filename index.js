const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para que el servidor pueda entender formato JSON
app.use(express.json());

// Lista inicial de estudiantes (Datos quemados)
let estudiantes = [
  { id: 1, nombre: "Ana Gómez", edad: 21, carrera: "Ingeniería de Software" },
  { id: 2, nombre: "Carlos Pérez", edad: 23, carrera: "Diseño Gráfico" },
  { id: 3, nombre: "María López", edad: 20, carrera: "Mercadotecnia" }
];

let proximoId = 4; // Para asignar IDs automáticamente

// 1. GET ALL: Ver todos los estudiantes
app.get('/api/estudiantes', (req, res) => {
  res.status(200).json({
    total: estudiantes.length,
    estudiantes: estudiantes
  });
});

// 2. GET BY ID: Ver un solo estudiante por su ID
app.get('/api/estudiantes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const estudiante = estudiantes.find(e => e.id === id);

  if (!estudiante) {
    return res.status(404).json({ error: `Estudiante con ID ${id} no encontrado.` });
  }
  res.status(200).json(estudiante);
});

// 3. POST: Agregar un nuevo estudiante
app.post('/api/estudiantes', (req, res) => {
  const { nombre, edad, carrera } = req.body;

  if (!nombre || !edad || !carrera) {
    return res.status(400).json({ error: "Los campos 'nombre', 'edad' y 'carrera' son obligatorios." });
  }

  const nuevoEstudiante = { id: proximoId++, nombre, edad: parseInt(edad), carrera };
  estudiantes.push(nuevoEstudiante);
  res.status(201).json(nuevoEstudiante);
});

// 4. PUT: Actualizar un estudiante existente
app.put('/api/estudiantes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nombre, edad, carrera } = req.body;
  const estudianteIndex = estudiantes.findIndex(e => e.id === id);

  if (estudianteIndex === -1) {
    return res.status(404).json({ error: `Estudiante con ID ${id} no encontrado.` });
  }

  if (!nombre || !edad || !carrera) {
    return res.status(400).json({ error: "Todos los campos son obligatorios para actualizar." });
  }

  estudiantes[estudianteIndex] = { id, nombre, edad: parseInt(edad), carrera };
  res.status(200).json(estudiantes[estudianteIndex]);
});

// 5. DELETE: Eliminar un estudiante
app.delete('/api/estudiantes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const estudianteIndex = estudiantes.findIndex(e => e.id === id);

  if (estudianteIndex === -1) {
    return res.status(404).json({ error: `Estudiante con ID ${id} no encontrado.` });
  }

  const estudianteEliminado = estudiantes[estudianteIndex];
  estudiantes.splice(estudianteIndex, 1);

  res.status(200).json({
    mensaje: "Estudiante eliminado exitosamente",
    registroEliminado: estudianteEliminado
  });
});

// Encender el servidor
app.listen(PORT, () => {
  console.log(`Servidor Express corriendo correctamente en http://localhost:${PORT}`);
});