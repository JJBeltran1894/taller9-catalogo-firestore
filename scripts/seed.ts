import { doc, setDoc } from "firebase/firestore";
import { db } from "../src/firebase";

const videojuegos = [
  { id: "GAME-001", titulo: "Elden Ring", plataforma: "PC", genero: "RPG", precio: 59.99, disponible: true, anioLanzamiento: 2022, especificaciones: { desarrollador: "FromSoftware", multijugador: true, clasificacion: "M", duracionHoras: 60 } },
  { id: "GAME-002", titulo: "The Legend of Zelda: Tears of the Kingdom", plataforma: "Nintendo Switch", genero: "Aventura", precio: 69.99, disponible: true, anioLanzamiento: 2023, especificaciones: { desarrollador: "Nintendo", multijugador: false, clasificacion: "E10+", duracionHoras: 75 } },
  { id: "GAME-003", titulo: "God of War Ragnarök", plataforma: "PlayStation", genero: "Acción", precio: 69.99, disponible: true, anioLanzamiento: 2022, especificaciones: { desarrollador: "Santa Monica Studio", multijugador: false, clasificacion: "M", duracionHoras: 35 } },
  { id: "GAME-004", titulo: "Halo Infinite", plataforma: "Xbox", genero: "Shooter", precio: 39.99, disponible: true, anioLanzamiento: 2021, especificaciones: { desarrollador: "343 Industries", multijugador: true, clasificacion: "T", duracionHoras: 15 } },
  { id: "GAME-005", titulo: "Baldur's Gate 3", plataforma: "PC", genero: "RPG", precio: 59.99, disponible: true, anioLanzamiento: 2023, especificaciones: { desarrollador: "Larian Studios", multijugador: true, clasificacion: "M", duracionHoras: 100 } },
  { id: "GAME-006", titulo: "Spider-Man 2", plataforma: "PlayStation", genero: "Acción", precio: 69.99, disponible: false, anioLanzamiento: 2023, especificaciones: { desarrollador: "Insomniac Games", multijugador: false, clasificacion: "T", duracionHoras: 25 } },
  { id: "GAME-007", titulo: "Forza Horizon 5", plataforma: "Xbox", genero: "Deportes", precio: 49.99, disponible: true, anioLanzamiento: 2021, especificaciones: { desarrollador: "Playground Games", multijugador: true, clasificacion: "E", duracionHoras: 40 } },
  { id: "GAME-008", titulo: "Super Mario Bros. Wonder", plataforma: "Nintendo Switch", genero: "Aventura", precio: 59.99, disponible: true, anioLanzamiento: 2023, especificaciones: { desarrollador: "Nintendo", multijugador: true, clasificacion: "E", duracionHoras: 12 } },
  { id: "GAME-009", titulo: "Cyberpunk 2077", plataforma: "PC", genero: "RPG", precio: 44.99, disponible: true, anioLanzamiento: 2020, especificaciones: { desarrollador: "CD Projekt Red", multijugador: false, clasificacion: "M", duracionHoras: 50 } },
  { id: "GAME-010", titulo: "The Last of Us Part I", plataforma: "PlayStation", genero: "Aventura", precio: 59.99, disponible: true, anioLanzamiento: 2022, especificaciones: { desarrollador: "Naughty Dog", multijugador: false, clasificacion: "M", duracionHoras: 18 } },
  { id: "GAME-011", titulo: "Starfield", plataforma: "Xbox", genero: "RPG", precio: 69.99, disponible: false, anioLanzamiento: 2023, especificaciones: { desarrollador: "Bethesda", multijugador: false, clasificacion: "M", duracionHoras: 65 } },
  { id: "GAME-012", titulo: "Hollow Knight", plataforma: "PC", genero: "Aventura", precio: 14.99, disponible: true, anioLanzamiento: 2017, especificaciones: { desarrollador: "Team Cherry", multijugador: false, clasificacion: "E10+", duracionHoras: 30 } },
  { id: "GAME-013", titulo: "Mario Kart 8 Deluxe", plataforma: "Nintendo Switch", genero: "Deportes", precio: 54.99, disponible: true, anioLanzamiento: 2017, especificaciones: { desarrollador: "Nintendo", multijugador: true, clasificacion: "E", duracionHoras: 20 } },
  { id: "GAME-014", titulo: "Final Fantasy XVI", plataforma: "PlayStation", genero: "RPG", precio: 59.99, disponible: true, anioLanzamiento: 2023, especificaciones: { desarrollador: "Square Enix", multijugador: false, clasificacion: "M", duracionHoras: 45 } },
  { id: "GAME-015", titulo: "Age of Empires IV", plataforma: "PC", genero: "Estrategia", precio: 39.99, disponible: true, anioLanzamiento: 2021, especificaciones: { desarrollador: "Relic Entertainment", multijugador: true, clasificacion: "T", duracionHoras: 40 } },
  { id: "GAME-016", titulo: "Gears 5", plataforma: "Xbox", genero: "Shooter", precio: 29.99, disponible: true, anioLanzamiento: 2019, especificaciones: { desarrollador: "The Coalition", multijugador: true, clasificacion: "M", duracionHoras: 14 } },
  { id: "GAME-017", titulo: "Hades", plataforma: "PC", genero: "Acción", precio: 24.99, disponible: true, anioLanzamiento: 2020, especificaciones: { desarrollador: "Supergiant Games", multijugador: false, clasificacion: "T", duracionHoras: 25 } },
  { id: "GAME-018", titulo: "Metroid Dread", plataforma: "Nintendo Switch", genero: "Acción", precio: 49.99, disponible: false, anioLanzamiento: 2021, especificaciones: { desarrollador: "MercurySteam", multijugador: false, clasificacion: "T", duracionHoras: 12 } },
  { id: "GAME-019", titulo: "Gran Turismo 7", plataforma: "PlayStation", genero: "Deportes", precio: 59.99, disponible: true, anioLanzamiento: 2022, especificaciones: { desarrollador: "Polyphony Digital", multijugador: true, clasificacion: "E", duracionHoras: 50 } },
  { id: "GAME-020", titulo: "Civilization VI", plataforma: "PC", genero: "Estrategia", precio: 29.99, disponible: true, anioLanzamiento: 2016, especificaciones: { desarrollador: "Firaxis Games", multijugador: true, clasificacion: "E10+", duracionHoras: 120 } },
  { id: "GAME-021", titulo: "Doom Eternal", plataforma: "PC", genero: "Shooter", precio: 34.99, disponible: true, anioLanzamiento: 2020, especificaciones: { desarrollador: "id Software", multijugador: true, clasificacion: "M", duracionHoras: 16 } },
  { id: "GAME-022", titulo: "Ghost of Tsushima", plataforma: "PlayStation", genero: "Acción", precio: 49.99, disponible: true, anioLanzamiento: 2020, especificaciones: { desarrollador: "Sucker Punch", multijugador: true, clasificacion: "M", duracionHoras: 40 } },
  { id: "GAME-023", titulo: "Sea of Thieves", plataforma: "Xbox", genero: "Aventura", precio: 39.99, disponible: true, anioLanzamiento: 2018, especificaciones: { desarrollador: "Rare", multijugador: true, clasificacion: "T", duracionHoras: 80 } },
  { id: "GAME-024", titulo: "Animal Crossing: New Horizons", plataforma: "Nintendo Switch", genero: "Estrategia", precio: 54.99, disponible: true, anioLanzamiento: 2020, especificaciones: { desarrollador: "Nintendo", multijugador: true, clasificacion: "E", duracionHoras: 90 } },
  { id: "GAME-025", titulo: "The Witcher 3: Wild Hunt", plataforma: "PC", genero: "RPG", precio: 19.99, disponible: true, anioLanzamiento: 2015, especificaciones: { desarrollador: "CD Projekt Red", multijugador: false, clasificacion: "M", duracionHoras: 70 } },
  { id: "GAME-026", titulo: "Horizon Forbidden West", plataforma: "PlayStation", genero: "Aventura", precio: 54.99, disponible: false, anioLanzamiento: 2022, especificaciones: { desarrollador: "Guerrilla Games", multijugador: false, clasificacion: "T", duracionHoras: 45 } },
  { id: "GAME-027", titulo: "Hi-Fi Rush", plataforma: "Xbox", genero: "Acción", precio: 29.99, disponible: true, anioLanzamiento: 2023, especificaciones: { desarrollador: "Tango Gameworks", multijugador: false, clasificacion: "T", duracionHoras: 12 } },
  { id: "GAME-028", titulo: "Splatoon 3", plataforma: "Nintendo Switch", genero: "Shooter", precio: 59.99, disponible: true, anioLanzamiento: 2022, especificaciones: { desarrollador: "Nintendo", multijugador: true, clasificacion: "E10+", duracionHoras: 30 } },
  { id: "GAME-029", titulo: "Stardew Valley", plataforma: "PC", genero: "Estrategia", precio: 14.99, disponible: true, anioLanzamiento: 2016, especificaciones: { desarrollador: "ConcernedApe", multijugador: true, clasificacion: "E10+", duracionHoras: 85 } },
  { id: "GAME-030", titulo: "EA Sports FC 25", plataforma: "PlayStation", genero: "Deportes", precio: 69.99, disponible: true, anioLanzamiento: 2024, especificaciones: { desarrollador: "EA Sports", multijugador: true, clasificacion: "E", duracionHoras: 50 } },
  { id: "GAME-031", titulo: "Microsoft Flight Simulator", plataforma: "Xbox", genero: "Estrategia", precio: 59.99, disponible: true, anioLanzamiento: 2020, especificaciones: { desarrollador: "Asobo Studio", multijugador: true, clasificacion: "E", duracionHoras: 100 } },
  { id: "GAME-032", titulo: "Xenoblade Chronicles 3", plataforma: "Nintendo Switch", genero: "RPG", precio: 59.99, disponible: true, anioLanzamiento: 2022, especificaciones: { desarrollador: "Monolith Soft", multijugador: false, clasificacion: "T", duracionHoras: 80 } },
  { id: "GAME-033", titulo: "Counter-Strike 2", plataforma: "PC", genero: "Shooter", precio: 15.00, disponible: true, anioLanzamiento: 2023, especificaciones: { desarrollador: "Valve", multijugador: true, clasificacion: "M", duracionHoras: 200 } },
  { id: "GAME-034", titulo: "Demon's Souls", plataforma: "PlayStation", genero: "RPG", precio: 49.99, disponible: false, anioLanzamiento: 2020, especificaciones: { desarrollador: "Bluepoint Games", multijugador: true, clasificacion: "M", duracionHoras: 30 } },
  { id: "GAME-035", titulo: "Ori and the Will of the Wisps", plataforma: "Xbox", genero: "Aventura", precio: 24.99, disponible: true, anioLanzamiento: 2020, especificaciones: { desarrollador: "Moon Studios", multijugador: false, clasificacion: "E", duracionHoras: 15 } },
  { id: "GAME-036", titulo: "Fire Emblem Engage", plataforma: "Nintendo Switch", genero: "Estrategia", precio: 54.99, disponible: false, anioLanzamiento: 2023, especificaciones: { desarrollador: "Intelligent Systems", multijugador: false, clasificacion: "T", duracionHoras: 50 } },
  { id: "GAME-037", titulo: "Red Dead Redemption 2", plataforma: "PC", genero: "Aventura", precio: 39.99, disponible: true, anioLanzamiento: 2018, especificaciones: { desarrollador: "Rockstar Games", multijugador: true, clasificacion: "M", duracionHoras: 65 } },
  { id: "GAME-038", titulo: "Returnal", plataforma: "PlayStation", genero: "Shooter", precio: 44.99, disponible: true, anioLanzamiento: 2021, especificaciones: { desarrollador: "Housemarque", multijugador: true, clasificacion: "T", duracionHoras: 22 } },
  { id: "GAME-039", titulo: "F1 24", plataforma: "Xbox", genero: "Deportes", precio: 59.99, disponible: true, anioLanzamiento: 2024, especificaciones: { desarrollador: "Codemasters", multijugador: true, clasificacion: "E", duracionHoras: 35 } },
  { id: "GAME-040", titulo: "Pikmin 4", plataforma: "Nintendo Switch", genero: "Estrategia", precio: 59.99, disponible: true, anioLanzamiento: 2023, especificaciones: { desarrollador: "Nintendo", multijugador: true, clasificacion: "E10+", duracionHoras: 25 } },
];

async function seed() {
  console.log("Iniciando siembra de 40 videojuegos...");
  for (const juego of videojuegos) {
    const { id, ...datos } = juego;
    await setDoc(doc(db, "videojuegos", id), datos);
  }
  console.log("Siembra completada: 40 documentos creados en la colección 'videojuegos'.");
}

seed();