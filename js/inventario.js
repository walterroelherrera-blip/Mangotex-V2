/* ========================================
   MANGOTEX V2.2.0
   SMART INVENTORY ENGINE
======================================== */

import { auth, db } from "./firebase.js";

import {
  registrarActividad
} from "./historial.js?v=2.2.2";

import {
  collection,
  doc,
  onSnapshot,
  runTransaction,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const lista = document.getElementById("listaInventario");

const existencias = new Map();

let cancelarInventario = null;
let usuarioActual = null;
let inventarioVerificado = false;

function renderizarInventario(){

  lista.innerHTML = "";

  if(!inventarioVerificado){
    lista.textContent = "Esperando conexión con Firebase...";
    return;
  }

  productos.forEach(producto => {

    const datos = existencias.get(producto.id);

    const tarjeta = document.createElement("article");

    tarjeta.className = "inventario-card";

    tarjeta.style.setProperty(
      "--color-producto",
      producto.color || "#ff9100"
    );

    tarjeta.innerHTML = `

      <div class="inventario-identidad">

        <img src="${producto.imagen}"
             alt="${producto.nombre}"
             loading="lazy">

        <div>
          <small>${producto.id}</small>
          <h3>${producto.nombre}</h3>
          <p>${producto.marca}</p>
        </div>

      </div>

      <div class="inventario-controles">

        <label>
          Capacidad original (ml)

          <input type="number"
                 data-campo="capacidad"
                 min="1"
                 max="100000"
                 step="0.1">
        </label>

        <label>
          Existencias actuales (ml)

          <input type="number"
                 data-campo="restantes"
                 min="0"
                 max="100000"
                 step="0.1">
        </label>

      </div>

      <div class="inventario-barra">
        <div class="inventario-relleno"></div>
      </div>

      <p class="inventario-estado"></p>

      <div class="inventario-decants">

        <div>
          <small>Decants de 5 ml</small>
          <strong data-resultado="5">—</strong>
        </div>

        <div>
          <small>Decants de 10 ml</small>
          <strong data-resultado="10">—</strong>
        </div>

      </div>

      <div class="inventario-acciones">

        <span class="inventario-mensaje"
              role="status"></span>

        <button class="btn-primary guardar-inventario">
          Guardar inventario
        </button>

      </div>

    `;

    const capacidad = tarjeta.querySelector(
      '[data-campo="capacidad"]'
    );

    const restantes = tarjeta.querySelector(
      '[data-campo="restantes"]'
    );

    capacidad.value = datos?.capacidad ?? "";
    restantes.value = datos?.restantes ?? "";

    function actualizarVista(){

      const total = Number(capacidad.value);
      const actual = Number(restantes.value);

      const configurado =
        capacidad.value !== "" &&
        restantes.value !== "" &&
        total > 0 &&
        actual >= 0 &&
        actual <= total;

      const porcentaje = configurado
        ? (actual / total) * 100
        : 0;

      tarjeta.querySelector(
        ".inventario-relleno"
      ).style.width = `${porcentaje}%`;

      tarjeta.querySelector(
        '[data-resultado="5"]'
      ).textContent = configurado
        ? Math.floor(actual / 5)
        : "—";

      tarjeta.querySelector(
        '[data-resultado="10"]'
      ).textContent = configurado
        ? Math.floor(actual / 10)
        : "—";

      const estado = tarjeta.querySelector(
        ".inventario-estado"
      );

      if(!configurado){

        estado.textContent =
          "Inventario sin configurar";

        estado.dataset.estado = "pendiente";

      }else if(actual < 5){

        estado.textContent =
          "● Insuficiente para un decant de 5 ml";

        estado.dataset.estado = "agotado";

      }else if(actual <= 15){

        estado.textContent =
          "● Existencias bajas";

        estado.dataset.estado = "bajo";

      }else{

        estado.textContent =
          `● ${actual} ml restantes`;

        estado.dataset.estado = "disponible";

      }

    }

    capacidad.addEventListener("input", actualizarVista);
    restantes.addEventListener("input", actualizarVista);

    actualizarVista();

    tarjeta.querySelector(
      ".guardar-inventario"
    ).addEventListener("click", async evento => {

      const boton = evento.currentTarget;

      const mensaje = tarjeta.querySelector(
        ".inventario-mensaje"
      );

      const total = Number(capacidad.value);
      const actual = Number(restantes.value);

      if(
        !inventarioVerificado ||
        !usuarioActual ||
        auth.currentUser?.uid !== usuarioActual
      ){
        mensaje.textContent = "Sesión no autorizada.";
        return;
      }

      if(
        capacidad.value === "" ||
        restantes.value === "" ||
        !Number.isFinite(total) ||
        !Number.isFinite(actual) ||
        total < 1 ||
        total > 100000 ||
        actual < 0 ||
        actual > total
      ){

        mensaje.textContent =
          "Revisa las cantidades ingresadas.";

        return;

      }

      boton.disabled = true;
      boton.textContent = "Guardando...";

      try{

const referencia = doc(
  db,
  "inventario",
  producto.id
);

const nuevosDatos = {

  capacidad: total,

  restantes: actual

};

await runTransaction(db, async transaccion => {

  const documento = await transaccion.get(referencia);

  const datos = documento.exists()
    ? documento.data()
    : null;

  const anterior = datos ? {

    capacidad: datos.capacidad,

    restantes: datos.restantes

  } : null;

  transaccion.set(referencia, {

    ...nuevosDatos,

    actualizado: serverTimestamp(),

    actualizadoPor: usuarioActual

  });

  registrarActividad(

    transaccion,

    "inventario",

    producto,

    anterior,

    nuevosDatos

  );

});
        mensaje.textContent =
          "Inventario guardado correctamente.";

      }catch(error){

        console.error(error);

        mensaje.textContent =
          "No se pudo guardar el inventario.";

      }finally{

        boton.disabled = false;
        boton.textContent = "Guardar inventario";

      }

    });

    lista.appendChild(tarjeta);

  });

}

export function iniciarInventario(usuario){

  detenerInventario();

  if(!usuario) return;

  usuarioActual = usuario.uid;

  cancelarInventario = onSnapshot(

    collection(db, "inventario"),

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

      existencias.clear();

      snapshot.forEach(documento => {

        existencias.set(
          documento.id,
          documento.data()
        );

      });

      inventarioVerificado = true;

      renderizarInventario();

    },

    error => {

      inventarioVerificado = false;

      console.error(error);

      lista.textContent =
        "No se pudo conectar con el inventario.";

    }

  );

}

export function detenerInventario(){

  if(cancelarInventario){

    cancelarInventario();
    cancelarInventario = null;

  }

  usuarioActual = null;
  inventarioVerificado = false;

  existencias.clear();

  lista.innerHTML = "";

}

console.info(
  "Mangotex V2.2.0 | Smart Inventory Engine cargado."
);
