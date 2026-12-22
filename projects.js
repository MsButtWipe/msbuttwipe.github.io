// Every project on the site is listed here. This is the only file to edit when adding one.
//
// A download turns into a working button once it has both:
//   repo  (on the project) the project's GitHub repository, such as "MsButtWipe/my-project"
//   file  (on the download) the exact name of the file attached to that repository's latest release
// Until then it shows as "Not out yet", or "No downloads yet" on the home page.

// icon is the name of a drawing in icons.js.

// Categories show on the home page in this order. Add a new name here to add one.
// A category with no projects stays hidden.
const CATEGORIES = [
  { name: "Definitive Editions", about: "Games I've reworked for the devices people use now." },
  { name: "Tools", about: "Things for modding and making." },
];

// The words at the top of the home page.
const INTRO = {
  title: "MsButtWipe's Projects",
  text: "I want to make the most convenient versions of games and different tools, so I'm hosting them all here. Enjoy.",
};

const PROJECTS = [
  { id: "super-mario-bros", icon: "bricks", name: "Super Mario Bros Definitive Edition", category: "Definitive Editions" },
];
