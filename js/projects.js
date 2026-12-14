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
  "photos" are the big photos shown on the project page, in order.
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
    year: "",
    type: "",
    cover: "01.jpg",
    photos: ["02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.mp4"],
    description: "",
    details: [],
  },
  {
    folder: "desk-lamp",
    title: "Desk Lamp",
    year: "2026",
    type: "Lighting · Product design",
    cover: "cover.svg",
    photos: ["photo-1.svg", "photo-2.svg"],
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
    photos: ["photo-1.svg", "photo-2.svg"],
    description: "Placeholder text. What problem does it solve? How was it made?",
    details: ["Materials: plywood, steel", "Prototype 1:1"],
  },
  {
    folder: "portable-speaker",
    title: "Portable Speaker",
    year: "2025",
    type: "Consumer electronics",
    cover: "cover.svg",
    photos: ["photo-1.svg", "photo-2.svg"],
    description: "Placeholder text.",
    details: ["Team project"],
  },
  {
    folder: "kettle",
    title: "Kettle",
    year: "2025",
    type: "Kitchenware · CMF",
    cover: "cover.svg",
    photos: ["photo-1.svg", "photo-2.svg"],
    description: "Placeholder text.",
    details: [],
  },
  {
    folder: "planter",
    title: "Self-watering Planter",
    year: "2024",
    type: "Home · Ceramics",
    cover: "cover.svg",
    photos: ["photo-1.svg", "photo-2.svg"],
    description: "Placeholder text.",
    details: [],
  },
  {
    folder: "bike-light",
    title: "Bike Light",
    year: "2024",
    type: "Mobility",
    cover: "cover.svg",
    photos: ["photo-1.svg", "photo-2.svg"],
    description: "Placeholder text.",
    details: [],
  },
];
