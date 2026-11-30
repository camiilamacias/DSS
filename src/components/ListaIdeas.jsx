import { useState } from 'react';

function ListaIdeas({ ideas, onEditar, onEliminar }) {
  const [editandoId, setEditandoId] = useState(null);
  const [nuevoId, setNuevoId] = useState('');
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [errorEdicion, setErrorEdicion] = useState('');

  const iniciarEdicion = (idea) => {
    setEditandoId(idea.id);
    setNuevoId(idea.id);
    setNuevoNombre(idea.nombre);
    setErrorEdicion('');
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setErrorEdicion('');
  };

  const guardarEdicion = (idOriginal) => {
    const idLimpio = nuevoId.trim();
    const nombreLimpio = nuevoNombre.trim();

    if (!idLimpio || !nombreLimpio) {
      setErrorEdicion('El ID y el nombre son obligatorios.');
      return;
    }

    const existe = ideas.some(
      (item) => item.id !== idOriginal && item.id.toLowerCase() === idLimpio.toLowerCase()
    );
    if (existe) {
      setErrorEdicion('Ya existe una idea con ese ID en este proyecto.');
      return;
    }

    onEditar(idOriginal, { id: idLimpio, nombre: nombreLimpio });
    setEditandoId(null);
    setErrorEdicion('');
  };

  if (ideas.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-gray-500">
        No hay ideas registradas para este proyecto.
      </p>
    );
  }

  return (
    <div>
      {errorEdicion && (
        <p className="mb-3 rounded bg-red-50 px-3 py-2 text-sm text-red-600">
          {errorEdicion}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 text-gray-600">
              <th className="w-36 px-4 py-2.5 font-semibold">ID</th>
              <th className="px-4 py-2.5 font-semibold">Nombre de la idea</th>
              <th className="w-40 px-4 py-2.5 text-right font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {ideas.map((idea) => {
              const estaEditando = editandoId === idea.id;

              return (
                <tr key={idea.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 align-middle">
                    {estaEditando ? (
                      <input
                        type="text"
                        value={nuevoId}
                        onChange={(e) => setNuevoId(e.target.value)}
                        className="w-full rounded border border-gray-300 px-2 py-1 font-mono text-sm"
                      />
                    ) : (
                      <span className="font-mono font-medium text-gray-700">{idea.id}</span>
                    )}
                  </td>

                  <td className="px-4 py-3 align-middle">
                    {estaEditando ? (
                      <input
                        type="text"
                        value={nuevoNombre}
                        onChange={(e) => setNuevoNombre(e.target.value)}
                        className="w-full rounded border border-gray-300 px-2 py-1 text-sm"
                      />
                    ) : (
                      <span className="text-gray-900">{idea.nombre}</span>
                    )}
                  </td>

                  <td className="px-4 py-3 text-right align-middle">
                    {estaEditando ? (
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => guardarEdicion(idea.id)}
                          className="rounded bg-blue-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-blue-700"
                        >
                          Guardar
                        </button>
                        <button
                          type="button"
                          onClick={cancelarEdicion}
                          className="rounded border border-gray-300 px-2.5 py-1 text-xs text-gray-600 hover:bg-gray-100"
                        >
                          Cancelar
                        </button>
                      </div>
                    ) : (
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => iniciarEdicion(idea)}
                          className="rounded border border-gray-300 px-2.5 py-1 text-xs text-gray-700 hover:bg-gray-100"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => onEliminar(idea.id)}
                          className="rounded border border-red-200 px-2.5 py-1 text-xs text-red-600 hover:bg-red-50"
                        >
                          Eliminar
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ListaIdeas;
