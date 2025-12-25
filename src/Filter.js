import React from 'react';
import { Form, Row, Col } from 'react-bootstrap';

function Filter({ searchTitle, setSearchTitle, searchRating, setSearchRating }) {
  return (
    <Form className="mb-4">
      <Row className="justify-content-center">
        <Col md={4}>
          <Form.Control
            type="text"
            placeholder="Search by title"
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
          />
        </Col>
        <Col md={2}>
          <Form.Control
            type="number"
            min="0"
            max="5"
            placeholder="Min Rating"
            value={searchRating}
            onChange={(e) => setSearchRating(e.target.value)}
          />
        </Col>
      </Row>
    </Form>
  );
}

export default Filter;
