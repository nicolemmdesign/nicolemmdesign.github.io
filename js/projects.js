/*
  =====================================================
  YOUR PROJECTS LIVE HERE
  =====================================================
  To add a new project:
    1. Make a new folder inside "projects/", e.g. projects/my-new-thing/
    2. Put your photos in it (cover.jpg + any others).
    3. Copy one block below (from { to },), paste it at the TOP of the list,
       and change the text. The first project in the list shows first on the site.

  "folder" must match the folder name exactly.
  "cover" is the square photo shown on the home page (a square photo looks best).
  "photos" are ALL the photos and videos (.mp4) of the project page, in order.
     The text paragraphs are placed between them automatically.
*/

const SITE = {
  name: "Nicole Medina",
  tagline: "", // middle of the top bar: leave empty, or write something here later
  email: "medinamanernicole@gmail.com",
  instagram: "https://www.instagram.com/nicolemedinamaner/",
  linkedin: "https://www.linkedin.com/in/nicolemedinam",
  location: "Barcelona, Spain",
};

const PROJECTS = [
  {
    folder: "petra",
    title: "PETRA",
    label: "Petra", // name shown on the home page square (optional, otherwise the title)
    year: "2025",
    type: "",
    cover: "cover.jpg",
    photos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "07.mp4", "05.jpg", "06.mp4"],
    // Several paragraphs: put each one in quotes, separated by commas, between [ ]
    description: [
      "The goal of this project was to take recycled plastics and turn them into a design product that gives value to the material. The challenge was to design an object of value that champions the use of waste, combining design, functionality and sustainability, so that it awakens emotion and affection in the user despite its origin.",
      "Petra is a design piece that champions the value of recycled plastic and transforms the way reused materials are still seen. Through its form, its texture and its presence, it shows that sustainable can also be beautiful.",
      "Every line, every colour and every texture is born from a conscious process, in which the material's past becomes the soul of the object.",
      "Petra gives a second life to what was thrown away. Its design communicates a purpose, a change of mindset, a more responsible way of living and creating. Petra goes beyond its function: a piece made of 100% recycled plastic, with history, impact and emotion.",
    ],
    description_es: [
      "El objetivo de este proyecto era, a partir de plásticos reciclados, producir un producto de diseño que diera valor al material. El reto era diseñar un artículo de valor que reivindicara el uso de los desechos, combinando diseño, funcionalidad y sostenibilidad, con la finalidad de que despierte emoción y afecto en el usuario a pesar de su origen.",
      "Petra es una pieza de diseño que reivindica el valor del plástico reciclado y transforma la percepción que aún se tiene sobre los materiales reutilizados. A través de su forma, su textura y su presencia, demuestra que lo sostenible también puede ser bello.",
      "Cada línea, cada color y cada textura nacen de un proceso consciente, en el que el pasado del material se convierte en el alma del objeto.",
      "Petra da una segunda vida a lo que fue descartado. Su diseño comunica un propósito, un cambio de mentalidad, una forma de habitar y crear más responsable. Petra trasciende su función: una pieza 100% de plástico reciclado con historia, impacto y emoción.",
    ],
    details: [],
  },
  {
    folder: "desk-lamp",
    title: "Desk Lamp",
    year: "2026",
    type: "Lighting · Product design",
    cover: "cover.svg",
    photos: ["cover.svg", "photo-1.svg", "photo-2.svg"],
    description:
      "Placeholder text. Write two or three sentences about the brief, your idea, and what came out of it.",
    details: ["Materials: aluminium, PLA", "Tools: SolidWorks, KeyShot", "University project"],
  },
  {
    folder: "modular-chair",
    title: "Modular Chair",
    year: "2026",
    type: "Furniture",
    cover: "cover.svg",
    photos: ["cover.svg", "photo-1.svg", "photo-2.svg"],
    description: "Placeholder text. What problem does it solve? How was it made?",
    details: ["Materials: plywood, steel", "Prototype 1:1"],
  },
  {
    folder: "portable-speaker",
    title: "Portable Speaker",
    year: "2025",
    type: "Consumer electronics",
    cover: "cover.svg",
    photos: ["cover.svg", "photo-1.svg", "photo-2.svg"],
    description: "Placeholder text.",
    details: ["Team project"],
  },
  {
    folder: "kettle",
    title: "Kettle",
    year: "2025",
    type: "Kitchenware · CMF",
    cover: "cover.svg",
    photos: ["cover.svg", "photo-1.svg", "photo-2.svg"],
    description: "Placeholder text.",
    details: [],
  },
  {
    folder: "planter",
    title: "Self-watering Planter",
    year: "2024",
    type: "Home · Ceramics",
    cover: "cover.svg",
    photos: ["cover.svg", "photo-1.svg", "photo-2.svg"],
    description: "Placeholder text.",
    details: [],
  },
  {
    folder: "bike-light",
    title: "Bike Light",
    year: "2024",
    type: "Mobility",
    cover: "cover.svg",
    photos: ["cover.svg", "photo-1.svg", "photo-2.svg"],
    description: "Placeholder text.",
    details: [],
  },
];
