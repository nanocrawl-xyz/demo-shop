import Link from "next/link";
import { notFound } from "next/navigation";
import products from "../../../data/products.json";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span className="text-yellow-400">
      {"★".repeat(full)}{"☆".repeat(5 - full)}
    </span>
  );
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <Link
        href="/products"
        className="text-sm text-gray-500 hover:text-gray-300 mb-6 inline-block"
      >
        &larr; All Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <img
          src={product.image}
          alt={product.name}
          className="w-full aspect-square object-cover rounded-lg"
        />
        <div>
          <div className="text-sm text-gray-500 mb-1">{product.category}</div>
          <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
          <div className="flex items-center gap-3 mb-4">
            <Stars rating={product.rating} />
            <span className="text-sm text-gray-400">
              {product.rating} ({product.reviewCount.toLocaleString()} reviews)
            </span>
          </div>
          <div className="text-3xl font-bold text-emerald-400 mb-4">
            ${product.price.toFixed(2)}
          </div>
          {product.inStock ? (
            <span className="inline-block text-sm px-3 py-1 rounded-full bg-green-400/10 text-green-400 mb-4">
              In Stock
            </span>
          ) : (
            <span className="inline-block text-sm px-3 py-1 rounded-full bg-red-400/10 text-red-400 mb-4">
              Out of Stock
            </span>
          )}
          <p className="text-gray-300 leading-relaxed mb-6">{product.description}</p>
          <button className="w-full py-3 bg-emerald-500 text-white font-semibold rounded-lg hover:bg-emerald-400 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">Specifications</h2>
        <div className="grid grid-cols-2 gap-3">
          {Object.entries(product.specs).map(([key, value]) => (
            <div key={key} className="flex justify-between text-sm border-b border-gray-800 pb-2">
              <span className="text-gray-500">{key}</span>
              <span>{value}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">
          Customer Reviews ({product.reviews.length})
        </h2>
        <div className="space-y-4">
          {product.reviews.map((review, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">{review.author}</span>
                  <Stars rating={review.rating} />
                </div>
                <span className="text-xs text-gray-500">{review.date}</span>
              </div>
              <p className="text-sm text-gray-300">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
