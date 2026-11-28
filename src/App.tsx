import "./App.css";
import { CatalogoVideojuegos } from "./components/CatalogoVideojuegos";

function App() {
  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Catálogo de Videojuegos — Cloud Firestore</h1>
        <p>Aplicación NoSQL de solo consulta con filtros compuestos y paginación por cursor</p>
      </header>
      <CatalogoVideojuegos />
    </main>
  );
}

export default App;