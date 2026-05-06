import React from "react";
import axios from 'axios';
import Loader from './Loader';
import { useNavigate } from 'react-router-dom';
import Navbar from "./Navbar";


function AboutUs() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 to-gray-400 p-8">

      <h1 className="text-4xl font-bold font-sans text-white text-center mb-6">
        About Us
      </h1>

      <p className="text-lg font-sans text-danger text-center max-w-3xl mx-auto mb-4">
      At Lumiere Interiors, we curate bespoke interiors that serve as a testament to refined living and unparalleled sophistication. Our firm specializes in transforming high-end residential and commercial properties into masterfully crafted environments defined by opulence, exclusivity, and artisanal detail. By blending rare materials with avant-garde aesthetics, we ensure every space is not just designed, but meticulously orchestrated to evoke a sense of quiet grandeur. We cater to a discerning clientele who demand excellence, delivering a seamless, white-glove experience from the initial vision to the final, exquisite reveal.
      </p>

      <p className="text-lg font-sans text-danger text-center max-w-3xl mx-auto">
       Step into a world where elegance meets effortless living. We are delighted to welcome you to Lumiere Interiors, your premier destination for bespoke, high-end interior design. Whether you are looking to reimagine a single room or orchestrate a full-scale estate transformation, our team is here to translate your most ambitious visions into a breathtaking reality. Explore our portfolio and discover how we turn sophisticated concepts into the soulful, luxurious homes our clients deserve.
      </p>

    </div>
  );
}

export default AboutUs;
