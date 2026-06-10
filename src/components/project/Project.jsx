import { useState, useEffect, useRef } from 'react';
import './Project.css';

import gallery1 from '../../assets/im1.jpg';
import gallery2 from '../../assets/im2.jpg';
import gallery3 from '../../assets/im3.jpg';
import appLogo from '../../assets/im4.png';

const galleryImages = [
  { id: 1, src: gallery1, alt: 'Área recreativa inclusiva EPN', caption: 'Área recreativa inclusiva' },
  { id: 2, src: gallery2, alt: 'Rampa de acceso para silla de ruedas', caption: 'Rampas de acceso — Edificio central' },
  { id: 3, src: gallery3, alt: 'Estacionamiento accesible para discapacitados', caption: 'Estacionamientos accesibles' },
];

const Project = () => {
  const [current, setCurrent] = useState(0);
  const autoRef = useRef(null);
  const total = galleryImages.length;

  const goTo = (index) => setCurrent((index + total) % total);
  const prev = () => goTo(current - 1);
  const next = () => goTo(current + 1);

  useEffect(() => {
    autoRef.current = setInterval(() => setCurrent(c => (c + 1) % total), 4000);
    return () => clearInterval(autoRef.current);
  }, [total]);

  const visibleIndexes = [
    (current - 1 + total) % total,
    current,
    (current + 1) % total,
  ];

  return (
    <>
      {/* ── Descarga la aplicación ── */}
      <section className="download" id="download">
        <div className="download__content">

          <div className="download__phone">
            <div className="phone__shell">
              <img src={appLogo} alt="Logo app espacios accesibles EPN" className="phone__img phone__img--logo" />
            </div>
          </div>

          <div className="download__text">
            <p className="download__eyebrow">Escuela Politécnica Nacional</p>
            <h2 className="download__title">Descarga la aplicación</h2>
            <p className="download__body">
              Con nuestra app puedes localizar espacios libres accesibles dentro
              del campus de la EPN en tiempo real: rampas, estacionamientos,
              baños adaptados y áreas recreativas inclusivas, todo al alcance
              de tu mano.
            </p>
            <div className="download__stores">
              <a href="#" className="store__btn" aria-label="App Store">
                <svg viewBox="0 0 24 24" fill="white" width="22" height="22">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <span className="store__text">
                  <span className="store__small">Download on the</span>
                  <span className="store__big">App Store</span>
                </span>
              </a>
              <a href="#" className="store__btn" aria-label="Google Play">
                <svg viewBox="0 0 24 24" fill="white" width="22" height="22">
                  <path d="M3.18 23.76c.3.17.64.24.99.2l13.18-11.92L13.6 8.3 3.18 23.76zM20.4 10.26l-2.72-1.55-3.74 3.39 3.74 3.39 2.76-1.57c.79-.45.79-1.21-.04-1.66zM2.1.46C1.97.64 1.9.87 1.9 1.12v21.76c0 .25.07.48.2.66l.08.08 12.21-11.04v-.13L2.18.38 2.1.46zm11.5 10.44L2.4.53l10.6 15.28 3.22-2.91-2.62-2z"/>
                </svg>
                <span className="store__text">
                  <span className="store__small">Get it on</span>
                  <span className="store__big">Google Play</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Galería ── */}
      <section className="gallery" id="gallery">
        <div className="gallery__header">
          <h2 className="gallery__title">Galería</h2>
          <p className="gallery__subtitle">
            Explora cómo se encuentran distribuidos los espacios accesibles dentro del campus de la EPN.
          </p>
        </div>

        <div className="carousel">
          <div className="carousel__track">
            {visibleIndexes.map((imgIdx, pos) => {
              const img = galleryImages[imgIdx];
              const isCenter = pos === 1;
              return (
                <div
                  key={img.id + '-' + pos}
                  className={`carousel__slide ${isCenter ? 'carousel__slide--center' : 'carousel__slide--side'}`}
                  onClick={() => !isCenter && (pos === 0 ? prev() : next())}
                >
                  <img src={img.src} alt={img.alt} className="carousel__img" />
                  <p className="carousel__caption">{img.caption}</p>
                </div>
              );
            })}
          </div>

          <div className="carousel__controls">
            <button className="carousel__arrow" onClick={prev} aria-label="Anterior">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </button>
            <div className="carousel__dots">
              {galleryImages.map((_, i) => (
                <button
                  key={i}
                  className={`carousel__dot ${i === current ? 'carousel__dot--active' : ''}`}
                  onClick={() => goTo(i)}
                  aria-label={`Imagen ${i + 1}`}
                />
              ))}
            </div>
            <button className="carousel__arrow" onClick={next} aria-label="Siguiente">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Project;
