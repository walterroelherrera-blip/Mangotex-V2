/* =========================================
   MANGOTEX V2.2.5
   BUSINESS INTELLIGENCE ENGINE
========================================= */

import { auth, db } from "./firebase.js";

import {
  collection,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

let cancelarInventario = null;
let cancelarProductos = null;

let usuarioActual = null;

let inventarioListo = false;
let productosListos = false;

const existencias = new Map();
const catalogoRemoto = new Map();

const moneda = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN"
});

/* =========================================
   ACTUALIZAR INDICADORES
========================================= */

function actualizarDashboard(){

  const panel = document.getElementById(
    "dashboardInteligente"
  );

  if(!panel) return;

  if(!inventarioListo || !productosListos){

    panel.querySelectorAll("[data-estadistica]")
      .forEach(elemento => {
        elemento.textContent = "—";
      });

    document.getElementById(
      "alertasInventario"
    ).textContent = "Verificando información...";

    return;

  }

  let totalMl = 0;
  let decants5 = 0;
  let decants10 = 0;
  let valorPotencial = 0;
  let stockBajo = 0;
  let configurados = 0;

  const alertas = [];

  productos.forEach(producto => {

    const inventario = existencias.get(producto.id);

    const remoto = catalogoRemoto.get(producto.id);

    if(
      !inventario ||
      !Number.isFinite(inventario.restantes) ||
      inventario.restantes < 0
    ){

      alertas.push({
        nombre: producto.nombre,
        mensaje: "Inventario sin configurar",
        nivel: "pendiente"
      });

      return;

    }

    configurados++;

    const ml = inventario.restantes;

    const precios =
      remoto?.precios || producto.precios;

    const cantidad5 = Math.floor(ml / 5);
    const cantidad10 = Math.floor(ml / 10);

    totalMl += ml;

    decants5 += cantidad5;
    decants10 += cantidad10;

    /* ESTIMACIÓN DE INGRESOS POTENCIALES */

    if(remoto?.estado === "disponible"){

      const ingreso5 =
        cantidad5 * precios["5"];

      const ingreso10 =
        cantidad10 * precios["10"] +
        Math.floor((ml % 10) / 5) * precios["5"];

      valorPotencial += Math.max(
        ingreso5,
        ingreso10
      );

    }

    if(ml <= 15){

      stockBajo++;

      alertas.push({

        nombre: producto.nombre,

        mensaje: ml < 5
          ? `Existencias insuficientes: ${ml} ml`
          : `Existencias bajas: ${ml} ml`,

        nivel: ml < 5 ? "critico" : "bajo"

      });

    }

  });

  const estadisticas = {

    totalMl: `${Number(totalMl.toFixed(1))} ml`,

    decants5,

    decants10,

    stockBajo,

    valorPotencial: moneda.format(valorPotencial),

    configurados: `${configurados}/${productos.length}`

  };

  Object.entries(estadisticas).forEach(
    ([clave, valor]) => {

      const elemento = panel.querySelector(
        `[data-estadistica="${clave}"]`
      );

      if(elemento){
        elemento.textContent = valor;
      }

    }
  );

  renderizarAlertas(alertas);

}

/* =========================================
   ALERTAS INTELIGENTES
========================================= */

function renderizarAlertas(alertas){

  const lista = document.getElementById(
    "alertasInventario"
  );

  if(!lista) return;

  lista.innerHTML = "";

  if(!alertas.length){

    lista.textContent =
      "No hay alertas de inventario.";

    return;

  }

  const prioridad = {
    critico: 0,
    bajo: 1,
    pendiente: 2
  };

  alertas.sort(
    (a,b) => prioridad[a.nivel] - prioridad[b.nivel]
  );

  alertas.forEach(alerta => {

    const fila = document.createElement("div");

    fila.className = "dashboard-alerta";

    fila.dataset.nivel = alerta.nivel;

    const nombre = document.createElement("strong");

    nombre.textContent = alerta.nombre;

    const mensaje = document.createElement("span");

    mensaje.textContent = alerta.mensaje;

    fila.append(nombre, mensaje);

    lista.appendChild(fila);

  });

}

/* =========================================
   INICIAR DASHBOARD
========================================= */

export function iniciarDashboard(usuario){

  detenerDashboard();

  if(!usuario) return;

  usuarioActual = usuario.uid;

  function sesionValida(){

    return usuarioActual === usuario.uid &&
      auth.currentUser?.uid === usuario.uid;

  }

  cancelarInventario = onSnapshot(

    collection(db, "inventario"),

    { includeMetadataChanges: true },

    snapshot => {

      if(!sesionValida()) return;

      if(
        snapshot.metadata.fromCache ||
        snapshot.metadata.hasPendingWrites
      ){

        inventarioListo = false;
        actualizarDashboard();

        return;

      }

      existencias.clear();

      snapshot.forEach(documento => {

        existencias.set(
          documento.id,
          documento.data()
        );

      });

      inventarioListo = true;

      actualizarDashboard();

    },

    error => {

      console.error(error);

      inventarioListo = false;

      actualizarDashboard();

    }

  );

  cancelarProductos = onSnapshot(

    collection(db, "productos"),

    { includeMetadataChanges: true },

    snapshot => {

      if(!sesionValida()) return;

      if(
        snapshot.metadata.fromCache ||
        snapshot.metadata.hasPendingWrites
      ){

        productosListos = false;
        actualizarDashboard();

        return;

      }

      catalogoRemoto.clear();

      snapshot.forEach(documento => {

        catalogoRemoto.set(
          documento.id,
          documento.data()
        );

      });

      productosListos = true;

      actualizarDashboard();

    },

    error => {

      console.error(error);

      productosListos = false;

      actualizarDashboard();

    }

  );

}

/* =========================================
   DETENER DASHBOARD
========================================= */

export function detenerDashboard(){

  if(cancelarInventario){

    cancelarInventario();
    cancelarInventario = null;

  }

  if(cancelarProductos){

    cancelarProductos();
    cancelarProductos = null;

  }

  usuarioActual = null;

  inventarioListo = false;
  productosListos = false;

  existencias.clear();
  catalogoRemoto.clear();

  actualizarDashboard();

}

console.info(
  "Mangotex V2.2.5 | Business Intelligence Engine cargado."
);
