/* =========================================
   MANGOTEX SMART LOADING ENGINE
   V2.0.8
========================================= */

"use strict";

(() => {

  const pantalla = document.getElementById("marketLoading");
  const barra = document.getElementById("loadingProgreso");
  const porcentaje = document.getElementById("loadingPorcentaje");
  const mensaje = document.getElementById("loadingMensaje");

  const TIEMPO_MAXIMO = 8000;

  let finalizado = false;
  let temporizador;

  /* DETECTOR UNIVERSAL DE IMÁGENES */

  function esperarImagen(imagen) {

    return new Promise(resolve => {

      let procesada = false;

      async function terminar() {

        if (procesada) return;

        procesada = true;

        imagen.removeEventListener("load", terminar);
        imagen.removeEventListener("error", terminar);

        if (imagen.naturalWidth > 0) {

          try {
            await imagen.decode();
          } catch {}

        }

        resolve();

      }

      imagen.addEventListener("load", terminar);
      imagen.addEventListener("error", terminar);

      if (imagen.complete) {
        terminar();
      }

    });

  }

  /* ACTUALIZAR PROGRESO */

  function actualizarProgreso(valor) {

    if (finalizado) return;

    const progreso = Math.round(valor);

    if (barra) {
      barra.style.width = `${progreso}%`;
    }

    if (porcentaje) {
      porcentaje.textContent = `${progreso}%`;
    }

    if (mensaje) {

      mensaje.textContent = progreso < 75
        ? "Cargando contenido..."
        : "Preparando tu experiencia...";

    }

  }

  /* FINALIZAR */

  function finalizarCarga(completa = true) {

    if (finalizado) return;

    if (completa) {

      actualizarProgreso(100);

      if (mensaje) {
        mensaje.textContent = "¡Bienvenido a Mangotex!";
      }

    } else {

      if (porcentaje) {
        porcentaje.textContent = "";
      }

      if (mensaje) {
        mensaje.textContent = "Abriendo Mangotex...";
      }

    }

    finalizado = true;

    clearTimeout(temporizador);

    if (pantalla) {

      pantalla.classList.add("finalizado");

      setTimeout(() => {
        pantalla.remove();
      }, 750);

    }

    console.log(
      "Mangotex Smart Loading:",
      completa ? "Contenido preparado." : "Límite de espera."
    );

  }

  /* DETECTAR IMÁGENES PRIORITARIAS */

  async function iniciarCarga() {

    if (!pantalla) return;

    temporizador = setTimeout(() => {

      finalizarCarga(false);

    }, TIEMPO_MAXIMO);

    const imagenes = Array.from(
      document.querySelectorAll("img")
    ).filter(imagen => {

      const posicion = imagen.getBoundingClientRect();

      return (
        posicion.width > 0 &&
        posicion.height > 0 &&
        posicion.top < window.innerHeight + 200
      );

    });

    const total = imagenes.length;

    let procesadas = 0;

    actualizarProgreso(0);

    if (total === 0) {

      finalizarCarga();
      return;

    }

    await Promise.all(

      imagenes.map(async imagen => {

        imagen.loading = "eager";

        await esperarImagen(imagen);

        procesadas++;

        actualizarProgreso(
          (procesadas / total) * 100
        );

      })

    );

    finalizarCarga();

  }

  /* INICIAR SISTEMA */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      iniciarCarga,
      { once: true }
    );

  } else {

    iniciarCarga();

  }

})();
