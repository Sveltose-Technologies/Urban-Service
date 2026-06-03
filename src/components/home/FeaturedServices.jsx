import React from 'react';
import { Star, ShieldCheck } from 'lucide-react';
import { toast } from 'react-toastify';

const FeaturedServices = () => {
  const featured = [
    {
      id: 1,
      title: "Deep Home Cleaning",
      img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=400&q=80",
      price: "$120",
      rating: "4.9"
    },
    {
      id: 2,
      title: "Expert Math Tutor",
      img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=400&q=80",
      price: "$30",
      rating: "5.0"
    },
    {
      id: 3,
      title: "AC Gas Refill",
      img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=400&q=80",
      price: "$45",
      rating: "4.8"
    },
    {
      id: 4,
      title: "Full Body Massage",
      img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=400&q=80",
      price: "$60",
      rating: "4.7"
    }
  ];

  return (
    <section className="py-5 bg-white">
      <div className="container py-4 text-start">
        <div className="d-flex justify-content-between align-items-end mb-5">
          <div>
            <h6 className="text-golden fw-bold text-uppercase ls-2 small mb-1">Top Rated</h6>
            <h2 className="fw-800 text-navy m-0">Featured Services</h2>
          </div>
          <button className="btn btn-link text-navy fw-bold text-decoration-none border-bottom border-navy p-0 rounded-0 border-2">
            EXPLORE ALL
          </button>
        </div>

        <div className="row g-4">
          {featured.map((service) => (
            <div key={service.id} className="col-md-6 col-lg-3">
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100 transition-hover">
                <div className="position-relative">
                  <img src={service.img} className="card-img-top object-fit-cover" alt={service.title} style={{ height: '200px' }} />
                  <div className="position-absolute top-0 end-0 m-3">
                    <span className="badge bg-white text-navy px-3 py-2 rounded-pill shadow-sm fw-bold">
                      <Star size={14} className="text-warning fill-warning me-1 mb-1" /> {service.rating}
                    </span>
                  </div>
                </div>
                
                <div className="card-body p-4 d-flex flex-column">
                  {/* <div className="d-flex align-items-center gap-2 mb-2">
                    <ShieldCheck size={16} className="text-success" />
                    <span className="text-muted small fw-bold text-uppercase ls-1">Verified</span>
                  </div> */}
                  <h5 className="fw-bold text-navy mb-3">{service.title}</h5>
                  
                  <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-center">
                    <div>
                      <small className="text-muted d-block">Starting from</small>
                      <span className="fw-800 text-navy fs-5">{service.price}</span>
                    </div>
                    <button 
                      className="btn btn-golden btn-sm px-4 rounded-pill fw-bold"
                      onClick={() => toast.success(`Booking initiated for ${service.title}`)}
                    >
                      BOOK
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        .transition-hover {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .transition-hover:hover {
          transform: translateY(-10px);
          box-shadow: 0 1rem 3rem rgba(26, 43, 73, 0.1) !important;
        }
      `}</style>
    </section>
  );
};

export default FeaturedServices;