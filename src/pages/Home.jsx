import React from 'react';
import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import CategoryGrid from '../components/home/CategoryGrid';
import Banner from '../components/home/Banner';
import DeliveryInfo from '../components/home/DeliveryInfo';

const Home = () => {
  return (
    <main className="min-h-screen bg-slate-50">
      <Hero />
      <Features />
      <Banner />
      <CategoryGrid />
      <DeliveryInfo />
    </main>
  );
};

export default Home;