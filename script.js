const API = "https://ghibliapi.vercel.app";

const moviesDiv = document.getElementById("movies");
const trendingDiv = document.getElementById("trendingMovies");
const searchInput = document.getElementById("search");

const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close");

const movieTitle = document.getElementById("movieTitle");
const movieDesc = document.getElementById("movieDesc");
const movieImage = document.getElementById("movieImage");
const director = document.getElementById("director");
const producer = document.getElementById("producer");
const year = document.getElementById("year");
const rating = document.getElementById("rating");

const charactersList = document.getElementById("characters");
const speciesList = document.getElementById("species");
const locationsList = document.getElementById("locations");

let allMovies = [];

// Fetch all movies from the API
fetch(`${API}/films`)
  .then(res => res.json())
  .then(data => {
    allMovies = data;

    const trendingTitles = [
      "Spirited Away",
      "My Neighbor Totoro",
      "Howl's Moving Castle"
    ];

    const trendingMovies = allMovies.filter(m =>
      trendingTitles.includes(m.title)
    );

    renderTrending(trendingMovies);

    displayMovies(allMovies);
  });

function renderTrending(movies) {
  trendingDiv.innerHTML = "";
  movies.forEach(movie => {
    const card = document.createElement("div");
    card.className = "trending-card";
    card.innerHTML = `
      <img src="${movie.image}">
      <h3>${movie.title}</h3>
      <p>⭐ ${movie.rt_score}</p>
    `;
    card.onclick = () => showDetails(movie);
    trendingDiv.appendChild(card);
  });
}

function displayMovies(movies) {
  moviesDiv.innerHTML = "";
  movies.forEach(movie => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${movie.image}">
      <h3>${movie.title}</h3>
      <p>${movie.director}</p>
      <p>${movie.release_date}</p>
    `;
    card.onclick = () => showDetails(movie);
    moviesDiv.appendChild(card);
  });
}

searchInput.oninput = e => {
  const value = e.target.value.toLowerCase();
  displayMovies(allMovies.filter(m =>
    m.title.toLowerCase().includes(value) ||
    m.director.toLowerCase().includes(value)
  ));
};

async function showDetails(movie) {
  movieTitle.textContent = movie.title;
  movieDesc.textContent = movie.description;
  movieImage.src = movie.image;
  director.textContent = movie.director;
  producer.textContent = movie.producer;
  year.textContent = movie.release_date;
  rating.textContent = movie.rt_score;

  charactersList.innerHTML = "<li>Loading...</li>";
  speciesList.innerHTML = "<li>Loading...</li>";
  locationsList.innerHTML = "<li>Loading...</li>";

  const [people, species, locations] = await Promise.all([
    fetch(`${API}/people`).then(r => r.json()),
    fetch(`${API}/species`).then(r => r.json()),
    fetch(`${API}/locations`).then(r => r.json())
  ]);

  renderList(charactersList, people.filter(p => p.films.includes(movie.url)));
  renderList(speciesList, species.filter(s => s.films.includes(movie.url)));
  renderList(locationsList, locations.filter(l => l.films.includes(movie.url)));

  modal.style.display = "block";
}

// Render list items dynamically
function renderList(element, items) {
  element.innerHTML = "";
  if (items.length === 0) {
    element.innerHTML = "<li>No data available</li>";
    return;
  }
  items.forEach(i => {
    const li = document.createElement("li");
    li.textContent = i.name;
    element.appendChild(li);
  });
}

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = e => e.target === modal && (modal.style.display = "none");
