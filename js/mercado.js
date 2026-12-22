/* =========================================
   MANGOTEX MARKET V2
   MOTOR COMERCIAL
========================================= */

"use strict";

/* =========================================
   CONFIGURACIÓN
========================================= */

const CONFIG = {
version: "2.1.7",
  moneda: "MXN",
  almacenamiento: "mangotex_v2_carrito"
};

const formatoPrecio = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: CONFIG.moneda
});

/* =========================================
   CATÁLOGO CENTRAL
   Administrado desde js/catalogo.js
========================================= */

/* =========================================
   REFERENCIAS HTML
========================================= */

const listaProductos =
  document.getElementById("listaProductos");

const buscarProducto =
  document.getElementById("buscarProducto");

const contadorProductos =
  document.getElementById("contadorProductos");

const ordenProductos =
  document.getElementById("ordenProductos");

const sinResultados =
  document.getElementById("sinResultados");

const carritoPanel =
  document.getElementById("carritoPanel");

const carritoOverlay =
  document.getElementById("carritoOverlay");

const productosCarrito =
  document.getElementById("productosCarrito");

const contadorCarrito =
  document.getElementById("contadorCarrito");

const totalCarrito =
  document.getElementById("totalCarrito");

/* =========================================
   ESTADO DEL MERCADO
========================================= */

let categoriaActual = "todos";
let carrito = [];
let focoAnterior = null;

const medidasSeleccionadas = {};

/* =========================================
   RECUPERAR CARRITO
========================================= */

try {

  const guardado = JSON.parse(
    localStorage.getItem(CONFIG.almacenamiento) || "[]"
  );

  if(Array.isArray(guardado)){

    carrito = guardado.filter(item =>
      item &&
      productos.some(p => p.id === item.id) &&
      [5, 10].includes(item.ml) &&
      Number.isInteger(item.cantidad) &&
      item.cantidad > 0
    );

  }

}catch(error){

  carrito = [];

}

function guardarCarrito(){

  try{

    localStorage.setItem(
      CONFIG.almacenamiento,
      JSON.stringify(carrito)
    );

  }catch(error){

    console.warn("No se pudo guardar el carrito.");

  }

}

/* =========================================
   NORMALIZAR BÚSQUEDAS
========================================= */

function normalizar(texto){

  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

}

/* =========================================
   FILTRAR PRODUCTOS
========================================= */

function obtenerProductos(){

  const busqueda = normalizar(
    buscarProducto.value.trim()
  );

  let resultado = productos.filter(producto => {

    const texto = normalizar(
      producto.nombre + " " +
      producto.marca + " " +
      producto.descripcion
    );

    const coincideBusqueda =
      texto.includes(busqueda);

    let coincideCategoria = true;

    if(categoriaActual === "ofertas"){

      coincideCategoria = producto.oferta;

    }else if(categoriaActual === "nuevos"){

      coincideCategoria = producto.nuevo;

    }else if(categoriaActual !== "todos"){

      coincideCategoria =
        producto.categoria === categoriaActual;

    }

    return coincideBusqueda && coincideCategoria;

  });

  switch(ordenProductos.value){

    case "menor":

      resultado.sort(
        (a,b) => a.precios[5] - b.precios[5]
      );

      break;

    case "mayor":

      resultado.sort(
        (a,b) => b.precios[5] - a.precios[5]
      );

      break;

    case "nombre":

      resultado.sort(
        (a,b) => a.nombre.localeCompare(b.nombre)
      );

      break;

  }

  return resultado;

}

/* =========================================
   GENERAR CATÁLOGO
========================================= */

