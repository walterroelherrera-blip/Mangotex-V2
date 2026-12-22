/* =========================================
   MANGOTEX V2.2.2
   ACTIVITY HISTORY ENGINE
========================================= */

import { auth, db } from "./firebase.js";

import {
  collection,
  doc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const lista = document.getElementById("listaHistorial");

let cancelarHistorial = null;
let usuarioActual = null;

/* =========================================
   REGISTRAR OPERACIÓN
========================================= */

export function registrarActividad(
  lote,
  tipo,
  producto,
  anterior,
  nuevo
){

  const usuario = auth.currentUser;

  if(!usuario){
    throw new Error("Sesión no autorizada.");
  }

  const referencia = doc(
    collection(db, "historial")
  );

  lote.set(referencia, {

    tipo: tipo,

    productoId: producto.id,

    productoNombre: producto.nombre,

    anterior: anterior ?? null,

    nuevo: nuevo,

    administrador: usuario.uid,

    fecha: serverTimestamp()

  });

}

/* =========================================
   FORMATEAR VALORES
========================================= */

function formatearValor(valor){

  if(valor === null || valor === undefined){
    return "Sin registrar";
  }

  if(typeof valor === "boolean"){
    return valor ? "Activado" : "Desactivado";
  }

  if(typeof valor === "object"){
    return JSON.stringify(valor);
  }

  return String(valor);

}

function agregarTexto(contenedor, etiqueta, texto, clase){

  const elemento = document.createElement(etiqueta);

  if(clase){
    elemento.className = clase;
  }

  elemento.textContent = texto;

  contenedor.appendChild(elemento);

  return elemento;

}

/* =========================================
   RENDERIZAR HISTORIAL
========================================= */

function renderizarHistorial(snapshot){

  lista.innerHTML = "";

  if(snapshot.empty){

    agregarTexto(
      lista,
      "p",
      "Todavía no hay actividades registradas."
    );

    return;

  }

  const titulos = {

    producto: "Actualización de producto",

    inventario: "Actualización de inventario"

  };

  snapshot.forEach(documento => {

    const datos = documento.data();

    const tarjeta = document.createElement("article");

    tarjeta.className = "historial-card";

    tarjeta.dataset.tipo = datos.tipo;

    const fecha = datos.fecha?.toDate();

    const fechaTexto = fecha
      ? fecha.toLocaleString("es-MX")
      : "Fecha pendiente";

    agregarTexto(
      tarjeta,
      "small",
      titulos[datos.tipo] || "Actividad administrativa",
      "historial-tipo"
    );

    agregarTexto(
      tarjeta,
      "h3",
      datos.productoNombre || "Producto"
    );

    agregarTexto(
      tarjeta,
      "p",
      `${datos.productoId} · ${fechaTexto}`,
      "historial-fecha"
    );

    const cambios = document.createElement("div");

    cambios.className = "historial-cambios";

    const anterior = datos.anterior || {};
    const nuevo = datos.nuevo || {};

    const campos = new Set([
      ...Object.keys(anterior),
      ...Object.keys(nuevo)
    ]);

    const etiquetas = {

      estado: "Disponibilidad",

      precios: "Precios",

      oferta: "Oferta",

      nuevo: "Novedad",

      capacidad: "Capacidad original",

      restantes: "Existencias actuales"

    };

    campos.forEach(campo => {

      if(
        JSON.stringify(anterior[campo]) ===
        JSON.stringify(nuevo[campo])
      ) return;

      const fila = document.createElement("div");

      fila.className = "historial-cambio";

      agregarTexto(
        fila,
        "strong",
        etiquetas[campo] || campo
      );

      agregarTexto(
        fila,
        "span",
        formatearValor(anterior[campo]),
        "historial-anterior"
      );

      agregarTexto(
        fila,
        "span",
        "→",
        "historial-flecha"
      );

      agregarTexto(
        fila,
        "span",
        formatearValor(nuevo[campo]),
        "historial-nuevo"
      );

      cambios.appendChild(fila);

    });

    if(!cambios.children.length){

      agregarTexto(
        cambios,
        "p",
        "Sin cambios en los valores."
      );

    }

    tarjeta.appendChild(cambios);

    agregarTexto(
      tarjeta,
      "small",
      `Administrador: ${datos.administrador}`,
      "historial-admin"
    );

    lista.appendChild(tarjeta);

  });

}

/* =========================================
   INICIAR HISTORIAL
========================================= */

export function iniciarHistorial(usuario){

  detenerHistorial();

  if(!usuario) return;

  usuarioActual = usuario.uid;

  lista.textContent = "Cargando historial...";

  const consulta = query(

    collection(db, "historial"),

    orderBy("fecha", "desc"),

    limit(100)

  );

  cancelarHistorial = onSnapshot(

    consulta,

    { includeMetadataChanges: true },

    snapshot => {

      if(
        usuarioActual !== usuario.uid ||
        auth.currentUser?.uid !== usuario.uid
      ) return;

      if(
        snapshot.metadata.fromCache ||
        snapshot.metadata.hasPendingWrites
      ) return;

      renderizarHistorial(snapshot);

    },

    error => {

      console.error(error);

      lista.textContent =
        "No se pudo cargar el historial.";

    }

  );

}

/* =========================================
   DETENER HISTORIAL
========================================= */

export function detenerHistorial(){

  if(cancelarHistorial){

    cancelarHistorial();

    cancelarHistorial = null;

  }

  usuarioActual = null;

  lista.innerHTML = "";

}

console.info(
  "Mangotex V2.2.2 | Activity History Engine cargado."
);
