/* =========================================
   MANGOTEX IMAGE SENSOR
   V2.0.8
========================================= */

"use strict";

(() => {

  const imagenes = document.querySelectorAll(`
    .proyecto-imagen img,
    .mascota-proyecto img
  `);

  imagenes.forEach(imagen => {

    const contenedor = imagen.parentElement;

    let procesada = false;

    contenedor.classList.add("imagen-cargando");

    /* IMAGEN CARGADA */

    async function imagenPreparada() {

      if (procesada) return;

      if (!imagen.naturalWidth) {
        imagenDefectuosa();
        return;
      }

      procesada = true;

      clearTimeout(temporizador);

      try {

        await imagen.decode();

      } catch {}

      contenedor.classList.remove(
        "imagen-cargando",
        "imagen-error"
      );

      contenedor.classList.add("imagen-lista");

      console.log(
        "Mangotex Image Sensor: imagen preparada.",
        imagen.alt
      );

    }

    /* ERROR DE CARGA */

    function imagenDefectuosa() {

      if (procesada) return;

      procesada = true;

      clearTimeout(temporizador);

      contenedor.classList.remove("imagen-cargando");

      contenedor.classList.add("imagen-error");

      console.warn(
        "Mangotex Image Sensor: imagen no disponible.",
        imagen.alt
      );

    }

    /* PROTECCIÓN */

    const temporizador = setTimeout(() => {

      if (!procesada) {

        contenedor.classList.remove("imagen-cargando");

      }

    }, 15000);

    /* SENSORES */

    imagen.addEventListener(
      "load",
      imagenPreparada,
      { once: true }
    );

    imagen.addEventListener(
      "error",
      imagenDefectuosa,
      { once: true }
    );

    /* DETECTAR IMÁGENES EN CACHÉ */

    if (imagen.complete) {

      if (imagen.naturalWidth > 0) {

        imagenPreparada();

      } else {

        imagenDefectuosa();

      }

    }

  });

  console.log(
    "Mangotex Image Sensor iniciado correctamente."
  );

})();
