import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';

const Header = () => {
  return (
    <Navbar expand="lg" sticky="top" className="bg-navy py-3 shadow-sm border-bottom" variant="dark">
      <Container>
        {/* Brand Logo with Custom Formatting */}
        <Navbar.Brand href="/" className="fs-3 fw-800 ls-1 m-0 p-0 text-white">
          URBAN<span className="text-golden">EASE</span>
        </Navbar.Brand>

        {/* Mobile Toggle Button */}
        <Navbar.Toggle aria-controls="navbarScroll" className="border-golden" />

        <Navbar.Collapse id="navbarScroll">
          {/* Nav Links */}
          <Nav className="ms-auto my-2 my-lg-0 align-items-center">
            <Nav.Link href="#home" className="text-white px-3 fw-bold opacity-hover">
              Home
            </Nav.Link>
            <Nav.Link href="#services" className="text-white px-3 fw-bold opacity-hover">
              Services
            </Nav.Link>
            <Nav.Link href="#tutors" className="text-white px-3 fw-bold opacity-hover">
              Home Tutors
            </Nav.Link>
            
            {/* Custom Golden Button */}
            <Button className="btn-golden rounded-pill px-4 ms-lg-3 fw-bold shadow-sm">
              Login / Signup
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;