/* ========================================
   MANGOTEX V2.1.0
   FIREBASE CENTRAL CONNECTION
======================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

/* CONFIGURACIÓN DEL PROYECTO */

const firebaseConfig = {
  apiKey: "AIzaSyBOV5X3QCCGmnBYxjdY6b-AK1g5tflaBlo",
  authDomain: "mangotex-526a0.firebaseapp.com",
  projectId: "mangotex-526a0",
  storageBucket: "mangotex-526a0.firebasestorage.app",
  messagingSenderId: "53708213420",
  appId: "1:53708213420:web:d3422f8be07b84cc75a309"
};

/* INICIALIZACIÓN */

const app = initializeApp(firebaseConfig);

/* AUTENTICACIÓN */

const auth = getAuth(app);

/* BASE DE DATOS */

const db = getFirestore(app);

/* EXPORTACIÓN DE SERVICIOS */

export { app, auth, db };

console.info(
  "Mangotex V2.1.0 | Firebase SDK inicializado."
);