function renderizarProductos(){

  const resultado = obtenerProductos();

  listaProductos.innerHTML = "";

  contadorProductos.textContent =
    `${resultado.length} fragancias encontradas`;

  sinResultados.hidden = resultado.length !== 0;

  resultado.forEach(producto => {

    const ml = medidasSeleccionadas[producto.id] || 5;

let etiqueta = "";

if(producto.estado === "proximamente"){

  etiqueta = "PRÓXIMAMENTE";

}else if(!producto.disponible){

  etiqueta = "AGOTADO";

}else if(producto.nuevo){

  etiqueta = "NUEVO";

}else if(producto.oferta){

  etiqueta = "OFERTA";

}

    const tarjeta = document.createElement("article");

    tarjeta.className = "producto-card";

   tarjeta.style.setProperty(
  "--color-producto",
  producto.color || "#ff9100"
);

    tarjeta.innerHTML = `

      <div class="producto-imagen"
     data-accion="detalles"
     data-id="${producto.id}"
     role="button"
     tabindex="0"
     aria-label="Ver detalles de ${producto.nombre}">

        ${etiqueta ? `
          <span class="producto-etiqueta">
            ${etiqueta}
          </span>
        ` : ""}

        <img
          src="${producto.imagen || "assets/imagenes/marca/Logo.png?v=2.0.0"}"
          alt="${producto.imagen ? producto.nombre : "Imagen provisional de Mangotex"}"
          loading="lazy"
        >

      </div>

      <div class="producto-info">

        <span class="producto-marca">
          ${producto.marca}
        </span>

        <h3>${producto.nombre}</h3>

        <button
  class="ver-fragancia"
  data-accion="detalles"
  data-id="${producto.id}">

  Explorar fragancia ↗

</button>

        <p class="producto-descripcion">
          ${producto.descripcion}
        </p>

<span class="producto-stock
  ${producto.estado === "proximamente"
    ? "proximamente"
    : producto.disponible
      ? ""
      : "agotado"}">

  ${producto.estado === "proximamente"
    ? "● Próximamente"
    : producto.disponible
      ? "● Disponible"
      : "● Agotado"}

</span>

        <div class="producto-medidas">

          <button
            class="medida ${ml === 5 ? "activa" : ""}"
            data-accion="medida"
            data-id="${producto.id}"
            data-ml="5"
            aria-pressed="${ml === 5}">

            5 ml

          </button>

          <button
            class="medida ${ml === 10 ? "activa" : ""}"
            data-accion="medida"
            data-id="${producto.id}"
            data-ml="10"
            aria-pressed="${ml === 10}">

            10 ml

          </button>

        </div>

        <div class="producto-precio">

          ${formatoPrecio.format(producto.precios[ml])}

        </div>

<button
  class="agregar-carrito"
  data-accion="agregar"
  data-id="${producto.id}"
  ${producto.disponible ? "" : "disabled"}>

  ${producto.estado === "proximamente"
    ? "Próximamente"
    : producto.disponible
      ? "Agregar al carrito"
      : "Agotado"}

</button>

      </div>

    `;

    listaProductos.appendChild(tarjeta);

  });

}

/* =========================================
   INTERACCIONES DEL CATÁLOGO
========================================= */

listaProductos.addEventListener("click", evento => {

  const boton = evento.target.closest("[data-accion]");

  if(!boton) return;

  const id = boton.dataset.id;

  if(boton.dataset.accion === "medida"){

    medidasSeleccionadas[id] =
      Number(boton.dataset.ml);

    renderizarProductos();

  }

  if(boton.dataset.accion === "agregar"){

    agregarProducto(id);

  }

});

/* =========================================
   AGREGAR PRODUCTOS AL CARRITO
========================================= */

function agregarProducto(id){

  const producto = productos.find(p => p.id === id);

  if(!producto || !producto.disponible) return;

  const ml = medidasSeleccionadas[id] || 5;

  const existente = carrito.find(
    item => item.id === id && item.ml === ml
  );

  if(existente){

    existente.cantidad++;

  }else{

    carrito.push({

      id,
      ml,
      cantidad: 1

    });

  }

  guardarCarrito();
  renderizarCarrito();
  abrirCarrito();

}

/* =========================================
   PROTECCIÓN INTELIGENTE DEL CARRITO
========================================= */

function validarCarrito(){

  const noDisponibles = carrito.filter(item => {

    const producto = productos.find(
      p => p.id === item.id
    );

    return !producto || !producto.disponible;

  });

  return {
    valido: carrito.length > 0 && noDisponibles.length === 0,
    noDisponibles
  };

}

/* =========================================
   GENERAR CARRITO
========================================= */

