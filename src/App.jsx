import { useState, useEffect } from 'react';
import ListaIdeas from './components/ListaIdeas';

const STORAGE_KEY = 'dss_proyectos_ideas';

const proyectosIniciales = [
  {
    id: 'p1',
    nombre: 'Sistema de Inventario',
    ideas: [
      { id: 'ID-01', nombre: 'Lectura de productos con código de barras' },
      { id: 'ID-02', nombre: 'Alerta automática de stock mínimo' },
    ],
  },
  {
    id: 'p2',
    nombre: 'Mejora de Atención al Cliente',
    ideas: [
      { id: 'ID-01', nombre: 'Encuesta rápida al finalizar soporte' },
    ],
  },
];

function cargarProyectos() {
  try {
    const datos = localStorage.getItem(STORAGE_KEY);
    if (!datos) return proyectosIniciales;
    const parsed = JSON.parse(datos);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : proyectosIniciales;
  } catch {
    return proyectosIniciales;
  }
}

export default function App() {
  const [proyectos, setProyectos] = useState(cargarProyectos);
  const [proyectoId, setProyectoId] = useState(() => cargarProyectos()[0].id);

  // Estado del formulario de nueva idea
  const [idIdea, setIdIdea] = useState('');
  const [nombreIdea, setNombreIdea] = useState('');
  const [error, setError] = useState('');

  // Estado para agregar un proyecto nuevo
  const [creandoProyecto, setCreandoProyecto] = useState(false);
  const [nuevoProyecto, setNuevoProyecto] = useState('');

  // Guardar automáticamente en localStorage cada vez que cambian los proyectos
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(proyectos));
  }, [proyectos]);

  const proyectoActual = proyectos.find((p) => p.id === proyectoId) || proyectos[0];

  const agregarProyecto = (e) => {
    e.preventDefault();
    const nombre = nuevoProyecto.trim();
    if (!nombre) return;

    const creado = {
      id: 'p-' + Date.now(),
      nombre,
      ideas: [],
    };

    setProyectos([...proyectos, creado]);
    setProyectoId(creado.id);
    setNuevoProyecto('');
    setCreandoProyecto(false);
  };

  const agregarIdea = (e) => {
    e.preventDefault();
    const idLimpio = idIdea.trim();
    const nombreLimpio = nombreIdea.trim();

    if (!idLimpio || !nombreLimpio) {
      setError('Debes ingresar el ID y el nombre de la idea.');
      return;
    }

    const repetido = proyectoActual.ideas.some(
      (idea) => idea.id.toLowerCase() === idLimpio.toLowerCase()
    );
    if (repetido) {
      setError(`El ID "${idLimpio}" ya existe en este proyecto.`);
      return;
    }

    setProyectos(
      proyectos.map((p) =>
        p.id === proyectoActual.id
          ? { ...p, ideas: [...p.ideas, { id: idLimpio, nombre: nombreLimpio }] }
          : p
      )
    );

    setIdIdea('');
    setNombreIdea('');
    setError('');
  };

  const editarIdea = (idOriginal, datosNuevos) => {
    setProyectos(
      proyectos.map((p) =>
        p.id === proyectoActual.id
          ? {
              ...p,
              ideas: p.ideas.map((idea) =>
                idea.id === idOriginal ? datosNuevos : idea
              ),
            }
          : p
      )
    );
  };

  const eliminarIdea = (idAEliminar) => {
    setProyectos(
      proyectos.map((p) =>
        p.id === proyectoActual.id
          ? { ...p, ideas: p.ideas.filter((idea) => idea.id !== idAEliminar) }
          : p
      )
    );
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Encabezado y selector de proyecto */}
        <div className="rounded-lg border border-gray-200 bg-white p-5">
          <h1 className="text-xl font-bold text-gray-900">Lluvia de Ideas (DSS)</h1>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label htmlFor="select-proyecto" className="text-sm font-medium text-gray-700">
              Proyecto:
            </label>

            <select
              id="select-proyecto"
              value={proyectoActual.id}
              onChange={(e) => {
                setProyectoId(e.target.value);
                setError('');
              }}
              className="rounded border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-800"
            >
              {proyectos.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nombre}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setCreandoProyecto(!creandoProyecto)}
              className="rounded border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
            >
              {creandoProyecto ? 'Cancelar' : '+ Nuevo proyecto'}
            </button>
          </div>

          {creandoProyecto && (
            <form onSubmit={agregarProyecto} className="mt-3 flex gap-2">
              <input
                type="text"
                value={nuevoProyecto}
                onChange={(e) => setNuevoProyecto(e.target.value)}
                placeholder="Nombre del nuevo proyecto"
                className="flex-1 rounded border border-gray-300 px-3 py-1.5 text-sm"
                autoFocus
              />
              <button
                type="submit"
                className="rounded bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
              >
                Crear
              </button>
            </form>
          )}
        </div>

        {/* Formulario para guardar ID y Nombre */}
        <div className="rounded-lg border border-gray-200 bg-white p-5">
          <h2 className="mb-3 text-base font-semibold text-gray-800">
            Agregar idea a: <span className="text-blue-700">{proyectoActual.nombre}</span>
          </h2>

          <form onSubmit={agregarIdea} className="grid grid-cols-1 gap-3 sm:grid-cols-12">
            <div className="sm:col-span-3">
              <label htmlFor="input-id" className="mb-1 block text-xs font-medium text-gray-600">
                ID
              </label>
              <input
                id="input-id"
                type="text"
                value={idIdea}
                onChange={(e) => {
                  setIdIdea(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Ej. ID-03"
                className="w-full rounded border border-gray-300 px-3 py-2 font-mono text-sm"
              />
            </div>

            <div className="sm:col-span-6">
              <label htmlFor="input-nombre" className="mb-1 block text-xs font-medium text-gray-600">
                Nombre de la idea
              </label>
              <input
                id="input-nombre"
                type="text"
                value={nombreIdea}
                onChange={(e) => {
                  setNombreIdea(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Escribe la idea..."
                className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-end sm:col-span-3">
              <button
                type="submit"
                className="w-full rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Guardar idea
              </button>
            </div>
          </form>

          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </div>

        {/* Tabla de ideas del proyecto */}
        <div className="rounded-lg border border-gray-200 bg-white p-5">
          <h2 className="mb-3 text-base font-semibold text-gray-800">
            Ideas guardadas ({proyectoActual.ideas.length})
          </h2>

          <ListaIdeas
            ideas={proyectoActual.ideas}
            onEditar={editarIdea}
            onEliminar={eliminarIdea}
          />
        </div>
      </div>
    </div>
  );
}
