// Données JSON
const images = [
  {
    titre: "Montagne",
    categorie: "nature",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
  },
  {
    titre: "Forêt",
    categorie: "nature",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
  },
//   {
//     titre: "Savanne",
//     categorie: "nature",
//     url: ""
//   },
//   {
//     titre: "New York",
//     categorie: "ville",
//     url: "https://images.unsplash.com/photo-1496588152823-e9d9b17e7d9b"
//   },
  {
    titre: "Paris",
    categorie: "ville",
    url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
  },
  {
    titre: "Chat",
    categorie: "animaux",
    url: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131"
  },
  {
    titre: "Chien",
    categorie: "animaux",
    url: "https://images.unsplash.com/photo-1517849845537-4d257902454a"
  },
//   {
//    titre: "Coyote",
//     categorie: "animaux",
//     url: "https://unsplash.com/fr/photos/brown-fox-on-snow-field-xUUZcpQlqpM"
//   },
//    {
//    titre: "Poisson Rouge",
//     categorie: "animaux",
//     url: "https://unsplash.com/fr/photos/poisson-dor-blanc-V7SKRhXskv8?utm_source=unsplash&utm_medium=referral&utm_content=creditShareLink"
//   },
];

const gallery = document.getElementById("gallery");
const searchInput = document.getElementById("searchInput");
const buttons = document.querySelectorAll(".filter-btn");

let currentCategory = "all";

//  Générer les vignettes
function displayImages() {
  gallery.innerHTML = "";

  const filteredImages = images.filter(image => {
    const matchCategory = currentCategory === "all" || image.categorie === currentCategory;
    const matchSearch = image.titre.toLowerCase().includes(searchInput.value.toLowerCase());
    return matchCategory && matchSearch;
  });

  filteredImages.forEach(image => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${image.url}" alt="${image.titre}">
      <h3>${image.titre}</h3>
    `;

    gallery.appendChild(card);
  });
}

//  Recherche interactive
searchInput.addEventListener("input", () => {
  displayImages();
});

//  Filtre par catégorie
buttons.forEach(button => {
  button.addEventListener("click", () => {
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    currentCategory = button.dataset.category;
    displayImages();
  });
});

// Affichage initial
displayImages();