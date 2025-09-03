import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Award, Heart, Users } from 'lucide-react';

function AboutSection() {
  const values = [
    {
      icon: <Heart className="text-red" size={40} />,
      title: 'Passion',
      description: 'Every dish is prepared with love and dedication to authentic Italian flavors'
    },
    {
      icon: <Award className="text-gold" size={40} />,
      title: 'Quality',
      description: 'We source only the finest ingredients from local farms and trusted suppliers'
    },
    {
      icon: <Users className="text-red" size={40} />,
      title: 'Family',
      description: 'Creating memorable dining experiences that bring families and friends together'
    }
  ];

  return (
    <section className="section-padding">
      <Container>
        <Row className="mb-5">
          <Col lg={6}>
            <h2 className="display-4 mb-4">Our Story</h2>
            <p className="lead mb-4">
              Founded in 1985 by the Rossi family, NCA Restaurant has been serving authentic 
              Italian cuisine for over three decades. Our commitment to traditional recipes 
              and fresh, quality ingredients has made us a beloved destination for food lovers.
            </p>
            <p>
              From our handmade pasta to our wood-fired pizzas, every dish tells a story 
              of Italian heritage and culinary excellence. We believe that great food brings 
              people together, creating moments that last a lifetime.
            </p>
          </Col>
          <Col lg={6}>
            <img 
              src="https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Restaurant interior"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>

        <Row className="mt-5">
          <Col className="text-center mb-4">
            <h3 className="display-5">Our Values</h3>
          </Col>
        </Row>
        <Row>
          {values.map((value, index) => (
            <Col lg={4} md={6} className="mb-4" key={index}>
              <div className="text-center p-4">
                <div className="mb-3">{value.icon}</div>
                <h4 className="mb-3">{value.title}</h4>
                <p>{value.description}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default AboutSection;