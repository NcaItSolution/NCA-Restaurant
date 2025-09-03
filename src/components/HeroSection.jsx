import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ChefHat } from 'lucide-react';

function HeroSection() {
  return (
    <section className="hero-section">
      <Container>
        <Row className="justify-content-center">
          <Col lg={8} className="text-center">
            <div className="mb-4">
              <ChefHat size={60} className="text-gold mb-3" />
            </div>
            <h1 className="display-2 fw-bold mb-4">
              NCA Restaurant
            </h1>
            <p className="lead mb-4 fs-3">
              Authentic Italian Cuisine in the Heart of the City
            </p>
            <p className="mb-5 fs-5">
              Experience the finest traditional Italian dishes crafted with love, 
              fresh ingredients, and generations of culinary expertise.
            </p>
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
              <Button 
                as={Link} 
                to="/reservations" 
                size="lg"
                className="btn-primary-custom"
              >
                Book a Table
              </Button>
              <Button 
                as={Link} 
                to="/menu" 
                variant="outline-light"
                size="lg"
                className="px-4"
              >
                View Menu
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default HeroSection;