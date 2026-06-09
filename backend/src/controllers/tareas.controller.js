import { tareas } from "../data/tareas.data.js";
 
export function listarTareas(req, res) {
  const estado = req.query.estado;
  let tareasFiltradas = tareas;
  if (estado) {
    tareasFiltradas = tareas.filter(t => t.estado === estado);
  }
  res.json(tareasFiltradas);
}
 
export function verDetalleTarea(req, res) {
  const id = Number(req.params.id);
  const tarea = tareas.find(t => t.id === id);
  if (!tarea) {
    return res.status(404).json({ mensaje: "Tarea no encontrada" });
  }
  res.json(tarea);
}
 
 export function mostrarFormularioNuevaTarea(req, res) {
 res.send(nuevaTareaPage());
 }
 
export function crearTarea(req, res) {
  const nuevaTarea = {
    id: tareas.length + 1,
    titulo: req.body.titulo,
    descripcion: req.body.descripcion,
    estado: req.body.estado,
    prioridad: req.body.prioridad
  };
  tareas.push(nuevaTarea);
  res.status(201).json(nuevaTarea);
}

 
 export function mostrarFormularioEditarTarea(req, res) {
 const id = Number(req.params.id);
 const tarea = tareas.find(tarea => tarea.id === id);
 if 
 (!tarea) {
 return res.status(404).send(error404Page());
 }
 res.send(editarTareaPage(tarea));
 }
 
export function actualizarTarea(req, res) {
  const id = Number(req.params.id);
  const tarea = tareas.find(t => t.id === id);
  if (!tarea) {
    return res.status(404).json({ mensaje: "Tarea no encontrada" });
  }
  tarea.titulo = req.body.titulo;
  tarea.descripcion = req.body.descripcion;
  tarea.estado = req.body.estado;
  tarea.prioridad = req.body.prioridad;
  res.json(tarea);
}
 
export function eliminarTarea(req, res) {
  const id = Number(req.params.id);
  const indice = tareas.findIndex(t => t.id === id);
  if (indice !== -1) {
    tareas.splice(indice, 1);
  }
  res.json({ mensaje: "Tarea eliminada" });
}