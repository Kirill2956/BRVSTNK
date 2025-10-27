'use client';

import { useState } from 'react';
import { useCart } from '@/lib/context/CartContext';
import { Product, Color } from '@/lib/types';

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      color: selectedColor,
      size: selectedSize,
      image: product.images[0],
    });

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Color Selection */}
      {product.colors.length > 0 && (
        <div>
          <label className="block text-sm font-bold mb-3 uppercase">
            Выберите цвет: <span className="text-[#A4E834]">{selectedColor}</span>
          </label>
          <div className="flex flex-wrap gap-3">
            {product.colors.slice(0, 8).map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                className={`w-12 h-12 rounded-lg border-2 transition-all ${
                  selectedColor === color.name
                    ? 'border-black scale-110'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        </div>
      )}

      {/* Size Selection */}
      {product.sizes.length > 0 && (
        <div>
          <label className="block text-sm font-bold mb-3 uppercase">Выберите размер:</label>
          <div className="flex flex-wrap gap-3">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-6 py-3 border-2 rounded-lg font-bold transition-all ${
                  selectedSize === size
                    ? 'border-black bg-black text-white'
                    : 'border-gray-300 hover:border-black'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity */}
      <div>
        <label className="block text-sm font-bold mb-3 uppercase">Количество:</label>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-12 h-12 border-2 border-black rounded-lg flex items-center justify-center text-xl font-bold hover:bg-black hover:text-white transition-colors"
          >
            −
          </button>
          <span className="text-2xl font-bold w-16 text-center">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-12 h-12 border-2 border-black rounded-lg flex items-center justify-center text-xl font-bold hover:bg-black hover:text-white transition-colors"
          >
            +
          </button>
        </div>
      </div>

      {/* Price */}
      <div className="border-t-2 border-gray-200 pt-6">
        <div className="flex items-center justify-between mb-6">
          <span className="text-lg">Цена:</span>
          <span className="text-3xl font-black">{product.price * quantity} ₽</span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={isAdded}
          className={`btn-primary w-full ${isAdded ? 'bg-green-600 hover:bg-green-600' : ''}`}
        >
          {isAdded ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Добавлено в корзину
            </span>
          ) : (
            'Добавить в корзину'
          )}
        </button>
      </div>

      {/* Additional Info */}
      <div className="text-sm text-gray-600 space-y-2">
        <p>✓ Бесплатная консультация</p>
        <p>✓ Индивидуальный подход</p>
        <p>✓ Гарантия качества</p>
      </div>
    </div>
  );
}

