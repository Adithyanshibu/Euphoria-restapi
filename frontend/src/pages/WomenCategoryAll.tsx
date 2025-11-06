import React from 'react';
import { Link } from 'react-router-dom';

const WomenCategoryAll = ({ categoryforwomen = [] }: { categoryforwomen: any[] }) => (
  <div className="max-w-[1200px] mx-auto px-4 py-10">
    <h2 className="text-3xl font-bold mb-8">All Categories For Women</h2>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {categoryforwomen.map((item: any) => (
        <Link key={item.id} to={`/women-category/${item.id}`} className="overflow-hidden rounded-lg hover:-translate-y-1 transition-all duration-300 bg-white block">
          <img
            src={`http://localhost:8000${item.image}`}
            alt={item.title}
            className="w-full h-fit object-cover"
          />
          <div className="p-4 flex flex-col justify-between h-full">
            <div className="font-bold text-lg">
              <h3 className='flex justify-between items-center'>
                {item.title}
              </h3>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </div>
);

export default WomenCategoryAll; 