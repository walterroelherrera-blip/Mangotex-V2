/* ========================================
   MANGOTEX V2.1.0
   ADMIN CENTER ENGINE
======================================== */

import { auth, db } from "./firebase.js";

import {
  doc,
  getDocFromServer
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  setPersistence,
  browserSessionPersistence
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
  iniciarGestionProductos,
  detenerGestionProductos
} from "./gestion-productos.js?v=2.2.3"

import {
  iniciarInventario,
  detenerInventario
} from "./inventario.js?v=2.2.3"

import {
  iniciarHistorial,
  detenerHistorial
} from "./historial.js?v=2.2.2"

import {
  iniciarDashboard,
  detenerDashboard
} from "./dashboard.js?v=2.2.5";

/* ========================================
   ELEMENTOS DEL SISTEMA
======================================== */

const verificandoSesion =
  document.getElementById("verificandoSesion");

const loginPanel =
  document.getElementById("loginPanel");

const adminPanel =
  document.getElementById("adminPanel");

const loginForm =
  document.getElementById("loginForm");

const correo =
  document.getElementById("correo");

const contrasena =
  document.getElementById("contrasena");

const iniciarSesion =
  document.getElementById("iniciarSesion");

const loginGoogle =
  document.getElementById("loginGoogle");

const cerrarSesion =
  document.getElementById("cerrarSesion");

const mensajeLogin =
  document.getElementById("mensajeLogin");

const nombreAdmin =
  document.getElementById("nombreAdmin");

const correoAdmin =
  document.getElementById("correoAdmin");

const estadoFirebase =
  document.getElementById("estadoFirebase");

const estadoConexion =
  document.querySelector(".estado-conexion");

const tituloSeccion =
  document.getElementById("tituloSeccion");

const proveedorGoogle =
  new GoogleAuthProvider();

proveedorGoogle.setCustomParameters({
  prompt: "select_account"
});

let mensajePendiente = "";
let revisionSesion = 0;

/* ========================================
   MENSAJES DEL SISTEMA
======================================== */

function mostrarMensaje(texto, tipo = "") {

  mensajeLogin.textContent = texto;
  mensajeLogin.className = tipo;

}

function bloquearBotones(bloqueado) {

  iniciarSesion.disabled = bloqueado;
  loginGoogle.disabled = bloqueado;

}

/* ========================================
   CONTROL DE INTERFAZ
======================================== */

function mostrarLogin(){

  detenerGestionProductos();
  detenerInventario();
  detenerHistorial(); 

  verificandoSesion.hidden = true;
  adminPanel.hidden = true;
  loginPanel.hidden = false;

  estadoConexion.classList.remove("conectado");

  nombreAdmin.textContent = "Administrador";
  correoAdmin.textContent = "";

  bloquearBotones(false);

}

function mostrarVerificacion(){

  detenerGestionProductos();
  detenerInventario();
  detenerHistorial(); 
  detenerDashboard(); 

  verificandoSesion.hidden = false;
  loginPanel.hidden = true;
  adminPanel.hidden = true;

}

function mostrarAdmin(usuario, datos) {

  verificandoSesion.hidden = true;
  loginPanel.hidden = true;
  adminPanel.hidden = false;

  nombreAdmin.textContent =
    datos.nombre || "Administrador";

  correoAdmin.textContent =
    usuario.email || "";

  estadoConexion.classList.add("conectado");

  estadoFirebase.textContent =
    "Autenticación y permisos verificados";

  mostrarMensaje("");

  abrirSeccion("dashboard");

  iniciarGestionProductos(usuario); 

  iniciarInventario(usuario); 

  iniciarHistorial(usuario); 

  iniciarDashboard(usuario);

}

/* ========================================
   VERIFICACIÓN DE PERMISOS
======================================== */

async function verificarAdministrador(usuario) {

  const referencia = doc(
    db,
    "administradores",
    usuario.uid
  );

  const documento =
    await getDocFromServer(referencia);

  if (!documento.exists()) {

    return null;

  }

  const datos = documento.data();

  if (
    datos.activo !== true ||
    datos.rol !== "admin"
  ) {

    return null;

  }

  return datos;

}

/* ========================================
   ERRORES DE AUTENTICACIÓN
======================================== */