function renderizarCarrito(){

  productosCarrito.innerHTML = "";

  let total = 0;
  let cantidadTotal = 0;

  const validacion = validarCarrito();

  carrito.forEach(item => {

    const producto = productos.find(
      p => p.id === item.id
    );

    if(!producto) return;

    const disponible = producto.disponible;

    const subtotal =
      producto.precios[item.ml] * item.cantidad;

    if(disponible){
      total += subtotal;
    }

    cantidadTotal += item.cantidad;

    const fila = document.createElement("div");

    fila.className = disponible
      ? "carrito-item"
      : "carrito-item no-disponible";

    fila.innerHTML = `

      <div>

        <h3>${producto.nombre}</h3>

        <p>${item.ml} ml · ${producto.marca}</p>

        ${disponible ? `

          <strong>
            ${formatoPrecio.format(subtotal)}
          </strong>

        ` : `

          <span class="carrito-alerta-producto">

            ${producto.estado === "proximamente"
              ? "● Próximamente"
              : "● No disponible actualmente"}

          </span>

        `}

      </div>

      <div class="carrito-cantidad">

        <button
          data-accion="restar"
          data-id="${item.id}"
          data-ml="${item.ml}"
          aria-label="Reducir cantidad">−</button>

        <span>${item.cantidad}</span>

        <button
          data-accion="sumar"
          data-id="${item.id}"
          data-ml="${item.ml}"
          aria-label="Aumentar cantidad"
          ${disponible ? "" : "disabled"}>+</button>

      </div>

    `;

    productosCarrito.appendChild(fila);

  });

  if(carrito.length === 0){

    productosCarrito.innerHTML = `
      <div class="carrito-vacio">
        <h3>Tu carrito está vacío</h3>
        <p>Descubre nuestra colección de fragancias.</p>
      </div>
    `;

  }

  if(validacion.noDisponibles.length > 0){

    const aviso = document.createElement("div");

    aviso.className = "carrito-aviso";
    aviso.setAttribute("role", "status");

    aviso.innerHTML = `
      <strong>Disponibilidad actualizada</strong>
      <p>
        Algunos productos no están disponibles.
        Retíralos del carrito para continuar o espera
        a que vuelvan a estar disponibles.
      </p>
    `;

    productosCarrito.prepend(aviso);

  }

  contadorCarrito.textContent = cantidadTotal;

  totalCarrito.textContent =
    formatoPrecio.format(total) + " MXN";

  const finalizar =
    document.getElementById("finalizarPedido");

  finalizar.disabled = !validacion.valido;

  finalizar.textContent =
    validacion.noDisponibles.length > 0
      ? "Revisa tu carrito"
      : "Continuar pedido";

}

/* =========================================
   MODIFICAR CANTIDADES
========================================= */

productosCarrito.addEventListener("click", evento => {

  const boton = evento.target.closest("[data-accion]");

  if(!boton) return;

  const item = carrito.find(p =>
    p.id === boton.dataset.id &&
    p.ml === Number(boton.dataset.ml)
  );

  if(!item) return;

if(boton.dataset.accion === "sumar"){

  const producto = productos.find(
    p => p.id === item.id
  );

  if(!producto || !producto.disponible) return;

  item.cantidad++;

  }else if(boton.dataset.accion === "restar"){

    item.cantidad--;

  }

  carrito = carrito.filter(
    p => p.cantidad > 0
  );

  guardarCarrito();
  renderizarCarrito();

});

/* =========================================
   ABRIR Y CERRAR CARRITO
========================================= */

function abrirCarrito(){

  if(!carritoPanel.hidden) return;

  focoAnterior = document.activeElement;

  carritoPanel.hidden = false;
  carritoOverlay.hidden = false;

  document.body.style.overflow = "hidden";

  document.getElementById("cerrarCarrito").focus();

}

function cerrarCarrito(){

  if(carritoPanel.hidden) return;

  carritoPanel.hidden = true;
  carritoOverlay.hidden = true;

  document.body.style.overflow = "";

  if(focoAnterior && focoAnterior.isConnected){

    focoAnterior.focus();

  }

}

document.getElementById("abrirCarrito")
  .addEventListener("click", abrirCarrito);

document.getElementById("cerrarCarrito")
  .addEventListener("click", cerrarCarrito);

carritoOverlay.addEventListener(
  "click",
  cerrarCarrito
);

document.addEventListener("keydown", evento => {

  if(evento.key === "Escape"){

    cerrarCarrito();

  }

});

/* =========================================
   BUSCADOR Y FILTROS
========================================= */

buscarProducto.addEventListener(
  "input",
  renderizarProductos
);

ordenProductos.addEventListener(
  "change",
  renderizarProductos
);

document.querySelectorAll(".categoria")
  .forEach(boton => {

    boton.addEventListener("click", () => {

      document.querySelectorAll(".categoria")
        .forEach(elemento => {

          elemento.classList.remove("activa");

        });

      boton.classList.add("activa");

      categoriaActual = boton.dataset.categoria;

      renderizarProductos();

    });

  });

/* =========================================
   FINALIZAR PEDIDO - PROVISIONAL
========================================= */

document.getElementById("finalizarPedido")
  .addEventListener("click", () => {

if(!validarCarrito().valido) return;

    alert(
      "El sistema de pedidos estará disponible próximamente."
    );

  });

/* =========================================
   INICIALIZACIÓN
========================================= */

document.getElementById("anioMarket").textContent =
  new Date().getFullYear();

renderizarProductos();
renderizarCarrito();

console.log(
  `Mangotex Market V${CONFIG.version} iniciado correctamente.`
);
