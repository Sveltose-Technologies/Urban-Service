import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Offers = () => {
  const deals = [
    { code: "HOME50", desc: "50% Off on First Cleaning", color: "#e3f2fd" },
    { code: "TUTOR20", desc: "Flat ₹200 Off on Demo Classes", color: "#fff3e0" },
    { code: "FESTIVE", desc: "Special Festive Discounts", color: "#f1f8e9" }
  ];

  return (
    <Container className="mt-5 pt-5 section-padding">
      <h3 className="fw-bold mb-4">Exclusive Offers</h3>
      <Row>
        {deals.map((deal, idx) => (
          <Col md={4} key={idx} className="mb-3">
            <Card className="border-0 shadow-sm" style={{ backgroundColor: deal.color }}>
              <Card.Body className="d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="fw-bold text-navy">{deal.code}</h5>
                  <p className="small mb-0 text-muted">{deal.desc}</p>
                </div>
                <div className="btn btn-outline-dark btn-sm">Copy</div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Offers;