function traducirError(error) {

  const errores = {

    "auth/invalid-credential":
      "Correo o contraseña incorrectos.",

    "auth/wrong-password":
      "Correo o contraseña incorrectos.",

    "auth/user-not-found":
      "Correo o contraseña incorrectos.",

    "auth/invalid-email":
      "El correo electrónico no es válido.",

    "auth/user-disabled":
      "Esta cuenta ha sido desactivada.",

    "auth/too-many-requests":
      "Demasiados intentos. Inténtalo más tarde.",

    "auth/popup-closed-by-user":
      "Se canceló el acceso con Google.",

    "auth/popup-blocked":
      "El navegador bloqueó la ventana de Google.",

    "auth/unauthorized-domain":
      "Este dominio no está autorizado en Firebase.",

    "auth/network-request-failed":
      "No se pudo conectar. Revisa tu conexión.",

    "auth/account-exists-with-different-credential":
      "Utiliza el método de acceso original de esta cuenta."

  };

  return errores[error.code] ||
    "No se pudo completar el inicio de sesión.";

}

/* ========================================
   ACCESO CON CORREO Y CONTRASEÑA
======================================== */

loginForm.addEventListener("submit", async evento => {

  evento.preventDefault();

  bloquearBotones(true);

  mostrarMensaje("Iniciando sesión...");

  try {

    await signInWithEmailAndPassword(
      auth,
      correo.value.trim(),
      contrasena.value
    );

  } catch (error) {

    mostrarMensaje(
      traducirError(error),
      "error"
    );

    bloquearBotones(false);

  } finally {

    contrasena.value = "";

  }

});

/* ========================================
   ACCESO CON GOOGLE
======================================== */

loginGoogle.addEventListener("click", async () => {

  bloquearBotones(true);

  mostrarMensaje("Conectando con Google...");

  try {

    await signInWithPopup(
      auth,
      proveedorGoogle
    );

  } catch (error) {

    mostrarMensaje(
      traducirError(error),
      "error"
    );

    bloquearBotones(false);

  }

});

/* ========================================
   CIERRE DE SESIÓN
======================================== */

cerrarSesion.addEventListener("click", async () => {

  cerrarSesion.disabled = true;

  try {

    await signOut(auth);

  } catch (error) {

    alert("No se pudo cerrar la sesión.");

  } finally {

    cerrarSesion.disabled = false;

  }

});

/* ========================================
   NAVEGACIÓN ADMINISTRATIVA
======================================== */

const titulos = {

  dashboard: "Dashboard",
  productos: "Productos",
  inventario: "Inventario",
  historial: "Historial",
  configuracion: "Configuración"

};

function abrirSeccion(seccion) {

  if (!Object.hasOwn(titulos, seccion)) {

    return;

  }

  document.querySelectorAll(
    ".admin-seccion"
  ).forEach(elemento => {

    elemento.hidden =
      elemento.id !== seccion;

  });

  document.querySelectorAll(
    ".menu-item"
  ).forEach(boton => {

    boton.classList.toggle(
      "activo",
      boton.dataset.seccion === seccion
    );

  });

  tituloSeccion.textContent =
    titulos[seccion];

}

document.querySelectorAll(
  ".menu-item"
).forEach(boton => {

  boton.addEventListener("click", () => {

    abrirSeccion(boton.dataset.seccion);

  });

});

/* ========================================
   MOTOR DE SESIÓN
======================================== */

async function iniciarSistema() {

  try {

    await setPersistence(
      auth,
      browserSessionPersistence
    );

    onAuthStateChanged(auth, async usuario => {

      const revision = ++revisionSesion;

      if (!usuario) {

        mostrarLogin();

        mostrarMensaje(
          mensajePendiente,
          mensajePendiente ? "error" : ""
        );

        mensajePendiente = "";

        return;

      }

      mostrarVerificacion();

      try {

        const administrador =
          await verificarAdministrador(usuario);

        if (
          revision !== revisionSesion ||
          auth.currentUser?.uid !== usuario.uid
        ) {

          return;

        }

        if (!administrador) {

          mensajePendiente =
            "Acceso denegado. Esta cuenta no está autorizada.";

          await signOut(auth);

          return;

        }

        mostrarAdmin(
          usuario,
          administrador
        );

        console.info(
          "Mangotex Admin | Acceso autorizado."
        );

      } catch (error) {

        if (revision !== revisionSesion) {

          return;

        }

console.error(
  "Mangotex Admin | Error de verificación:",
  error
);

        mensajePendiente =
          "No fue posible verificar tus permisos.";

        try {

          await signOut(auth);

        } catch {

          mostrarLogin();

          mostrarMensaje(
            mensajePendiente,
            "error"
          );

        }

      }

    });

  } catch (error) {

    mostrarLogin();

    mostrarMensaje(
      "No fue posible inicializar el sistema.",
      "error"
    );

    bloquearBotones(true);

  }

}

/* ========================================
   INICIALIZACIÓN
======================================== */

iniciarSistema();

console.info(
  "Mangotex V2.1.0 | Admin Engine iniciado."
);
