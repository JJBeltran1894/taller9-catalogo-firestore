import { useEffect, useState } from "react";
import type { DocumentData, QueryDocumentSnapshot } from "firebase/firestore";
import {
  consultarVideojuegos,
  type PatronConsulta,
  type Videojuego,
} from "../services/videojuegoService";

export const CatalogoVideojuegos = () => {
  const [videojuegos, setVideojuegos] = useState<Videojuego[]>([]);
  const [patronActivo, setPatronActivo] = useState<PatronConsulta>({ tipo: "todos" });
  const [plataforma, setPlataforma] = useState("PC");
  const [genero, setGenero] = useState("RPG");
  const [precioMin, setPrecioMin] = useState(20);
  const [precioMax, setPrecioMax] = useState(50);

  const [ultimoDoc, setUltimoDoc] =
    useState<QueryDocumentSnapshot<DocumentData> | null>(null);
  const [historialCursores, setHistorialCursores] = useState<
    (QueryDocumentSnapshot<DocumentData> | null)[]
  >([null]);
  const [paginaActual, setPaginaActual] = useState(1);
  const [hayMas, setHayMas] = useState(true);
  const [cargando, setCargando] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const ejecutarNuevaConsulta = async (nuevoPatron: PatronConsulta) => {
    setCargando(true);
    setErrorMsg(null);
    try {
      const res = await consultarVideojuegos(nuevoPatron, null);
      setPatronActivo(nuevoPatron);
      setVideojuegos(res.videojuegos);
      setUltimoDoc(res.ultimoDocumento);
      setHistorialCursores([null]);
      setPaginaActual(1);
      setHayMas(res.videojuegos.length === 10);
    } catch (error: any) {
      console.error("Error en consulta Firestore:", error);
      setErrorMsg(error.message || "Error al consultar Firestore.");
      setVideojuegos([]);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    ejecutarNuevaConsulta({ tipo: "todos" });
  }, []);

  const siguientePagina = async () => {
    if (!ultimoDoc || !hayMas) return;
    setCargando(true);
    setErrorMsg(null);
    try {
      const res = await consultarVideojuegos(patronActivo, ultimoDoc);
      if (res.videojuegos.length === 0) {
        setHayMas(false);
        return;
      }
      setVideojuegos(res.videojuegos);
      setHistorialCursores((prev) => [...prev, ultimoDoc]);
      setUltimoDoc(res.ultimoDocumento);
      setPaginaActual((prev) => prev + 1);
      setHayMas(res.videojuegos.length === 10);
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message);
    } finally {
      setCargando(false);
    }
  };

  const paginaAnterior = async () => {
    if (paginaActual <= 1) return;
    setCargando(true);
    setErrorMsg(null);
    try {
      const cursorAnterior = historialCursores[paginaActual - 2];
      const res = await consultarVideojuegos(patronActivo, cursorAnterior);
      setVideojuegos(res.videojuegos);
      setUltimoDoc(res.ultimoDocumento);
      setHistorialCursores((prev) => prev.slice(0, -1));
      setPaginaActual((prev) => prev - 1);
      setHayMas(true);
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message);
    } finally {
      setCargando(false);
    }
  };

  const getPlataformaClase = (plataforma: string) => {
  switch (plataforma) {
    case "Xbox":
      return "plat-xbox";
    case "PlayStation":
      return "plat-ps";
    case "Nintendo Switch":
      return "plat-switch";
    default:
      return "plat-pc";
  }
};

  return (
    <div className="catalogo-container">
      {/* Panel de Filtros / Patrones de Acceso */}
      <section className="filtros-panel">
        {/* Fila 1: Consultas rápidas */}
        <div className="filtros-rapidos">
          <span className="filtros-label">Consultas rápidas:</span>
          <div className="rapidos-btns">
            <button
              className={patronActivo.tipo === "todos" ? "btn-active" : ""}
              onClick={() => ejecutarNuevaConsulta({ tipo: "todos" })}
            >
              1. Todos (A-Z)
            </button>
            <button
              className={patronActivo.tipo === "disponibles" ? "btn-active" : ""}
              onClick={() => ejecutarNuevaConsulta({ tipo: "disponibles" })}
            >
              2. Solo Disponibles (Precio ASC)
            </button>
          </div>
        </div>

        {/* Fila 2: Consultas con parámetros en 3 columnas iguales */}
        <div className="filtros-grid">
          <div className="filtro-card">
            <label className="filtros-label">3. Por Plataforma</label>
            <div className="filtro-controls">
              <select value={plataforma} onChange={(e) => setPlataforma(e.target.value)}>
                <option value="PC">PC</option>
                <option value="PlayStation">PlayStation</option>
                <option value="Xbox">Xbox</option>
                <option value="Nintendo Switch">Nintendo Switch</option>
              </select>
              <button
                className={patronActivo.tipo === "plataforma" ? "btn-active" : ""}
                onClick={() => ejecutarNuevaConsulta({ tipo: "plataforma", plataforma })}
              >
                Filtrar
              </button>
            </div>
          </div>

          <div className="filtro-card">
            <label className="filtros-label">4. Rango de Precio ($)</label>
            <div className="filtro-controls">
              <input
                type="number"
                value={precioMin}
                onChange={(e) => setPrecioMin(Number(e.target.value))}
                placeholder="Mín"
                aria-label="Precio mínimo"
              />
              <span className="rango-sep">–</span>
              <input
                type="number"
                value={precioMax}
                onChange={(e) => setPrecioMax(Number(e.target.value))}
                placeholder="Máx"
                aria-label="Precio máximo"
              />
              <button
                className={patronActivo.tipo === "rangoPrecio" ? "btn-active" : ""}
                onClick={() =>
                  ejecutarNuevaConsulta({ tipo: "rangoPrecio", min: precioMin, max: precioMax })
                }
              >
                Buscar
              </button>
            </div>
          </div>

          <div className="filtro-card">
            <label className="filtros-label">5. Género + Disponible (Año DESC)</label>
            <div className="filtro-controls">
              <select value={genero} onChange={(e) => setGenero(e.target.value)}>
                <option value="RPG">RPG</option>
                <option value="Acción">Acción</option>
                <option value="Aventura">Aventura</option>
                <option value="Shooter">Shooter</option>
                <option value="Deportes">Deportes</option>
                <option value="Estrategia">Estrategia</option>
              </select>
              <button
                className={patronActivo.tipo === "generoDisponible" ? "btn-active" : ""}
                onClick={() => ejecutarNuevaConsulta({ tipo: "generoDisponible", genero })}
              >
                Filtrar
              </button>
            </div>
          </div>
        </div>
      </section>

      {errorMsg && (
        <div className="error-box">
          <strong>Firestore requiere acción (revisa la consola del navegador para el enlace del índice):</strong>
          <p>{errorMsg}</p>
        </div>
      )}

      {/* Barra de estado y paginación */}
      <div className="paginacion-bar">
        <span>
          Página <strong>{paginaActual}</strong> — Mostrando {videojuegos.length} resultados
        </span>
        <div className="paginacion-botones">
          <button onClick={paginaAnterior} disabled={paginaActual === 1 || cargando}>
            ← Anterior
          </button>
          <button onClick={siguientePagina} disabled={!hayMas || !ultimoDoc || cargando}>
            Siguiente →
          </button>
        </div>
      </div>

      {/* Cuadrícula de Cards */}
      {cargando ? (
        <p className="estado-texto">Consultando Cloud Firestore...</p>
      ) : videojuegos.length === 0 ? (
        <p className="estado-texto">No se encontraron videojuegos para este criterio.</p>
      ) : (
        <div className="cards-grid">
          {videojuegos.map((juego) => (
            <article key={juego.id} className="game-card">
              <div className="card-top">
                <div className="card-top-left">
                  <span className="badge-id">{juego.id}</span>
                  <span className={`badge-plat ${getPlataformaClase(juego.plataforma)}`}>
                    {juego.plataforma}
                  </span>
                </div>
                <span className={`badge-estado ${juego.disponible ? "ok" : "no"}`}>
                  {juego.disponible ? "Disponible" : "Agotado"}
                </span>
              </div>

              <div className="card-headline">
                <h3 className="game-title">{juego.titulo}</h3>
                <span className="game-year">{juego.anioLanzamiento}</span>
              </div>

              <div className="specs-grid">
                <div className="spec-item">
                  <span className="spec-label">Género</span>
                  <span className="spec-value genero-pill">{juego.genero}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Modo</span>
                  <span className="spec-value">
                    {juego.especificaciones.multijugador ? "Multijugador" : "Un jugador"}
                  </span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Duración</span>
                  <span className="spec-value">{juego.especificaciones.duracionHoras}h</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">ESRB</span>
                  <span className="spec-value esrb-pill">
                    {juego.especificaciones.clasificacion}
                  </span>
                </div>
              </div>

              <div className="card-footer">
                <div className="dev-info">
                  <span className="spec-label">Desarrollador</span>
                  <span className="dev-name">{juego.especificaciones.desarrollador}</span>
                </div>
                <span className="game-price">${juego.precio.toFixed(2)}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};