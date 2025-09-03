import React, { useState } from 'react';
import { Container, Row, Col, Modal } from 'react-bootstrap';
import Footer from '../components/Footer.jsx';

function GalleryPage() {
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    {
      id: 1,
      src: 'https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Restaurant Interior',
      category: 'ambiance'
    },
    {
      id: 2,
      src: 'https://images.pexels.com/photos/2233348/pexels-photo-2233348.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Truffle Pasta',
      category: 'food'
    },
    {
      id: 3,
      src: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Elegant Dining',
      category: 'ambiance'
    },
    {
      id: 4,
      src: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Margherita Pizza',
      category: 'food'
    },
    {
      id: 5,
      src: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Antipasto Platter',
      category: 'food'
    },
    {
      id: 6,
      src: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Wine Collection',
      category: 'beverages'
    },
    {
      id: 7,
      src: 'https://images.pexels.com/photos/6880219/pexels-photo-6880219.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Tiramisu Dessert',
      category: 'food'
    },
    {
      id: 8,
      src: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Chef at Work',
      category: 'kitchen'
    },
    {
      id: 9,
      src: 'https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Fresh Ingredients',
      category: 'kitchen'
    },
    {
      id: 10,
      src: 'https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Outdoor Seating',
      category: 'ambiance'
    },
    {
      id: 11,
      src: 'https://images.pexels.com/photos/4518842/pexels-photo-4518842.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Pasta Preparation',
      category: 'food'
    },
    {
      id: 12,
      src: 'https://images.pexels.com/photos/3184192/pexels-photo-3184192.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Bar Area',
      category: 'ambiance'
    }
  ];

  const handleImageClick = (image) => {
    setSelectedImage(image);
    setShowModal(true);
  };

  return (
    <div>
      <div style={{ marginTop: '120px' }} className="section-padding">
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h1 className="display-3 mb-3 text-red">Gallery</h1>
              <p className="lead text-muted">
                Take a visual journey through our restaurant, dishes, and dining experience
              </p>
            </Col>
          </Row>

          <Row>
            {galleryImages.map((image) => (
              <Col lg={4} md={6} className="mb-4" key={image.id}>
                <div className="position-relative overflow-hidden rounded">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="gallery-img"
                    onClick={() => handleImageClick(image)}
                  />
                  <div className="position-absolute bottom-0 start-0 end-0 bg-dark bg-opacity-75 text-white p-3 opacity-0 hover-opacity-100 transition-all">
                    <p className="mb-0 text-center">{image.alt}</p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>

        {/* Image Modal */}
        <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
          <Modal.Body className="p-0">
            {selectedImage && (
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-100"
                style={{ maxHeight: '80vh', objectFit: 'contain' }}
              />
            )}
          </Modal.Body>
        </Modal>
      </div>
      <Footer />
    </div>
  );
}

export default GalleryPage;