export function layout(titulo, contenido) {
  return `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${titulo}</title>

      <link 
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        rel="stylesheet"
      >
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css">
    </head>

    <body class="bg-light">

<nav class="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
  <div class="container-fluid">
    <a class="navbar-brand" href="/">
      <i class="bi bi-list-task"></i> Plataforma de Tareas
    </a>

<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
<span class="navbar-toggler-icon"></span>
</button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <div class="navbar-nav ms-auto">
        <a class="nav-link" href="/">
          <i class="bi bi-house-fill"></i> Inicio
        </a>
        <a class="nav-link" href="/tareas">
          <i class="bi bi-list-task"></i> Tareas
        </a>
        <a class="nav-link" href="/tareas/nueva">
          <i class="bi bi-plus-circle"></i> Nueva tarea
        </a>
        <a class="nav-link" href="/tareas/resumen">
          <i class="bi bi-graph-up"></i> Resumen
        </a>
      </div>
    </div>
  </div>
</nav>

      <main class="container">
        ${contenido}
      </main>
<footer class="mt-5 py-3 text-center text-muted border-top">
  <div class="container">
    <p class="mb-0">
      <i class="bi bi-code-slash"></i> ${process.env.APP_NAME} - v${process.env.APP_VERSION}
      | © ${new Date().getFullYear()} | Todos los derechos reservados :p
    </p>
  </div>
</footer>
      <script 
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js">
      </script>
    </body>
    </html>
  `;
}