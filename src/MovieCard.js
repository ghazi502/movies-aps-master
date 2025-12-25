import React from 'react';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function MovieCard({ title, posterURL, rating }) {
  return (
    <Link to={`/movie/${title}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <Card style={{ width: '18rem', margin: '10px', display: 'inline-block' }}>
        <Card.Img variant="top" src={posterURL} />
        <Card.Body>
          <Card.Title>{title}</Card.Title>
          <Card.Text>Rating: {rating}/5</Card.Text>
        </Card.Body>
      </Card>
    </Link>
  );
}

export default MovieCard;
