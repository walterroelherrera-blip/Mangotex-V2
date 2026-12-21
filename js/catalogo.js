/* =========================================
   MANGOTEX V2.1.1
   CATÁLOGO CENTRAL DE FRAGANCIAS
========================================= */

"use strict";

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

  estado: "agotado",
  disponible: false,
  nuevo: false,
  oferta: false,

  ...producto

}));

console.info(
  `Mangotex Shared Catalog | ${productos.length} fragancias registradas.`
);
