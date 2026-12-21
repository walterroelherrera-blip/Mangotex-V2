/* =========================================
   MANGOTEX FRAGRANCE INTELLIGENCE
   BASE DE DATOS OLFATIVA V2.0.6
========================================= */

"use strict";

const DATOS_FRAGANCIAS = {

  "MT-001": {
    concentracion: "Eau de Parfum",
    salida: ["Absenta", "Anís", "Hinojo"],
    corazon: ["Lavanda"],
    fondo: ["Vainilla negra", "Almizcle"],
    intensidad: 85,
    frescura: 35,
    dulzura: 80
  },

  "MT-002": {
    concentracion: "Parfum",
    intensidad: 95,
    frescura: 25,
    dulzura: 85
  },

  "MT-004": {
    concentracion: "Eau de Toilette",
    salida: ["Manzana", "Hojas verdes"],
    corazon: ["Loto", "Mimosa"],
    fondo: ["Cedro", "Almizcle", "Ámbar", "Musgo de roble"],
    intensidad: 55,
    frescura: 95,
    dulzura: 25
  },

  "MT-006": {
    concentracion: "Parfum",
    notas: ["Lavanda", "Castaña", "Vainilla", "Cuero"],
    intensidad: 90,
    frescura: 25,
    dulzura: 90
  },

  "MT-007": {
    concentracion: "Parfum",
    notas: ["Jengibre", "Flor de azahar", "Notas amaderadas"],
    intensidad: 90,
    frescura: 55,
    dulzura: 45
  },

  "MT-008": {
    concentracion: "Eau de Toilette",
    salida: ["Piña", "Bergamota", "Durazno"],
    corazon: ["Jazmín", "Nenúfar"],
    fondo: ["Sándalo", "Almizcle", "Cedro"],
    intensidad: 45,
    frescura: 90,
    dulzura: 35
  },

  "MT-009": {
    concentracion: "Eau de Parfum",
    notas: ["Bergamota", "Geranio", "Notas ambaradas"],
    intensidad: 80,
    frescura: 65,
    dulzura: 45
  },

  "MT-010": {
    concentracion: "Eau de Toilette",
    notas: ["Hojas de violeta", "Salvia", "Vetiver", "Notas minerales"],
    intensidad: 75,
    frescura: 70,
    dulzura: 45
  },

  "MT-011": {
    concentracion: "Eau de Toilette",
    salida: [
      "Limón",
      "Bergamota",
      "Carambola",
      "Cardamomo",
      "Palo de rosa"
    ],
    corazon: [
      "Cedro",
      "Estragón",
      "Salvia",
      "Pimienta"
    ],
    fondo: [
      "Almizcle",
      "Notas amaderadas",
      "Ámbar",
      "Azafrán",
      "Sicomoro"
    ],
    intensidad: 55,
    frescura: 95,
    dulzura: 20
  },

  "MT-012": {
    concentracion: "Eau de Parfum",
    salida: ["Mandarina verde", "Grosella negra"],
    corazon: ["Caramelo de fresa", "Gardenia"],
    fondo: ["Vainilla", "Ámbar", "Almizcle", "Sándalo"],
    intensidad: 75,
    frescura: 45,
    dulzura: 95
  },

  "MT-013": {
    concentracion: "Eau de Parfum",
    salida: ["Mango", "Coco", "Maracuyá"],
    corazon: ["Jazmín", "Heliotropo", "Flor de azahar"],
    fondo: ["Vainilla", "Almizcle", "Cachemira"],
    intensidad: 70,
    frescura: 65,
    dulzura: 85
  },

  "MT-014": {
    concentracion: "Eau de Parfum",
    salida: ["Orquídea", "Heliotropo", "Mandarina"],
    corazon: ["Acorde gourmand", "Frutas tropicales"],
    fondo: ["Vainilla", "Almizcle", "Sándalo"],
    intensidad: 70,
    frescura: 35,
    dulzura: 90
  },

  "MT-015": {
    concentracion: "Eau de Parfum",
    salida: ["Jazmín", "Durazno"],
    corazon: ["Caramelo", "Ámbar"],
    fondo: ["Pachulí", "Sándalo"],
    intensidad: 75,
    frescura: 30,
    dulzura: 80
  },

  "MT-016": {
    concentracion: "Eau de Toilette",
    salida: ["Enebro", "Absenta", "Anís estrellado", "Yaca"],
    corazon: ["Gamuza", "Café", "Tabaco", "Buchú"],
    fondo: ["Cedro", "Roble", "Pachulí", "Notas amaderadas"],
    intensidad: 50,
    frescura: 80,
    dulzura: 25
  },

  "MT-017": {
    concentracion: "Eau de Toilette",
    notas: [
      "Ámbar blanco",
      "Madera de cachemira",
      "Pimienta negra",
      "Lavanda",
      "Pachulí",
      "Lima"
    ],
    intensidad: 60,
    frescura: 65,
    dulzura: 35
  },

  "MT-018": {
    concentracion: "Eau de Parfum",
    salida: ["Piña", "Azafrán"],
    corazon: ["Jazmín", "Abeto balsámico"],
    fondo: ["Ámbar", "Cedro", "Oud"],
    intensidad: 80,
    frescura: 65,
    dulzura: 85
  },

  "MT-019": {
    concentracion: "Eau de Parfum",
    intensidad: 85,
    frescura: 60,
    dulzura: 85
  }

};

console.log(
  "Mangotex Fragrance Intelligence: " +
  Object.keys(DATOS_FRAGANCIAS).length +
  " fragancias registradas."
);
