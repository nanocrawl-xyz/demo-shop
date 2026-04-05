"use client";

import Link from "next/link";
import { useState } from "react";
import products from "../../data/products.json";

const categories = ["All", "Electronics", "Home & Kitchen", "Fitness", "Books", "Clothing"];

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span className="text-yellow-400 text-xs">
      {"★".repeat(full)}{"☆".repeat(5 - full)}{" "}
      <span className="text-gray-500">{rating}</span>
    </span>
  );
}

export default function ProductsPage() {
  const [category, setCategory] = useState("All");
  const filtered = category === "All" ? products : products.filter((p) => p.category === category);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">All Products</h1>
        <p className="text-gray-400 text-sm">
          {products.length} products. AI agents pay $0.001 for this listing, $0.002 per product detail.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
              category === cat
                ? "bg-emerald-500 text-white"
                : "bg-gray-800 text-gray-400 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group bg-gray-900 border border-gray-800 rounded-lg overflow-hidden hover:border-gray-600 transition-colors"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <div className="text-xs text-gray-500 mb-1">{product.category}</div>
              <h2 className="font-medium text-sm truncate group-hover:text-emerald-400 transition-colors">
                {product.name}
              </h2>
              <div className="flex items-center justify-between mt-2">
                <span className="text-lg font-bold text-emerald-400">
                  ${product.price.toFixed(2)}
                </span>
                <Stars rating={product.rating} />
              </div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-gray-500">
                  {product.reviewCount.toLocaleString()} reviews
                </span>
                {product.inStock ? (
                  <span className="text-xs text-green-400">In Stock</span>
                ) : (
                  <span className="text-xs text-red-400">Out of Stock</span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-6 text-xs text-gray-600 text-center">
        Showing {filtered.length} of {products.length} products
      </p>
    </div>
  );
}
