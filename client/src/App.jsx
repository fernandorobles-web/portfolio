// src/App.jsx
function App() {
  // Este componente es la página completa de tu portafolio.
  // No usamos estado todavía, es solo UI estática y limpia.
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto max-w-5xl px-4 py-8 space-y-12">
        {/* Header / Presentación */}
        <header className="space-y-2 border-b border-slate-200 pb-6">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Portafolio · Desarrollador Junior
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">
            Fernando Robles
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Desarrollador Full Stack Junior orientado a construir aplicaciones
            web modernas con <strong>React</strong>, <strong>Node.js</strong> y{' '}
            <strong>MongoDB</strong>. Este portafolio muestra proyectos
            pensados específicamente para entrevistas técnicas.
          </p>
        </header>

        {/* Sección de proyectos */}
        <main className="space-y-10">
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h2 className="text-xl font-semibold tracking-tight">
                Proyectos destacados
              </h2>
              <p className="text-xs text-slate-500">
                Cada proyecto está pensado para demostrar skills específicos.
              </p>
            </div>

            {/* Card del CRM Integral */}
            <article className="rounded-2xl border border-slate-200 bg-white shadow-sm px-5 py-4 space-y-4">
              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-slate-900">
                    CRM Integral · React + Node + MongoDB
                  </h3>
                  <p className="text-sm text-slate-600 max-w-xl">
                    Aplicación CRM completa para gestión de clientes, finanzas y
                    logística. Pensada como proyecto de portafolio profesional
                    para mostrar un flujo de trabajo real de una empresa.
                  </p>
                </div>
                <div className="flex flex-row gap-2 md:flex-col md:items-end">
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-700">
                    Full Stack · MERN
                  </span>
                </div>
              </div>

              {/* Tags de tecnologías */}
              <div className="flex flex-wrap gap-2 text-[11px]">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                  React + Vite
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                  Tailwind CSS
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                  Node.js + Express
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                  MongoDB + Mongoose
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                  Recharts
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                  Leaflet (Mapas)
                </span>
              </div>

              {/* Detalle resumido de funcionalidades */}
              <div className="grid gap-3 md:grid-cols-2 text-sm text-slate-700">
                <ul className="space-y-1 list-disc list-inside">
                  <li>Dashboard con CRUD de clientes, búsqueda y filtros.</li>
                  <li>
                    KPIs reales: total de clientes, ingresos del mes y nº de
                    transacciones.
                  </li>
                  <li>
                    Detalle de cliente con historial financiero y mini-mapa.
                  </li>
                </ul>
                <ul className="space-y-1 list-disc list-inside">
                  <li>
                    Módulo de Finanzas con filtros, gráficos y exportación a
                    CSV.
                  </li>
                  <li>
                    Módulo de Logística con mapa interactivo y marcadores por
                    cliente.
                  </li>
                  <li>Arquitectura separada frontend / backend / base de datos.</li>
                </ul>
              </div>

              {/* Acciones / enlaces */}
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-200">
                <a
                  href="https://github.com/fernandorobles-web/crm-integral-portfolio"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Ver repositorio en GitHub
                </a>
                <a
                  href="#"
                  className="inline-flex items-center rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Ver demo (pendiente de despliegue)
                </a>
                <p className="text-[11px] text-slate-500">
                  En una entrevista puedo explicar arquitectura, módulos y
                  decisiones técnicas de este proyecto.
                </p>
              </div>
            </article>

            {/* Espacio para futuros proyectos */}
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-500">
              Aquí se pueden agregar más proyectos (por ejemplo: sistema de
              asistencia con NFC, herramientas internas para empresa, etc.).
            </div>
          </section>

          {/* Sección breve de perfil */}
          <section className="space-y-3 border-t border-slate-200 pt-6">
            <h2 className="text-lg font-semibold tracking-tight">
              Sobre mí
            </h2>
            <p className="max-w-3xl text-sm text-slate-600">
              Desarrollador en formación con foco en aplicaciones web
              empresariales. Me interesa trabajar con stacks modernos (React,
              Node, MongoDB) y participar en equipos donde pueda seguir
              aprendiendo buenas prácticas, diseño de APIs y patrones de
              arquitectura.
            </p>
          </section>
        </main>

        {/* Footer simple */}
        <footer className="border-t border-slate-200 pt-4 text-[11px] text-slate-500 flex justify-between flex-wrap gap-2">
          <span>Portafolio · Tomas Larenas</span>
          <span>Disponible para oportunidades como Desarrollador Junior</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
