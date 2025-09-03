import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Phone, Clock } from 'lucide-react';

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-dark-custom text-white py-2 d-none d-md-block">
        <Container>
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
              <MapPin size={16} className="me-2 text-gold" />
              <small>123 Italian Street, Foodie District, City</small>
            </div>
            <div className="d-flex align-items-center">
              <Phone size={16} className="me-2 text-gold" />
              <small className="me-4">+1 (555) 123-4567</small>
              <Clock size={16} className="me-2 text-gold" />
              <small>Open: 11:00 AM - 11:00 PM</small>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Navigation */}
      <Navbar 
        expand="lg" 
        fixed="top" 
        className={`navbar-custom ${scrolled ? 'shadow' : ''}`}
        style={{ top: window.innerWidth >= 768 ? '40px' : '0' }}
      >
        <Container>
          <Navbar.Brand as={Link} to="/" className="navbar-brand">
            NCA Restaurant
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link 
                as={Link} 
                to="/" 
                className={location.pathname === '/' ? 'active' : ''}
              >
                Home
              </Nav.Link>
              <Nav.Link 
                as={Link} 
                to="/menu" 
                className={location.pathname === '/menu' ? 'active' : ''}
              >
                Menu
              </Nav.Link>
              <Nav.Link 
                as={Link} 
                to="/reservations" 
                className={location.pathname === '/reservations' ? 'active' : ''}
              >
                Reservations
              </Nav.Link>
              <Nav.Link 
                as={Link} 
                to="/gallery" 
                className={location.pathname === '/gallery' ? 'active' : ''}
              >
                Gallery
              </Nav.Link>
              <Nav.Link 
                as={Link} 
                to="/contact" 
                className={location.pathname === '/contact' ? 'active' : ''}
              >
                Contact
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default Navigation;