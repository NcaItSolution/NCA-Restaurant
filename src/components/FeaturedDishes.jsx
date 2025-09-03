import React from 'react';
import { Container, Row, Col, Carousel, Card } from 'react-bootstrap';

function FeaturedDishes() {
  const featuredDishes = [
    {
      id: 1,
      name: 'Truffle Risotto',
      description: 'Creamy arborio rice with black truffle, parmesan, and wild mushrooms',
      image: 'https://images.pexels.com/photos/2233348/pexels-photo-2233348.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: '$28'
    },
    {
      id: 2,
      name: 'Osso Buco Milanese',
      description: 'Braised veal shanks with saffron risotto and gremolata',
      image: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: '$35'
    },
    {
      id: 3,
      name: 'Tiramisu della Casa',
      description: 'Traditional homemade tiramisu with espresso-soaked ladyfingers',
      image: 'https://images.pexels.com/photos/6880219/pexels-photo-6880219.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: '$12'
    }
  ];

  return (
    <section className="section-padding bg-light">
      <Container>
        <Row className="mb-5">
          <Col className="text-center">
            <h2 className="display-4 mb-3">Featured Dishes</h2>
            <p className="lead text-muted">
              Discover our chef's signature creations
            </p>
          </Col>
        </Row>
        
        <Row>
          <Col lg={8} className="mx-auto">
            <Carousel indicators={true} controls={true} className="mb-4">
              {featuredDishes.map((dish) => (
                <Carousel.Item key={dish.id}>
                  <Row className="align-items-center">
                    <Col md={6}>
                      <img
                        className="d-block w-100 carousel-item img"
                        src={dish.image}
                        alt={dish.name}
                      />
                    </Col>
                    <Col md={6} className="p-4">
                      <h3 className="text-red mb-3">{dish.name}</h3>
                      <p className="mb-3">{dish.description}</p>
                      <div className="price-tag">{dish.price}</div>
                    </Col>
                  </Row>
                </Carousel.Item>
              ))}
            </Carousel>
          </Col>
        </Row>

        <Row className="mt-5">
          {featuredDishes.map((dish) => (
            <Col lg={4} md={6} className="mb-4" key={dish.id}>
              <Card className="food-card border-0">
                <Card.Img variant="top" src={dish.image} />
                <Card.Body>
                  <Card.Title className="text-red">{dish.name}</Card.Title>
                  <Card.Text>{dish.description}</Card.Text>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="price-tag">{dish.price}</span>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default FeaturedDishes;