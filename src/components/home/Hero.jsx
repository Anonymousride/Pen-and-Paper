import React from 'react';
import myBackground from '../../assets/images/home1.jpg';
import { companyInfo } from '../../data/catalogData';

const Hero = () => {
  const divStyle = {
    backgroundImage: `url(${myBackground})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '80vh',
    width: '100%'
  };
  return (
    <section id="home" className="bg-slate-50 py-20 lg:py-32" style={divStyle}>
      <div className="max-w-8xl mx-auto p-30 text-left">
        <h1 className="text-8xl md:text-9xl text-slate-900 mb-6 tracking-tight">
          {companyInfo.tagline.split('Everyday').map((part, i) => 
            i === 0 ? <span key={i}>{part}<br/></span> : <span key={i} className="text-white text-8xl">Everyday{part}</span>
          )}
        </h1>
        <p className="mt-10 text-xl text-slate-600 max-w-3xl  mb-10">
          From everyday essentials to customized gifting solutions, our collections are designed to elevate your brand and every experience.
        </p>
        <a href="#categories" className="inline-block bg-slate-900 text-white font-semibold px-8 py-4 rounded shadow-lg hover:bg-emerald-600 transition duration-300">
          Shop Now
        </a>
      </div>
    </section>
  );
};

export default Hero;