import React from 'react';
import { Carousel, Container, Form, Button, InputGroup } from 'react-bootstrap';
import { Search } from 'lucide-react';

const Home = () => {
  return (
    <div className="main-hero-wrapper">
      <section className="position-relative">
        
        {/* Automatic Carousel */}
        <Carousel 
          fade 
          interval={3000} 
          controls={false} 
          indicators={true}
          pause={false}
        >
          {/* Slide 1 */}
          <Carousel.Item style={{ height: '550px' }}>
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400" 
              className="d-block w-100 h-100 object-fit-cover" 
              alt="Tutors" 
              style={{ filter: 'brightness(0.35)' }} 
            />
            <Carousel.Caption className="h-100 d-flex flex-column align-items-center justify-content-center" style={{ top: '0', bottom: '0' }}>
              <div className="text-center mb-4 mt-n5">
                <h1 className="display-3 fw-800 text-golden mb-2">Expert Home Tutors</h1>
                <p className="fs-4 text-white opacity-75">Empowering students with personalized learning.</p>
              </div>

              {/* SMALL SEARCH BAR UNDER TEXT */}
              <div style={{ width: '100%', maxWidth: '600px' }}>
                <div className="bg-white p-1 rounded-pill shadow-lg border-golden overflow-hidden">
                  <InputGroup className="border-0">
                    <InputGroup.Text className="bg-white border-0 ps-3">
                      <Search size={20} className="text-navy" />
                    </InputGroup.Text>
                    <Form.Control 
                      placeholder="Search for tutors or services..." 
                      className="border-0 shadow-none py-2 px-1"
                    />
                    <Button className="btn-navy rounded-pill px-4 m-1 fw-bold">
                      SEARCH
                    </Button>
                  </InputGroup>
                </div>
              </div>
            </Carousel.Caption>
          </Carousel.Item>

          {/* Slide 2 */}
          <Carousel.Item style={{ height: '550px' }}>
            <img 
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1400" 
              className="d-block w-100 h-100 object-fit-cover" 
              alt="Services" 
              style={{ filter: 'brightness(0.35)' }} 
            />
            <Carousel.Caption className="h-100 d-flex flex-column align-items-center justify-content-center" style={{ top: '0', bottom: '0' }}>
              <div className="text-center mb-4 mt-n5">
                <h1 className="display-3 fw-800 text-golden mb-2">Home Services</h1>
                <p className="fs-4 text-white opacity-75">Verified experts for all your home needs.</p>
              </div>

              {/* SMALL SEARCH BAR UNDER TEXT */}
              <div style={{ width: '100%', maxWidth: '600px' }}>
                <div className="bg-white p-1 rounded-pill shadow-lg border-golden overflow-hidden">
                  <InputGroup className="border-0">
                    <InputGroup.Text className="bg-white border-0 ps-3">
                      <Search size={20} className="text-navy" />
                    </InputGroup.Text>
                    <Form.Control 
                      placeholder="What service do you need?" 
                      className="border-0 shadow-none py-2 px-1"
                    />
                    <Button className="btn-navy rounded-pill px-4 m-1 fw-bold">
                      SEARCH
                    </Button>
                  </InputGroup>
                </div>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>

      </section>
    </div>
  );
};

export default Home;