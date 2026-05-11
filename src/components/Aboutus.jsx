import React from 'react';
import './Aboutus.css';

const Aboutus = () => {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <div className="about-hero">
        <div className="about-hero-overlay">
          <p className="about-hero-tag">Est. 2020 · Nairobi, Kenya</p>
          <h1 className="about-hero-title">Where Luxury Meets Home</h1>
          <p className="about-hero-subtitle">
            We are a premium interior design studio dedicated to transforming 
            spaces into timeless works of art.
          </p>
        </div>
      </div>

      {/* Who We Are */}
      <div className="about-section light">
        <div className="about-container">
          <div className="about-two-col">
            <div className="about-text-block">
              <p className="about-tag">Who We Are</p>
              <h2 className="about-heading">Crafting Spaces of Distinction</h2>
              <p className="about-body">
                LuxeInteriors is a Nairobi-based luxury interior design firm founded 
                in 2020 with a singular vision — to make world-class interior design 
                accessible to homeowners, real estate developers, and businesses across Kenya.
              </p>
              <p className="about-body">
                We combine artistic creativity with functional design principles to 
                deliver spaces that are not only visually stunning but also deeply 
                personal. Every project we undertake is a reflection of our client's 
                unique story, lifestyle, and aspirations.
              </p>
            </div>
            <div className="about-stats-block">
              {[
                { number: "500+", label: "Projects Completed" },
                { number: "5+", label: "Years of Experience" },
                { number: "200+", label: "Happy Clients" },
                { number: "15+", label: "Design Experts" },
              ].map((s, i) => (
                <div key={i} className="about-stat">
                  <h3 className="about-stat-number">{s.number}</h3>
                  <p className="about-stat-label">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* What We Do */}
      <div className="about-section dark">
        <div className="about-container">
          <p className="about-tag gold">What We Do</p>
          <h2 className="about-heading light">Our Services</h2>
          <div className="about-services-grid">
            {[
              { icon: "🛋️", title: "Living Room Design", desc: "Elegant living spaces that balance comfort and luxury for memorable everyday moments." },
              { icon: "🛏️", title: "Bedroom Design", desc: "Serene bedroom sanctuaries designed for rest, relaxation, and personal expression." },
              { icon: "🍳", title: "Kitchen Design", desc: "Functional yet beautiful kitchen spaces that inspire culinary creativity." },
              { icon: "🍽️", title: "Dining Room Design", desc: "Sophisticated dining spaces crafted to elevate every meal into an occasion." },
              { icon: "🌿", title: "Outdoor & Exterior", desc: "Stunning outdoor spaces that extend the luxury of your interiors to the open air." },
              { icon: "🏢", title: "Commercial Spaces", desc: "Professional office and commercial designs that reflect your brand's identity." },
            ].map((s, i) => (
              <div key={i} className="about-service-card">
                <span className="about-service-icon">{s.icon}</span>
                <h4 className="about-service-title">{s.title}</h4>
                <p className="about-service-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Costs */}
      <div className="about-section light">
        <div className="about-container">
          <p className="about-tag">Transparent Pricing</p>
          <h2 className="about-heading">Project Costs</h2>
          <p className="about-body center">
            We believe in complete transparency. Our pricing is structured to 
            accommodate different budgets without compromising on quality.
          </p>
          <div className="about-pricing-grid">
            {[
              {
                tier: "Essential",
                price: "From Ksh 5,000",
                color: "light",
                features: [
                  "Single room design",
                  "2D layout plan",
                  "Color consultation",
                  "Furniture recommendations",
                  "1 revision round",
                ]
              },
              {
                tier: "Premium",
                price: "From Ksh 20,000",
                color: "gold",
                features: [
                  "Up to 3 rooms",
                  "3D visualization",
                  "Material & finish selection",
                  "Supplier coordination",
                  "3 revision rounds",
                  "Project management",
                ]
              },
              {
                tier: "Luxury",
                price: "From Ksh 50,000",
                color: "dark",
                features: [
                  "Full home design",
                  "Premium 3D renders",
                  "Custom furniture sourcing",
                  "On-site supervision",
                  "Unlimited revisions",
                  "Post-installation support",
                  "Dedicated designer",
                ]
              },
            ].map((p, i) => (
              <div key={i} className={`about-pricing-card ${p.color}`}>
                <h4 className="about-pricing-tier">{p.tier}</h4>
                <h3 className="about-pricing-price">{p.price}</h3>
                <ul className="about-pricing-features">
                  {p.features.map((f, j) => (
                    <li key={j}>✓ {f}</li>
                  ))}
                </ul>
                <button className="about-pricing-btn">Get Started</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Professionalism */}
      <div className="about-section dark">
        <div className="about-container">
          <p className="about-tag gold">Our Standards</p>
          <h2 className="about-heading light">Our Professionalism</h2>
          <div className="about-values-grid">
            {[
              { icon: "🏆", title: "Award Winning", desc: "Recognized by the Kenya Interior Design Association for excellence in luxury residential design." },
              { icon: "📐", title: "Precision & Detail", desc: "Every measurement, material, and finish is carefully selected and executed to perfection." },
              { icon: "🤝", title: "Client First", desc: "We listen deeply to understand your vision before we design, ensuring every space feels truly yours." },
              { icon: "⏱️", title: "On Time Delivery", desc: "We respect your time. All projects are delivered within agreed timelines without compromising quality." },
              { icon: "🔒", title: "Trusted & Insured", desc: "Fully licensed, insured, and compliant with all Kenyan building and design regulations." },
              { icon: "♻️", title: "Sustainable Design", desc: "We prioritize eco-friendly materials and sustainable design practices in all our projects." },
            ].map((v, i) => (
              <div key={i} className="about-value-card">
                <span className="about-value-icon">{v.icon}</span>
                <h4 className="about-value-title">{v.title}</h4>
                <p className="about-value-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Leadership */}
      <div className="about-section light">
        <div className="about-container">
          <p className="about-tag">The Team</p>
          <h2 className="about-heading">Our Leadership</h2>
          <p className="about-body center">
            Led by experienced professionals with decades of combined expertise 
            in interior design, architecture, and project management.
          </p>
          <div className="about-team-grid">
            {[
              {
                name: "Amara Wanjiku",
                role: "Founder & Creative Director",
                bio: "15+ years of experience in luxury interior design across Kenya, Dubai, and London. Holds a Masters in Interior Architecture from the University of Nairobi.",
                initial: "AW"
              },
              {
                name: "David Kimani",
                role: "Head of Design",
                bio: "Award-winning interior designer specializing in residential luxury spaces. Passionate about blending African aesthetics with contemporary design.",
                initial: "DK"
              },
              {
                name: "Priya Patel",
                role: "Project Manager",
                bio: "Expert in coordinating complex design projects from concept to completion. Ensures every project is delivered on time and within budget.",
                initial: "PP"
              },
              {
                name: "Brian Ochieng",
                role: "Commercial Design Lead",
                bio: "Specialist in commercial and corporate interior design. Has led design transformations for over 50 top companies across East Africa.",
                initial: "BO"
              },
            ].map((m, i) => (
              <div key={i} className="about-team-card">
                <div className="about-team-avatar">{m.initial}</div>
                <h4 className="about-team-name">{m.name}</h4>
                <p className="about-team-role">{m.role}</p>
                <p className="about-team-bio">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Where We Are */}
      <div className="about-section dark">
        <div className="about-container">
          <p className="about-tag gold">Find Us</p>
          <h2 className="about-heading light">Where We Are</h2>
          <div className="about-locations-grid">
            <div className="about-location-info">
              {[
                { icon: "📍", title: "Head Office", detail: "Westlands, Nairobi, Kenya\nRingroad Westlands, Suite 4B" },
                { icon: "📞", title: "Phone", detail: "+254 700 000 000\n+254 711 000 000" },
                { icon: "📧", title: "Email", detail: "hello@luxeinteriors.co.ke\nsupport@luxeinteriors.co.ke" },
                { icon: "🕐", title: "Working Hours", detail: "Monday - Friday: 8am - 6pm\nSaturday: 9am - 3pm" },
                { icon: "🌐", title: "Website", detail: "https://luxe-designs.vercel.app" },
              ].map((l, i) => (
                <div key={i} className="about-location-item">
                  <span className="about-location-icon">{l.icon}</span>
                  <div>
                    <p className="about-location-title">{l.title}</p>
                    <p className="about-location-detail">
                      {l.detail.split('\n').map((line, j) => (
                        <span key={j}>{line}<br /></span>
                      ))}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="about-map-placeholder">
              <iframe
                title="LuxeInteriors Location"
                src="https://maps.google.com/maps?q=Westlands,Nairobi,Kenya&z=14&output=embed"
                width="100%"
                height="100%"
                style={{ border: 'none', borderRadius: '8px' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="about-cta">
        <h2 className="about-cta-title">Ready to Transform Your Space?</h2>
        <p className="about-cta-sub">
          Let's create something extraordinary together. Browse our designs or get in touch today.
        </p>
        <div className="about-cta-btns">
          <a href="/" className="about-cta-btn primary">Browse Designs</a>
          <a href="mailto:hello@luxeinteriors.co.ke" className="about-cta-btn secondary">Contact Us</a>
        </div>
      </div>

    </div>
  );
};

export default Aboutus;