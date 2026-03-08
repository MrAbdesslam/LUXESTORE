import React from 'react';
import { X } from 'lucide-react';

const FilterSidebar = ({ 
  categories, 
  selectedCategory, 
  setSelectedCategory,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy
}) => {
  return (
    <div className="flex flex-col gap-10">
      {/* Search/Sort Mobile Header maybe? No, let's keep it simple */}
      
      {/* Categories */}
      <div>
        <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Categories</h4>
        <div className="flex flex-col gap-4">
          {['All', ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-sm text-left hover:text-accent transition-colors ${
                selectedCategory === cat ? 'text-accent font-bold' : 'text-muted'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Price Range</h4>
        <div className="px-2">
          <input 
            type="range" 
            min="0" 
            max="1000" 
            step="10"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="w-full accent-accent"
          />
          <div className="flex justify-between mt-2 text-[10px] text-muted uppercase tracking-widest">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Sort By */}
      <div>
        <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Sort By</h4>
        <select 
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full bg-transparent border-b border-gray-200 py-2 text-sm outline-none focus:border-accent transition-colors"
        >
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="popular">Most Popular</option>
        </select>
      </div>

      {/* Clear Filters */}
      <button 
        onClick={() => {
          setSelectedCategory('All');
          setPriceRange([0, 1000]);
          setSortBy('newest');
        }}
        className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent border-b border-accent w-fit hover:opacity-70 transition-opacity"
      >
        Reset Filters
      </button>
    </div>
  );
};

export default FilterSidebar;
