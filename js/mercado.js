/* =========================================
   MANGOTEX MARKET V2
   MOTOR COMERCIAL
========================================= */

"use strict";

/* =========================================
   CONFIGURACIÓN
========================================= */

const CONFIG = {
  version: "2.0.4",
  moneda: "MXN",
  almacenamiento: "mangotex_v2_carrito"
};

const formatoPrecio = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: CONFIG.moneda
});

/* =========================================
   CATÁLOGO DE PRUEBA
========================================= */

/* =========================================
   CATÁLOGO OFICIAL MANGOTEX
========================================= */

const RUTA_PRODUCTOS = "./assets/imagenes/productos/";

const productos = [

  {
    id: "MT-001",
    nombre: "212 VIP Black",
    marca: "Carolina Herrera",
    categoria: "disenador",
    genero: "masculino",
    descripcion: "Intenso, aromático y elegante.",
    imagen: RUTA_PRODUCTOS + "212 VIP Black con miel y especias-1.png",
    color: "#c9a45c",
    precios: {5: 100, 10: 180}
  },

  {
    id: "MT-002",
    nombre: "9PM Elixir",
    marca: "Afnan",
    categoria: "arabe",
    genero: "unisex",
    descripcion: "Cálido, especiado y envolvente.",
    imagen: RUTA_PRODUCTOS + "Perfume AFNAN 9 PM Elixir con botánicos-3.png",
    color: "#d97736",
    precios: {5: 80, 10: 140}
  },

  {
    id: "MT-004",
    nombre: "Nautica Voyage",
    marca: "Nautica",
    categoria: "disenador",
    genero: "masculino",
    descripcion: "Fresco, acuático y versátil.",
    imagen: RUTA_PRODUCTOS + "Nauticavoyage.png",
    color: "#38bdf8",
    precios: {5: 50, 10: 90}
  },

  {
    id: "MT-006",
    nombre: "Stronger With You",
    marca: "Emporio Armani",
    categoria: "disenador",
    genero: "masculino",
    descripcion: "Dulce, cálido y sofisticado.",
    imagen: RUTA_PRODUCTOS + "Fragancia Stronger With You y Botánicos-5.png",
    color: "#e89b35",
    precios: {5: 110, 10: 200}
  },

  {
    id: "MT-007",
    nombre: "MYSLF L'Absolu",
    marca: "Yves Saint Laurent",
    categoria: "disenador",
    genero: "masculino",
    descripcion: "Amaderado, especiado y moderno.",
    imagen: RUTA_PRODUCTOS + "yslmyslfabsolu.png",
    color: "#cbd5e1",
    precios: {5: 150, 10: 280}
  },

  {
    id: "MT-008",
    nombre: "Nautica Blue",
    marca: "Nautica",
    categoria: "disenador",
    genero: "masculino",
    descripcion: "Ligero, refrescante y acuático.",
    imagen: RUTA_PRODUCTOS + "Perfume Nautica Blue con salpicaduras de agua-2.png",
    color: "#2563eb",
    precios: {5: 45, 10: 80}
  },

  {
    id: "MT-009",
    nombre: "Prada Paradigme",
    marca: "Prada",
    categoria: "disenador",
    genero: "masculino",
    descripcion: "Amaderado, aromático y refinado.",
    imagen: RUTA_PRODUCTOS + "Perfume Prada Paradigme con elementos tropicales-4.png",
    color: "#22c55e",
    precios: {5: 140, 10: 260}
  },

  {
    id: "MT-010",
    nombre: "Valentino Uomo Born in Roma",
    marca: "Valentino",
    categoria: "disenador",
    genero: "masculino",
    descripcion: "Aromático, fresco y elegante.",
    imagen: RUTA_PRODUCTOS + "Valentino Uomo con flores violetas-2.png",
    color: "#a855f7",
    precios: {5: 120, 10: 220}
  },

  {
    id: "MT-011",
    nombre: "Versace Man Eau Fraîche",
    marca: "Versace",
    categoria: "disenador",
    genero: "masculino",
    descripcion: "Cítrico, fresco y mediterráneo.",
    imagen: RUTA_PRODUCTOS + "Versace Man Eau Fraîche con cítricos-1.png",
    color: "#67e8f9",
    precios: {5: 80, 10: 150}
  },

  {
    id: "MT-012",
    nombre: "Yara Candy",
    marca: "Lattafa",
    categoria: "arabe",
    genero: "femenino",
    descripcion: "Dulce, frutal y vibrante.",
    imagen: RUTA_PRODUCTOS + "Yara Candy con gomitas y lima-6.png",
    color: "#ec4899",
    precios: {5: 60, 10: 110}
  },

  {
    id: "MT-013",
    nombre: "Yara Tous",
    marca: "Lattafa",
    categoria: "arabe",
    genero: "femenino",
    descripcion: "Tropical, cremoso y frutal.",
    imagen: RUTA_PRODUCTOS + "Botella Yara Tous con salpicadura tropical-3.png",
    color: "#f59e0b",
    precios: {5: 60, 10: 110}
  },

  {
    id: "MT-014",
    nombre: "Yara",
    marca: "Lattafa",
    categoria: "arabe",
    genero: "femenino",
    descripcion: "Suave, dulce y avainillado.",
    imagen: RUTA_PRODUCTOS + "Perfume Yara con flores y vainilla-5.png",
    color: "#f9a8d4",
    precios: {5: 60, 10: 110}
  },

  {
    id: "MT-015",
    nombre: "Yara Moi",
    marca: "Lattafa",
    categoria: "arabe",
    genero: "femenino",
    descripcion: "Floral, dulce y cálido.",
    imagen: RUTA_PRODUCTOS + "Yara Moi_ flores, vainilla y frutos secos-4.png",
    color: "#e7d3a7",
    precios: {5: 60, 10: 110}
  },

  {
    id: "MT-016",
    nombre: "CK Free",
    marca: "Calvin Klein",
    categoria: "disenador",
    genero: "masculino",
    descripcion: "Fresco, aromático y amaderado.",
    imagen: RUTA_PRODUCTOS + "CK Free_ frasco azul y botánicos-6.png",
    color: "#5eead4",
    precios: {5: 50, 10: 90}
  },

  {
    id: "MT-017",
    nombre: "Jordan Power",
    marca: "Michael Jordan",
    categoria: "disenador",
    genero: "masculino",
    descripcion: "Ambarado, especiado y amaderado.",
    imagen: RUTA_PRODUCTOS + "Jordan Power_ botella y caja roja-2.png",
    color: "#ef4444",
    precios: {5: 40, 10: 70}
  },

  {
    id: "MT-018",
    nombre: "Qaed Al Fursan",
    marca: "Lattafa",
    categoria: "arabe",
    genero: "unisex",
    descripcion: "Frutal, tropical y amaderado.",
    imagen: RUTA_PRODUCTOS + "Lattafa Qaed Al Fursan con piña-5.png",
    color: "#facc15",
    precios: {5: 60, 10: 110}
  },

  {
    id: "MT-019",
    nombre: "Odyssey Mandarin Sky Elixir",
    marca: "Armaf",
    categoria: "arabe",
    genero: "masculino",
    descripcion: "Cítrico, dulce y especiado.",
    imagen: RUTA_PRODUCTOS + "Armaf Mandarin Sky Elixir, cítricos y especias-4.png",
    color: "#fb923c",
    precios: {5: 80, 10: 150}
  }

].map(producto => ({
  disponible: false,
  nuevo: false,
  oferta: false,
  ...producto
}));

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

    if(!producto.disponible){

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
          ${producto.disponible ? "" : "agotado"}">

          ${producto.disponible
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

          ${producto.disponible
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
   GENERAR CARRITO
========================================= */

function renderizarCarrito(){

  productosCarrito.innerHTML = "";

  let total = 0;
  let cantidadTotal = 0;

  carrito.forEach(item => {

    const producto = productos.find(
      p => p.id === item.id
    );

    if(!producto) return;

    const subtotal =
      producto.precios[item.ml] * item.cantidad;

    total += subtotal;
    cantidadTotal += item.cantidad;

    const fila = document.createElement("div");

    fila.className = "carrito-item";

    fila.innerHTML = `

      <div>

        <h3>${producto.nombre}</h3>

        <p>${item.ml} ml · ${producto.marca}</p>

        <strong>
          ${formatoPrecio.format(subtotal)}
        </strong>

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
          aria-label="Aumentar cantidad">+</button>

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

  contadorCarrito.textContent = cantidadTotal;

  totalCarrito.textContent =
    formatoPrecio.format(total) + " MXN";

  document.getElementById("finalizarPedido").disabled =
    carrito.length === 0;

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

    if(carrito.length === 0) return;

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
