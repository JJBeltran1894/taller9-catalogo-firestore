import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  where,
  type DocumentData,
  type QueryConstraint,
  type QueryDocumentSnapshot,
} from "firebase/firestore";
import { db } from "../firebase";

export interface Especificaciones {
  desarrollador: string;
  multijugador: boolean;
  clasificacion: string;
  duracionHoras: number;
}

export interface Videojuego {
  id: string;
  titulo: string;
  plataforma: string;
  genero: string;
  precio: number;
  disponible: boolean;
  anioLanzamiento: number;
  especificaciones: Especificaciones;
}

export type PatronConsulta =
  | { tipo: "todos" }
  | { tipo: "plataforma"; plataforma: string }
  | { tipo: "disponibles" }
  | { tipo: "rangoPrecio"; min: number; max: number }
  | { tipo: "generoDisponible"; genero: string };

const PAGE_SIZE = 10;

export const consultarVideojuegos = async (
  patron: PatronConsulta,
  cursor: QueryDocumentSnapshot<DocumentData> | null = null
) => {
  const coleccionRef = collection(db, "videojuegos");
  const restricciones: QueryConstraint[] = [];

  switch (patron.tipo) {
    case "todos":
      restricciones.push(orderBy("titulo", "asc"));
      break;

    case "plataforma":
      restricciones.push(
        where("plataforma", "==", patron.plataforma),
        orderBy("titulo", "asc")
      );
      break;

    case "disponibles":
      restricciones.push(
        where("disponible", "==", true),
        orderBy("precio", "asc")
      );
      break;

    case "rangoPrecio":
      restricciones.push(
        where("precio", ">=", patron.min),
        where("precio", "<=", patron.max),
        orderBy("precio", "asc")
      );
      break;

    case "generoDisponible":
      restricciones.push(
        where("genero", "==", patron.genero),
        where("disponible", "==", true),
        orderBy("anioLanzamiento", "desc")
      );
      break;
  }

  if (cursor) {
    restricciones.push(startAfter(cursor));
  }

  restricciones.push(limit(PAGE_SIZE));

  const q = query(coleccionRef, ...restricciones);
  const snapshot = await getDocs(q);

  const videojuegos: Videojuego[] = snapshot.docs.map((documento) => ({
    id: documento.id,
    ...documento.data(),
  })) as Videojuego[];

  const ultimoDocumento =
    snapshot.docs.length > 0 ? snapshot.docs[snapshot.docs.length - 1] : null;

  return { videojuegos, ultimoDocumento };
};