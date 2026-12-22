/* =========================================
   MANGOTEX V2.1.1
   PRODUCT MANAGEMENT ENGINE
========================================= */

import { auth, db } from "./firebase.js";

import {
  registrarActividad
} from "./historial.js?v=2.2.2";

import {
  collection,
  doc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  getDocFromServer
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
/* =========================================
   CONFIGURACIÓN
========================================= */

const listaProductosAdmin =
  document.getElementById("listaProductosAdmin");

const buscarProductoAdmin =
  document.getElementById("buscarProductoAdmin");

const estadosValidos = [
  "disponible",
  "agotado",
  "proximamente"
];

const datosFirebase = new Map();

let cancelarSuscripcion = null;
let administradorActual = null;
let catalogoVerificado = false;
let revisionGestion = 0;

/* =========================================
   OBTENER PRODUCTOS
========================================= */

function obtenerCatalogo() {

  return productos.map(producto => {

    const datos = datosFirebase.get(producto.id);

    return {
      ...producto,
      ...datos,
      disponible:
        (datos?.estado || producto.estado) === "disponible"
    };

  });

}

/* =========================================
   ESTADÍSTICAS DEL DASHBOARD
========================================= */

function actualizarEstadisticas() {

  const catalogo = obtenerCatalogo();

  document.getElementById("totalProductos").textContent =
    catalogo.length;

  document.getElementById("totalDisponibles").textContent =
    catalogo.filter(p => p.estado === "disponible").length;

  document.getElementById("totalAgotados").textContent =
    catalogo.filter(p => p.estado === "agotado").length;

  document.getElementById("totalProximamente").textContent =
    catalogo.filter(p => p.estado === "proximamente").length;

}

/* =========================================
   NORMALIZAR BÚSQUEDAS
========================================= */

function normalizar(texto) {

  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

}

/* =========================================
   RENDERIZAR PRODUCTOS
========================================= */

function renderizarProductosAdmin() {

  listaProductosAdmin.innerHTML = "";

  if (!catalogoVerificado) {

    listaProductosAdmin.textContent =
      "Esperando conexión con Firebase...";

    return;

  }

  const busqueda = normalizar(
    buscarProductoAdmin.value.trim()
  );

  const catalogo = obtenerCatalogo().filter(producto => {

    return normalizar(
      producto.nombre + " " +
      producto.marca + " " +
      producto.id
    ).includes(busqueda);

  });

  if (catalogo.length === 0) {

    listaProductosAdmin.textContent =
      "No se encontraron fragancias.";

    return;

  }

  catalogo.forEach(producto => {

    const tarjeta = document.createElement("article");

    tarjeta.className = "producto-admin";

    tarjeta.dataset.id = producto.id;

    tarjeta.style.setProperty(
      "--color-producto",
      producto.color || "#ff9100"
    );

    tarjeta.innerHTML = `

      <div class="producto-admin-identidad">

        <img class="producto-admin-imagen" loading="lazy">

        <div>

          <span class="producto-admin-id"></span>

          <h3 class="producto-admin-nombre"></h3>

          <p class="producto-admin-marca"></p>

          <span class="estado-producto-admin"></span>

        </div>

      </div>

      <div class="producto-admin-controles">

        <div class="campo-admin">

          <label>Disponibilidad</label>

          <select data-campo="estado">

            <option value="disponible">
              Disponible
            </option>

            <option value="agotado">
              Agotado
            </option>

            <option value="proximamente">
              Próximamente
            </option>

          </select>

        </div>

        <div class="campo-admin">

          <label>Precio 5 ml — MXN</label>

          <input
            type="number"
            min="0.01"
            max="100000"
            step="0.01"
            data-campo="precio5"
          >

        </div>

        <div class="campo-admin">

          <label>Precio 10 ml — MXN</label>

          <input
            type="number"
            min="0.01"
            max="100000"
            step="0.01"
            data-campo="precio10"
          >

        </div>

      </div>

      <div class="producto-admin-opciones">

        <label class="opcion-admin">

          <input
            type="checkbox"
            data-campo="oferta"
          >

          En oferta

        </label>

        <label class="opcion-admin">

          <input
            type="checkbox"
            data-campo="nuevo"
          >

          Nuevo lanzamiento

        </label>

      </div>

      <div class="producto-admin-acciones">

        <span
          class="mensaje-producto"
          role="status"
        ></span>

        <button
          type="button"
          class="btn-primary guardar-producto"
        >
          Guardar cambios
        </button>

      </div>

    `;

    const imagen = tarjeta.querySelector(
      ".producto-admin-imagen"
    );

    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    tarjeta.querySelector(
      ".producto-admin-id"
    ).textContent = producto.id;

    tarjeta.querySelector(
      ".producto-admin-nombre"
    ).textContent = producto.nombre;

    tarjeta.querySelector(
      ".producto-admin-marca"
    ).textContent = producto.marca;

    const indicador = tarjeta.querySelector(
      ".estado-producto-admin"
    );

    indicador.dataset.estado = producto.estado;

    indicador.textContent = {

      disponible: "● Disponible",
      agotado: "● Agotado",
      proximamente: "● Próximamente"

    }[producto.estado];

    tarjeta.querySelector(
      '[data-campo="estado"]'
    ).value = producto.estado;

    tarjeta.querySelector(
      '[data-campo="precio5"]'
    ).value = producto.precios[5];

    tarjeta.querySelector(
      '[data-campo="precio10"]'
    ).value = producto.precios[10];

    tarjeta.querySelector(
      '[data-campo="oferta"]'
    ).checked = producto.oferta;

    tarjeta.querySelector(
      '[data-campo="nuevo"]'
    ).checked = producto.nuevo;

    tarjeta.querySelector(
      ".guardar-producto"
    ).addEventListener("click", () => {

      guardarProducto(tarjeta);

    });

    listaProductosAdmin.appendChild(tarjeta);

  });

}

/* =========================================
   GUARDAR PRODUCTO EN FIREBASE
========================================= */

async function guardarProducto(tarjeta) {

  const mensaje = tarjeta.querySelector(
    ".mensaje-producto"
  );

  const boton = tarjeta.querySelector(
    ".guardar-producto"
  );

  const id = tarjeta.dataset.id;

  if (
    !catalogoVerificado ||
    !administradorActual ||
    auth.currentUser?.uid !== administradorActual
  ) {

    mensaje.textContent = "Sesión no autorizada.";

    return;

  }

  if (!productos.some(p => p.id === id)) {

    mensaje.textContent = "Producto no reconocido.";

    return;

  }

  const estado = tarjeta.querySelector(
    '[data-campo="estado"]'
  ).value;

  const precio5 = Number(
    tarjeta.querySelector(
      '[data-campo="precio5"]'
    ).value
  );

  const precio10 = Number(
    tarjeta.querySelector(
      '[data-campo="precio10"]'
    ).value
  );

  const oferta = tarjeta.querySelector(
    '[data-campo="oferta"]'
  ).checked;

  const nuevo = tarjeta.querySelector(
    '[data-campo="nuevo"]'
  ).checked;

console.log("MANGOTEX | Diagnóstico de producto", {
  id,
  estado,
  precio5,
  precio10,
  oferta,
  nuevo
});

  if (
    !estadosValidos.includes(estado) ||
    !Number.isFinite(precio5) ||
    !Number.isFinite(precio10) ||
    precio5 <= 0 ||
    precio10 <= 0 ||
    precio5 > 100000 ||
    precio10 > 100000
  ) {

    mensaje.textContent = "Revisa los precios y el estado.";
    mensaje.className = "mensaje-producto error";

    return;

  }

  boton.disabled = true;
  boton.textContent = "Guardando...";

  mensaje.textContent = "";
  mensaje.className = "mensaje-producto";

  try {

    const referencia = doc(db, "productos", id);

const productoHistorial = productos.find(
  p => p.id === id
);

const nuevosDatos = {

  estado,

  precios: {
    "5": precio5,
    "10": precio10
  },

  oferta,

  nuevo

};

await runTransaction(db, async transaccion => {

  const documento = await transaccion.get(referencia);

  const datos = documento.exists()
    ? documento.data()
    : null;

  const anterior = datos ? {

    estado: datos.estado,

    precios: datos.precios,

    oferta: datos.oferta,

    nuevo: datos.nuevo

  } : null;

  transaccion.set(referencia, {

    ...nuevosDatos,

    actualizado: serverTimestamp()

  });

  registrarActividad(

    transaccion,

    "producto",

    productoHistorial,

    anterior,

    nuevosDatos

  );

});

    mensaje.textContent = "Cambios guardados.";
    mensaje.className = "mensaje-producto exito";

  } catch (error) {

    console.error(
      "Mangotex | Error al guardar producto:",
      error.code
    );

    mensaje.textContent =
      "No se pudieron guardar los cambios.";

    mensaje.className = "mensaje-producto error";

  } finally {

    boton.disabled = false;
    boton.textContent = "Guardar cambios";

  }

}

/* =========================================
   CONEXIÓN EN TIEMPO REAL
========================================= */

export async function iniciarGestionProductos(usuario) {

  detenerGestionProductos();

  const revision = revisionGestion;

  if (!usuario) return;

  try {

    const permiso = await getDocFromServer(
      doc(db, "administradores", usuario.uid)
    );

    if (
      revision !== revisionGestion ||
      auth.currentUser?.uid !== usuario.uid
    ) return;

    if (
      !permiso.exists() ||
      permiso.data().activo !== true ||
      permiso.data().rol !== "admin"
    ) return;

    administradorActual = usuario.uid;

    cancelarSuscripcion = onSnapshot(

      collection(db, "productos"),

      { includeMetadataChanges: true },

      snapshot => {

        if (
          revision !== revisionGestion ||
          auth.currentUser?.uid !== usuario.uid
        ) return;

        if (
          snapshot.metadata.fromCache ||
          snapshot.metadata.hasPendingWrites
        ) return;

        datosFirebase.clear();

        snapshot.forEach(documento => {

          const datos = documento.data();

          if (
            estadosValidos.includes(datos.estado) &&
            Number.isFinite(datos.precios?.[5]) &&
            Number.isFinite(datos.precios?.[10]) &&
            datos.precios[5] > 0 &&
            datos.precios[10] > 0 &&
            typeof datos.nuevo === "boolean" &&
            typeof datos.oferta === "boolean"
          ) {

            datosFirebase.set(documento.id, {

              estado: datos.estado,
              precios: datos.precios,
              nuevo: datos.nuevo,
              oferta: datos.oferta

            });

          }

        });

        catalogoVerificado = true;

        actualizarEstadisticas();

        renderizarProductosAdmin();

      },

      error => {

        catalogoVerificado = false;

        console.error(
          "Mangotex | Error de sincronización:",
          error.code
        );

        listaProductosAdmin.textContent =
          "No fue posible sincronizar el catálogo.";

      }

    );

  } catch (error) {

    console.error(
      "Mangotex | Error de permisos:",
      error.code
    );

    listaProductosAdmin.textContent =
      "No fue posible verificar los permisos.";

  }

}

/* =========================================
   DETENER SINCRONIZACIÓN
========================================= */

export function detenerGestionProductos() {

  revisionGestion++;

  if (cancelarSuscripcion) {

    cancelarSuscripcion();
    cancelarSuscripcion = null;

  }

  administradorActual = null;
  catalogoVerificado = false;

  datosFirebase.clear();

  listaProductosAdmin.innerHTML = "";

  [
    "totalProductos",
    "totalDisponibles",
    "totalAgotados",
    "totalProximamente"
  ].forEach(id => {

    document.getElementById(id).textContent = "—";

  });

}

/* =========================================
   BUSCADOR
========================================= */

buscarProductoAdmin.addEventListener(
  "input",
  renderizarProductosAdmin
);

console.info(
  "Mangotex V2.1.1 | Product Management Engine cargado."
);
