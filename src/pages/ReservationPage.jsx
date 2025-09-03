import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { Calendar, Clock, Users, User, Phone, Mail } from 'lucide-react';
import Footer from '../components/Footer.jsx';

function ReservationPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '2'
  });
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowConfirmation(true);
    // Reset form after 5 seconds
    setTimeout(() => {
      setShowConfirmation(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        date: '',
        time: '',
        guests: '2'
      });
    }, 5000);
  };

  const timeSlots = [
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
    '2:00 PM', '2:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
    '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'
  ];

  return (
    <div>
      <div style={{ marginTop: '120px' }} className="section-padding">
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h1 className="display-3 mb-3 text-red">Make a Reservation</h1>
              <p className="lead text-muted">
                Book your table for an unforgettable dining experience
              </p>
            </Col>
          </Row>

          <Row className="justify-content-center">
            <Col lg={8} xl={6}>
              {showConfirmation && (
                <Alert variant="success" className="mb-4">
                  <h5 className="alert-heading">Reservation Confirmed!</h5>
                  <p className="mb-0">
                    Thank you, {formData.name}! Your table for {formData.guests} guests on{' '}
                    {formData.date} at {formData.time} has been confirmed. We'll send a 
                    confirmation email to {formData.email}.
                  </p>
                </Alert>
              )}

              <div className="bg-white p-5 rounded shadow">
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="d-flex align-items-center">
                          <User size={18} className="me-2 text-red" />
                          Full Name
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          placeholder="Enter your full name"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="d-flex align-items-center">
                          <Phone size={18} className="me-2 text-red" />
                          Phone Number
                        </Form.Label>
                        <Form.Control
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          placeholder="(555) 123-4567"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label className="d-flex align-items-center">
                      <Mail size={18} className="me-2 text-red" />
                      Email Address
                    </Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="your@email.com"
                    />
                  </Form.Group>

                  <Row>
                    <Col md={4}>
                      <Form.Group className="mb-3">
                        <Form.Label className="d-flex align-items-center">
                          <Calendar size={18} className="me-2 text-red" />
                          Date
                        </Form.Label>
                        <Form.Control
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          required
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group className="mb-3">
                        <Form.Label className="d-flex align-items-center">
                          <Clock size={18} className="me-2 text-red" />
                          Time
                        </Form.Label>
                        <Form.Select
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="">Select time</option>
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot}>{slot}</option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group className="mb-3">
                        <Form.Label className="d-flex align-items-center">
                          <Users size={18} className="me-2 text-red" />
                          Guests
                        </Form.Label>
                        <Form.Select
                          name="guests"
                          value={formData.guests}
                          onChange={handleInputChange}
                          required
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                            <option key={num} value={num}>{num} Guest{num !== 1 ? 's' : ''}</option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-4">
                    <Form.Label>Special Requests (Optional)</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      placeholder="Any dietary restrictions, special occasions, or preferences..."
                    />
                  </Form.Group>

                  <div className="text-center">
                    <Button
                      type="submit"
                      className="btn-primary-custom px-5 py-3"
                      disabled={showConfirmation}
                    >
                      {showConfirmation ? 'Reservation Confirmed!' : 'Reserve Table'}
                    </Button>
                  </div>
                </Form>
              </div>
            </Col>
          </Row>

          <Row className="mt-5">
            <Col className="text-center">
              <div className="bg-light p-4 rounded">
                <h4 className="text-red mb-3">Reservation Policy</h4>
                <p className="mb-0 small text-muted">
                  • Reservations can be made up to 30 days in advance<br />
                  • Please arrive within 15 minutes of your reservation time<br />
                  • For parties of 8 or more, please call us directly at (555) 123-4567<br />
                  • Cancellations must be made at least 2 hours before your reservation time
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
      <Footer />
    </div>
  );
}

export default ReservationPage;