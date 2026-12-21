/* =========================================
   MANGOTEX V2.1.2
   LIVE MARKET SYNCHRONIZATION
========================================= */

import { db } from "./firebase.js";

import {
  collection,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const estadosValidos = [
  "disponible",
  "agotado",
  "proximamente"
];

const catalogoOriginal = new Map(
  productos.map(producto => [
    producto.id,
    {
      precios: { ...producto.precios },
      nuevo: producto.nuevo,
      oferta: producto.oferta
    }
  ])
);

/* RESTABLECER CATÁLOGO */

function restablecerCatalogo() {

  productos.forEach(producto => {

    const original = catalogoOriginal.get(producto.id);

    producto.estado = "agotado";
    producto.disponible = false;
    producto.precios = { ...original.precios };
    producto.nuevo = original.nuevo;
    producto.oferta = original.oferta;

  });

}

/* ACTUALIZAR INTERFAZ */

function actualizarMercado() {

  const ventana = document.getElementById(
    "ventanaFragancia"
  );

  if (ventana?.open) {
    ventana.close();
  }

  renderizarProductos();
  renderizarCarrito();

}

/* SINCRONIZACIÓN EN TIEMPO REAL */

onSnapshot(

  collection(db, "productos"),

  { includeMetadataChanges: true },

  snapshot => {

    restablecerCatalogo();

    if (
      snapshot.metadata.fromCache ||
      snapshot.metadata.hasPendingWrites
    ) {

      actualizarMercado();

      return;

    }

    snapshot.forEach(documento => {

      const producto = productos.find(
        p => p.id === documento.id
      );

      if (!producto) return;

      const datos = documento.data();

      if (
        !estadosValidos.includes(datos.estado) ||
        !Number.isFinite(datos.precios?.[5]) ||
        !Number.isFinite(datos.precios?.[10]) ||
        datos.precios[5] <= 0 ||
        datos.precios[10] <= 0 ||
        datos.precios[5] > 100000 ||
        datos.precios[10] > 100000 ||
        typeof datos.nuevo !== "boolean" ||
        typeof datos.oferta !== "boolean"
      ) return;

      producto.estado = datos.estado;

      producto.disponible =
        datos.estado === "disponible";

      producto.precios = {
        "5": datos.precios[5],
        "10": datos.precios[10]
      };

      producto.nuevo = datos.nuevo;
      producto.oferta = datos.oferta;

    });

    actualizarMercado();

    console.info(
      "Mangotex | Catálogo sincronizado con Firebase."
    );

  },

  error => {

    restablecerCatalogo();
    actualizarMercado();

    console.error(
      "Mangotex | Error de sincronización:",
      error.code
    );

  }

);
