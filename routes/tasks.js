const express = require('express');
const router = express.Router();
const Task = require('../models/task');


// ✅ Obtener todas las tareas (listar)
router.get('/', async (req, res) => {
  try {
    // Solo devolvemos título y fecha, ordenadas por fecha descendente
    const tasks = await Task.find({}, 'title date').sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener tareas' });
  }
});


// ✅ Crear nueva tarea
router.post('/', async (req, res) => {
  const { title, date } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'El título es obligatorio' });
  }

  try {
    const newTask = new Task({
      title,
      date: date || new Date().toISOString().split('T')[0], // fecha actual si no se envía
    });

    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (err) {
    res.status(400).json({ message: 'Error al crear la tarea' });
  }
});


// ✅ Eliminar una tarea
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Task.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: 'Tarea no encontrada' });
    }

    res.json({ message: 'Tarea eliminada correctamente' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar tarea' });
  }
});


module.exports = router;
