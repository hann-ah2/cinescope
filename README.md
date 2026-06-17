# CineScope

CineScope is a full-stack movie discovery web application that allows users to explore trending, popular, and top-rated movies, search for titles, view detailed movie information, create accounts, and save personal favorites.

Movie information is retrieved from the TMDB API through a custom Node.js and Express backend.

## Features

* Browse trending movies
* Browse popular movies
* Browse top-rated movies
* Search for movies
* View movie details
* View genres, runtime, ratings, and release year
* View cast information
* Discover similar movies
* Register a user account
* Log in and log out
* JWT-based authentication
* Add and remove favorite movies
* User-specific favorite lists
* Persistent data storage with MongoDB Atlas
* Responsive design for desktop, tablet, and mobile
* Loading, empty, and error states

## Tech Stack

### Frontend

* React
* TypeScript
* Vite
* TanStack Router
* Tailwind CSS
* shadcn/ui
* Lucide React

### Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JSON Web Token
* bcryptjs
* Axios

### External API

* The Movie Database API (TMDB)

## Project Structure

```text
cinescope/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── routes/
│   ├── services/
│   └── types/
├── .env.example
├── package.json
└── vite.config.ts
```

## API Endpoints

### Movies

```text
GET /api/movies/trending
GET /api/movies/popular
GET /api/movies/top-rated
GET /api/movies/search?query=movie
GET /api/movies/:id
GET /api/movies/:id/similar
```

### Authentication

```text
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### Favorites

```text
GET    /api/favorites
POST   /api/favorites
DELETE /api/favorites/:movieId
```

Favorite routes require a valid JWT token.

## Environment Variables

### Frontend

Create `.env.local` in the main project folder:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Backend

Create `.env` inside the `backend` folder:

```env
PORT=5000
TMDB_API_KEY=your_tmdb_api_key
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:8080
```

Never upload the backend `.env` file to GitHub.

## Installation

Clone the repository:

```bash
git clone https://github.com/hann-ah2/cinescope.git
cd cinescope
```

Install frontend dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
cd backend
npm install
```

## Run Locally

Start the backend:

```bash
cd backend
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

Open another terminal and start the frontend:

```bash
npm run dev
```

Open the URL displayed by Vite, such as:

```text
http://localhost:8080
```

## Production Build

Create a production build with:

```bash
npm run build
```

## Security

* Passwords are hashed with bcryptjs.
* Authentication uses JSON Web Tokens.
* Protected routes require a Bearer token.
* API keys and database credentials are stored in environment variables.
* User favorites are associated with individual user accounts.
* Sensitive `.env` files are ignored by Git.

## Future Improvements

* Email verification
* Password reset
* User profile page
* Movie reviews and ratings
* Watchlist categories
* Pagination
* Trailer integration
* OAuth login
* Secure HttpOnly cookie authentication

## Author

**Hannah**

Diploma in Information Technology student interested in frontend development, UI/UX design, cybersecurity, and full-stack web development.

## Acknowledgements

This project uses movie data and images provided by The Movie Database API.

This product uses the TMDB API but is not endorsed or certified by TMDB.
