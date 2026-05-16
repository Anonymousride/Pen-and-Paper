import React from 'react';
import { categories } from '../../data/catalogData';

const CategoryGrid = () => {
  return (
    <section id="categories" className="py-16 bg-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-6xl font-bold text-slate-900">What We Offer</h2>
          <p className="mt-4 text-slate-600">Thoughtful Products. Lasting Impressions.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div key={category.id} className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:border-emerald-500 hover:shadow-lg transition-all group cursor-pointer">
              <img className='h-60 object-cover' src={category.img} alt="" />
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 mb-2 mt-2">
                {category.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {category.items}
              </p>
            </div>
          ))}
        </div>
      </div>
      
    </section>
  );
};

export default CategoryGrid;