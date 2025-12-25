import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';

function MovieDetail({ movies }) {
  const { title } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.title === title);

  if (!movie) return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Movie not found</h2>;

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <div style={{ margin: '20px auto', width: '560px', height: '315px' }}>
        <iframe
          width="560"
          height="315"
          src={movie.trailer}
          title={movie.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <Button variant="primary" onClick={() => navigate('/')}>
        Back to Home
      </Button>
    </div>
  );
}

export default MovieDetail;
