import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MovieList from './MovieList';
import MovieDetail from './MovieDetail';
import Filter from './Filter';
import { Container } from 'react-bootstrap';

function App() {
  const [movies, setMovies] = useState([
    {
      title: 'Inception',
      description: 'A mind-bending thriller about dreams within dreams.',
      posterURL: 'https://play-lh.googleusercontent.com/-qtECEmfe9yjg9w57QlILDP8Bgk5mT-cOUduloX_48y_NGYaP4dgZnrY0tUP7WX5x-vXEKhOzWL-QgFXyp4',
      rating: 5,
      trailer: 'https://www.youtube.com/embed/YoHD9XEInc0'
    },
    {
      title: 'The Matrix',
      description: 'A hacker discovers the truth about reality.',
      posterURL: 'https://www.rogerebert.com/wp-content/uploads/2024/03/The-Matrix.jpg',
      rating: 5,
      trailer: 'https://www.youtube.com/embed/vKQi3bBA1y8'
    },
    {
      title: 'Avengers',
      description: 'Superheroes unite to save the world.',
      posterURL: 'https://fr.web.img3.acsta.net/medias/nmedia/18/85/31/58/20042068.jpg',
      rating: 4,
      trailer: 'https://www.youtube.com/embed/eOrNdBpGMv8'
    }
  ]);

  const [searchTitle, setSearchTitle] = useState('');
  const [searchRating, setSearchRating] = useState(0);

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(searchTitle.toLowerCase()) &&
      movie.rating >= searchRating
  );

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <Container className="mt-5">
              <h1 className="text-center mb-4">My Movie App</h1>
              <Filter
                searchTitle={searchTitle}
                setSearchTitle={setSearchTitle}
                searchRating={searchRating}
                setSearchRating={setSearchRating}
              />
              <MovieList movies={filteredMovies} />
            </Container>
          }
        />
        <Route path="/movie/:title" element={<MovieDetail movies={movies} />} />
      </Routes>
    </Router>
  );
}

export default App;
