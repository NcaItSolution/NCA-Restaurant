import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Star } from 'lucide-react';

function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      text: 'The best Italian restaurant in the city! The pasta is absolutely divine and the service is exceptional.',
      rating: 5,
      image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      id: 2,
      name: 'Michael Chen',
      text: 'Bella Vista never disappoints. The atmosphere is perfect for romantic dinners and the food is consistently amazing.',
      rating: 5,
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      text: 'From the warm welcome to the last bite of tiramisu, everything was perfect. Highly recommended!',
      rating: 5,
      image: 'https://images.pexels.com/photos/3962285/pexels-photo-3962285.jpeg?auto=compress&cs=tinysrgb&w=200'
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: rating }, (_, i) => (
      <Star key={i} size={16} className="text-gold" fill="currentColor" />
    ));
  };

  return (
    <section className="section-padding bg-light">
      <Container>
        <Row className="mb-5">
          <Col className="text-center">
            <h2 className="display-4 mb-3">What Our Guests Say</h2>
            <p className="lead text-muted">
              Read testimonials from our satisfied customers
            </p>
          </Col>
        </Row>
        
        <Row>
          {testimonials.map((testimonial) => (
            <Col lg={4} md={6} className="mb-4" key={testimonial.id}>
              <div className="testimonial-card">
                <div className="d-flex align-items-center mb-3">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="rounded-circle me-3"
                    style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                  />
                  <div>
                    <h5 className="mb-0">{testimonial.name}</h5>
                    <div className="d-flex">
                      {renderStars(testimonial.rating)}
                    </div>
                  </div>
                </div>
                <p className="mb-0 fst-italic">"{testimonial.text}"</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default TestimonialsSection;