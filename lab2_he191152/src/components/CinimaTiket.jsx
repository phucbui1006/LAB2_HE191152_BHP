import React, { useState } from 'react';

function CinimaTiket({ logo, navItems = [], slides = [], movies = [], footerInfo }) {
  const [activeNav, setActiveNav] = useState(navItems[0] || 'Home');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [movieList, setMovieList] = useState(movies);
  const [ticketCount, setTicketCount] = useState(0);

  const handlePrevSlide = () => {
    if (slides.length === 0) return;
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    if (slides.length === 0) return;
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handleBuyTicket = (movieId) => {
    const target = movieList.find((m) => m.id === movieId);
    if (!target || target.quantity <= 0) return;

    setTicketCount((prev) => prev + 1);
    setMovieList((prev) =>
      prev.map((movie) => {
        if (movie.id !== movieId) return movie;
        const nextQty = movie.quantity - 1;
        return {
          ...movie,
          quantity: nextQty,
          status: nextQty > 0 ? 'Available' : 'Sold Out',
        };
      })
    );
  };

  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      
      <nav
        className="navbar navbar-expand-md bg-white sticky-top"
        style={{
          borderBottom: '1px solid #e5e7eb',
          padding: '10px 0',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
        }}
      >
        <div className="container d-flex align-items-center justify-content-between">
         

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              setActiveNav('Home');
            }}
            className="navbar-brand d-flex align-items-center m-0 p-0"
          >
            <img
              src={logo}
              alt="Logo"
              style={{
                height: '45px',
                width: 'auto',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </a>


          <ul
            className="navbar-nav mx-auto d-flex flex-row gap-4"
            style={{ listStyle: 'none', margin: 0, padding: 0 }}
          >
            {navItems.map((item) => (
              <li key={item} className="nav-item">
                <button
                  type="button"
                  onClick={() => setActiveNav(item)}
                  className="btn btn-link text-decoration-none p-0"
                  style={{
                    color: activeNav === item ? '#111827' : '#6b7280',
                    fontWeight: activeNav === item ? 600 : 400,
                    fontSize: '15px',
                    border: 'none',
                    background: 'transparent',
                  }}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>

          
          <div
            className="d-flex align-items-center gap-2"
            style={{
              backgroundColor: '#008000',
              color: '#ffffff',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: 600,
              whiteSpace: 'nowrap',
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span>MY Ticket ({ticketCount})</span>
          </div>
        </div>
      </nav>

      
      {slides.length > 0 && (
        <section
          className="position-relative w-100 overflow-hidden"
          style={{ height: '500px', backgroundColor: '#1f2937' }}
        >
          <img
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />

         
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.38)',
            }}
          />

         
          <div
            className="position-absolute top-50 start-50 translate-middle text-center text-white px-3"
            style={{ width: '90%', maxWidth: '850px' }}
          >
            <p
              style={{
                fontSize: '15px',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                marginBottom: '12px',
                fontWeight: 400,
              }}
            >
              {slides[currentSlide].subtitle}
            </p>
            <h1
              style={{
                fontSize: 'clamp(28px, 4.5vw, 52px)',
                fontWeight: 700,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                margin: 0,
              }}
            >
              {slides[currentSlide].title}
            </h1>
          </div>

      
          <button
            type="button"
            aria-label="Previous slide"
            onClick={handlePrevSlide}
            style={{
              position: 'absolute',
              top: '50%',
              left: '28px',
              transform: 'translateY(-50%)',
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              fontSize: '40px',
              fontWeight: 200,
              lineHeight: 1,
              cursor: 'pointer',
              padding: '8px',
            }}
          >
            &#8249;
          </button>

         
          <button
            type="button"
            aria-label="Next slide"
            onClick={handleNextSlide}
            style={{
              position: 'absolute',
              top: '50%',
              right: '28px',
              transform: 'translateY(-50%)',
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              fontSize: '40px',
              fontWeight: 200,
              lineHeight: 1,
              cursor: 'pointer',
              padding: '8px',
            }}
          >
            &#8250;
          </button>

          <div
            className="position-absolute start-50 translate-middle-x d-flex gap-2"
            style={{ bottom: '20px' }}
          >
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Slide ${index + 1}`}
                onClick={() => setCurrentSlide(index)}
                style={{
                  width: '28px',
                  height: '3px',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  backgroundColor:
                    index === currentSlide
                      ? '#ffffff'
                      : 'rgba(255, 255, 255, 0.45)',
                }}
              />
            ))}
          </div>
        </section>
      )}

    
      <main className="container py-5">
        <div className="row g-4">
          {movieList.map((movie) => (
            <div key={movie.id} className="col-12 col-sm-6 col-md-4">
              <div
                className="card h-100 bg-white"
                style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  boxShadow: '0 1px 4px rgba(0, 0, 0, 0.06)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '280px',
                    backgroundColor: '#f3f4f6',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={movie.img}
                    alt={movie.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      padding: '12px',
                      display: 'block',
                    }}
                  />
                </div>

                <div className="card-body d-flex flex-column p-3">
                  <h5
                    className="card-title mb-1"
                    style={{
                      fontSize: '18px',
                      fontWeight: 600,
                      color: '#1f2937',
                    }}
                  >
                    {movie.name}
                  </h5>

                  <p
                    className="mb-2"
                    style={{
                      fontSize: '14px',
                      color: '#6b7280',
                    }}
                  >
                    Genre: {movie.genre}
                  </p>

                  <p
                    className="mb-2"
                    style={{
                      fontSize: '16px',
                      fontWeight: 700,
                      color: '#dc2626',
                    }}
                  >
                    {movie.price}
                  </p>

                  <div
                    className="d-flex justify-content-between align-items-center mb-3"
                    style={{ fontSize: '13px', color: '#6b7280' }}
                  >
                    <span>Quantity: {movie.quantity}</span>
                    <span
                      style={{
                        fontWeight: 600,
                        color: movie.quantity > 0 ? '#15803d' : '#dc2626',
                      }}
                    >
                      {movie.status}
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={movie.quantity === 0}
                    onClick={() => handleBuyTicket(movie.id)}
                    className="btn w-100 mt-auto"
                    style={{
                      backgroundColor:
                        movie.quantity > 0 ? '#008000' : '#9ca3af',
                      color: '#ffffff',
                      fontWeight: 500,
                      fontSize: '14px',
                      padding: '9px 12px',
                      borderRadius: '4px',
                      border: 'none',
                    }}
                  >
                    BUY Ticket
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

    
      {footerInfo && (
        <footer
          style={{
            backgroundColor: '#e5e7eb',
            borderTop: '1px solid #d1d5db',
            padding: '28px 0',
            marginTop: '16px',
          }}
        >
          <div className="container">
            <div className="row">
              <div className="col-md-6" />
              <div
                className="col-md-6"
                style={{
                  fontSize: '14px',
                  lineHeight: '1.8',
                  color: '#111827',
                  fontWeight: 600,
                }}
              >
                <div>Student Name: {footerInfo.studentName}</div>
                <div>Student ID: {footerInfo.studentId}</div>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default CinimaTiket;
