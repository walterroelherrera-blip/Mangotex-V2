/* =========================================
   MANGOTEX LOADING ENGINE
   V2.0.7
========================================= */

"use strict";

(() => {

  const pantalla = document.getElementById("marketLoading");
  const barra = document.getElementById("loadingProgreso");
  const porcentaje = document.getElementById("loadingPorcentaje");
  const mensaje = document.getElementById("loadingMensaje");
  const catalogo = document.getElementById("listaProductos");

  if (!pantalla || !barra || !porcentaje ||
      !mensaje || !catalogo) return;

  const TIEMPO_MAXIMO = 5000;

  let finalizado = false;
  let imagenesProcesadas = 0;

  const overflowAnterior = document.body.style.overflow;

  document.body.style.overflow = "hidden";

  const elementosBloqueados = Array.from(
    document.body.children
  ).filter(elemento =>
    elemento !== pantalla &&
    elemento.tagName !== "SCRIPT" &&
    elemento.tagName !== "NOSCRIPT" &&
    !elemento.inert
  );

  elementosBloqueados.forEach(elemento => {
    elemento.inert = true;
  });

  /* ACTUALIZAR PROGRESO */

  function actualizarProgreso(valor) {

    if (finalizado) return;

    const progreso = Math.min(
      100,
      Math.max(0, Math.round(valor))
    );

    barra.style.width = `${progreso}%`;
    porcentaje.textContent = `${progreso}%`;

    if (progreso < 35) {

      mensaje.textContent = "Preparando tu experiencia...";

    } else if (progreso < 75) {

      mensaje.textContent = "Cargando fragancias...";

    } else {

      mensaje.textContent = "Preparando la colección...";

    }

  }

  /* FINALIZAR CARGA */

  function finalizarCarga(completa = true) {

    if (finalizado) return;

    if (completa) {

      actualizarProgreso(100);
      mensaje.textContent = "¡Bienvenido a Mangotex!";

    } else {

      porcentaje.textContent = "";
      mensaje.textContent = "Abriendo el Mercado...";

    }

    finalizado = true;

    clearTimeout(temporizador);

    setTimeout(() => {

      pantalla.classList.add("finalizado");

      document.body.style.overflow = overflowAnterior;

      elementosBloqueados.forEach(elemento => {
        elemento.inert = false;
      });

      setTimeout(() => {

        pantalla.remove();

      }, 750);

    }, completa ? 250 : 0);

    console.log(
      "Mangotex Loading Experience finalizado.",
      completa ? "Carga completa." : "Tiempo máximo alcanzado."
    );

  }

  /* CONTROL DE IMÁGENES */

  function cargarImagenes() {

    const imagenes = Array.from(
      catalogo.querySelectorAll("img")
    ).filter(imagen => {

      const posicion = imagen.getBoundingClientRect();

      return posicion.top < window.innerHeight + 200;

    });

    const total = imagenes.length;

    if (total === 0) {

      finalizarCarga();
      return;

    }

    actualizarProgreso(0);

    imagenes.forEach(imagen => {

      let procesada = false;

      function registrarImagen() {

        if (procesada || finalizado) return;

        procesada = true;
        imagenesProcesadas++;

        actualizarProgreso(
          (imagenesProcesadas / total) * 100
        );

        if (imagenesProcesadas >= total) {

          finalizarCarga();

        }

      }

      imagen.addEventListener(
        "load",
        registrarImagen,
        { once: true }
      );

      imagen.addEventListener(
        "error",
        registrarImagen,
        { once: true }
      );

      if (imagen.complete) {

        registrarImagen();

      }

    });

  }

  /* PROTECCIÓN CONTRA CARGAS INFINITAS */

  const temporizador = setTimeout(() => {

    finalizarCarga(false);

  }, TIEMPO_MAXIMO);

  /* INICIAR MOTOR */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      cargarImagenes,
      { once: true }
    );

  } else {

    cargarImagenes();

  }

})();
