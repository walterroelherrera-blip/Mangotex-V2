/* =========================================
   MANGOTEX FRAGRANCE EXPERIENCE
   V2.0.4
========================================= */

"use strict";

(() => {

  const perfiles = {

    "MT-001": {
      aromas: ["Aromático", "Dulce", "Especiado"],
      ocasion: "Eventos y salidas nocturnas",
      temporada: "Otoño e invierno"
    },

    "MT-002": {
      aromas: ["Dulce", "Cálido", "Especiado"],
      ocasion: "Fiestas y eventos",
      temporada: "Otoño e invierno"
    },

    "MT-004": {
      aromas: ["Acuático", "Fresco", "Verde"],
      ocasion: "Uso diario",
      temporada: "Primavera y verano"
    },

    "MT-006": {
      aromas: ["Dulce", "Cálido", "Especiado"],
      ocasion: "Eventos y reuniones",
      temporada: "Otoño e invierno"
    },

    "MT-007": {
      aromas: ["Amaderado", "Especiado", "Aromático"],
      ocasion: "Eventos y ocasiones especiales",
      temporada: "Todo el año"
    },

    "MT-008": {
      aromas: ["Acuático", "Fresco", "Frutal"],
      ocasion: "Uso diario",
      temporada: "Primavera y verano"
    },

    "MT-009": {
      aromas: ["Amaderado", "Aromático", "Elegante"],
      ocasion: "Reuniones y eventos",
      temporada: "Todo el año"
    },

    "MT-010": {
      aromas: ["Aromático", "Fresco", "Amaderado"],
      ocasion: "Uso diario y eventos",
      temporada: "Todo el año"
    },

    "MT-011": {
      aromas: ["Cítrico", "Fresco", "Amaderado"],
      ocasion: "Uso diario",
      temporada: "Primavera y verano"
    },

    "MT-012": {
      aromas: ["Dulce", "Frutal", "Gourmand"],
      ocasion: "Salidas y reuniones",
      temporada: "Todo el año"
    },

    "MT-013": {
      aromas: ["Tropical", "Frutal", "Cremoso"],
      ocasion: "Uso diario y vacaciones",
      temporada: "Primavera y verano"
    },

    "MT-014": {
      aromas: ["Dulce", "Cremoso", "Avainillado"],
      ocasion: "Uso diario",
      temporada: "Todo el año"
    },

    "MT-015": {
      aromas: ["Floral", "Dulce", "Cálido"],
      ocasion: "Reuniones y eventos",
      temporada: "Todo el año"
    },

    "MT-016": {
      aromas: ["Fresco", "Aromático", "Amaderado"],
      ocasion: "Uso diario",
      temporada: "Primavera y verano"
    },

    "MT-017": {
     aromas: ["Ámbar", "Especiado", "Amaderado", "Lavanda"],
     ocasion: "Uso diario y reuniones",
     temporada: "Todo el año"
    },

    "MT-018": {
      aromas: ["Frutal", "Tropical", "Amaderado"],
      ocasion: "Salidas y reuniones",
      temporada: "Primavera y verano"
    },

    "MT-019": {
      aromas: ["Cítrico", "Dulce", "Especiado"],
      ocasion: "Fiestas y eventos",
      temporada: "Todo el año"
    }

  };

  /* CREAR VENTANA */

  const ventana = document.createElement("dialog");

  ventana.id = "ventanaFragancia";
  ventana.className = "fragancia-modal";

  ventana.setAttribute(
    "aria-labelledby",
    "fraganciaTitulo"
  );

  document.body.appendChild(ventana);

  let productoActual = null;
  let medidaActual = 5;
  let overflowAnterior = "";

  /* ABRIR FRAGANCIA */

  function abrirFragancia(id){

    productoActual = productos.find(
      producto => producto.id === id
    );

    if(!productoActual || ventana.open) return;

    medidaActual =
      medidasSeleccionadas[id] || 5;

    ventana.style.setProperty(
      "--color-fragancia",
      productoActual.color || "#ff9100"
    );

    renderizarFragancia();

    overflowAnterior =
      document.body.style.overflow;

    ventana.showModal();

    document.body.style.overflow = "hidden";

  }

  /* CERRAR FRAGANCIA */

  function cerrarFragancia(){

    if(ventana.open){
      ventana.close();
    }

  }

  ventana.addEventListener("close", () => {

    document.body.style.overflow =
      overflowAnterior;

  });

  /* GENERAR CONTENIDO */

  function renderizarFragancia(){

    const p = productoActual;

   const datos = DATOS_FRAGANCIAS[p.id] || null;

    const perfil = perfiles[p.id] || {
      aromas: [],
      ocasion: "Por definir",
      temporada: "Por definir"
    };

    ventana.innerHTML = `

      <div class="fragancia-contenido">

        <button
          class="fragancia-cerrar"
          data-modal="cerrar"
          aria-label="Cerrar ventana">

          ✕

        </button>

        <div class="fragancia-visual">

          <span class="fragancia-coleccion">
            MANGOTEX COLLECTION
          </span>

          <img
            src="${p.imagen}"
            alt="${p.nombre}">

        </div>

        <div class="fragancia-informacion">

          <span class="fragancia-marca">
            ${p.marca}
          </span>

          <h2 id="fraganciaTitulo">
            ${p.nombre}
          </h2>

          <p class="fragancia-descripcion">
            ${p.descripcion}
          </p>

          <div class="fragancia-genero">
            ${p.genero}
          </div>

          ${datos ? `

  ${datos.concentracion ? `
    <span class="fragancia-concentracion">
      ${datos.concentracion}
    </span>
  ` : ""}

  ${datos.salida && datos.corazon && datos.fondo ? `

    <h4>Pirámide olfativa</h4>

    <div class="fragancia-piramide">

      ${[
        ["✦", "NOTAS DE SALIDA", datos.salida],
        ["◇", "NOTAS DE CORAZÓN", datos.corazon],
        ["◈", "NOTAS DE FONDO", datos.fondo]

      ].map(([icono, titulo, notas]) => `

        <div class="nota-olfativa">

          <div class="nota-icono">
            ${icono}
          </div>

          <div class="nota-texto">

            <small>${titulo}</small>

            <p>${notas.join(" · ")}</p>

          </div>

        </div>

      `).join("")}

    </div>

  ` : ""}

  ${datos.notas ? `

    <h4>Composición olfativa</h4>

    <div class="fragancia-aromas">

      ${datos.notas.map(nota => `
        <span>${nota}</span>
      `).join("")}

    </div>

  ` : ""}

` : ""}

          <h4>Perfil aromático</h4>

          

          <div class="fragancia-aromas">

            ${perfil.aromas.map(aroma => `
              <span>${aroma}</span>
            `).join("")}

          </div>

          <div class="fragancia-datos">

            <div>
              <small>OCASIÓN SUGERIDA</small>
              <strong>${perfil.ocasion}</strong>
            </div>

            <div>
              <small>TEMPORADA SUGERIDA</small>
              <strong>${perfil.temporada}</strong>
            </div>

          </div>

          ${datos && Number.isFinite(datos.intensidad) ? `

  <h4>Perfil sensorial</h4>

  <div class="fragancia-rendimiento">

    ${[
      ["Intensidad", datos.intensidad],
      ["Frescura", datos.frescura],
      ["Dulzura", datos.dulzura]

    ].map(([nombre, nivel]) => `

      <div class="fragancia-indicador">

        <div class="indicador-cabecera">

          <span>${nombre}</span>

          <strong>${nivel}/100</strong>

        </div>

        <div class="indicador-barra"
             role="meter"
             aria-label="${nombre}"
             aria-valuemin="0"
             aria-valuemax="100"
             aria-valuenow="${nivel}">

          <div class="indicador-relleno"
               style="--nivel:${nivel}%">
          </div>

        </div>

      </div>

    `).join("")}

    <p class="fragancia-aviso">
      Valoraciones aromáticas orientativas de Mangotex.
      La percepción puede variar según cada persona.
    </p>

  </div>

` : ""}

          <h4>Selecciona tu presentación</h4>

          <div class="fragancia-medidas">

            ${[5,10].map(ml => `

              <button
                data-modal="medida"
                data-ml="${ml}"
                aria-pressed="${medidaActual === ml}"
                class="${medidaActual === ml ? "activa" : ""}">

                ${ml} ml

                <small>
                  ${formatoPrecio.format(p.precios[ml])}
                </small>

              </button>

            `).join("")}

          </div>

          <div class="fragancia-precio">
            ${formatoPrecio.format(p.precios[medidaActual])}
            <small>MXN</small>
          </div>

          <div class="fragancia-stock
            ${p.disponible ? "disponible" : "agotado"}">

            ${p.disponible
              ? "● Disponible"
              : "● Agotado temporalmente"}

          </div>

          <button
            class="fragancia-comprar"
            data-modal="comprar"
            ${p.disponible ? "" : "disabled"}>

            ${p.disponible
              ? "Agregar al carrito"
              : "Próximamente disponible"}

          </button>

        </div>

      </div>

    `;

  }

  /* INTERACCIONES */

  listaProductos.addEventListener("click", evento => {

    const boton = evento.target.closest(
      '[data-accion="detalles"]'
    );

    if(boton){

      abrirFragancia(boton.dataset.id);

    }

  });

  listaProductos.addEventListener("keydown", evento => {

    const elemento = evento.target.closest(
      '.producto-imagen[data-accion="detalles"]'
    );

    if(elemento &&
      ["Enter", " "].includes(evento.key)){

      evento.preventDefault();

      abrirFragancia(elemento.dataset.id);

    }

  });

  ventana.addEventListener("click", evento => {

    if(evento.target === ventana){

      cerrarFragancia();
      return;

    }

    const boton = evento.target.closest("[data-modal]");

    if(!boton) return;

    const accion = boton.dataset.modal;

    if(accion === "cerrar"){

      cerrarFragancia();

    }

    if(accion === "medida"){

      medidaActual = Number(boton.dataset.ml);

      renderizarFragancia();

      ventana.querySelector(
        `[data-ml="${medidaActual}"]`
      ).focus();

    }

    if(accion === "comprar"){

      if(!productoActual.disponible) return;

      const id = productoActual.id;

      medidasSeleccionadas[id] = medidaActual;

      ventana.addEventListener("close", () => {

        renderizarProductos();
        agregarProducto(id);

      }, {once:true});

      cerrarFragancia();

    }

  });

  console.log("Mangotex Fragrance Experience iniciado.");

})();
