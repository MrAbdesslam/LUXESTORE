import React, { useState, useMemo } from 'react';
import ProductGrid from '../components/ProductGrid';
import FilterSidebar from '../components/FilterSidebar';
import { products } from '../data/products';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';

const ShopPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState('newest');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const categories = useMemo(() => Array.from(new Set(products.map(p => p.category))), []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category Filter
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Price Filter
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
      default:
        result.sort((a, b) => (b.isNew ? 1 : -1));
        break;
    }

    return result;
  }, [selectedCategory, priceRange, sortBy]);

  return (
    <main className="py-12 bg-surface min-h-screen">
      <div className="container-custom">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <h1 className="text-5xl font-serif mb-4">The Shop</h1>
            <p className="text-muted text-sm uppercase tracking-widest">{filteredProducts.length} Results Found</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="lg:hidden flex items-center gap-2 border border-gray-200 px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
            >
              <SlidersHorizontal size={16} /> Filters
            </button>
            <div className="hidden lg:block">
              <span className="text-[10px] uppercase tracking-widest text-muted mr-4">Sorting by</span>
              <button className="text-xs font-bold uppercase tracking-widest border-b border-black pb-1 flex items-center gap-2">
                {sortBy === 'newest' ? 'Newest' : sortBy === 'price-low' ? 'Price: Low-High' : sortBy === 'price-high' ? 'Price: High-Low' : 'Popular'}
                <ChevronDown size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <FilterSidebar 
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
          </aside>

          {/* Mobile Filter Drawer would go here - for now let's keep it simple with a toggle? 
              Actually let's just make it a conditional render for mobile */}
          <AnimatePresence>
            {isFilterOpen && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="lg:hidden w-full overflow-hidden bg-white p-6 border mb-8"
              >
                <FilterSidebar 
                  categories={categories}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  sortBy={sortBy}
                  setSortBy={setSortBy}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <div className="flex-grow">
            {filteredProducts.length > 0 ? (
              <ProductGrid products={filteredProducts} columns={3} />
            ) : (
              <div className="py-20 text-center">
                <h3 className="text-2xl font-serif mb-4">No products found</h3>
                <p className="text-muted text-sm uppercase tracking-widest">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ShopPage;
