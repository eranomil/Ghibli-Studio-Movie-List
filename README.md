# Studio Ghibli Movie Browser

A responsive web application that allows users to browse, search, and explore detailed information about Studio Ghibli movies. Powered by the [Studio Ghibli API](https://ghibliapi.vercel.app), this app features trending movies, movie cards, and a modal with in-depth details like characters, species, and locations.

## Features

- **Trending Movies:** Highlights popular Studio Ghibli movies at the top.
- **Movie Grid:** Displays all Studio Ghibli films in a responsive grid layout.
- **Search:** Filter movies by title or director instantly.
- **Details Modal:** Click on any movie to open a modal with:
  - Movie poster, description, director, producer, release year, and rating.
  - Lists of characters, species, and locations related to the movie.
- **Accessible UI:** Keyboard and mouse-friendly interactions with visible close button.
- **Responsive Design:** Looks good on desktop and adjusts gracefully on smaller screens.

---

## Technologies Used

- **HTML5 & CSS3:** Semantic markup with modern CSS grid and flexbox.
- **JavaScript (ES6):** DOM manipulation, event handling, and async data fetching.
- **Studio Ghibli API:** Public REST API for movie, people, species, and location data.

## 🔗 API Endpoints Used

| Endpoint | Description |
|--------|------------|
| `/films` | Fetches all Studio Ghibli movies |
| `/people` | Fetches characters |
| `/species` | Fetches species |
| `/locations` | Fetches locations |


##  Authentication

- Authentication:  None


##  Sample JSON Response (Used Fields Only)

### `/films`
```json
{
  "title": "Spirited Away",
  "description": "A young girl enters the spirit world...",
  "director": "Hayao Miyazaki",
  "producer": "Toshio Suzuki",
  "release_date": "2001",
  "rt_score": "97",
  "image": "https://image-url",
  "url": "https://ghibliapi.vercel.app/films/..."
}



