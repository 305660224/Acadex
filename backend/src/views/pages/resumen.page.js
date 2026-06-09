import { layout } from "../layout.js";

export function resumenPage(tareas, appName, appVersion) {
  const total = tareas.length;
  const pendientes = tareas.filter(t => t.estado === "pendiente").length;
  const enProgreso = tareas.filter(t => t.estado === "en progreso").length;
  const completadas = tareas.filter(t => t.estado === "completada").length;
  
  const prioridadAlta = tareas.filter(t => t.prioridad === "alta").length;
  const prioridadMedia = tareas.filter(t => t.prioridad === "media").length;
  const prioridadBaja = tareas.filter(t => t.prioridad === "baja").length;
  
  const contenido = `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1><i class="bi bi-graph-up"></i> Resumen de Tareas</h1>
      <a href="/tareas" class="btn btn-outline-primary">
        <i class="bi bi-arrow-left"></i> Volver a tareas
      </a>
    </div>
    
    <div class="row mb-1">
      <div class="col-md-2">
        <div class="card text-white bg-primary mb-3 shadow-sm">
          <div class="card-body text-center">
            <i class="bi bi-list-check fs-1"></i>
            <h2 class="mt-2">${total}</h2>
            <p class="mb-0">Total tareas</p>
          </div>
        </div>
      </div>
      <div class="col-md-2">
        <div class="card text-white bg-danger mb-1 shadow-sm">
          <div class="card-body text-center">
            <i class="bi bi-clock fs-1"></i>
            <h2 class="mt-2">${pendientes}</h2>
            <p class="mb-0">Pendientes</p>
          </div>
        </div>
      </div>
      <div class="col-md-2">
        <div class="card text-white bg-warning mb-1 shadow-sm">
          <div class="card-body text-center">
            <i class="bi bi-arrow-repeat fs-1"></i>
            <h2 class="mt-2">${enProgreso}</h2>
            <p class="mb-0">En progreso</p>
          </div>
        </div>
      </div>
      <div class="col-md-2">
        <div class="card text-white bg-success mb-1 shadow-sm">
          <div class="card-body text-center">
            <i class="bi bi-check2-circle fs-1"></i>
            <h2 class="mt-2">${completadas}</h2>
            <p class="mb-0">Completadas</p>
          </div>
        </div>
      </div>
    <div class="col-md-2">
        <div class="card text-white bg-success mb-1 shadow-sm">
          <div class="card-body text-center">
            <i class="bi bi-check2-circle fs-1"></i>
            <h2 class="mt-2">${0}</h2>
            <p class="mb-0">aaaa</p>
          </div>
        </div>
      </div>
          <div class="col-md-2">
        <div class="card text-white bg-success mb-1 shadow-sm">
          <div class="card-body text-center">
            <i class="bi bi-check2-circle fs-1"></i>
            <h2 class="mt-2">${0}</h2>
            <p class="mb-0">aaaa</p>
          </div>
        </div>
      </div>
      
    </div>
    
    <div class="card shadow-sm">
      <div class="card-header bg-secondary text-white">
        <i class="bi bi-pie-chart"></i> Distribución por prioridad
      </div>
      <div class="card-body">
        <div class="row">
          <div class="col-md-4">
            <div class="alert alert-danger text-center">
              <i class="bi bi-flag-fill"></i> Alta: ${prioridadAlta}
            </div>
          </div>
          <div class="col-md-4">
            <div class="alert alert-warning text-center">
              <i class="bi bi-flag"></i> Media: ${prioridadMedia}
            </div>
          </div>
          <div class="col-md-4">
            <div class="alert alert-success text-center">
              <i class="bi bi-flag"></i> Baja: ${prioridadBaja}
            </div>
          </div>
        </div>
      </div>
      <div class="card-footer text-muted text-center">
        ${appName} - v${appVersion}
      </div>
    </div>
  `;
  
  return layout("Resumen de tareas", contenido);
}