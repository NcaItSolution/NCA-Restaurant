import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { Search } from 'lucide-react';
import Footer from '../components/Footer.jsx';

function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const menuItems = [
    // Starters
    {
      id: 1,
      category: 'starters',
      name: 'Bruschetta Trio',
      description: 'Three varieties: classic tomato-basil, ricotta-honey, and mushroom-truffle',
      price: '$14',
      image: 'https://images.pexels.com/photos/5949892/pexels-photo-5949892.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      category: 'starters',
      name: 'Antipasto Platter',
      description: 'Selection of cured meats, artisanal cheeses, olives, and marinated vegetables',
      price: '$18',
      image: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    
    // Main Course
    {
      id: 3,
      category: 'mains',
      name: 'Spaghetti Carbonara',
      description: 'Fresh pasta with pancetta, eggs, pecorino romano, and black pepper',
      price: '$22',
      image: 'https://images.pexels.com/photos/4518842/pexels-photo-4518842.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 4,
      category: 'mains',
      name: 'Margherita Pizza',
      description: 'Wood-fired pizza with San Marzano tomatoes, fresh mozzarella, and basil',
      price: '$18',
      image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 5,
      category: 'mains',
      name: 'Veal Parmigiana',
      description: 'Tender veal cutlet with tomato sauce, mozzarella, and parmesan',
      price: '$32',
      image: 'https://images.pexels.com/photos/8753996/pexels-photo-8753996.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    
    // Desserts
    {
      id: 6,
      category: 'desserts',
      name: 'Tiramisu',
      description: 'Classic Italian dessert with mascarpone, coffee, and cocoa',
      price: '$12',
      image: 'https://images.pexels.com/photos/6880219/pexels-photo-6880219.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 7,
      category: 'desserts',
      name: 'Panna Cotta',
      description: 'Vanilla bean panna cotta with berry compote',
      price: '$10',
      image: 'https://images.pexels.com/photos/7525056/pexels-photo-7525056.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    
    // Beverages
    {
      id: 8,
      category: 'beverages',
      name: 'Italian Wine Selection',
      description: 'Curated selection of Chianti, Pinot Grigio, and Prosecco',
      price: '$8-15',
      image: 'https://images.pexels.com/photos/681847/pexels-photo-681847.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 9,
      category: 'beverages',
      name: 'Espresso & Coffee',
      description: 'Authentic Italian espresso, cappuccino, and specialty coffee drinks',
      price: '$4-7',
      image: 'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'starters', name: 'Starters' },
    { id: 'mains', name: 'Main Course' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'beverages', name: 'Beverages' }
  ];

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <div style={{ marginTop: '120px' }}>
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h1 className="display-3 mb-3 text-red">Our Menu</h1>
              <p className="lead text-muted">
                Discover our carefully crafted dishes made with authentic Italian recipes
              </p>
            </Col>
          </Row>

          {/* Search and Filter */}
          <Row className="mb-4">
            <Col lg={6} className="mx-auto">
              <Form.Group className="mb-3">
                <div className="position-relative">
                  <Form.Control
                    type="text"
                    placeholder="Search dishes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="ps-5"
                  />
                  <Search 
                    size={20} 
                    className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"
                  />
                </div>
              </Form.Group>
            </Col>
          </Row>

          {/* Category Filters */}
          <Row className="mb-5">
            <Col className="text-center">
              <div className="d-flex flex-wrap justify-content-center">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    className={`menu-filter-btn ${activeCategory === category.id ? 'active' : ''}`}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    {category.name}
                  </Button>
                ))}
              </div>
            </Col>
          </Row>

          {/* Menu Items */}
          <Row>
            {filteredItems.map((item) => (
              <Col lg={4} md={6} className="mb-4" key={item.id}>
                <Card className="food-card border-0 h-100">
                  <Card.Img variant="top" src={item.image} />
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="text-red mb-2">{item.name}</Card.Title>
                    <Card.Text className="flex-grow-1">{item.description}</Card.Text>
                    <div className="d-flex justify-content-between align-items-center mt-auto">
                      <span className="price-tag">{item.price}</span>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {filteredItems.length === 0 && (
            <Row>
              <Col className="text-center">
                <p className="lead text-muted">No dishes found matching your search criteria.</p>
              </Col>
            </Row>
          )}
        </Container>
      </div>
      <Footer />
    </div>
  );
}

export default MenuPage;