import React, { useEffect, useState } from 'react';
import './Carousel.css';

const slides = [
  {
    tag: 'Living Spaces',
    title: 'The Art of Refined Living',
    desc: 'Where timeless elegance meets contemporary comfort. Each space curated to reflect your unique story.',
    btn: 'Explore Collection',
    img: 'images/car1.jpg',
  },
  {
    tag: 'Master Suites',
    title: 'Sanctuaries of Serenity',
    desc: 'Bespoke bedroom designs that transform rest into a luxury experience crafted for you alone.',
    btn: 'View Suites',
    img: 'images/car2.jpg',
  },
  {
    tag: 'Dining Rooms',
    title: 'Gather in Grand Style',
    desc: 'Dining spaces designed to elevate every meal into an occasion worth remembering.',
    btn: 'See Designs',
    img: 'images/car3.jpg',
  },
];

const Carousel = () => {
  const [current, setCurrent] = useState(0);

  const goTo = (n) => setCurrent((n + slides.length) % slides.length);
  const move = (dir) => goTo(current + dir);

  useEffect(() => {
    const timer = setInterval(() => move(1), 5000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <div className="lc-wrap">
      {slides.map((slide, i) => (
        <div key={i} className={`lc-slide ${i === current ? 'active' : ''}`}>
          <img src={slide.img} alt={slide.tag} className="lc-bg" />
          <div className="lc-overlay"></div>
          <div className="lc-caption">
            <p className="lc-tag">{slide.tag}</p>
            <h2 className="lc-title">{slide.title}</h2>
            <p className="lc-desc">{slide.desc}</p>
            <button className="lc-btn">{slide.btn}</button>
          </div>
        </div>
      ))}

      <div className="lc-counter">
        <span>{String(current + 1).padStart(2, '0')}</span> / {String(slides.length).padStart(2, '0')}
      </div>

      <div className="lc-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`lc-dot ${i === current ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="lc-controls">
        <button className="lc-arrow" onClick={() => move(-1)} aria-label="Previous">&#8592;</button>
        <button className="lc-arrow" onClick={() => move(1)} aria-label="Next">&#8594;</button>
      </div>
    </div>
  );
};

export default Carousel;