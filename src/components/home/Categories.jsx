import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Categories = () => {
  const cats = [
    { name: "Plumbing", icon: "🔧" },
    { name: "Cleaning", icon: "🧹" },
    { name: "Electrician", icon: "💡" },
    { name: "Tutors", icon: "📚" },
    { name: "AC Repair", icon: "❄️" },
    { name: "Carpentry", icon: "🔨" }
  ];

  return (
    <div className="bg-light section-padding">
      <Container>
        <h3 className="fw-bold mb-4">Popular Categories</h3>
        <Row className="text-center">
          {cats.map((cat, idx) => (
            <Col xs={6} md={2} key={idx} className="mb-4">
              <div className="p-4 bg-white rounded shadow-sm hover-elevate" style={{cursor: 'pointer'}}>
                <div className="fs-1">{cat.icon}</div>
                <h6 className="mt-2 fw-bold">{cat.name}</h6>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Categories;