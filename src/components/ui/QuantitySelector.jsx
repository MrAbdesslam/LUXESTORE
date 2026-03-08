import React from 'react';
import { Minus, Plus } from 'lucide-react';

const QuantitySelector = ({ quantity, onIncrease, onDecrease }) => {
  return (
    <div className="flex items-center border border-gray-200 w-fit">
      <button
        onClick={onDecrease}
        className="p-2 hover:bg-gray-50 transition-colors disabled:opacity-30"
        disabled={quantity <= 1}
      >
        <Minus size={16} />
      </button>
      <span className="px-4 py-2 text-sm font-medium min-w-[3rem] text-center">
        {quantity}
      </span>
      <button
        onClick={onIncrease}
        className="p-2 hover:bg-gray-50 transition-colors"
      >
        <Plus size={16} />
      </button>
    </div>
  );
};

export default QuantitySelector;
