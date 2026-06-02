import { Router } from "express";
import { tareas } from "../data/tareas.data.js";
import { resumenPage } from "../views/pages/resumen.page.js";
import {
 listarTareas,
 verDetalleTarea,
 mostrarFormularioNuevaTarea,
 crearTarea,
 mostrarFormularioEditarTarea,
 actualizarTarea,
 eliminarTarea
} from "../controllers/tareas.controller.js";

const router = Router();

router.get("/", listarTareas);
router.get("/nueva", mostrarFormularioNuevaTarea);
router.post("/", crearTarea);

router.get("/resumen", (req, res) => {
  res.send(resumenPage(tareas, process.env.APP_NAME, process.env.APP_VERSION));
});

router.get("/:id", verDetalleTarea);
router.get("/:id/editar", mostrarFormularioEditarTarea);
router.post("/:id/editar", actualizarTarea);
router.post("/:id/eliminar", eliminarTarea);

export default router;