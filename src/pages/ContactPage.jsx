import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import Footer from '../components/Footer.jsx';

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <div>
      <div style={{ marginTop: '120px' }} className="section-padding">
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h1 className="display-3 mb-3 text-red">Contact Us</h1>
              <p className="lead text-muted">
                We'd love to hear from you. Send us a message!
              </p>
            </Col>
          </Row>

          <Row>
            {/* Contact Information */}
            <Col lg={6} className="mb-5">
              <Card className="border-0 shadow h-100">
                <Card.Body className="p-4">
                  <h3 className="text-red mb-4">Get in Touch</h3>
                  
                  <div className="mb-4 d-flex align-items-start">
                    <MapPin size={24} className="text-gold me-3 mt-1" />
                    <div>
                      <h5>Address</h5>
                      <p className="text-muted mb-0">
                        123 Italian Street<br />
                        Foodie District<br />
                        City, State 12345
                      </p>
                    </div>
                  </div>

                  <div className="mb-4 d-flex align-items-start">
                    <Phone size={24} className="text-gold me-3 mt-1" />
                    <div>
                      <h5>Phone</h5>
                      <p className="text-muted mb-0">+1 (555) 123-4567</p>
                    </div>
                  </div>

                  <div className="mb-4 d-flex align-items-start">
                    <Mail size={24} className="text-gold me-3 mt-1" />
                    <div>
                      <h5>Email</h5>
                      <p className="text-muted mb-0">info@bellavista.com</p>
                    </div>
                  </div>

                  <div className="mb-4 d-flex align-items-start">
                    <Clock size={24} className="text-gold me-3 mt-1" />
                    <div>
                      <h5>Hours</h5>
                      <p className="text-muted mb-1">Mon-Thu: 11:00 AM - 10:00 PM</p>
                      <p className="text-muted mb-1">Fri-Sat: 11:00 AM - 11:00 PM</p>
                      <p className="text-muted mb-0">Sunday: 12:00 PM - 9:00 PM</p>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            {/* Contact Form */}
            <Col lg={6}>
              <Card className="border-0 shadow h-100">
                <Card.Body className="p-4">
                  <h3 className="text-red mb-4">Send us a Message</h3>
                  
                  {showSuccess && (
                    <Alert variant="success" className="mb-4">
                      Thank you for your message! We'll get back to you within 24 hours.
                    </Alert>
                  )}

                  <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Label>Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Your full name"
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="your@email.com"
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label>Message</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={5}
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        placeholder="Tell us about your inquiry, feedback, or how we can help you..."
                      />
                    </Form.Group>

                    <Button
                      type="submit"
                      className="btn-primary-custom w-100"
                      disabled={showSuccess}
                    >
                      <Send size={18} className="me-2" />
                      Send Message
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Google Maps Integration */}
          <Row className="mt-5">
            <Col>
              <Card className="border-0 shadow">
                <Card.Body className="p-0">
                  <div className="text-center p-4">
                    <h3 className="text-red mb-3">Find Us</h3>
                    <p className="text-muted">Located in the heart of the city's dining district</p>
                  </div>
                  <div style={{ height: '400px', width: '100%' }}>
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3025.3063874233135!2d-73.9857!3d40.7484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzU0LjIiTiA3M8KwNTknMDguNSJX!5e0!3m2!1sen!2sus!4v1635959185076!5m2!1sen!2sus"
                      width="100%"
                      height="400"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Bella Vista Restaurant Location"
                    ></iframe>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
      <Footer />
    </div>
  );
}

export default ContactPage;