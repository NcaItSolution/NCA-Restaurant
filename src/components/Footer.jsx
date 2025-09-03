import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-dark-custom text-white section-padding">
      <Container>
        <Row>
          <Col lg={4} md={6} className="mb-4">
            <h3 className="text-gold mb-3">NCA Restaurant</h3>
            <p className="mb-4">
              Experience authentic Italian cuisine in an elegant atmosphere. 
              We're committed to providing exceptional dining experiences with 
              traditional recipes passed down through generations.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-light">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-light">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-light">
                <Twitter size={24} />
              </a>
            </div>
          </Col>
          
          <Col lg={4} md={6} className="mb-4">
            <h4 className="text-gold mb-3">Contact Info</h4>
            <div className="mb-3 d-flex align-items-center">
              <MapPin size={20} className="text-gold me-3" />
              <span>123 Italian Street, Foodie District, City, State 12345</span>
            </div>
            <div className="mb-3 d-flex align-items-center">
              <Phone size={20} className="text-gold me-3" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="mb-3 d-flex align-items-center">
              <Mail size={20} className="text-gold me-3" />
              <span>info@bellavista.com</span>
            </div>
          </Col>
          
          <Col lg={4} md={12} className="mb-4">
            <h4 className="text-gold mb-3">Opening Hours</h4>
            <div className="d-flex align-items-center mb-2">
              <Clock size={20} className="text-gold me-3" />
              <div>
                <strong>Monday - Thursday:</strong><br />
                11:00 AM - 10:00 PM
              </div>
            </div>
            <div className="d-flex align-items-center mb-2">
              <Clock size={20} className="text-gold me-3" />
              <div>
                <strong>Friday - Saturday:</strong><br />
                11:00 AM - 11:00 PM
              </div>
            </div>
            <div className="d-flex align-items-center">
              <Clock size={20} className="text-gold me-3" />
              <div>
                <strong>Sunday:</strong><br />
                12:00 PM - 9:00 PM
              </div>
            </div>
          </Col>
        </Row>
        
        <hr className="my-4 border-secondary" />
        
        <Row>
          <Col className="text-center">
            <p className="mb-0">
              &copy; 2025 Bella Vista Restaurant. All rights reserved. | 
              <a href="#" className="text-gold ms-1">Privacy Policy</a> | 
              <a href="#" className="text-gold ms-1">Terms of Service</a>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;